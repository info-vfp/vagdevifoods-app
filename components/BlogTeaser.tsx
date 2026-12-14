import React from 'react';
import { Link } from 'react-router';
import Img from './Img';
import { H2, LEAD, LINK, WRAP } from './Warm';
import { getPost, isBagPicture, type BlogPostMeta } from '../content/blog/posts';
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
    <section aria-labelledby="blog-teaser" className="py-12 sm:py-20">
      <div className={WRAP}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="max-w-[720px]">
            <h2 id="blog-teaser" className={`${H2} mb-4`}>{t.homeTitle}</h2>
            <p className={LEAD}>{t.homeSub}</p>
          </div>
          <Link to="/blog" className={LINK}>{t.homeAll}</Link>
        </div>
        {/* Compact rows rather than big cards: on a phone the three fit in about one screen. */}
        <ul className="grid lg:grid-cols-3 gap-3 sm:gap-4">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/blog/${p.slug}`}
                className="flex items-center gap-4 h-full bg-white rounded-[20px] p-3 pe-4 shadow-[0_10px_26px_-22px_rgba(58,27,18,0.55)] hover:bg-haldi-soft/60 transition-colors"
              >
                <span className={`w-[88px] h-[88px] flex-shrink-0 rounded-2xl overflow-hidden ${isBagPicture(p.image) ? 'bg-haldi-soft grid place-items-center' : ''}`}>
                  <Img src={p.image} alt="" sizes="88px" className={isBagPicture(p.image) ? 'h-[80px] w-auto' : 'w-full h-full object-cover'} />
                </span>
                <span className="min-w-0">
                  <span lang="en" dir="ltr" className="block font-head font-semibold text-[19px] leading-snug text-brand-dark">{p.title}</span>
                  <span className="block text-[15px] text-text-body mt-1">{t.minRead(p.minutes)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BlogTeaser;
