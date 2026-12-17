import React, { useEffect, useState } from 'react';
import Arrow from '../components/Arrow';
import { Link } from 'react-router';
import SEO from '../components/SEO';
import Img from '../components/Img';
import ScrollReveal from '../components/ScrollReveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import BrandDoors from '../components/BrandDoors';
import FaqSection from '../components/FaqSection';
import BlogTeaser from '../components/BlogTeaser';
import { BTN_CHAT, BTN_MAIN, BTN_QUIET, H2, LEAD, LINK, Muggu, Print, Wall, WRAP } from '../components/Warm';
import {
  WHATSAPP_FIND_SHOP_LINK, WHATSAPP_HELLO_LINK, WHATSAPP_MILL_VISIT_LINK, GOOGLE_MAPS_SHARE_URL,
  WHATSAPP_STOCKIST_LINK,
} from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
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

const DOORS = [
  { src: 'range', t: 'I cook at home', d: 'Tell us your town and we’ll find you a shop that keeps our rice.', cta: 'Find a shop near me', href: WHATSAPP_FIND_SHOP_LINK },
  { src: 'arrival', t: 'I run a shop', d: 'Stock Surya and Festival. People come back for a bag they know.', cta: 'Stock our rice', href: WHATSAPP_STOCKIST_LINK },
  { src: 'warehouse', t: 'I buy in bulk', d: 'By the truck or by the container, in our bags or in yours.', cta: 'See bulk and exports', to: '/business' },
  { src: 'hands', t: 'I grow paddy', d: 'Bring it to our gate. We weigh, test and pay on the same visit.', cta: 'Sell us your paddy', to: '/contact' },
];

const HomePage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  return (
    <div className="overflow-x-clip">
      <SEO schema={[faqSchema(FAQ_ITEMS, '/')]} />

      {/* The hello. The mill's front wall runs along the bottom, with him sitting on it. */}
      <section className="relative bg-haldi overflow-hidden">
        <div className={`${WRAP} relative grid lg:grid-cols-[1.15fr_.85fr] gap-x-10 gap-y-14 items-center pt-10 sm:pt-14 lg:min-h-[calc(100dvh-170px)]`}>
          <div className="relative z-[1] lg:pb-16">
            <h1 className="font-head font-semibold text-brand-dark">
              <span className="block text-[18px] sm:text-[20px] leading-snug mb-2">Vagdevi Foods, Miryalaguda</span>
              <span className="block text-[60px] sm:text-[96px] xl:text-[116px] leading-[.95] [text-wrap:balance]">{t.heroTitle}</span>
            </h1>
            <p className="text-[20px] sm:text-[24px] leading-relaxed text-brand-dark max-w-[34ch] mt-7 mb-9">{t.heroSub}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products" className={BTN_MAIN}>{t.ctaFind}</Link>
              <a href={wa(WHATSAPP_HELLO_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_QUIET}>
                <WhatsAppIcon className="w-5 h-5" />{t.ctaWhatsapp}
              </a>
            </div>
          </div>

          <div className="relative self-end mx-auto w-[min(400px,82vw)]">
            <Muggu className="absolute top-[52%] lg:top-[36%] start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 w-[560px] lg:w-[860px] max-w-none text-white" />
            <Greeting />
            <div className="relative rounded-t-full overflow-hidden border-[10px] border-b-0 border-white aspect-[4/5]">
              <Img
                src={`${S}wave.webp`}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 400px, 82vw"
                alt="A man in a pink shirt and orange turban waving hello from the mill floor"
                className="vf-settle w-full h-full object-cover object-[center_62%]"
              />
            </div>
          </div>
        </div>
        <Wall className="relative h-[84px] sm:h-[104px]" />
      </section>

      {/* Field to plate */}
      <section className="py-16 sm:py-28">
        <div className={WRAP}>
          <ScrollReveal width="100%">
            <div className="max-w-[720px] mb-10 sm:mb-14">
              <h2 className={`${H2} mb-4`}>{t.storyTitle}</h2>
              <p className={LEAD}>{t.storySub}</p>
            </div>
          </ScrollReveal>
        </div>
        {/* scroll-ps matches the padding: without it, snapping scrolls the padding out of view.
            The list scrolls sideways, so it must take keyboard focus to be scrolled without a
            mouse (WCAG 2.1.1; axe's scrollable-region-focusable). */}
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <ol tabIndex={0} aria-label={t.storyTitle} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-jaju flex xl:grid xl:grid-cols-5 xl:max-w-[1240px] xl:mx-auto gap-5 sm:gap-6 overflow-x-auto xl:overflow-visible no-scrollbar snap-x snap-mandatory px-5 sm:px-8 scroll-ps-5 sm:scroll-ps-8 pb-2">
          {STORY.map((s, i) => (
            <li key={s.src} className={`snap-start flex-shrink-0 w-[74vw] sm:w-[300px] xl:w-auto ${i % 2 ? 'xl:mt-12' : ''}`}>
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
      </section>

      {/* The people, as a page from a family album */}
      <section className="bg-haldi-soft py-16 sm:py-28">
        <div className={WRAP}>
          <div className="max-w-[720px] mx-auto text-center mb-12 sm:mb-16">
            <h2 className={`${H2} mb-4`}>{t.peopleTitle}</h2>
            <p className={LEAD}>{t.peopleSub}</p>
          </div>
          {/* On a phone the album keeps three prints: the crew and the two beside it. */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
            <Print className="col-span-2 lg:col-span-7" src={`${S}crew.webp`} alt="The mill crew around a heap of paddy, one of them waving" caption="The paddy crew. Yes, he’s waving at you." tilt={-1.2} sizes="(min-width: 1024px) 720px, 95vw" ratio="aspect-[3/2]" />
            <Print className="lg:col-span-5 lg:-ms-6 lg:mt-16" src={`${S}elder.webp`} sizes="(min-width: 1024px) 560px, 48vw" alt="A man in a red turban sitting among jute sacks" caption="A quiet minute among the sacks" tilt={2} pos="30% center" />
            <Print className="lg:col-span-4" src={`${S}guard.webp`} sizes="(min-width: 1024px) 400px, 48vw" alt="The security guard smiling beside the mill’s signboard" caption="The first face at our gate" tilt={1.6} pos="85% center" />
            <Print className="hidden sm:block lg:col-span-4 lg:-mt-10" src={`${S}friends.webp`} sizes="(min-width: 1024px) 400px, 48vw" alt="Four young men in Vagdevi T-shirts giving a thumbs up" caption="Some of the gang" tilt={-2} />
            <Print className="hidden sm:block lg:col-span-4" src={`${S}pair.webp`} sizes="(min-width: 1024px) 400px, 48vw" alt="Two mill workers smiling beside a heap of paddy" caption="Partners in paddy" tilt={1} pos="72% center" />
          </div>
        </div>
      </section>

      {/* The three bags */}
      <section className="py-16 sm:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} text-center mb-8`}>{t.brandsTitle}</h2>
          <BrandDoors />
        </div>
      </section>

      {/* A way in for each kind of visitor */}
      <section className="bg-brand-cream py-16 sm:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} mb-8 sm:mb-10`}>{t.doorsTitle}</h2>
          {/* Two by two on a phone, so all four ways in show at once. */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {DOORS.map((d) => {
              const inner = (
                <>
                  <span className="block aspect-[4/3] overflow-hidden rounded-t-[22px] sm:rounded-t-[28px]">
                    <Img src={`${S}${d.src}.webp`} alt="" sizes="(min-width: 1024px) 300px, 48vw" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                  <span className="flex flex-col flex-1 p-4 sm:p-6">
                    <span className="font-head font-semibold text-[20px] sm:text-[25px] leading-tight text-brand-dark mb-2">{d.t}</span>
                    <span className="text-[15px] leading-snug sm:text-[18px] sm:leading-relaxed text-text-body mb-4 sm:mb-5">{d.d}</span>
                    <span className="mt-auto text-[15px] sm:text-[17px] font-semibold text-jaju">{d.cta} <Arrow /></span>
                  </span>
                </>
              );
              const cls = 'group bg-white rounded-[22px] sm:rounded-[28px] flex flex-col h-full shadow-[0_14px_34px_-22px_rgba(58,27,18,0.5)] hover:shadow-[0_24px_44px_-20px_rgba(58,27,18,0.5)] transition-shadow duration-300';
              return d.to
                ? <Link key={d.t} to={d.to} className={cls}>{inner}</Link>
                : <a key={d.t} href={wa(d.href ?? '')} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>;
            })}
          </div>
        </div>
      </section>

      <BlogTeaser />

      <FaqSection items={FAQ_ITEMS} title={t.faqTitle} />

      {/* The invitation */}
      <section className="pb-16 sm:pb-28">
        <div className={WRAP}>
          <div className="bg-haldi rounded-[36px] overflow-hidden grid lg:grid-cols-2 items-stretch">
            <div className="min-h-[280px] lg:min-h-[480px] overflow-hidden">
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
