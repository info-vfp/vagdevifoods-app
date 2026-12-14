import React from 'react';
import { Link } from 'react-router-dom';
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {posts.map((p) => (
            <BlogCard key={p.slug} post={p} t={t} headingLevel="h3" sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogTeaser;
