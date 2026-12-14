import React from 'react';
import { Link } from 'react-router-dom';
import Img from './Img';
import { isBagPicture, type BlogPostMeta } from '../content/blog/posts';
import type { BlogTranslation } from '../content/blog/blogTranslations';

/**
 * A post as a card: picture, section, title, the short answer and reading time. The whole
 * card is clickable, but only the title is a link, so a screen reader hears one link with
 * the post's title rather than a paragraph of text.
 */
const BlogCard: React.FC<{ post: BlogPostMeta; t: BlogTranslation; sizes: string; headingLevel?: 'h2' | 'h3' }> = ({
  post, t, sizes, headingLevel = 'h2',
}) => {
  const Heading = headingLevel;
  const tall = isBagPicture(post.image);
  return (
    <article className="group relative flex flex-col bg-white rounded-[28px] overflow-hidden shadow-[0_18px_40px_-28px_rgba(58,27,18,0.45)] transition-transform duration-300 hover:-translate-y-1 focus-within:ring-4 focus-within:ring-haldi">
      <div className={`aspect-[16/10] overflow-hidden ${tall ? 'bg-haldi-soft grid place-items-center' : ''}`}>
        <Img
          src={post.image}
          alt=""
          // A bag stands about half as wide as the card; a photograph fills it.
          sizes={tall ? '(min-width: 1024px) 200px, (min-width: 640px) 25vw, 50vw' : sizes}
          className={tall ? 'h-[88%] w-auto drop-shadow-[0_12px_18px_rgba(58,27,18,0.3)]' : 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'}
        />
      </div>
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <p className="text-[15px] font-semibold uppercase tracking-[0.08em] text-jaju mb-2">{t.categories[post.category] ?? post.category}</p>
        <Heading lang="en" dir="ltr" className="font-head font-semibold text-[23px] sm:text-[25px] leading-tight text-brand-dark mb-3">
          <Link to={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {post.title}
          </Link>
        </Heading>
        <p lang="en" dir="ltr" className="text-[17px] leading-relaxed text-text-body line-clamp-3 mb-5">{post.summary}</p>
        <p className="mt-auto text-[15px] font-medium text-text-body">{t.minRead(post.minutes)}</p>
      </div>
    </article>
  );
};

export default BlogCard;
