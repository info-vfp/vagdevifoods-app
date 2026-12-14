import React, { useState } from 'react';
import SEO from '../components/SEO';
import BlogCard from '../components/BlogCard';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { WRAP } from '../components/Warm';
import { WHATSAPP_HELLO_LINK } from '../constants';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../content/blog/posts';
import { BLOG_TRANSLATIONS } from '../content/blog/blogTranslations';
import { blogSchema } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const CARD_SIZES = '(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw';

/**
 * Every post, newest first, with a filter by section. The filter only hides cards in the
 * browser: the pre-rendered page lists every post, so crawlers and readers without
 * JavaScript see them all.
 */
const BlogIndexPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = BLOG_TRANSLATIONS[lang];
  const [category, setCategory] = useState<string | null>(null);
  const shown = category ? BLOG_POSTS.filter((p) => p.category === category) : BLOG_POSTS;

  const chip = (active: boolean) =>
    `min-h-[44px] px-4 rounded-full text-[16px] font-semibold transition-colors ${
      active ? 'bg-brand-dark text-white' : 'bg-white text-brand-dark hover:bg-haldi-soft'
    }`;

  return (
    <>
      <SEO schema={[blogSchema(BLOG_POSTS)]} />
      <section className="bg-haldi-soft pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className={WRAP}>
          <h1 className="font-head font-semibold text-[42px] sm:text-[60px] lg:text-[72px] leading-[1.04] text-brand-dark mb-5 max-w-[16ch]">
            {t.indexTitle}
          </h1>
          <p className="text-[19px] sm:text-[22px] leading-relaxed text-text-body max-w-[60ch] mb-8">{t.indexSub}</p>
          <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2.5">
            <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)} className={chip(category === null)}>
              {t.all} <span className="opacity-70">({BLOG_POSTS.length})</span>
            </button>
            {BLOG_CATEGORIES.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={chip(category === c)}>
                {t.categories[c] ?? c} <span className="opacity-70">({BLOG_POSTS.filter((p) => p.category === c).length})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={`${WRAP} grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7`}>
          {shown.map((post) => (
            <BlogCard key={post.slug} post={post} t={t} sizes={CARD_SIZES} />
          ))}
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className={WRAP}>
          <div className="bg-brand-dark text-white rounded-[32px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <h2 className="font-head font-semibold text-[30px] sm:text-[38px] leading-tight mb-2">{t.askTitle}</h2>
              <p className="text-[18px] leading-relaxed text-white/85">{t.askSub}</p>
            </div>
            <a
              href={wa(WHATSAPP_HELLO_LINK)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-whatsapp hover:bg-[#076B34] text-white min-h-[52px] px-7 rounded-full text-[18px] font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" /> {t.askCta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogIndexPage;
