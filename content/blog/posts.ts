import { BLOG_POSTS, type BlogPostMeta } from './postIndex';

/**
 * Each post's Markdown, as its own small chunk that loads only when that post is opened.
 * The list of posts (content/blog/postIndex.ts) is generated from the same files without
 * their bodies, so the blog index and the route table never download the prose.
 */
const BODIES = import.meta.glob<string>('./posts/*.md', { query: '?raw', import: 'default' });

const FRONT_MATTER = /^---\n[\s\S]*?\n---\n/;

export const getPost = (slug: string): BlogPostMeta | undefined => BLOG_POSTS.find((p) => p.slug === slug);

/** A post's Markdown body, without its front matter. */
export async function loadPostBody(slug: string): Promise<string> {
  const load = BODIES[`./posts/${slug}.md`];
  if (!load) throw new Error(`No blog post called "${slug}"`);
  return (await load()).replace(FRONT_MATTER, '');
}

/** The posts listed under a post as further reading, in the order the post lists them. */
export const relatedPosts = (post: BlogPostMeta) =>
  post.related.map(getPost).filter((p): p is BlogPostMeta => Boolean(p));

/**
 * Bag pictures (packshots and printed bag panels) are shown whole, standing on turmeric;
 * cropping them would cut the brand off. Photographs fill their frame.
 */
export const isBagPicture = (src: string) => /^images\/(products\/(?!varieties\/)|surya\/bag_)/.test(src);

export { BLOG_POSTS, BLOG_CATEGORIES } from './postIndex';
export type { BlogPostMeta } from './postIndex';
