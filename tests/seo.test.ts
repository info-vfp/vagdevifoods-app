import { describe, expect, it } from 'vitest';
import { ROUTES, getRouteMeta } from '../content/seo';
import { BLOG_POSTS } from '../content/blog/postIndex';
import { blogPostingSchema, breadcrumbSchema, webPageSchema } from '../content/structuredData';
import { buildWhatsAppLink } from '../constants';

describe('route registry', () => {
  it('has one entry per path', () => {
    const paths = ROUTES.map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('keeps titles and descriptions inside what search results show', () => {
    for (const r of ROUTES) {
      expect(r.title.length, r.path).toBeLessThanOrEqual(65);
      expect(r.description.length, r.path).toBeGreaterThanOrEqual(110);
      expect(r.description.length, r.path).toBeLessThanOrEqual(165);
    }
  });

  it('lists the blog before its posts, and every post', () => {
    const blogAt = ROUTES.findIndex((r) => r.path === '/blog');
    expect(blogAt).toBeGreaterThan(-1);
    for (const p of BLOG_POSTS) {
      const at = ROUTES.findIndex((r) => r.path === `/blog/${p.slug}`);
      expect(at, p.slug).toBeGreaterThan(blogAt);
    }
  });
});

describe('structured data', () => {
  const post = BLOG_POSTS[0];
  const path = `/blog/${post.slug}`;

  it('puts a post under Home and Blog in its breadcrumb', () => {
    const names = breadcrumbSchema(path).itemListElement.map((i) => i.name);
    expect(names).toEqual(['Home', 'Blog', getRouteMeta(path)!.label]);
  });

  it('describes a post as a BlogPosting tied to its page', () => {
    const node = blogPostingSchema(post);
    expect(node['@type']).toBe('BlogPosting');
    expect(node.mainEntityOfPage['@id']).toBe(webPageSchema(path)!['@id']);
    expect(node.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('buildWhatsAppLink', () => {
  it('encodes the message for wa.me', () => {
    const link = buildWhatsAppLink('Hello & "rice"?');
    expect(link.startsWith('https://wa.me/')).toBe(true);
    expect(decodeURIComponent(link.split('text=')[1])).toBe('Hello & "rice"?');
  });
});
