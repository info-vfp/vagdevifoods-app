import React from 'react';
import { Link } from 'react-router';
import Arrow from '../components/Arrow';
import SEO from '../components/SEO';
import Img from '../components/Img';
import { Print, WRAP } from '../components/Warm';
import { TeBoard, TeRoute, TeSkyline, TeStationBoard, TeTicket, TeTrain } from '../components/TamilExpressScenes';
import WhatsAppIcon from '../components/WhatsAppIcon';
import WhatsAppFAB from '../components/WhatsAppFAB';
import MobileActionBar from '../components/MobileActionBar';
import LanguageSwitcher from '../components/LanguageSwitcher';
import LanguageStrip from '../components/LanguageStrip';
import SkipLink from '../components/SkipLink';
import {
  COMPANY_NAME, COMPANY_CONTACT_PHONE, COMPANY_TEL_HREF, TAMIL_EXPRESS_LOGO_URL, WHATSAPP_TAMIL_EXPRESS_LINK,
} from '../constants';
import { TAMIL_EXPRESS_PACK, TE_COACHES, TE_STOPS } from '../content/tamilExpressContent';
import { TAMIL_EXPRESS_TRANSLATIONS } from '../content/tamilExpressTranslations';
import { tamilExpressSchema } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const H2 = 'font-head font-bold text-[36px] sm:text-[52px] leading-[1.05]';
const BTN = 'inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full text-[17px] font-semibold transition-colors';
const BTN_CHAT = `${BTN} bg-brand-whatsapp text-white hover:bg-[#076B34]`;
const BTN_GOLD = `${BTN} bg-[#FFC72C] text-[#0F0F0F] hover:bg-[#FFD65C]`;
const PACK_SRCSET = '/images/products/tamil-express/pack_ponni-sm.webp 300w, /images/products/tamil-express/pack_ponni-480.webp 480w, /images/products/tamil-express/pack_ponni.webp 733w';

/** One small line drawing per coach, in the bag's gold. */
const COACH_ICONS: Record<string, React.ReactNode> = {
  aged: <path d="M24 6v10M18 10l6 6 6-6M10 26c0-8 6-12 14-12s14 4 14 12-6 16-14 16-14-8-14-16Z" />,
  sortex: <g><circle cx="24" cy="24" r="16" /><path d="M16 24l6 6 10-12" /></g>,
  aroma: <path d="M16 40c-6-6 6-10 0-16s6-10 0-16M26 40c-6-6 6-10 0-16s6-10 0-16M36 40c-6-6 6-10 0-16s6-10 0-16" />,
  sweet: <path d="M24 8c8 6 14 12 14 20a14 14 0 0 1-28 0c0-8 6-14 14-20ZM18 30a6 6 0 0 0 6 6" />,
  light: <g><path d="M12 36L36 12" /><circle cx="15" cy="15" r="5" /><circle cx="33" cy="33" r="5" /></g>,
};

/**
 * Tamil Express: aged Akshaya Ponni, from the house of Vagdevi's Surya. Black and gold like
 * the bag, with its skyline and its steam engine. The page is a journey from the mill to a
 * Tamil kitchen, ending with a ticket you fill in to order.
 */
const TamilExpressPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = TAMIL_EXPRESS_TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#0F0F0F] text-[#F7EBD0] font-body">
      <SkipLink target="top" />
      <SEO schema={[tamilExpressSchema()]} />

      <header className="sticky top-0 z-[80] bg-[#0F0F0F]/90 backdrop-blur-sm border-b border-[#2A2418]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-3">
          <Link to="/" aria-label="Back to Vagdevi Foods" className="lg:flex-1 inline-flex items-center gap-2.5 min-h-[44px] text-[16px] font-medium text-[#F7EBD0] hover:text-[#FFC72C]">
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span>
            <Img src="images/logos/vagdevi_mark.webp" alt="" loading="eager" className="h-6 w-auto" />
            <span className="hidden sm:inline">Vagdevi Foods</span>
          </Link>
          <Link to="/tamil-express" className="flex items-center min-h-[44px]">
            <Img src={TAMIL_EXPRESS_LOGO_URL} alt="Tamil Express" loading="eager" sizes="108px" className="h-[50px] w-auto" />
          </Link>
          <div className="lg:flex-1 flex items-center justify-end gap-2.5 min-w-[72px]">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            <a href={wa(WHATSAPP_TAMIL_EXPRESS_LINK)} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-2 bg-[#FFC72C] hover:bg-[#FFD65C] text-[#0F0F0F] px-5 min-h-[46px] rounded-full text-[16px] font-semibold transition-colors">
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      <LanguageStrip className="bg-[#0F0F0F]" chipClassName="text-[#F7EBD0] hover:bg-white/10" activeChipClassName="bg-[#FFC72C] text-[#0F0F0F]" />

      <main id="top" tabIndex={-1} className="flex-1 focus:outline-none overflow-x-clip">
        {/* Hero: the bag's yellow band and skyline, the bag, and the train running along the bottom */}
        <section className="relative">
          <div className="te-band relative h-[110px] sm:h-[140px]">
            <TeSkyline className="absolute inset-x-0 bottom-0 w-full h-[92px] sm:h-[124px]" />
          </div>
          <div className={`${WRAP} relative grid lg:grid-cols-[1.1fr_.9fr] gap-6 lg:gap-10 items-center pt-8 sm:pt-12 pb-40 sm:pb-48`}>
            <div className="relative z-[2]">
              <p className="inline-flex items-center gap-2.5 mb-6 px-4 py-2 rounded-full border border-[#FFC72C]/40 text-[16px] font-medium text-[#FFC72C]">
                <Img src="images/logos/surya_logo_sm.webp" alt="" loading="eager" sizes="40px" className="h-6 w-auto" />
                {t.badge}
              </p>
              <h1>
                <Img src={TAMIL_EXPRESS_LOGO_URL} alt="Tamil Express" loading="eager" fetchPriority="high" sizes="(min-width: 640px) 380px, 84vw" className="te-pop w-[min(380px,84%)] h-auto mb-5" />
                <span className="block font-head font-bold text-[34px] sm:text-[46px] leading-[1.08] text-white">{t.heroTitle}</span>
              </h1>
              <p className="text-[19px] sm:text-[21px] leading-relaxed max-w-[40ch] mt-5 mb-8 text-[#E8DCC0]">{t.heroSub}</p>
              <div className="flex flex-wrap gap-3">
                <a href={wa(WHATSAPP_TAMIL_EXPRESS_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.heroCta}</a>
                <a href="#route" className={`${BTN} border-2 border-[#FFC72C]/50 text-[#FFC72C] hover:border-[#FFC72C]`}>{t.journeyCta} <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="relative h-[460px] sm:h-[580px] lg:h-[640px] flex items-end justify-center">
              <div aria-hidden="true" className="te-sunset absolute inset-x-[-10%] top-[8%] bottom-[6%] rounded-full" />
              <Img
                src={TAMIL_EXPRESS_PACK}
                srcSet={PACK_SRCSET}
                sizes="(min-width: 1024px) 340px, 58vw"
                alt="Tamil Express Akshaya Ponni rice, 26 kg bag"
                loading="eager"
                className="te-bag relative h-full w-auto max-w-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]"
              />
              <p aria-hidden="true" className="te-stamp absolute end-[2%] top-[10%] w-[96px] h-[96px] sm:w-[118px] sm:h-[118px] rounded-full grid place-items-center text-center font-head font-bold leading-none text-[#0F0F0F] text-[18px] sm:text-[22px]">AGED<br />CROP</p>
            </div>
          </div>
          {/* the track and the train */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[120px] sm:h-[150px] overflow-hidden">
            <div className="te-rails absolute inset-x-0 bottom-5 h-4" />
            <div className="te-run absolute bottom-6 w-[360px] sm:w-[520px]">
              <TeTrain className="w-full h-auto" />
            </div>
          </div>
        </section>

        {/* The coaches: what the bag promises */}
        <section className="bg-[#16130E] py-16 sm:py-24">
          <div className={WRAP}>
            <div className="max-w-[760px] mb-10 sm:mb-14">
              <h2 className={`${H2} text-white mb-4`}>{t.coachesTitle}</h2>
              <p className="text-[19px] sm:text-[21px] leading-relaxed text-[#E8DCC0]">{t.coachesSub}</p>
            </div>
            <ul className="te-coaches grid sm:grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-12">
              {TE_COACHES.map((c) => (
                <li key={c.key} className="te-coach relative">
                  <div className="relative bg-[#0F0F0F] border-2 border-[#F2B21B] rounded-[18px] px-5 pt-5 pb-6 h-full">
                    <div aria-hidden="true" className="te-windows h-5 mb-4" />
                    <svg viewBox="0 0 48 48" aria-hidden="true" className="w-12 h-12 mb-3" fill="none" stroke="#F2B21B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{COACH_ICONS[c.key]}</svg>
                    <h3 lang="en" className="font-head font-bold text-[24px] leading-tight text-[#FFC72C] mb-2">{c.t}</h3>
                    <p lang="en" className="text-[17px] leading-relaxed text-[#E8DCC0]">{c.d}</p>
                  </div>
                  <div aria-hidden="true" className="flex justify-between px-6 -mt-2.5"><span className="te-cwheel" /><span className="te-cwheel" /></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The route */}
        <section id="route" className="scroll-mt-24 bg-[#FFF6DC] text-[#1A1410] py-16 sm:py-24">
          <div className={`${WRAP} !max-w-[1040px]`}>
            <div className="max-w-[760px] mb-12 sm:mb-16">
              <h2 className={`${H2} text-[#1A1410] mb-4`}>{t.routeTitle}</h2>
              <p className="text-[19px] sm:text-[21px] leading-relaxed text-[#4A3B26]">{t.routeSub}</p>
            </div>
            <TeRoute>
              {TE_STOPS.map((s, i) => (
                <li key={s.key} className="grid md:grid-cols-[1fr_340px] gap-6 md:gap-10 items-center">
                  <div>
                    {s.board ? (
                      <div className="mb-4"><TeStationBoard en={s.board.en} other={s.board.other} /></div>
                    ) : (
                      <p className="font-mono font-bold text-[16px] text-[#6E4E00] mb-2" dir="ltr">0{i + 1}</p>
                    )}
                    <h3 lang="en" className="font-head font-bold text-[28px] sm:text-[34px] leading-tight mb-2">{s.t}</h3>
                    <p lang="en" className="text-[18px] leading-relaxed text-[#4A3B26] max-w-[48ch]">{s.d}</p>
                  </div>
                  <Print src={s.img} alt={s.alt} tilt={i % 2 ? 2 : -2} sizes="(min-width: 768px) 340px, 80vw" className="max-w-[340px]" />
                </li>
              ))}
            </TeRoute>
          </div>
        </section>

        {/* The departures board */}
        <section className="bg-[#0F0F0F] py-16 sm:py-24">
          <div className={`${WRAP} !max-w-[960px]`}>
            <div className="max-w-[760px] mb-10">
              <h2 className={`${H2} text-white mb-4`}>{t.boardTitle}</h2>
              <p className="text-[19px] sm:text-[21px] leading-relaxed text-[#E8DCC0]">{t.boardSub}</p>
            </div>
            <TeBoard t={t} />
          </div>
        </section>

        {/* Book your bags */}
        <section id="book" className="te-dusk scroll-mt-24 py-16 sm:py-24">
          <div className={`${WRAP} !max-w-[960px]`}>
            <div className="max-w-[640px] mb-10">
              <h2 className={`${H2} text-white mb-4`}>{t.ticketTitle}</h2>
              <p className="text-[19px] sm:text-[21px] leading-relaxed text-white">{t.ticketSub}</p>
            </div>
            <TeTicket t={t} />
          </div>
        </section>

        {/* From the house of Surya */}
        <section className="bg-[#FFF6DC] text-[#1A1410] py-16 sm:py-24">
          <div className={`${WRAP} grid lg:grid-cols-[1fr_.9fr] gap-12 items-center`}>
            <div>
              <Img src="images/logos/surya_logo_sm.webp" alt="Vagdevi's Surya" sizes="96px" className="h-16 w-auto mb-6" />
              <h2 className={`${H2} text-[#1A1410] mb-5`}>{t.trustTitle}</h2>
              <p className="text-[19px] sm:text-[21px] leading-relaxed text-[#4A3B26] mb-8">{t.trustBody}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/mill" className={`${BTN} bg-[#0F0F0F] text-[#FFC72C] hover:bg-[#2A2418]`}>{t.trustCta} <Arrow /></Link>
                <Link to="/surya" className={`${BTN} border-2 border-[#1A1410]/25 text-[#1A1410] hover:border-[#1A1410]`}>{t.suryaCta}</Link>
              </div>
            </div>
            <Print src="images/shoot/silos.webp" alt="The Vagdevi mill and its silos at Yadgarpally, Miryalaguda" caption="the mill at Yadgarpally" tilt={1.5} sizes="(min-width: 1024px) 480px, 90vw" />
          </div>
        </section>

        {/* All aboard */}
        <section className="relative overflow-hidden text-center pt-20 sm:pt-28">
          <div className={`${WRAP} relative pb-14`}>
            <h2 className={`${H2} text-white mb-5`}>{t.endTitle}</h2>
            <p className="text-[19px] sm:text-[22px] leading-relaxed max-w-[44ch] mx-auto mb-9 text-[#E8DCC0]">{t.endSub}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={wa(WHATSAPP_TAMIL_EXPRESS_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.endCta}</a>
              <a href={COMPANY_TEL_HREF} className={BTN_GOLD}><span dir="ltr">{COMPANY_CONTACT_PHONE}</span></a>
            </div>
          </div>
          <div className="te-band relative h-[110px] sm:h-[150px]">
            <TeSkyline className="absolute inset-x-0 bottom-0 w-full h-[90px] sm:h-[130px]" />
          </div>
        </section>
      </main>

      <footer className="bg-[#0F0F0F] border-t-4 border-[#F2B21B]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 flex flex-wrap gap-6 items-center justify-between">
          <p lang="en" className="text-[17px] max-w-[48ch] text-[#E8DCC0]">Tamil Express is a brand of {COMPANY_NAME}, from the house of Surya, milled at Yadgarpally, Miryalaguda, Telangana.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[17px] font-semibold text-[#FFC72C]">
            <Link to="/" className="min-h-[44px] inline-flex items-center hover:underline">Vagdevi Foods</Link>
            <Link to="/surya" className="min-h-[44px] inline-flex items-center hover:underline">Surya</Link>
            <Link to="/festival" className="min-h-[44px] inline-flex items-center hover:underline">Festival</Link>
            <Link to="/dwaarka" className="min-h-[44px] inline-flex items-center hover:underline">Dwaarka</Link>
            <span lang="en" className="min-h-[44px] inline-flex items-center text-[#E8DCC0] font-normal">FSSAI 13618008000475</span>
          </div>
        </div>
      </footer>

      <div className="h-[68px] lg:hidden" aria-hidden="true" />
      <WhatsAppFAB link={WHATSAPP_TAMIL_EXPRESS_LINK} />
      <MobileActionBar whatsappLink={WHATSAPP_TAMIL_EXPRESS_LINK} whatsappLabel={t.navCta} />
    </div>
  );
};

export default TamilExpressPage;
