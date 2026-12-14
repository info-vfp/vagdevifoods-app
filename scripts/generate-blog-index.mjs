#!/usr/bin/env node
/**
 * Reads the blog posts in content/blog/posts/*.md, checks them, and writes
 * content/blog/postIndex.ts: the list of posts (title, dates, summary, image and so on)
 * without their bodies.
 *
 * Why a generated index rather than importing the Markdown directly:
 *
 * - Every page needs the list (the route registry in content/seo.ts, the sitemap, the
 *   blog index, related posts), but only a post's own page needs its body. Keeping the
 *   bodies out of the index keeps 150KB of prose out of every page's JavaScript. Bodies are
 *   loaded per post (see content/blog/posts.ts).
 * - A post is one file a non-developer can edit: front matter on top, Markdown below.
 * - Mistakes fail the build here, with the file name, instead of shipping: a missing field,
 *   a description Google will cut off, a related post that does not exist, an image that is
 *   not on disk.
 *
 * It also draws each post's 1200×630 share card into public/og/blog/<slug>.jpg if there is
 * not one already (JPEG, because WhatsApp does not reliably preview WebP). Existing cards
 * are left alone, so a hand-made card is never overwritten; delete one to redraw it.
 *
 * Runs as part of `npm run build`; `npm run blog` runs it alone.
 */
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS_DIR = path.join(ROOT, 'content', 'blog', 'posts');
const OUT = path.join(ROOT, 'content', 'blog', 'postIndex.ts');
const OG_DIR = path.join(ROOT, 'public', 'og', 'blog');

/** Front matter every post must have. */
const REQUIRED = ['title', 'description', 'category', 'image', 'imageAlt', 'summary', 'related'];
/** The categories the blog index filters by, in display order. */
const CATEGORIES = ['Rice varieties', 'Cooking & storage', 'Buying & business', 'Inside the mill', 'Export'];
/** Same limits scripts/check-seo.mjs applies to every page. */
const TITLE_MAX = 65;
const DESCRIPTION_RANGE = [110, 165];
/** Adult reading speed for plain English prose. */
const WORDS_PER_MINUTE = 220;
/** Default dates for posts that do not set their own. */
const FIRST_PUBLISHED = '2026-12-14';

const errors = [];
const fail = (file, message) => errors.push(`${file}: ${message}`);

/** Splits '---\nkey: value\n---\nbody' into fields and body. Values are single lines. */
function parse(file, text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    fail(file, 'missing front matter (--- … ---) at the top');
    return null;
  }
  const fields = {};
  for (const line of match[1].split('\n')) {
    if (!line.trim()) continue;
    const at = line.indexOf(':');
    if (at < 1) {
      fail(file, `front matter line is not "key: value": ${line}`);
      continue;
    }
    let value = line.slice(at + 1).trim();
    // Quotes are only needed when a value contains ": "; strip a matched pair.
    if (value.length > 1 && value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1).replace(/\\"/g, '"');
    fields[line.slice(0, at).trim()] = value;
  }
  return { fields, body: match[2] };
}

const exists = async (p) => stat(p).then(() => true, () => false);

/** Plain text of a Markdown body, for counting words. */
const plain = (md) =>
  md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*|`_-]/g, ' ');

/** Breaks a title into lines of at most `max` characters, on spaces. */
function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Draws a share card: the title on the brand's dark brown, the post's photograph beside it. */
async function drawCard(post, out = path.join(OG_DIR, `${post.slug}.jpg`)) {
  const W = 1200;
  const H = 630;
  const PANEL = 640;
  const source = path.join(ROOT, 'public', post.image);
  const meta = await sharp(source).metadata();
  const portrait = (meta.width ?? 1) < (meta.height ?? 1);
  // Photographs fill their half; a tall packshot stands on turmeric instead of being cropped.
  const picture = portrait
    ? await sharp(source).resize({ width: W - PANEL - 80, height: H - 80, fit: 'contain', background: '#FBC24B' }).toBuffer()
    : await sharp(source).resize({ width: W - PANEL, height: H, fit: 'cover' }).toBuffer();

  // About 0.55em per character in a bold sans: 18 characters fill the 512px text column at
  // 48px. Long titles drop a size rather than run into the photograph.
  let size = 48;
  let lines = wrap(post.title, 18);
  if (lines.length > 4) {
    size = 40;
    lines = wrap(post.title, 22);
  }
  const lineHeight = Math.round(size * 1.12);
  const top = 190;
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="${PANEL}" height="${H}" fill="#3A1B12"/>
  <rect x="64" y="96" width="56" height="8" rx="4" fill="#FBC24B"/>
  <text x="64" y="150" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" fill="#FBC24B">${xml(post.category.toUpperCase())}</text>
  ${lines
    .map((l, i) => `<text x="64" y="${top + size + i * lineHeight}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="${size}" font-weight="700" fill="#FFFDF8">${xml(l)}</text>`)
    .join('\n  ')}
  <text x="64" y="${H - 64}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="24" fill="#F0E2C8">Vagdevi Foods · Rice notes from Miryalaguda</text>
</svg>`;

  await sharp({ create: { width: W, height: H, channels: 3, background: portrait ? '#FBC24B' : '#3A1B12' } })
    .composite([
      { input: picture, left: portrait ? PANEL + 40 : PANEL, top: portrait ? 40 : 0 },
      { input: Buffer.from(svg), left: 0, top: 0 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
}

const files = (await readdir(POSTS_DIR)).filter((f) => f.endsWith('.md')).sort();
const posts = [];

for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail(file, 'file name must be lower-case words joined by hyphens');
  const parsed = parse(file, await readFile(path.join(POSTS_DIR, file), 'utf8'));
  if (!parsed) continue;
  const { fields: f, body } = parsed;

  for (const key of REQUIRED) if (!f[key]) fail(file, `missing "${key}"`);
  if (f.title && f.title.length > TITLE_MAX) fail(file, `title is ${f.title.length} characters; keep it to ${TITLE_MAX}`);
  if (f.description && (f.description.length < DESCRIPTION_RANGE[0] || f.description.length > DESCRIPTION_RANGE[1]))
    fail(file, `description is ${f.description.length} characters; keep it between ${DESCRIPTION_RANGE.join(' and ')}`);
  if (f.category && !CATEGORIES.includes(f.category)) fail(file, `category "${f.category}" is not one of: ${CATEGORIES.join(', ')}`);
  if (f.image && !(await exists(path.join(ROOT, 'public', f.image)))) fail(file, `image not found: public/${f.image}`);
  if (/^#\s/m.test(body)) fail(file, 'the body must not have its own "# " heading; the title is the page heading');

  const words = plain(body).split(/\s+/).filter(Boolean).length;
  posts.push({
    slug,
    title: f.title,
    description: f.description,
    category: f.category,
    image: f.image,
    imageAlt: f.imageAlt,
    summary: f.summary,
    related: (f.related ?? '').split(',').map((s) => s.trim()).filter(Boolean),
    published: f.published ?? FIRST_PUBLISHED,
    updated: f.updated ?? f.published ?? FIRST_PUBLISHED,
    words,
    minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
  });
}

const slugs = new Set(posts.map((p) => p.slug));
for (const p of posts) {
  for (const r of p.related) if (!slugs.has(r)) fail(`${p.slug}.md`, `related post "${r}" does not exist`);
  if (p.related.includes(p.slug)) fail(`${p.slug}.md`, 'a post cannot be related to itself');
}

if (errors.length) {
  console.error(`Blog: ${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}

// Newest first; posts published the same day keep the order of the categories, then A–Z.
posts.sort(
  (a, b) =>
    b.published.localeCompare(a.published) ||
    CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) ||
    a.title.localeCompare(b.title),
);

await mkdir(OG_DIR, { recursive: true });
let drawn = 0;
for (const post of posts) {
  if (await exists(path.join(OG_DIR, `${post.slug}.jpg`))) continue;
  await drawCard(post);
  drawn++;
}

// The blog index's own card.
const INDEX_CARD = path.join(ROOT, 'public', 'og', 'blog.jpg');
if (!(await exists(INDEX_CARD))) {
  await drawCard({ title: 'Rice notes from the mill', category: 'The Vagdevi blog', image: 'images/shoot/hands.webp' }, INDEX_CARD);
  drawn++;
}

await writeFile(
  OUT,
  `// GENERATED FILE — do not edit by hand.
// Run \`npm run blog\` (or any \`npm run build\`) to regenerate from content/blog/posts/*.md.
// See scripts/generate-blog-index.mjs.

export interface BlogPostMeta {
  /** The file name, and the last part of the URL: /blog/<slug>. */
  slug: string;
  title: string;
  /** The meta description: what the post answers, 110–165 characters. */
  description: string;
  category: string;
  /** A photograph under public/, shown at the top of the post and on its card. */
  image: string;
  imageAlt: string;
  /** The short, direct answer shown first on the page, and quoted by AI search. */
  summary: string;
  related: readonly string[];
  /** ISO dates. */
  published: string;
  updated: string;
  words: number;
  minutes: number;
}

export const BLOG_CATEGORIES = ${JSON.stringify(CATEGORIES)} as const;

/** Every post, newest first. */
export const BLOG_POSTS: readonly BlogPostMeta[] = ${JSON.stringify(posts, null, 2)};
`,
  'utf8',
);

console.log(`Blog: ${posts.length} posts indexed in ${path.relative(ROOT, OUT)}${drawn ? `, ${drawn} share card(s) drawn` : ''}.`);
