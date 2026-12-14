import React, { useMemo } from 'react';
import { Link } from 'react-router';
import SEO from '../components/SEO';
import Img from '../components/Img';
import Markdown from '../components/Markdown';
import BlogCard from '../components/BlogCard';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { WRAP } from '../components/Warm';
import { buildWhatsAppLink } from '../constants';
import { getPost, isBagPicture, relatedPosts } from '../content/blog/posts';
import { extractFaq, extractToc, parseMarkdown } from '../content/blog/markdown';
import { BLOG_TRANSLATIONS } from '../content/blog/blogTranslations';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { blogPostingSchema, faqSchema } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** '2026-12-14' -> '14 December 2026', spelled out the same on the server and in every browser. */
const longDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/**
 * One blog post. The body arrives as Markdown (see App.tsx, which loads it with the page so
 * the pre-rendered HTML and the hydrated page match) and is laid out as: the short answer
 * first, for readers and for AI search alike, then the contents, the post, a way to ask the
 * mill directly, and further reading.
 */
const BlogPostPage: React.FC<{ slug: string; body: string }> = ({ slug, body }) => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = BLOG_TRANSLATIONS[lang];
  const post = getPost(slug)!;
  const blocks = useMemo(() => parseMarkdown(body), [body]);
  const toc = useMemo(() => extractToc(blocks), [blocks]);
  const faq = useMemo(() => extractFaq(blocks), [blocks]);
  const related = relatedPosts(post);
  const tall = isBagPicture(post.image);
  const ask = buildWhatsAppLink(`Hello, I read "${post.title}" on your website and have a question: `);

  return (
    <>
      <SEO
        schema={[blogPostingSchema(post), faq.length ? faqSchema(faq, `/blog/${slug}`) : null]}
        article={{ published: post.published, modified: post.updated, section: post.category }}
      />

      <article>
        <header className="bg-haldi-soft pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className={`${WRAP} max-w-[860px]`}>
            <nav aria-label="Breadcrumb" className="mb-6 text-[16px]">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-text-body">
                <li><Link to="/" className="inline-flex items-center min-h-[44px] min-w-[44px] justify-center underline underline-offset-4 decoration-haldi hover:decoration-jaju">Vagdevi Foods</Link></li>
                <li aria-hidden="true">›</li>
                <li><Link to="/blog" className="inline-flex items-center min-h-[44px] min-w-[44px] justify-center underline underline-offset-4 decoration-haldi hover:decoration-jaju">{MAIN_TRANSLATIONS[lang].navBlog}</Link></li>
              </ol>
            </nav>
            <p className="text-[15px] font-semibold uppercase tracking-[0.08em] text-jaju mb-3">{t.categories[post.category] ?? post.category}</p>
            <h1 lang="en" dir="ltr" className="font-head font-semibold text-[36px] sm:text-[52px] leading-[1.08] text-brand-dark mb-5">{post.title}</h1>
            <p className="text-[16px] text-text-body flex flex-wrap gap-x-3 gap-y-1">
              <span>{t.by}</span>
              <span aria-hidden="true">·</span>
              <span>{t.published} <time dateTime={post.published}>{longDate(post.published)}</time></span>
              {post.updated !== post.published && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{t.updated} <time dateTime={post.updated}>{longDate(post.updated)}</time></span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{t.minRead(post.minutes)}</span>
            </p>
          </div>
        </header>

        <div className={`${WRAP} max-w-[860px] -mt-1`}>
          <figure className={`rounded-[28px] overflow-hidden mt-8 ${tall ? 'bg-haldi-soft py-6 grid place-items-center' : ''}`}>
            <Img
              src={post.image}
              alt={post.imageAlt}
              loading="eager"
              fetchPriority="high"
              sizes={tall ? '300px' : '(min-width: 900px) 796px, 92vw'}
              className={tall ? 'h-[340px] w-auto drop-shadow-[0_16px_24px_rgba(58,27,18,0.3)]' : 'w-full aspect-[16/9] object-cover'}
            />
          </figure>

          {/* The answer first. Search engines and AI assistants quote this kind of passage. */}
          <section aria-labelledby="short-answer" className="mt-8 rounded-[24px] bg-white border-2 border-haldi p-6 sm:p-8">
            <h2 id="short-answer" className="font-head font-semibold text-[22px] text-jaju mb-2">{t.quickAnswer}</h2>
            <p lang="en" dir="ltr" className="text-[19px] sm:text-[20px] leading-relaxed text-brand-dark">{post.summary}</p>
          </section>

          {toc.length > 2 && (
            <nav aria-labelledby="contents" className="mt-8 rounded-[24px] bg-brand-cream p-6 sm:p-8">
              <h2 id="contents" className="font-head font-semibold text-[20px] text-brand-dark mb-3">{t.contents}</h2>
              <ol lang="en" dir="ltr" className="grid sm:grid-cols-2 gap-x-8 list-decimal ps-5 marker:text-jaju text-[17px]">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="inline-flex items-center min-h-[44px] underline underline-offset-4 decoration-haldi hover:decoration-jaju">{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div lang="en" dir="ltr" className="mt-6 text-[18px] sm:text-[19px] leading-[1.75] text-text-body">
            <Markdown blocks={blocks} />
          </div>

          <aside className="mt-12 bg-brand-dark text-white rounded-[28px] p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <div className="flex-1">
              <h2 className="font-head font-semibold text-[26px] sm:text-[30px] leading-tight mb-1.5">{t.askTitle}</h2>
              <p className="text-[17px] leading-relaxed text-white/85">{t.askSub}</p>
            </div>
            <a
              href={wa(ask)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-whatsapp hover:bg-[#076B34] text-white min-h-[52px] px-6 rounded-full text-[18px] font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" /> {t.askCta}
            </a>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="read-next" className="py-14 sm:py-20">
          <div className={WRAP}>
            <h2 id="read-next" className="font-head font-semibold text-[30px] sm:text-[40px] leading-tight text-brand-dark mb-8">{t.related}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} t={t} headingLevel="h3" sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw" />
              ))}
            </div>
            <Link to="/blog" className="inline-flex items-center gap-1.5 min-h-[44px] mt-8 text-[18px] font-semibold text-jaju underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-jaju">
              {t.back}
            </Link>
          </div>
        </section>
      )}
    </>
  );
};

export default BlogPostPage;
