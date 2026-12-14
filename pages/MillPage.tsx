import React from 'react';
import SEO from '../components/SEO';
import Img from '../components/Img';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { BTN_CHAT, BTN_QUIET, H1, H2, LEAD, Muggu, Print, WRAP } from '../components/Warm';
import { GOOGLE_MAPS_SHARE_URL, WHATSAPP_MILL_VISIT_LINK } from '../constants';
import { MILL_STAGES, MILL_MACHINERY, MILL_ALBUM } from '../content/millJourney';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const MillPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  return (
    <div className="overflow-x-clip">
      <SEO />

      <section className={`${WRAP} pt-10 sm:pt-16 pb-12 sm:pb-20`}>
        <h1 className={`${H1} max-w-[14ch] mb-6`}>{t.millTitle}</h1>
        <p className={`${LEAD} max-w-[52ch] mb-10`}>{t.millSub}</p>
        <div className="rounded-[36px] overflow-hidden h-[min(64dvh,620px)]">
          <Img src="images/shoot/leaving.webp" loading="eager" fetchPriority="high" sizes="(min-width: 1240px) 1180px, 95vw" alt="The team walking in through the mill gate" className="vf-settle w-full h-full object-cover object-[center_75%]" />
        </div>
      </section>

      {/* Eight stops along one path. The path is a dotted line of grain down the middle. */}
      <section className="pb-16 sm:pb-28">
        <ol className={`${WRAP} relative flex flex-col gap-16 sm:gap-24`}>
          <div aria-hidden="true" className="hidden lg:block absolute inset-y-10 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-[10px] bg-[radial-gradient(ellipse_4px_7px,#E0A23A_98%,transparent)] bg-[length:10px_26px]" />
          {MILL_STAGES.map((s, i) => (
            <li key={s.n} className="relative grid lg:grid-cols-2 gap-7 lg:gap-28 items-center">
              <div className={`rounded-[32px] overflow-hidden aspect-[4/3] ${i % 2 ? 'lg:order-2' : ''}`}>
                <Img src={s.src} alt={s.title} sizes="(min-width: 1024px) 530px, 92vw" className="w-full h-full object-cover" style={{ objectPosition: s.pos }} />
              </div>
              <span aria-hidden="true" className="absolute top-4 start-4 lg:top-1/2 lg:start-1/2 lg:-translate-x-1/2 lg:rtl:translate-x-1/2 lg:-translate-y-1/2 w-[58px] h-[58px] rounded-full bg-haldi text-brand-dark grid place-items-center font-head font-semibold text-[26px] border-4 border-brand-bg">{i + 1}</span>
              <div>
                <h2 className="font-head font-semibold text-[28px] sm:text-[38px] leading-[1.12] text-brand-dark mb-3">{s.title}</h2>
                <p className="text-[19px] sm:text-[20px] leading-relaxed text-text-body max-w-[48ch]">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-brand-dark text-white py-16 sm:py-28">
        <div className={`${WRAP} grid lg:grid-cols-3 gap-5`}>
          {MILL_MACHINERY.map((m) => (
            <div key={m.t} className="rounded-[28px] overflow-hidden bg-white/5">
              <div className="aspect-[4/3] overflow-hidden">
                <Img src={m.src} alt={m.tag} sizes="(min-width: 1024px) 380px, 92vw" className="w-full h-full object-cover" style={{ objectPosition: m.pos }} />
              </div>
              <div className="p-7">
                <h2 className="font-head font-semibold text-[26px] leading-tight text-haldi mb-2">{m.t}</h2>
                <p className="text-[18px] leading-relaxed text-white/85">{m.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-haldi-soft py-16 sm:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} mb-10 text-center`}>{t.albumTitle}</h2>
          <div className="columns-2 lg:columns-3 gap-4 sm:gap-6">
            {MILL_ALBUM.map((p, i) => (
              <Print key={p.src} className="mb-4 sm:mb-6 break-inside-avoid" src={p.src} alt={p.alt} caption={p.cap} ratio={p.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} tilt={[-1, 0.8, 1.2, -0.6][i % 4]} sizes="(min-width: 1024px) 380px, 46vw" pos={p.pos} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-haldi overflow-hidden py-16 sm:py-28">
        <Muggu className="absolute -top-40 -start-40 w-[560px] text-white/70" />
        <div className={`${WRAP} relative text-center`}>
          <h2 className={`${H2} mb-4`}>{t.visitTitle}</h2>
          <p className={`${LEAD} !text-brand-dark max-w-[44ch] mx-auto mb-8`}>{t.visitSub}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href={wa(WHATSAPP_MILL_VISIT_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.visitCta}</a>
            <a href={GOOGLE_MAPS_SHARE_URL} target="_blank" rel="noopener noreferrer" className={BTN_QUIET}>Get directions</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MillPage;
