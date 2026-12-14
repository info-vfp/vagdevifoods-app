import React, { useEffect, useState } from 'react';
import Arrow from '../components/Arrow';
import { Link } from 'react-router';
import SEO from '../components/SEO';
import Img from '../components/Img';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { BrandTiles, NeedPaths, RiceCards, TrustList } from '../components/OrderBlocks';
import FaqSection from '../components/FaqSection';
import BlogTeaser from '../components/BlogTeaser';
import { BTN_CHAT, BTN_QUIET, H2, LEAD, LINK, Muggu, Wall, WRAP } from '../components/Warm';
import { WHATSAPP_MILL_VISIT_LINK, GOOGLE_MAPS_SHARE_URL, buildRateLink } from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { ORDER_TRANSLATIONS } from '../content/orderTranslations';
import { faqSchema } from '../content/structuredData';
import { FAQ_ITEMS } from '../content/faq';
import { useLanguage, type LangCode } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const S = 'images/shoot/';

/** What the man in the hero photograph is calling out, in each language in turn. */
const GREETINGS: { lang: LangCode; text: string }[] = (['te', 'hi', 'ta', 'kn', 'ur', 'en'] as LangCode[]).map((lang) => ({
  lang, text: MAIN_TRANSLATIONS[lang].heroTitle,
}));

const Greeting: React.FC = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setI((n) => (n + 1) % GREETINGS.length), 2600);
    return () => window.clearInterval(timer);
  }, []);
  const g = GREETINGS[i];

  return (
    <div aria-hidden="true" key={g.lang} lang={g.lang} className="vf-say absolute z-[2] top-[6%] start-0 sm:-start-14 bg-white rounded-[26px] rounded-ee-md rtl:rounded-ee-[26px] rtl:rounded-es-md px-6 pt-3.5 pb-3 shadow-[0_16px_34px_-14px_rgba(58,27,18,0.5)] font-head font-semibold text-[24px] sm:text-[30px] leading-snug text-jaju whitespace-nowrap">
      <span dir="auto">{g.text}</span>
    </div>
  );
};

const STORY = [
  { src: 'truck_gate', t: 'It comes in by the truckload', d: 'Farmers from the villages around us bring their paddy straight to our gate.', pos: '70% center' },
  { src: 'sample', t: 'We look before we buy', d: 'A scoop from every load is checked, right there by the truck.', pos: '45% center' },
  { src: 'talk', t: 'Hands in the grain', d: 'Machines do the milling. People still feel the paddy between their fingers.', pos: '65% center' },
  { src: 'belt', t: 'Milled until it shines', d: 'Dried, hulled, polished and sorted, all under one roof.', pos: '40% center' },
  { src: 'range', t: 'And off it goes', d: 'Packed, stitched and sent to kitchens in seven states.', pos: 'center' },
];


const HomePage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];
  const o = ORDER_TRANSLATIONS[lang];

  return (
    <div className="overflow-x-clip">
      <SEO schema={[faqSchema(FAQ_ITEMS, '/')]} />

      {/* The hello. The mill's front wall runs along the bottom, with him sitting on it. */}
      <section className="relative bg-haldi overflow-hidden">
        <div className={`${WRAP} relative grid lg:grid-cols-[1.15fr_.85fr] gap-x-10 gap-y-14 items-center pt-10 sm:pt-14 lg:min-h-[calc(100dvh-170px)]`}>
          {/* What we sell and how to order, first. A shopkeeper on a phone should not have to
              scroll to learn which rice, in what bags, and where to ask. Prices are not listed:
              rates change every few days, so the main button asks for today's rate. */}
          <div className="relative z-[1] lg:pb-16">
            <p className="text-[16px] sm:text-[18px] font-semibold text-brand-dark mb-3">{o.kicker}</p>
            <h1 className="font-head font-semibold text-brand-dark text-[38px] sm:text-[58px] xl:text-[68px] leading-[1.06] [text-wrap:balance]">{o.title}</h1>
            <p className="text-[19px] sm:text-[22px] leading-relaxed text-brand-dark max-w-[40ch] mt-5 mb-6">{o.sub}</p>
            <ul className="flex flex-wrap gap-2 mb-7">
              {o.facts.map((f) => (
                <li key={f} className="px-3.5 py-1.5 rounded-full bg-white/70 text-[15px] font-semibold text-brand-dark">{f}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={wa(buildRateLink('JSR / HMT / RNR'))} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}>
                <WhatsAppIcon className="w-5 h-5" />{o.rateCta}
              </a>
              <Link to="/products" className={BTN_QUIET}>{t.ctaFind}</Link>
            </div>
          </div>

          <div className="relative self-end mx-auto w-[min(260px,66vw)] sm:w-[min(400px,82vw)]">
            <Muggu className="absolute top-[52%] lg:top-[36%] start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 w-[560px] lg:w-[860px] max-w-none text-white" />
            <Greeting />
            <div className="relative rounded-t-full overflow-hidden border-[10px] border-b-0 border-white aspect-[4/5]">
              <Img
                src={`${S}wave.webp`}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 640px) 400px, 66vw"
                alt="A man in a pink shirt and orange turban waving hello from the mill floor"
                className="vf-settle w-full h-full object-cover object-[center_62%]"
              />
            </div>
          </div>
        </div>
        <Wall className="relative h-[84px] sm:h-[104px]" />
      </section>

      {/* The three rices, each with "ask today's rate" */}
      <section className="py-12 sm:py-20">
        <div className={WRAP}>
          <h2 className={`${H2} mb-3`}>{o.riceTitle}</h2>
          <p className={`${LEAD} mb-7 max-w-[60ch]`}>{o.riceSub}</p>
          <RiceCards />
        </div>
      </section>

      {/* A way in for each kind of visitor */}
      <section className="bg-brand-cream py-12 sm:py-20">
        <div className={WRAP}>
          <h2 className={`${H2} mb-7`}>{o.needTitle}</h2>
          <NeedPaths />
        </div>
      </section>

      {/* The bags */}
      <section className="py-12 sm:py-20">
        <div className={WRAP}>
          <h2 className={`${H2} mb-7`}>{o.brandsTitle}</h2>
          <BrandTiles />
        </div>
      </section>

      {/* Why trust the mill, then the walk from field to plate */}
      <section className="bg-haldi-soft pt-12 sm:pt-20 pb-12 sm:pb-20">
        <div className={WRAP}>
          <h2 className={`${H2} mb-6`}>{o.trustTitle}</h2>
          <TrustList />
          <h3 className="font-head font-semibold text-[26px] sm:text-[32px] leading-tight text-brand-dark mt-12 mb-2">{t.storyTitle}</h3>
          <p className="text-[18px] leading-relaxed text-text-body max-w-[60ch] mb-6">{t.storySub}</p>
        </div>
        {/* scroll-ps matches the padding: without it, snapping scrolls the padding out of view.
            The list scrolls sideways, so it must take keyboard focus to be scrolled without a
            mouse (WCAG 2.1.1; axe's scrollable-region-focusable). */}
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <ol tabIndex={0} aria-label={t.storyTitle} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-jaju flex xl:grid xl:grid-cols-5 xl:max-w-[1240px] xl:mx-auto gap-5 sm:gap-6 overflow-x-auto xl:overflow-visible no-scrollbar snap-x snap-mandatory px-5 sm:px-8 scroll-ps-5 sm:scroll-ps-8 pb-2">
          {STORY.map((s, i) => (
            <li key={s.src} className={`snap-start flex-shrink-0 w-[62vw] sm:w-[300px] xl:w-auto ${i % 2 ? 'xl:mt-12' : ''}`}>
              <div className="rounded-[28px] overflow-hidden aspect-[3/4] mb-5">
                <Img src={`${S}${s.src}.webp`} alt="" sizes="(min-width: 640px) 450px, 110vw" className="w-full h-full object-cover" style={{ objectPosition: s.pos }} />
              </div>
              <h3 className="font-head font-semibold text-[24px] leading-tight text-brand-dark mb-1.5">{s.t}</h3>
              <p className="text-[18px] leading-relaxed text-text-body">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className={`${WRAP} mt-9`}>
          <Link to="/mill" className={LINK}>{t.seeMill} <Arrow /></Link>
        </div>
        <div className={`${WRAP} mt-7`}>
          <Link to="/mill" className={LINK}>{o.seeMill} <Arrow /></Link>
        </div>
      </section>

      <BlogTeaser />

      <FaqSection items={FAQ_ITEMS} title={t.faqTitle} />

      {/* The invitation */}
      <section className="pb-12 sm:pb-24">
        <div className={WRAP}>
          <div className="bg-haldi rounded-[36px] overflow-hidden grid lg:grid-cols-2 items-stretch">
            <div className="min-h-[200px] sm:min-h-[280px] lg:min-h-[480px] overflow-hidden">
              <Img src={`${S}hut.webp`} sizes="(min-width: 1024px) 620px, 95vw" alt="Four of the team laughing outside the yellow weighbridge room, by the red painted wall" className="w-full h-full object-cover object-[60%_center]" />
            </div>
            <div className="relative p-8 sm:p-14 flex flex-col justify-center overflow-hidden">
              <Muggu className="absolute -bottom-40 -end-40 w-[460px] text-white/70" />
              <h2 className={`relative ${H2} mb-4`}>{t.visitTitle}</h2>
              <p className={`relative ${LEAD} !text-brand-dark mb-8`}>{t.visitSub}</p>
              <div className="relative flex flex-wrap gap-3">
                <a href={wa(WHATSAPP_MILL_VISIT_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.visitCta}</a>
                <a href={GOOGLE_MAPS_SHARE_URL} target="_blank" rel="noopener noreferrer" className={BTN_QUIET}>Get directions</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
