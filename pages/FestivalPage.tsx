import React, { useState } from 'react';
import { Link } from 'react-router';
import Arrow from '../components/Arrow';
import SEO from '../components/SEO';
import Img from '../components/Img';
import Gulal from '../components/Gulal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import WhatsAppFAB from '../components/WhatsAppFAB';
import MobileActionBar from '../components/MobileActionBar';
import LanguageSwitcher from '../components/LanguageSwitcher';
import LanguageStrip from '../components/LanguageStrip';
import SkipLink from '../components/SkipLink';
import { BTN_CHAT, BTN_QUIET, WRAP } from '../components/Warm';
import {
  buildWhatsAppLink, COMPANY_NAME, COMPANY_CONTACT_PHONE, COMPANY_TEL_HREF, FESTIVAL_LOGO_URL, WHATSAPP_FESTIVAL_LINK,
} from '../constants';
import { BAG_KG, FESTIVAL_DAYS, FESTIVAL_PACKS, GRAMS_PER_GUEST } from '../content/festivalContent';
import { FESTIVAL_TRANSLATIONS } from '../content/festivalTranslations';
import { festivalProductSchemas } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

/**
 * The bags appear three times on this page: in the hero, in the two cards and as the bag
 * counter. One size hint for all of them, taken from the largest (the hero), means the
 * browser picks the same file each time and downloads it once.
 */
const BAG_SIZES_HINT = '(min-width: 640px) 380px, 190px';

const H2 = 'font-head font-bold text-[36px] sm:text-[52px] leading-[1.05] text-[#2B1A5E]';
const INK = '#2B1A5E'; // the deep indigo that outlines the Festival lettering

/**
 * Surya Festival: rice for weddings, festivals and every day the whole family comes home.
 * White like the bag, and you can throw colour at it.
 */
const FestivalPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = FESTIVAL_TRANSLATIONS[lang];
  const [guests, setGuests] = useState(200);
  const [mainDish, setMainDish] = useState(true);
  const [pack, setPack] = useState<'pink' | 'black'>('pink');

  const kg = (guests * (mainDish ? GRAMS_PER_GUEST.main : GRAMS_PER_GUEST.side)) / 1000;
  const bags = Math.max(1, Math.ceil(kg / BAG_KG));
  const chosen = FESTIVAL_PACKS.find((p) => p.key === pack)!;
  const orderLink = buildWhatsAppLink(
    `Hello, we're cooking for about ${guests} guests and would like ${bags} bag${bags > 1 ? 's' : ''} of Festival ${chosen.variety} (26 kg).\n• Date: \n• Delivery town: `,
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#3A2A55] font-body">
      <SkipLink target="top" />
      <SEO schema={festivalProductSchemas()} />

      <header className="sticky top-0 z-[80] bg-white/90 backdrop-blur-sm">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-3">
          <Link to="/" aria-label="Back to Vagdevi Foods" className="lg:flex-1 inline-flex items-center gap-2.5 min-h-[44px] text-[16px] font-medium text-[#3A2A55] hover:text-[#E4187C]">
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span>
            <Img src="images/logos/vagdevi_mark.webp" alt="" loading="eager" className="h-6 w-auto" />
            <span className="hidden sm:inline">Vagdevi Foods</span>
          </Link>
          <Link to="/festival" className="flex items-center min-h-[44px]">
            <Img src={FESTIVAL_LOGO_URL} alt="Surya Festival" loading="eager" sizes="100px" className="h-[50px] w-auto" />
          </Link>
          <div className="lg:flex-1 flex items-center justify-end gap-2.5 min-w-[72px]">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            <a href={wa(WHATSAPP_FESTIVAL_LINK)} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-2 bg-[#C8106C] hover:bg-[#A30C58] text-white px-5 min-h-[46px] rounded-full text-[16px] font-semibold transition-colors">
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      <LanguageStrip className="bg-white" chipClassName="text-[#3A2A55] hover:bg-[#FCE6F1]" activeChipClassName="bg-[#C8106C] text-white" />

      <main id="top" tabIndex={-1} className="flex-1 focus:outline-none overflow-x-clip">
        {/* Hero, on the bag's own star lattice. Tap the empty space to throw colour. */}
        <section className="fe-jaal relative select-none">
          <Gulal />
          <div className={`${WRAP} relative grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center pt-8 sm:pt-12 pb-12 lg:min-h-[calc(100dvh-74px)]`}>
            <div className="relative">
              <h1>
                <Img src={FESTIVAL_LOGO_URL} alt="Surya Festival" loading="eager" fetchPriority="high" sizes="(min-width: 640px) 520px, 92vw" className="fe-pop w-[min(520px,92%)] h-auto -ms-3 mb-5" />
                <span className="block font-head font-bold text-[38px] sm:text-[56px] leading-[1.05]" style={{ color: INK }}>{t.heroTitle}</span>
              </h1>
              <p className="text-[20px] sm:text-[22px] leading-relaxed max-w-[38ch] mt-5 mb-8">{t.heroSub}</p>
              <div className="flex flex-wrap gap-3">
                <a href={wa(WHATSAPP_FESTIVAL_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.heroCta}</a>
                <a href="#feast" className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full text-[17px] font-semibold border-2 border-[#2B1A5E]/25 text-[#2B1A5E] hover:border-[#2B1A5E] transition-colors">{t.plan} <span aria-hidden="true">↓</span></a>
              </div>
              <p aria-hidden="true" className="mt-8 inline-flex items-center gap-2 text-[16px] font-medium text-[#7B3FB5]"><span className="fe-dot" />{t.tap}</p>
            </div>
            <div className="relative h-[420px] sm:h-[560px] lg:h-[620px]">
              <Img src={FESTIVAL_PACKS[1].img} alt={`${FESTIVAL_PACKS[1].name}, ${FESTIVAL_PACKS[1].variety} rice, 26 kg`} loading="eager" sizes={BAG_SIZES_HINT} className="fe-bag-back absolute end-[4%] top-[2%] h-[82%] w-auto drop-shadow-[0_24px_30px_rgba(43,26,94,0.3)]" />
              <Img src={FESTIVAL_PACKS[0].img} alt={`${FESTIVAL_PACKS[0].name}, ${FESTIVAL_PACKS[0].variety} rice, 26 kg`} loading="eager" sizes={BAG_SIZES_HINT} className="fe-bag-front absolute start-[2%] bottom-0 h-[88%] w-auto drop-shadow-[0_30px_36px_rgba(43,26,94,0.35)]" />
            </div>
          </div>
        </section>

        {/* The bag's own illustration, standing on its pink band */}
        <section className="relative bg-white pt-12 sm:pt-20">
          <div className={`${WRAP} text-center max-w-[760px] mb-6`}>
            <h2 className={`${H2} mb-4`}>{t.sceneTitle}</h2>
            <p className="text-[20px] leading-relaxed">{t.sceneSub}</p>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[22%] bg-[#E6007E]" />
            <Img src="images/festival/scene.webp" alt="An illustrated parade of India: the Taj Mahal, a dancer, India Gate, a Kathakali drummer, a peacock, an autorickshaw, a tiger and a bowl of pulao" sizes="(min-width: 1200px) 1100px, 100vw" className="fe-rise relative mx-auto w-[min(1100px,118vw)] max-w-none -mx-[9vw] sm:mx-auto h-auto" />
          </div>
        </section>

        {/* The feast calculator */}
        <section id="feast" className="scroll-mt-24 bg-[#E6007E] text-white pb-20 sm:pb-28 pt-6">
          <div className={`${WRAP} !max-w-[980px]`}>
            <div className="bg-white text-[#3A2A55] rounded-[36px] p-7 sm:p-12 shadow-[0_30px_60px_-30px_rgba(43,26,94,0.6)]">
              <h2 className={`${H2} !text-[32px] sm:!text-[46px] mb-2`}>{t.feastTitle}</h2>
              <p className="text-[19px] mb-8">{t.feastSub}</p>

              <div className="grid md:grid-cols-[1.1fr_.9fr] gap-10 items-start">
                <div className="flex flex-col gap-7">
                  <div>
                    <label htmlFor="guests" className="flex items-baseline justify-between text-[18px] font-semibold mb-3">
                      {t.guests}
                      <output htmlFor="guests" className="font-head font-bold text-[38px] leading-none text-[#E4187C]">{guests}</output>
                    </label>
                    <input id="guests" type="range" min={10} max={1500} step={10} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="fe-range w-full" />
                  </div>
                  <div role="radiogroup" aria-label={t.guests} className="grid sm:grid-cols-2 gap-2.5">
                    {[true, false].map((m) => (
                      <button key={String(m)} type="button" role="radio" aria-checked={mainDish === m} onClick={() => setMainDish(m)}
                        className={`min-h-[56px] px-4 rounded-2xl border-2 text-[17px] font-medium text-start transition-colors ${mainDish === m ? 'border-[#7B3FB5] bg-[#F3ECFB] text-[#2B1A5E]' : 'border-[#EEE6F6] hover:border-[#7B3FB5]/50'}`}>
                        {m ? t.main : t.side}
                      </button>
                    ))}
                  </div>
                  <div role="radiogroup" aria-label="Which rice" className="grid grid-cols-2 gap-2.5">
                    {FESTIVAL_PACKS.map((p) => (
                      <button key={p.key} type="button" role="radio" aria-checked={pack === p.key} onClick={() => setPack(p.key)}
                        className={`min-h-[56px] px-4 rounded-2xl border-2 text-[17px] font-medium text-start flex items-center gap-3 transition-colors ${pack === p.key ? 'border-[#7B3FB5] bg-[#F3ECFB] text-[#2B1A5E]' : 'border-[#EEE6F6] hover:border-[#7B3FB5]/50'}`}>
                        <span className="w-5 h-5 rounded-full flex-shrink-0" style={{ background: p.key === 'pink' ? '#E6007E' : '#1A1A1A' }} />
                        <span lang="en">{p.variety}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FFF6D6] rounded-[28px] p-7 text-center" aria-live="polite">
                  <p className="text-[18px] font-medium">{t.youNeed}</p>
                  <p className="font-head font-bold text-[60px] leading-none text-[#2B1A5E] my-2" dir="ltr">{kg < 10 ? kg.toFixed(1) : Math.round(kg)} kg</p>
                  <p className="text-[19px] font-semibold mb-5"><span className="font-head text-[30px] text-[#E4187C]">{bags}</span> {bags === 1 ? t.bag : t.bags}</p>
                  <div aria-hidden="true" className="flex flex-wrap justify-center gap-1.5 mb-6 min-h-[64px]">
                    {Array.from({ length: Math.min(bags, 16) }, (_, i) => (
                      <Img key={`${pack}-${i}`} src={chosen.img} sizes={BAG_SIZES_HINT} alt="" className="fe-drop h-[64px] w-auto" style={{ animationDelay: `${i * 40}ms` }} />
                    ))}
                    {bags > 16 && <span className="self-center font-head font-bold text-[22px]">+{bags - 16}</span>}
                  </div>
                  <a href={wa(orderLink)} target="_blank" rel="noopener noreferrer" className={`${BTN_CHAT} w-full`}><WhatsAppIcon className="w-5 h-5" />{t.feastCta}</a>
                </div>
              </div>
              <p className="text-[16px] text-[#6B5A80] mt-6">{t.feastNote}</p>
            </div>
          </div>
        </section>

        {/* A year of festivals */}
        <section className="fe-jaal py-16 sm:py-28">
          <div className={WRAP}>
            <h2 className={`${H2} text-center mb-10 sm:mb-14`}>{t.daysTitle}</h2>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {FESTIVAL_DAYS.map((d, i) => (
                <li key={d.name} className="fe-day relative bg-white rounded-[28px] p-5 sm:p-7 overflow-hidden shadow-[0_14px_30px_-20px_rgba(43,26,94,0.45)]" style={{ '--c': d.colour, '--r': `${[-1.5, 1, -0.5, 1.5][i % 4]}deg` } as React.CSSProperties}>
                  <span aria-hidden="true" className="fe-splat" />
                  <p className="relative text-[15px] font-semibold mb-1 text-[#6B5A80]">{d.when}</p>
                  <h3 className="relative font-head font-bold text-[27px] sm:text-[32px] leading-tight text-[#2B1A5E] mb-2">{d.name}</h3>
                  <p className="relative text-[17px] sm:text-[18px] leading-snug mb-4">{d.dish}</p>
                  <p className="relative inline-flex items-center gap-2 text-[15px] font-medium">
                    <span className="w-3.5 h-3.5 rounded-full" style={{ background: d.pack === 'pink' ? '#E6007E' : '#1A1A1A' }} />
                    {FESTIVAL_PACKS.find((p) => p.key === d.pack)!.variety}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The two bags */}
        <section className="bg-[#FFF6D6] py-16 sm:py-28">
          <div className={WRAP}>
            <h2 className={`${H2} text-center mb-10 sm:mb-14`}>{t.bagsTitle}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {FESTIVAL_PACKS.map((p) => (
                <div key={p.key} className={`rounded-[36px] p-7 sm:p-10 flex flex-col sm:flex-row items-center gap-7 ${p.key === 'pink' ? 'bg-[#E6007E] text-white' : 'bg-[#1C1A22] text-white'}`}>
                  <Img src={p.img} alt={`${p.name}, 26 kg bag`} sizes={BAG_SIZES_HINT} className="w-[180px] sm:w-[40%] h-auto flex-shrink-0 drop-shadow-[0_20px_26px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:-rotate-3 hover:-translate-y-2" />
                  <div>
                    <h3 className="font-head font-bold text-[30px] leading-tight mb-1">{p.variety}</h3>
                    <p className="text-[17px] font-semibold text-white mb-4">{p.name} · 26 kg</p>
                    <p className="text-[19px] leading-relaxed mb-6">{p.good}</p>
                    <a href={wa(buildWhatsAppLink(`Hello, I'd like to order ${p.name} (${p.variety}, 26 kg).\n• Number of bags: \n• Delivery town: `))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[50px] px-6 rounded-full bg-white text-[#2B1A5E] text-[17px] font-semibold">
                      {t.heroCta} <Arrow />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fe-jaal relative select-none py-20 sm:py-32 text-center">
          <Gulal />
          <div className={`${WRAP} relative`}>
            <h2 className={`${H2} mb-5`}>{t.endTitle}</h2>
            <p className="text-[20px] sm:text-[22px] leading-relaxed max-w-[44ch] mx-auto mb-9">{t.endSub}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={wa(WHATSAPP_FESTIVAL_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.heroCta}</a>
              <a href={COMPANY_TEL_HREF} className={BTN_QUIET}><span dir="ltr">{COMPANY_CONTACT_PHONE}</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="fe-rainbow text-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 flex flex-wrap gap-6 items-center justify-between">
          <p lang="en" className="text-[18px] max-w-[46ch]">Surya Festival is a brand of {COMPANY_NAME}, milled at Yadgarpally, Miryalaguda, Telangana.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[17px] font-semibold">
            <Link to="/" className="min-h-[44px] inline-flex items-center hover:underline">Vagdevi Foods</Link>
            <Link to="/surya" className="min-h-[44px] inline-flex items-center hover:underline">Surya</Link>
            <Link to="/dwaarka" className="min-h-[44px] inline-flex items-center hover:underline">Dwaarka</Link>
            <Link to="/tamil-express" className="min-h-[44px] inline-flex items-center hover:underline">Tamil Express</Link>
            <span lang="en" className="min-h-[44px] inline-flex items-center">FSSAI 13618008000475</span>
          </div>
        </div>
      </footer>

      <div className="h-[68px] lg:hidden" aria-hidden="true" />
      <WhatsAppFAB link={WHATSAPP_FESTIVAL_LINK} />
      <MobileActionBar whatsappLink={WHATSAPP_FESTIVAL_LINK} whatsappLabel={t.navCta} />
    </div>
  );
};

export default FestivalPage;
