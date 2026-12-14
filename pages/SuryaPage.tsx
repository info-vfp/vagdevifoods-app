import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Arrow from '../components/Arrow';
import SEO from '../components/SEO';
import Img from '../components/Img';
import SuryaBag from '../components/SuryaBag';
import SuryaCooker from '../components/SuryaCooker';
import { Stage } from '../components/DwaarkaScenes';
import { Print, WRAP } from '../components/Warm';
import WhatsAppIcon from '../components/WhatsAppIcon';
import WhatsAppFAB from '../components/WhatsAppFAB';
import MobileActionBar from '../components/MobileActionBar';
import LanguageSwitcher from '../components/LanguageSwitcher';
import LanguageStrip from '../components/LanguageStrip';
import SkipLink from '../components/SkipLink';
import {
  buildWhatsAppLink, COMPANY_NAME, COMPANY_CONTACT_EMAIL, COMPANY_CONTACT_PHONE, COMPANY_TEL_HREF, GOOGLE_MAPS_SHARE_URL, SURYA_PRICES, inr,
} from '../constants';
import { SURYA_TRANSLATIONS } from '../content/suryaTranslations';
import { BAG_MARKS, COOK_METHODS, COOK_TIPS, SURYA_BUYERS, SURYA_COLOURS, SURYA_FAQ, SURYA_SKUS, type CookMethod } from '../content/suryaContent';
import { suryaProductSchemas, cookingHowToSchemas, faqSchema } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

type Pack = 'pink' | 'black';

const H2 = 'font-head font-bold text-[36px] sm:text-[52px] leading-[1.05] text-[#5E0A33]';
const LEAD = 'text-[19px] sm:text-[21px] leading-relaxed text-[#4A2A38]';
const BTN = 'inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full text-[17px] font-semibold transition-colors';
const BTN_CHAT = `${BTN} bg-brand-whatsapp text-white hover:bg-[#076B34]`;

const WA_DEALER_LINK = buildWhatsAppLink("Hello, I'd like to stock Vagdevi's Surya rice.\n• City: \n• Shop / business name: \n• Monthly volume: ");
const WA_ORDER_LINK = buildWhatsAppLink("Hello, I'd like to order Vagdevi's Surya rice.\n• Pink JSR or Black HMT: \n• Pack size (10 / 26 / 30 kg): \n• Delivery city: ");

/** Little line drawings for the bag's three cooking secrets. */
const TIP_ICONS = [
  <path key="rinse" d="M24 6c6 9 10 15 10 20a10 10 0 0 1-20 0c0-5 4-11 10-20z" />,
  <g key="rest"><circle cx="24" cy="27" r="14" /><path d="M24 19v8l6 4M20 7h8" /></g>,
  <path key="fork" d="M18 6v12a6 6 0 0 0 12 0V6M24 6v12M24 24v18" />,
];

/**
 * Surya: the everyday rice. Surya is the sun, and the sun on the bag rises behind it here.
 * Pink and gold like the bag; the bag itself can be turned over and read, and the pressure
 * cooker on it can be run.
 */
const SuryaPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = SURYA_TRANSLATIONS[lang];
  const [pack, setPack] = useState<Pack>('pink');
  const [method, setMethod] = useState<CookMethod['key']>('cooker');
  // The black pack is only fetched once the page has settled, or when someone asks for it,
  // so it never competes with the pink one for the first paint.
  const [blackReady, setBlackReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setBlackReady(true), 2500);
    return () => window.clearTimeout(id);
  }, []);

  const price = t.price.replace('{bag26}', inr(SURYA_PRICES.bag26)).replace('{perKg}', inr(SURYA_PRICES.perKg));

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF7E8] text-[#3A0A22] font-body">
      <SkipLink target="top" />
      <SEO schema={[...suryaProductSchemas(SURYA_SKUS), ...cookingHowToSchemas(COOK_METHODS), faqSchema(SURYA_FAQ, '/surya')]} />

      <header className="sticky top-0 z-[80] bg-[#FFF7E8]/90 backdrop-blur-sm">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-3">
          <Link to="/" aria-label="Back to Vagdevi Foods" className="lg:flex-1 inline-flex items-center gap-2.5 min-h-[44px] text-[16px] font-medium text-[#3A0A22] hover:text-[#C2185B]">
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span>
            <Img src="images/logos/vagdevi_mark.webp" alt="" loading="eager" className="h-6 w-auto" />
            <span className="hidden sm:inline">Vagdevi Foods</span>
          </Link>
          <Link to="/surya" className="flex items-center min-h-[44px]">
            <Img src="images/logos/surya_logo_sm.webp" alt="Vagdevi's Surya" loading="eager" sizes="96px" className="h-[50px] w-auto" />
          </Link>
          <div className="lg:flex-1 flex items-center justify-end gap-2.5 min-w-[72px]">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            <a href={wa(WA_DEALER_LINK)} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-2 bg-[#C2185B] hover:bg-[#9C1048] text-white px-5 min-h-[46px] rounded-full text-[16px] font-semibold transition-colors">
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      <LanguageStrip className="bg-[#FFF7E8]" chipClassName="text-[#3A0A22] hover:bg-[#FCE3EE]" activeChipClassName="bg-[#C2185B] text-white" />

      <main id="top" tabIndex={-1} className="flex-1 focus:outline-none overflow-x-clip">
        {/* Sunrise, on the bag's own damask */}
        <section className={`sr-damask sr-hero relative ${pack === 'black' ? 'is-black' : ''}`}>
          <div className={`${WRAP} relative grid lg:grid-cols-[1.05fr_.95fr] gap-2 lg:gap-10 items-center pt-2 sm:pt-8 lg:pt-12 pb-12 lg:min-h-[calc(100dvh-74px)]`}>
            <div className="relative z-[2] text-white">
              {/* The small line is part of the heading, so the page's h1 names what people search for. */}
              <h1>
                <span className="block font-body text-[17px] sm:text-[18px] font-medium text-[#FFE3A3] mb-4">
                  <span lang="en">Surya rice</span> · {t.badge}
                </span>
                <span className="block font-head font-bold text-[54px] sm:text-[78px] lg:text-[92px] leading-[0.98]">
                  {t.heroA}{' '}<br /><span className="text-[#FFC83D]">{t.heroB}</span>
                </span>
              </h1>
              <p className="text-[19px] sm:text-[22px] leading-relaxed max-w-[40ch] mt-5 mb-7">{t.heroSub}</p>

              <div role="radiogroup" aria-label={`${t.pink} / ${t.black}`} className="flex flex-wrap gap-2.5 mb-7">
                {(['pink', 'black'] as Pack[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={pack === key}
                    onClick={() => { setPack(key); setBlackReady(true); }}
                    className={`inline-flex items-center gap-2.5 min-h-[50px] ps-3 pe-5 rounded-full text-[17px] font-semibold border-2 transition-colors ${pack === key ? 'bg-white text-[#3A0A22] border-white' : 'bg-white/10 text-white border-white/40 hover:border-white'}`}
                  >
                    <span className="w-6 h-6 rounded-full border-2 border-white" style={{ background: key === 'pink' ? '#D6197B' : '#141414' }} />
                    {key === 'pink' ? t.pink : t.black} <span lang="en" className="opacity-80">{key === 'pink' ? 'JSR' : 'HMT'}</span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={wa(WA_ORDER_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.heroCta}</a>
                <p className="text-[17px] font-medium text-white">
                  <span className="block">{t.sizes}: <span dir="ltr">10 · 26 · 30 kg</span></span>
                  {price}
                </p>
              </div>
            </div>

            <div className="sr-stage relative order-first lg:order-none h-[300px] sm:h-[500px] lg:h-[640px]">
              <div className="sr-sun" aria-hidden="true"><div className="sr-rays" /></div>
              <div aria-hidden="true" className="sr-floor" />
              <Img
                src="images/products/surya/pack_pink_jsr.webp"
                alt="Surya Pink, JSR Lachkari Kolam rice"
                loading="eager"
                fetchPriority="high"
                aria-hidden={pack !== 'pink'}
                className={`sr-pack ${pack === 'pink' ? 'is-on' : ''}`}
              />
              {blackReady && (
                <Img
                  src="images/products/surya/pack_black_hmt.webp"
                  alt="Surya Black, HMT boiled rice"
                  aria-hidden={pack !== 'black'}
                  className={`sr-pack ${pack === 'black' ? 'is-on' : ''}`}
                />
              )}
            </div>
          </div>
          <div aria-hidden="true" className="sr-band" />
        </section>

        {/* Jump links: the page is long on a phone, so each part is one tap away. */}
        <nav aria-label={t.jump.label} className="bg-[#3A0A22] text-white">
          <ul className={`${WRAP} flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]`}>
            {([['packs', t.jump.packs], ['colours', t.jump.colours], ['bag', t.jump.bag], ['cook', t.jump.cook], ['buy', t.jump.buy], ['faq', t.jump.faq]] as const).map(([id, label]) => (
              <li key={id} className="flex-shrink-0">
                <a href={`#${id}`} className="inline-flex items-center min-h-[44px] px-4 rounded-full bg-white/10 hover:bg-white/20 text-[16px] font-semibold whitespace-nowrap">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Pink or black */}
        <section id="packs" className="scroll-mt-24 py-12 sm:py-24">
          <div className={WRAP}>
            <div className="text-center max-w-[720px] mx-auto mb-10 sm:mb-14">
              <h2 className={`${H2} mb-4`}>{t.pickTitle}</h2>
              <p className={LEAD}>{t.pickSub}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {SURYA_SKUS.map((s) => (
                <article key={s.key} className={`sr-card sr-card-${s.key} relative overflow-hidden rounded-[36px] p-7 sm:p-9 text-white flex flex-col`}>
                  <div className="relative flex items-center gap-5 sm:gap-7 mb-6">
                    <Img src={s.img} alt={`${s.name}, ${s.variety} rice`} className="w-[112px] sm:w-[150px] h-auto flex-shrink-0 drop-shadow-[0_18px_22px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:-rotate-3 hover:-translate-y-1.5" />
                    <div>
                      <p lang="en" className="text-[16px] font-semibold text-[#FFE3A3] mb-1">{s.tag}</p>
                      <h3 className="font-head font-bold text-[34px] sm:text-[40px] leading-[1.05]">{s.key === 'pink' ? t.pink : t.black}</h3>
                      <p lang="en" className="text-[19px] font-semibold">{s.variety}</p>
                    </div>
                  </div>
                  <p lang="en" className="relative text-[18px] sm:text-[19px] leading-relaxed mb-5">{s.pitch}</p>
                  <p className="relative text-[16px] font-semibold text-[#FFE3A3] mb-2">{t.goodWith}</p>
                  <ul className="relative flex flex-wrap gap-2 mb-6">
                    {s.dishes.map((d) => (
                      <li key={d} lang="en" className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-[16px]">{d}</li>
                    ))}
                  </ul>
                  <dl className="relative grid grid-cols-3 gap-3 border-t border-white/25 pt-5 mb-7">
                    {s.specs.map((sp) => (
                      <div key={sp.k}>
                        <dt lang="en" className="text-[15px] text-white/85">{sp.k}</dt>
                        <dd lang="en" className="text-[16px] sm:text-[17px] font-semibold leading-snug">{sp.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="relative mt-auto flex flex-wrap items-center justify-between gap-4">
                    <p className="leading-tight">
                      <span className="block font-head font-bold text-[28px]">{inr(SURYA_PRICES.bag26)} <span className="font-body font-medium text-[16px]">/ 26 {t.kg}</span></span>
                      <span className="block text-[16px] font-medium">{inr(SURYA_PRICES.bag30)} / 30 {t.kg}</span>
                    </p>
                    <a
                      href={wa(buildWhatsAppLink(`Hello, I'd like to order Surya ${s.short} (${s.variety}).\n• Pack size (10 / 26 / 30 kg): \n• Quantity: \n• Delivery city: `))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[52px] px-6 rounded-full bg-white text-[17px] font-semibold text-[#3A0A22] hover:bg-[#FFF3D6] transition-colors"
                    >
                      {t.orderOn} {s.key === 'pink' ? t.pink : t.black} <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Read the bag */}
        <section id="bag" className="scroll-mt-24 sr-damask-soft py-12 sm:py-24">
          <div className={WRAP}>
            <div className="max-w-[760px] mb-10 sm:mb-14">
              <h2 className={`${H2} mb-4`}>{t.bagTitle}</h2>
              <p className={LEAD}>{t.bagSub}</p>
            </div>
            <SuryaBag marks={BAG_MARKS} t={t} />
          </div>
        </section>

        {/* Cook it the way the bag says */}
        <section id="cook" className="scroll-mt-24 bg-[#FFFBF3] py-12 sm:py-24">
          <div className={WRAP}>
            <div className="max-w-[760px] mb-8 sm:mb-10">
              <h2 className={`${H2} mb-4`}>{t.cookTitle}</h2>
              <p className={LEAD}>{t.cookSub}</p>
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
              {COOK_METHODS.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  aria-pressed={method === m.key}
                  aria-controls={`cook-${m.key}`}
                  onClick={() => setMethod(m.key)}
                  className={`flex-shrink-0 min-h-[50px] px-5 rounded-full text-[17px] font-semibold border-2 transition-colors ${method === m.key ? 'bg-[#5E0A33] border-[#5E0A33] text-white' : 'border-[#5E0A33]/20 text-[#5E0A33] hover:border-[#5E0A33]'}`}
                >
                  <span lang="en">{m.label}</span>
                </button>
              ))}
            </div>

            {/* All four guides are in the page; the wrapper carries `hidden`, since the grid
                class on the panel would override it. */}
            {COOK_METHODS.map((m) => (
              <div key={m.key} id={`cook-${m.key}`} hidden={method !== m.key}>
                <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-8 lg:gap-12 bg-white rounded-[36px] p-6 sm:p-10 shadow-[0_24px_50px_-36px_rgba(94,10,51,0.5)]">
                  <div>
                    <h3 lang="en" className="font-head font-bold text-[30px] sm:text-[38px] leading-tight text-[#3A0A22] mb-2">{m.title}</h3>
                    <p lang="en" className="text-[18px] leading-relaxed text-[#4A2A38] mb-6">{m.blurb}</p>
                    <dl className="grid grid-cols-3 gap-2.5 mb-7">
                      {m.dials.map((d) => (
                        <div key={d.k} className="rounded-2xl bg-[#FFF3D6] px-3 py-4 text-center">
                          <dd lang="en" className="font-head font-bold text-[26px] sm:text-[30px] leading-none text-[#9C1048] mb-1.5" dir="ltr">{d.v}</dd>
                          <dt lang="en" className="text-[15px] text-[#5E3A4A]">{d.k}</dt>
                        </div>
                      ))}
                    </dl>
                    <ol className="flex flex-col gap-4">
                      {m.steps.map((st) => (
                        <li key={st.n} className="flex gap-4">
                          <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#C2185B] text-white grid place-items-center font-head font-bold text-[18px]">{st.n}</span>
                          <div lang="en">
                            <p className="font-semibold text-[18px] text-[#3A0A22]">{st.t}</p>
                            <p className="text-[17px] leading-relaxed text-[#4A2A38]">{st.d}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                    <p lang="en" className="mt-6 text-[16px] text-[#6B4A58]">{m.pack}</p>
                  </div>
                  <div className="flex items-center justify-center">
                    {m.key === 'cooker' ? (
                      <SuryaCooker t={t} />
                    ) : (
                      <figure className="w-full">
                        <Img src="images/surya/bag_cooking.webp" alt="The cooking instructions as printed on the back of the Surya bag" sizes="(min-width: 1024px) 460px, 90vw" className="w-full h-auto rounded-2xl border-4 border-[#FCE3EE]" />
                        <figcaption lang="en" className="font-hand text-[18px] text-[#5E3A4A] text-center mt-2.5">as printed on the back of the bag</figcaption>
                      </figure>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-10">
              <h3 className="font-head font-bold text-[26px] sm:text-[30px] text-[#5E0A33] mb-4">{t.tipsTitle}</h3>
              <ul className="grid sm:grid-cols-3 gap-4">
                {COOK_TIPS.map((tip, i) => (
                  <li key={tip.t} className="flex items-center gap-4 bg-white rounded-3xl px-5 py-4">
                    <svg viewBox="0 0 48 48" className="w-12 h-12 flex-shrink-0 text-[#C2185B]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{TIP_ICONS[i]}</svg>
                    <p lang="en" className="text-[18px] leading-snug text-[#3A0A22]"><strong className="font-semibold">{tip.t}</strong> {tip.d}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[17px] text-[#5E3A4A]">{t.cookFoot}</p>
            </div>
          </div>
        </section>

        {/* Eight colours on the shelf */}
        <section id="colours" className="scroll-mt-24 bg-[#FFEDC6] py-12 sm:py-24">
          <div className={WRAP}>
            <div className="max-w-[760px] mb-10 sm:mb-14">
              <h2 className={`${H2} mb-4`}>{t.rangeTitle}</h2>
              <p className={LEAD}>{t.rangeSub}</p>
            </div>
            {/* One sideways row on a phone (eight bags in about a screen); a shelf grid from 640px. */}
            <Stage role="region" aria-label={t.rangeTitle} tabIndex={0} className="sr-shelf focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-y-8 sm:gap-y-12 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none]">
              {SURYA_COLOURS.map((c, i) => (
                <div key={c.name} className="sr-slot flex-shrink-0 w-[46vw] sm:w-auto snap-start" style={{ '--i': i % 4 } as React.CSSProperties}>
                  <div className="sr-plank">
                    <Img src={c.img} alt={`Surya ${c.name} bag, ${c.variety}`} sizes="120px" className="sr-drop h-[120px] sm:h-[210px] w-auto" />
                  </div>
                  <div className="px-3 sm:px-5 pt-5">
                    <h3 className="font-head font-bold text-[24px] sm:text-[26px] leading-tight text-[#3A0A22] flex items-center gap-2.5">
                      <span aria-hidden="true" className="w-4 h-4 rounded-full flex-shrink-0 ring-2 ring-white" style={{ background: c.hex }} />
                      <span lang="en">{c.name}</span>
                    </h3>
                    <p lang="en" className="text-[16px] font-semibold text-[#9C1048] mb-1.5">{c.variety}</p>
                    {/* The story line is for larger screens; on a phone the name, rice and sizes say enough. */}
                    <p lang="en" className="hidden sm:block text-[17px] leading-snug text-[#4A2A38] mb-2">{c.d}</p>
                    <p className="text-[15px] text-[#6B4A58]">{t.sizes}: <span lang="en">{c.sizes}</span></p>
                  </div>
                </div>
              ))}
            </Stage>
          </div>
        </section>

        {/* Where it comes from */}
        <section className="bg-white py-12 sm:py-24">
          <div className={`${WRAP} grid lg:grid-cols-[1fr_1fr] gap-12 items-center`}>
            <div>
              <h2 className={`${H2} mb-5`}>{t.trustTitle}</h2>
              <p className={`${LEAD} mb-6`}>{t.trustBody}</p>
              <ul className="flex flex-wrap gap-2.5 mb-8">
                {t.trustChips.map((chip) => (
                  <li key={chip} className="px-4 py-2 rounded-full bg-[#FCE3EE] text-[16px] font-semibold text-[#7A0A3E]">{chip}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link to="/mill" className={`${BTN} bg-[#C2185B] text-white hover:bg-[#9C1048]`}>{t.trustCta} <Arrow /></Link>
                <a href={GOOGLE_MAPS_SHARE_URL} target="_blank" rel="noopener noreferrer" className={`${BTN} border-2 border-[#5E0A33]/25 text-[#5E0A33] hover:border-[#5E0A33]`}>{t.directions}</a>
              </div>
            </div>
            <div className="relative hidden sm:grid grid-cols-2 gap-4 sm:gap-5 max-w-[560px] mx-auto lg:mx-0">
              <Print src="images/shoot/sorter.webp" alt="A worker at the colour sorter in the Vagdevi mill" caption="the colour sorter" tilt={-2.5} sizes="(min-width: 1024px) 270px, 45vw" className="col-span-2 sm:col-span-1" />
              <Print src="images/shoot/lab.webp" alt="Two men in hairnets testing rice samples in the mill laboratory" caption="every lot is tested" tilt={2} sizes="(min-width: 1024px) 270px, 45vw" ratio="aspect-[4/5]" />
              <Print src="images/shoot/stack.webp" alt="Sacks of paddy stacked to the roof in the mill godown" caption="paddy from nearby farms" tilt={-1.5} sizes="(min-width: 1024px) 270px, 45vw" ratio="aspect-[4/5]" className="sm:-mt-24" />
            </div>
          </div>
        </section>

        {/* Who buys it */}
        <section id="buy" className="scroll-mt-24 py-12 sm:py-24">
          <div className={WRAP}>
            <h2 className={`${H2} mb-10 sm:mb-14`}>{t.buyersTitle}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {SURYA_BUYERS.map((b) => (
                <article key={b.who} className="bg-white rounded-[32px] overflow-hidden flex flex-col shadow-[0_20px_40px_-34px_rgba(94,10,51,0.6)]">
                  <Img src={b.img} alt={b.alt} sizes="(min-width: 768px) 380px, 92vw" className="hidden sm:block w-full aspect-[16/10] object-cover" />
                  <div lang="en" className="p-6 sm:p-7 flex flex-col gap-3 flex-1">
                    <p className="text-[16px] font-semibold text-[#9C1048]">{b.who}</p>
                    <h3 className="font-head font-bold text-[26px] leading-tight text-[#3A0A22]">{b.t}</h3>
                    <p className="text-[17px] leading-relaxed text-[#4A2A38]">{b.d}</p>
                    <a href={wa(buildWhatsAppLink(b.waMessage))} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1.5 min-h-[44px] text-[17px] font-semibold text-[#C2185B] underline underline-offset-[6px] decoration-2 decoration-[#FFC83D] hover:decoration-[#C2185B]">
                      {b.cta} <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* What people search for, answered */}
        <section id="faq" className="scroll-mt-24 pb-12 sm:pb-24" aria-labelledby="sr-faq">
          <div className={`${WRAP} !max-w-[900px]`}>
            <h2 id="sr-faq" className={`${H2} mb-8 sm:mb-10`}>{t.faqTitle}</h2>
            <div className="flex flex-col gap-3">
              {SURYA_FAQ.map((f) => (
                <details key={f.q} className="group bg-white rounded-3xl open:shadow-[0_18px_36px_-30px_rgba(94,10,51,0.6)]">
                  <summary className="flex items-center justify-between gap-5 px-6 sm:px-8 py-5 min-h-[44px] cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]">
                    <h3 lang="en" className="font-head font-semibold text-[20px] sm:text-[22px] leading-snug text-[#3A0A22]">{f.q}</h3>
                    <span aria-hidden="true" className="relative w-[18px] h-[18px] flex-shrink-0 text-[#C2185B] transition-transform duration-300 group-open:rotate-45">
                      <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-current" />
                      <span className="absolute inset-y-0 start-1/2 w-[3px] -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-current" />
                    </span>
                  </summary>
                  <p lang="en" className="px-6 sm:px-8 pb-6 text-[18px] leading-relaxed text-[#4A2A38] max-w-[68ch]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Sunset */}
        <Stage className="sr-sunset relative overflow-hidden text-white">
          <Img src="images/shoot/sunset.webp" alt="" sizes="100vw" className="absolute inset-0 w-full h-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(94,10,51,0.55),rgba(94,10,51,0.85))]" />
          <div aria-hidden="true" className="sr-sun sr-sun-set"><div className="sr-rays" /></div>
          <div className={`${WRAP} relative py-16 sm:py-32 text-center`}>
            <Img src="images/logos/surya_brand_logo.webp" alt="Vagdevi's Surya" sizes="(min-width: 640px) 143px, 119px" className="h-20 sm:h-24 w-auto mx-auto mb-7 drop-shadow-[0_10px_26px_rgba(0,0,0,0.35)]" />
            <h2 className="font-head font-bold text-[38px] sm:text-[60px] leading-[1.05] mb-5">{t.endTitle}</h2>
            <p className="text-[19px] sm:text-[22px] leading-relaxed max-w-[44ch] mx-auto mb-9">{t.endSub}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={wa(WA_DEALER_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.endCta}</a>
              <a href={COMPANY_TEL_HREF} className={`${BTN} border-2 border-white/60 text-white hover:bg-white/10`}><span dir="ltr">{COMPANY_CONTACT_PHONE}</span></a>
            </div>
          </div>
        </Stage>
      </main>

      <footer className="sr-damask sr-footer text-white">
        <div aria-hidden="true" className="sr-band" />
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div lang="en">
            <Img src="images/logos/surya_logo_sm.webp" alt="Vagdevi's Surya" sizes="96px" className="h-16 w-auto mb-4" />
            <p className="text-[17px] leading-relaxed max-w-[40ch]">Surya is a brand of {COMPANY_NAME}, milled at Yadgarpally, Miryalaguda, Telangana.</p>
          </div>
          <div className="flex flex-col gap-1 text-[17px]">
            <a href={wa(WA_DEALER_LINK)} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center font-semibold hover:underline">WhatsApp <span dir="ltr" className="ms-1.5">{COMPANY_CONTACT_PHONE}</span></a>
            <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="min-h-[44px] inline-flex items-center hover:underline">{COMPANY_CONTACT_EMAIL}</a>
            <span lang="en" className="min-h-[44px] inline-flex items-center">FSSAI 13618008000475 · ISO 22000:2018</span>
          </div>
          <div className="flex flex-col gap-1 text-[17px] font-semibold">
            <Link to="/" className="min-h-[44px] inline-flex items-center hover:underline">Vagdevi Foods</Link>
            <Link to="/festival" className="min-h-[44px] inline-flex items-center hover:underline">Surya Festival</Link>
            <Link to="/dwaarka" className="min-h-[44px] inline-flex items-center hover:underline">Dwaarka</Link>
            <Link to="/tamil-express" className="min-h-[44px] inline-flex items-center hover:underline">Tamil Express</Link>
          </div>
        </div>
        <div lang="en" className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-8 flex flex-wrap gap-3 justify-between text-[15px] text-white/90">
          <span>© {new Date().getFullYear()} {COMPANY_NAME}.</span>
          <span>Love in every bite.</span>
        </div>
      </footer>

      <div className="h-[68px] lg:hidden" aria-hidden="true" />
      <WhatsAppFAB link={WA_DEALER_LINK} />
      <MobileActionBar whatsappLink={WA_DEALER_LINK} whatsappLabel={t.navCta} />
    </div>
  );
};

export default SuryaPage;
