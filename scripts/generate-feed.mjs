#!/usr/bin/env node
/**
 * Writes dist/blog/rss.xml, an RSS 2.0 feed of the blog.
 *
 * Feed readers, news aggregators and several AI search crawlers discover new posts through a
 * feed faster than through the sitemap. Every page advertises it with
 * <link rel="alternate" type="application/rss+xml"> (see index.html).
 *
 * Runs after the SSR build, which it reads the post list from.
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');
const { BLOG_POSTS, SITE_URL, SITE_NAME, ROUTES } = await import(pathToFileURL(SSR_ENTRY).href);

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** RFC 822 dates, as RSS requires. Posts are dated in India, so midnight IST. */
const rfc822 = (iso) => new Date(`${iso}T00:00:00+05:30`).toUTCString();

const blog = ROUTES.find((r) => r.path === '/blog');
const latest = BLOG_POSTS.reduce((a, p) => (p.updated > a ? p.updated : a), BLOG_POSTS[0]?.updated ?? '2026-12-14');

const items = BLOG_POSTS.map((p) => {
  const link = `${SITE_URL}/blog/${p.slug}`;
  return `    <item>
      <title>${xml(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${xml(p.summary)}</description>
      <category>${xml(p.category)}</category>
      <pubDate>${rfc822(p.published)}</pubDate>
      <enclosure url="${SITE_URL}/og/blog/${p.slug}.jpg" type="image/jpeg" length="0"/>
    </item>`;
}).join('\n');

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`Rice notes from the mill | ${SITE_NAME}`)}</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml"/>
    <description>${xml(blog?.description ?? '')}</description>
    <language>en-IN</language>
    <lastBuildDate>${rfc822(latest)}</lastBuildDate>
${items}
  </channel>
</rss>
`;

await writeFile(path.join(ROOT, 'dist', 'blog', 'rss.xml'), feed);
console.log(`blog/rss.xml written with ${BLOG_POSTS.length} posts.`);
