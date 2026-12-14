#!/usr/bin/env node
/**
 * Writes a real static HTML file for every route.
 *
 * Before this existed the deployed site was a client-rendered shell: crawlers that do not
 * execute JavaScript received ~495 characters of markup and one generic <title>, identical
 * for all seven pages. That is fatal for AI/generative engines and weak even for Google.
 *
 * Each route is rendered to dist/<route>/index.html, which GitHub Pages serves directly at
 * HTTP 200 with the page's real text and its own metadata. The client bundle then hydrates
 * that markup, so behaviour in the browser is unchanged.
 *
 * Runs after both `vite build` and `vite build --ssr`.
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');

const { render, ROUTES } = await import(pathToFileURL(SSR_ENTRY).href);

const rawTemplate = await readFile(path.join(DIST, 'index.html'), 'utf8');

/**
 * A Content Security Policy, as a <meta> tag because GitHub Pages cannot send headers.
 *
 * It limits what a page may load or run to this site plus the few services it really uses:
 * Google Fonts, the EmailJS API behind the contact form, and the Google Maps embed. Injected
 * script from anywhere else will not run. The two pieces of inline script in index.html (the
 * old-URL redirect and the font loader's onload) are allowed by their hashes, computed here
 * from the built file, so editing either one updates the policy on the next build.
 *
 * A meta policy cannot set frame-ancestors (clickjacking protection) or report violations;
 * those need response headers, which a host in front of the site (e.g. Cloudflare) could add.
 */
const sha256 = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;
const inlineScripts = [...rawTemplate.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => sha256(m[1]));
const inlineHandlers = [...rawTemplate.matchAll(/\son[a-z]+="([^"]*)"/g)].map((m) => sha256(m[1]));
const CSP = [
  "default-src 'self'",
  `script-src 'self' ${inlineScripts.join(' ')}${inlineHandlers.length ? ` 'unsafe-hashes' ${inlineHandlers.join(' ')}` : ''}`,
  // React sets style attributes for layout and animation timing.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://api.emailjs.com",
  'frame-src https://www.google.com',
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

// Straight after the charset, ahead of every script and stylesheet: a meta policy only
// governs what comes after it.
const template = rawTemplate.replace(
  /(<meta charset="[^"]*"\s*\/?>)/,
  `$1\n  <meta http-equiv="Content-Security-Policy" content="${CSP}">`,
);
if (template === rawTemplate) {
  console.error('prerender: could not find <meta charset> in dist/index.html to place the CSP after');
  process.exit(1);
}

if (!template.includes('<div id="root"></div>')) {
  console.error('prerender: could not find the #root placeholder in dist/index.html');
  process.exit(1);
}

const results = [];

/** Turns one server render into a complete HTML document built on the template. */
function toDocument(html) {
  // React 19 hoists <title>, <meta> and <link> into <head> on the client, but
  // renderToString leaves them inline in the body. Left there they would (a) not be seen
  // by crawlers that only read <head>, and (b) cause a hydration mismatch, because the
  // server and client DOM trees would differ. Lifting them here makes both correct — and
  // means preloads are discovered early enough to actually help.
  const hoisted = [];
  const body = html.replace(/<(title|meta|link)\b[^>]*?(?:\/>|>(?:[\s\S]*?<\/\1>)?)/g, (tag, name) => {
    // Marked so index.tsx can drop them the moment React takes over. React hoists its own
    // copies into <head> but only dedupes against tags it rendered itself — these were moved
    // here by this script, so without the marker every client-side navigation would leave the
    // previous page's canonical and description sitting alongside the new one.
    hoisted.push(tag.replace(new RegExp(`^<${name}\\b`), `<${name} data-prerendered-meta`));
    return '';
  });

  // The template ships a static placeholder title; the route's own title replaces it.
  const hasTitle = hoisted.some((t) => t.startsWith('<title'));

  return template
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace(hasTitle ? /<title>[\s\S]*?<\/title>\s*/ : /(?!)/, '')
    .replace('</head>', `  ${hoisted.join('\n    ')}\n  </head>`);
}

for (const route of ROUTES) {
  const page = toDocument(await render(route.path));

  if (route.path === '/') {
    await writeFile(path.join(DIST, 'index.html'), page);
  } else {
    const slug = route.path.replace(/^\//, '');
    // Written twice on purpose, because static hosts disagree about extensionless URLs:
    //   dist/mill.html        -> GitHub Pages serves this for /mill at HTTP 200
    //   dist/mill/index.html  -> directory-index hosts serve this for /mill/
    // Emitting both means /mill resolves at 200 without a redirect, so the served URL
    // matches the canonical exactly. The duplication costs ~25KB per route.
    // Nested routes (/blog/<post>) need their parent folder before the .html can be written.
    await mkdir(path.dirname(path.join(DIST, `${slug}.html`)), { recursive: true });
    await writeFile(path.join(DIST, `${slug}.html`), page);
    await mkdir(path.join(DIST, slug), { recursive: true });
    await writeFile(path.join(DIST, slug, 'index.html'), page);
  }

  const textChars = page
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim().length;

  results.push({ route: route.path, kb: Math.round(page.length / 1024), textChars });
}

// GitHub Pages serves 404.html, with an HTTP 404 status, for any unmatched path. Rendering the
// app's own not-found page into it means a stale link shows the site's navigation straight
// away — even before the JavaScript arrives — rather than GitHub's generic page. Any path the
// router does not know will do; this one can never be a real route.
await writeFile(path.join(DIST, '404.html'), toDocument(await render('/__not-found__')));

console.log('\nPre-rendered routes:');
console.log('  ' + 'route'.padEnd(14) + 'size'.padStart(7) + 'readable text'.padStart(16));
for (const r of results) {
  console.log(`  ${r.route.padEnd(14)}${(r.kb + 'KB').padStart(7)}${(r.textChars + ' chars').padStart(16)}`);
}

const thin = results.filter((r) => r.textChars < 1000);
if (thin.length) {
  console.warn(
    `\n::warning::${thin.length} route(s) rendered with under 1000 characters of text — ` +
      'check that content is not being hidden during server render.'
  );
} else {
  console.log(`\nAll ${results.length} routes carry real content. Plus 404.html.`);
}
