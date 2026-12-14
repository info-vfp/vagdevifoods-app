import React, { useEffect, useRef, useState } from 'react';
import Arrow from '../components/Arrow';
import { Link } from 'react-router';
import SEO from '../components/SEO';
import Img from '../components/Img';
import ScrollReveal from '../components/ScrollReveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import WhatsAppFAB from '../components/WhatsAppFAB';
import MobileActionBar from '../components/MobileActionBar';
import LanguageSwitcher from '../components/LanguageSwitcher';
import LanguageStrip from '../components/LanguageStrip';
import SkipLink from '../components/SkipLink';
import DwaarkaBag, { type BagFace } from '../components/DwaarkaBag';
import DwaarkaFlute from '../components/DwaarkaFlute';
import DwaarkaLogo from '../components/DwaarkaLogo';
import { Grains, Lace, Ring, Shelf } from '../components/DwaarkaScenes';
import {
  buildWhatsAppLink, COMPANY_NAME, COMPANY_CONTACT_EMAIL, COMPANY_CONTACT_PHONE, COMPANY_TEL_HREF,
  WHATSAPP_DWAARKA_LINK,
} from '../constants';
import { DWAARKA_TRANSLATIONS } from '../content/dwaarkaTranslations';
import {
  DWAARKA_COOKING, DWAARKA_PACKS, DWAARKA_SPECS, DWAARKA_STEPS, DWAARKA_VARIETY, RICE_PROCESSES, type DwaarkaPack,
} from '../content/dwaarkaContent';
import { dwaarkaProductSchema } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const KICKER = 'text-[12px] font-extrabold tracking-[0.26em] uppercase mb-4';
const H2 = 'font-display text-[32px] sm:text-5xl leading-[1.06] tracking-tight';

/** How the bag stands as each part of the opening scrolls past. No colour means leave it be. */
const POSES: { face: BagFace; colour?: DwaarkaPack['key'] }[] = [
  { face: 'front', colour: 'black' },
  { face: 'front', colour: 'pink' },
  { face: 'back' },
];

/**
 * The Dwaarka microsite: premium JSR raw rice, sold mainly to select traders. It quotes no
 * retail price, and every call to action is a trade enquiry.
 *
 * Everything on it is drawn from the bag's own artwork. One bag stays on screen through the
 * opening, changing colour and turning over as the text beside it scrolls; the flute in the
 * logo becomes the story of how raw rice is milled; the lace edges the sections.
 */
const DwaarkaPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = DWAARKA_TRANSLATIONS[lang];
  const [colour, setColour] = useState<DwaarkaPack['key']>('black');
  const [face, setFace] = useState<BagFace>('front');
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let current = 0;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const i = panels.current.indexOf(entry.target as HTMLDivElement);
        if (!entry.isIntersecting || i === current) continue;
        current = i;
        setFace(POSES[i].face);
        const next = POSES[i].colour;
        if (next) setColour(next);
      }
      // A thin band 70% of the way down: on a phone the bag covers the top of the screen.
    }, { rootMargin: '-69% 0px -30% 0px' });
    panels.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const panel = (i: number) => ({
    // A callback ref: it runs when React attaches the element, not during render. The rule
    // cannot tell a ref callback built by a helper from a read during render.
    // eslint-disable-next-line react-hooks/refs
    ref: (el: HTMLDivElement | null) => { panels.current[i] = el; },
    className: 'flex flex-col justify-center py-10 lg:py-16 lg:min-h-[calc(100dvh-72px)]',
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#071210] text-white font-sans">
      <SkipLink target="top" />
      <SEO schema={[dwaarkaProductSchema()]} />

      <header className="sticky top-0 z-[80] bg-[#071210]/90 backdrop-blur-md border-b border-[#F6CF63]/20">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          <Link
            to="/"
            aria-label="Back to Vagdevi Foods"
            className="lg:flex-1 inline-flex items-center gap-2.5 min-h-[44px] min-w-[44px] text-[12.5px] font-bold tracking-[0.14em] uppercase text-white/80 hover:text-[#F6CF63] transition-colors flex-shrink-0"
          >
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span>
            <Img src="images/logos/vagdevi_mark.webp" alt="" loading="eager" className="h-6 w-auto" />
            <span className="hidden sm:inline">Vagdevi Foods</span>
          </Link>
          <Link to="/dwaarka" className="flex items-center min-h-[44px]">
            <DwaarkaLogo animate className="h-[46px] w-auto" />
          </Link>
          <div className="lg:flex-1 flex items-center justify-end gap-2.5 flex-shrink-0 min-w-[72px]">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            {/* Hidden on phones, where the sticky action bar carries the same CTA. */}
            <a
              href={wa(WHATSAPP_DWAARKA_LINK)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#F6CF63] hover:bg-white text-[#071210] px-[18px] py-3 rounded-full text-[12.5px] font-extrabold tracking-[0.11em] uppercase transition-colors duration-300"
            >
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      <LanguageStrip
        className="border-b border-[#F6CF63]/20 bg-[#071210]"
        chipClassName="text-white/75 hover:bg-white/10"
        activeChipClassName="bg-[#F6CF63] text-[#071210]"
      />

      <main className="flex-1 focus:outline-none" id="top" tabIndex={-1}>
        {/* The opening: one bag, three things to say about it. `clip`, not `hidden`, because
            hidden would make this a scroll container and unpin the bag. */}
        <section className="relative overflow-x-clip">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <div className="dw-paisley absolute top-[8%] -start-16 w-[300px] sm:w-[380px] aspect-[39/70]" />
            <div className="dw-paisley hidden lg:block absolute bottom-[4%] start-[30%] w-[380px] aspect-[39/70] -scale-x-100" />
          </div>

          <div className="relative max-w-[1300px] mx-auto lg:px-6 lg:grid lg:grid-cols-2 lg:gap-8">
            <div className="sticky top-[72px] z-10 lg:order-2 self-start h-[38dvh] min-h-[270px] lg:h-[calc(100dvh-72px)] bg-[#071210] lg:bg-transparent">
              <div aria-hidden="true" className="absolute inset-0 lg:-inset-x-32 overflow-x-clip pointer-events-none">
                <div className="dw-glow bg-[radial-gradient(closest-side,rgba(246,207,99,0.34),rgba(20,90,74,0.22)_55%,transparent)]" style={{ opacity: colour === 'black' ? 1 : 0 }} />
                <div className="dw-glow bg-[radial-gradient(closest-side,rgba(228,24,124,0.5),rgba(120,10,70,0.24)_55%,transparent)]" style={{ opacity: colour === 'pink' ? 1 : 0 }} />
              </div>
              <div className="absolute inset-0 overflow-hidden lg:overflow-visible pointer-events-none">
                <Ring draw className="absolute top-1/2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 h-[128%] lg:h-auto lg:w-[min(112%,92dvh)] opacity-80" />
              </div>
              {/* Softens the edge the text scrolls under on a phone. */}
              <div aria-hidden="true" className="lg:hidden absolute top-full inset-x-0 h-7 bg-gradient-to-b from-[#071210] to-transparent pointer-events-none" />
              <div className="relative h-full py-2 lg:py-8">
                <DwaarkaBag colour={colour} face={face} onFace={setFace} />
              </div>
              <button
                type="button"
                onClick={() => setFace(face === 'front' ? 'back' : 'front')}
                aria-label={t.turnBtn}
                className="absolute bottom-3 lg:bottom-8 start-3 lg:start-0 inline-flex items-center justify-center gap-2 min-w-[44px] bg-[#071210]/80 backdrop-blur border border-[#F6CF63]/50 hover:bg-[#F6CF63] hover:text-[#071210] lg:px-4 min-h-[44px] rounded-full text-[12.5px] font-bold tracking-wide transition-colors duration-300"
              >
                <svg viewBox="0 0 20 20" aria-hidden="true" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 7A7 7 0 1 0 17 11.5M17 3v4.2h-4.2" /></svg>
                <span className="hidden lg:inline">{t.turnBtn}</span>
              </button>
            </div>

            <div className="relative lg:order-1 px-4 sm:px-6 lg:px-0">
              <div {...panel(0)}>
                {/* On a phone the bag sits right above, carrying the same logo. */}
                <DwaarkaLogo animate className="hidden lg:block w-[420px] h-auto mb-9" />
                <h1 className="font-display text-[40px] sm:text-6xl xl:text-7xl leading-[1.04] tracking-tight mb-5">
                  <span className="sr-only">Dwaarka — </span>
                  {t.heroA}<br /><span className="italic font-medium text-[#F6CF63]">{t.heroB}</span>
                </h1>
                <p className="font-serif text-[21px] sm:text-2xl leading-relaxed text-white/85 max-w-lg mb-8">{t.heroSub}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-3 items-center">
                  <a
                    href={wa(WHATSAPP_DWAARKA_LINK)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#F6CF63] text-[#071210] px-8 py-[19px] rounded-full text-[13px] font-extrabold tracking-[0.12em] uppercase transition-transform duration-300 hover:-translate-y-1"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    {t.heroCta}
                  </a>
                  <span className="text-[12.5px] font-bold tracking-wider uppercase text-white/75">{t.heroNote}</span>
                </div>
              </div>

              <div {...panel(1)}>
                <div className={`${KICKER} text-[#F6CF63]`}>{t.packKicker}</div>
                <h2 className={`${H2} mb-4`}>{t.packTitle}</h2>
                <p className="font-serif text-xl leading-relaxed text-white/80 max-w-lg mb-8">{t.packSub}</p>

                <div className="grid sm:grid-cols-2 gap-3 max-w-xl mb-7">
                  {DWAARKA_PACKS.map((p) => {
                    const active = p.key === colour;
                    return (
                      <button
                        key={p.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => { setColour(p.key); setFace('front'); }}
                        className={`text-start rounded-2xl p-5 border transition-colors duration-300 ${active ? 'border-[#F6CF63] bg-[#F6CF63]/10' : 'border-white/20 hover:border-white/50'}`}
                      >
                        <span className="flex items-center gap-3 mb-2">
                          <span className="w-6 h-6 rounded-full border-2 border-[#F6CF63] flex-shrink-0" style={{ background: p.key === 'pink' ? '#E4187C' : '#0D0D0D' }} />
                          <span className="font-display text-xl">{p.short}</span>
                        </span>
                        <span className="block text-[13.5px] leading-relaxed text-white/75">{p.pitch}</span>
                      </button>
                    );
                  })}
                </div>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 max-w-xl border-t border-[#F6CF63]/25 pt-6 mb-7">
                  {DWAARKA_SPECS.map((s) => (
                    <div key={s.k}>
                      <dt className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-[#F6CF63] mb-1">{s.k}</dt>
                      <dd className="font-display text-lg leading-snug">{s.v}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={wa(buildWhatsAppLink(`Hello, I'm a trader and would like to know about Dwaarka in the ${colour} bag (${DWAARKA_VARIETY}, raw).\n• City: \n• Firm name: \n• Monthly volume: `))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-2 min-h-[44px] text-[12px] font-extrabold tracking-[0.1em] uppercase text-[#F6CF63] hover:text-white"
                >
                  {t.ask} {DWAARKA_PACKS.find((p) => p.key === colour)!.short} <Arrow />
                </a>
              </div>

              <div {...panel(2)}>
                <div className={`${KICKER} text-[#F6CF63]`}>{t.turnKicker}</div>
                <h2 className={`${H2} mb-4`}>{t.turnTitle}</h2>
                <p className="font-serif text-xl leading-relaxed text-white/80 max-w-lg mb-8">{t.turnSub}</p>
                <div className="max-w-xl border-t border-[#F6CF63]/25">
                  {DWAARKA_COOKING.map((c) => (
                    <div key={c.t} className="py-5 border-b border-[#F6CF63]/25">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 mb-1.5">
                        <h3 className="font-display text-2xl">{c.t}</h3>
                        <span className="text-[13px] font-bold text-[#F6CF63]">{c.water} water · {c.time}</span>
                      </div>
                      <p className="text-[14.5px] leading-relaxed text-white/75">{c.d}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[13px] text-white/65 mt-4">Water is for one cup of rice, 200 g.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How raw rice is made, on the flute */}
        <section className="relative overflow-x-clip py-16 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#071210] via-[#0C2B25] to-[#071210]">
          <div className="relative max-w-[1300px] mx-auto">
            <ScrollReveal width="100%">
              <div className="max-w-2xl mb-12 lg:mb-28">
                <div className={`${KICKER} text-[#F6CF63]`}>{t.rawKicker}</div>
                <h2 className={`${H2} mb-5`}>{t.rawTitle}</h2>
                <p className="font-serif text-xl leading-relaxed text-white/80">{t.rawSub}</p>
              </div>
            </ScrollReveal>
            <DwaarkaFlute playLabel={t.play} />

            <div className="grid lg:grid-cols-3 gap-4 mt-16 sm:mt-24">
              {RICE_PROCESSES.map((r) => (
                <div key={r.name} className={`rounded-3xl overflow-hidden flex flex-col border ${r.ours ? 'border-[#F6CF63] bg-[#F6CF63]/10' : 'border-white/15 bg-white/5'}`}>
                  <Grains kind={r.key} />
                  <div className="p-7 sm:p-8 pt-4 sm:pt-4 flex flex-col gap-3 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-3xl leading-tight">{r.name}</h3>
                      {r.ours && <span className="bg-[#F6CF63] text-[#071210] px-3.5 py-2 rounded-full text-[12.5px] font-extrabold tracking-wide">Dwaarka</span>}
                    </div>
                    <p className="text-[15px] leading-relaxed text-white/75">{r.how}</p>
                    <p className="text-[15px] leading-relaxed font-semibold mt-auto">{r.plate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* For traders */}
        <section className="bg-[#FBF7EC] text-[#1C1812]">
          <Lace hanging className="bg-[#071210]" />
          <div className="py-14 sm:py-24 px-4 sm:px-6">
            <div className="max-w-[1300px] mx-auto">
              <div className="grid lg:grid-cols-[1fr_.78fr] gap-6 lg:gap-11 items-end mb-12">
                <div>
                  <div className={`${KICKER} text-[#85631A]`}>{t.tradeKicker}</div>
                  <h2 className={H2}>{t.tradeTitle}</h2>
                </div>
                <p className="font-serif text-xl leading-relaxed text-[#5E533C]">{t.tradeSub}</p>
              </div>

              <Shelf />

              <ol className="grid lg:grid-cols-3 gap-x-10 gap-y-9 mt-12 mb-10">
                {DWAARKA_STEPS.map((s) => (
                  <li key={s.n} className="flex flex-col gap-2.5">
                    <span aria-hidden="true" className="font-display text-4xl text-[#85631A]">{s.n}</span>
                    <h3 className="font-display text-2xl leading-tight">{s.t}</h3>
                    <p className="text-[15px] leading-relaxed text-[#5E533C]">{s.d}</p>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-16 sm:mb-24">
                <a href={wa(WHATSAPP_DWAARKA_LINK)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 bg-[#071210] hover:bg-brand-whatsapp text-white px-8 py-[18px] rounded-full text-[13px] font-extrabold tracking-[0.12em] uppercase transition-colors duration-300">
                  <WhatsAppIcon className="w-4 h-4" />
                  {t.heroCta}
                </a>
                <p className="text-sm text-[#5E533C]">
                  Buying for your home? <Link to="/surya" className="inline-flex items-center min-h-[44px] font-bold text-[#1C1812] underline underline-offset-4 decoration-[#C99A2E]">See Surya, our household brand</Link>
                </p>
              </div>

              <div className="grid lg:grid-cols-[1.05fr_.95fr] border border-[#EADFC2] rounded-3xl overflow-hidden bg-white">
                <div className="min-h-[300px] lg:min-h-[400px] overflow-hidden">
                  <Img src="images/shoot/silos.webp" sizes="(min-width: 1024px) 52vw, 100vw" alt="The Vagdevi mill at Yadgarpally, Miryalaguda" className="w-full h-full object-cover object-[center_60%]" />
                </div>
                <div className="p-8 sm:p-11 flex flex-col justify-center gap-5">
                  <div className="text-[12px] font-extrabold tracking-[0.24em] uppercase text-[#85631A]">{t.trustKicker}</div>
                  <h2 className="font-display text-2xl sm:text-4xl leading-tight">{t.trustTitle}</h2>
                  <p className="text-[15px] leading-relaxed text-[#5E533C]">{t.trustBody}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {t.trustChips.map((chip) => (
                      <span key={chip} className="text-[12px] font-extrabold tracking-[0.13em] uppercase text-[#5C430C] bg-[#FBF4DF] border border-[#EADFC2] px-3.5 py-2.5 rounded-full">{chip}</span>
                    ))}
                  </div>
                  <Link to="/mill" className="inline-flex items-center min-h-[44px] text-[12.5px] font-extrabold tracking-[0.14em] uppercase self-start hover:text-[#85631A]">
                    <span className="border-b-2 border-[#C99A2E] pb-1">{t.trustCta} <Arrow /></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA, made like the foot of the bag: gold, finished with lace */}
        <section className="relative overflow-hidden bg-[linear-gradient(100deg,#F3B021,#FFE36B_38%,#F8C53A_62%,#FFE98A)] text-[#1C1812]">
          <Ring className="hidden sm:block absolute -end-[120px] -bottom-[160px] w-[520px] opacity-25 [--dw-ring:#6B4A00]" />
          <div className="relative max-w-3xl mx-auto text-center pt-16 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6">
            <h2 className="font-display text-[34px] sm:text-6xl leading-[1.06] tracking-tight mb-5">{t.endTitle}</h2>
            <p className="font-serif text-xl sm:text-2xl leading-relaxed mb-9 max-w-lg mx-auto">{t.endSub}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={wa(WHATSAPP_DWAARKA_LINK)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#071210] text-white px-8 py-5 rounded-full text-[13px] font-extrabold tracking-[0.12em] uppercase transition-transform duration-300 hover:-translate-y-1"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {t.endCta}
              </a>
              <a href={COMPANY_TEL_HREF} className="inline-flex items-center gap-2.5 border-[1.5px] border-[#1C1812]/50 px-8 py-5 rounded-full text-[13px] font-extrabold tracking-[0.12em] uppercase transition-colors duration-300 hover:bg-[#1C1812]/10">
                <span dir="ltr">{COMPANY_CONTACT_PHONE}</span>
              </a>
            </div>
          </div>
          <Lace className="bg-[#071210]" />
        </section>
      </main>

      <footer className="bg-[#071210] text-white/75 py-14 px-4 sm:px-6">
        <div className="max-w-[1300px] mx-auto flex flex-wrap gap-8 items-start justify-between">
          <div className="max-w-[340px] flex flex-col gap-3.5">
            <Img src="images/logos/vagdevi_footer_logo.webp" alt="Vagdevi Food Products" sizes="150px" className="h-[42px] w-auto brightness-0 invert opacity-85 self-start" />
            <p className="font-serif text-lg leading-relaxed">Dwaarka is a brand of Vagdevi Food Products Private Limited — milled at Yadgarpally, Miryalaguda, Telangana.</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="text-[12px] font-extrabold tracking-[0.2em] uppercase text-[#F6CF63] mb-1">Trade enquiries</div>
            <a href={wa(WHATSAPP_DWAARKA_LINK)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] text-sm text-white font-semibold hover:text-[#F6CF63]">WhatsApp · {COMPANY_CONTACT_PHONE}</a>
            <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="inline-flex items-center min-h-[44px] text-[13.5px] hover:text-[#F6CF63]">{COMPANY_CONTACT_EMAIL}</a>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="text-[12px] font-extrabold tracking-[0.2em] uppercase text-[#F6CF63] mb-1">Compliance</div>
            <span className="text-[12.5px]">FSSAI 13618008000475</span>
            <span className="text-[12.5px]">ISO 22000:2018</span>
            <Link to="/" className="inline-flex items-center min-h-[44px] text-[12.5px] text-[#F6CF63] font-semibold hover:text-white">The mill behind Dwaarka <Arrow /></Link>
          </div>
        </div>
        <div className="max-w-[1300px] mx-auto mt-[34px] border-t border-white/10 pt-[22px] flex flex-wrap gap-3.5 justify-between text-[13px] text-white/60">
          <span>© {new Date().getFullYear()} {COMPANY_NAME}.</span>
          <span>Love in every bite.</span>
        </div>
      </footer>

      {/* Bottom padding on mobile keeps the sticky action bar from covering the footer. */}
      <div className="h-[68px] lg:hidden" aria-hidden="true" />
      <WhatsAppFAB link={WHATSAPP_DWAARKA_LINK} />
      <MobileActionBar whatsappLink={WHATSAPP_DWAARKA_LINK} whatsappLabel={t.navCta} />
    </div>
  );
};

export default DwaarkaPage;
