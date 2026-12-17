import React from 'react';
import { Link } from 'react-router';
import BlogCard from './BlogCard';
import { H2, LEAD, LINK, WRAP } from './Warm';
import { getPost, type BlogPostMeta } from '../content/blog/posts';
import { BLOG_TRANSLATIONS } from '../content/blog/blogTranslations';
import { useLanguage } from '../context/LanguageContext';

/** The three posts that answer what most visitors arrive asking. */
const PICKS = ['sona-masoori-vs-jsr-vs-hmt', 'rice-quantity-per-person-for-functions', 'bulk-rice-buying-guide'];

/** Three posts and a way into the blog, for the foot of the home page. */
const BlogTeaser: React.FC = () => {
  const { lang } = useLanguage();
  const t = BLOG_TRANSLATIONS[lang];
  const posts = PICKS.map(getPost).filter((p): p is BlogPostMeta => Boolean(p));
  return (
    <section aria-labelledby="blog-teaser" className="py-16 sm:py-28">
      <div className={WRAP}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="max-w-[720px]">
            <h2 id="blog-teaser" className={`${H2} mb-4`}>{t.homeTitle}</h2>
            <p className={LEAD}>{t.homeSub}</p>
          </div>
          <Link to="/blog" className={LINK}>{t.homeAll}</Link>
        </div>
        {/* On a phone the three cards sit in one row that scrolls sideways, so the list is one
            card tall. The row scrolls, so it takes keyboard focus (WCAG 2.1.1). */}
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <ul tabIndex={0} aria-label={t.homeTitle}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-jaju flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 scroll-ps-5 sm:mx-0 sm:px-0 pb-2"
        >
          {posts.map((p) => (
            <li key={p.slug} className="snap-start flex-shrink-0 w-[80vw] sm:w-auto grid">
              <BlogCard post={p} t={t} headingLevel="h3" sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 80vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BlogTeaser;
