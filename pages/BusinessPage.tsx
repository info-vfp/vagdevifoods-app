import React, { useState } from 'react';
import SEO from '../components/SEO';
import Img from '../components/Img';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { BTN_CHAT, BTN_MAIN, H1, H2, LEAD, Print, WRAP } from '../components/Warm';
import { EXPORT_PROPS, EXPORT_SPECS, WHATSAPP_BULK_QUOTE_LINK, buildWhatsAppLink } from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { exportSpecSchemas } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const SPEC_TABS: { key: 'sona' | 'steam'; label: string }[] = [
  { key: 'sona', label: 'Sona Masoori' },
  { key: 'steam', label: 'Steam rice' },
];

const LAB_REPORT_LINK = buildWhatsAppLink('Please send the Vagdevi Foods export specification sheet and a recent lab report.');

const BusinessPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];
  const [spec, setSpec] = useState<'sona' | 'steam'>('sona');

  return (
    <div className="overflow-x-clip">
      <SEO schema={exportSpecSchemas()} />

      <section className={`${WRAP} pt-10 sm:pt-16 pb-16 sm:pb-24 grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-16 items-center`}>
        <div>
          <h1 className={`${H1} !text-[42px] sm:!text-[60px] lg:!text-[68px] mb-6`}>{t.exportsTitle}</h1>
          <p className={`${LEAD} max-w-[46ch] mb-8`}>
            We’re a registered rice exporter. Tell us what you need and where it’s going, and we’ll send back a price, a lab report and a date.
          </p>
          <a href={wa(WHATSAPP_BULK_QUOTE_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.enquire}</a>
        </div>
        <div className="rounded-[36px] overflow-hidden aspect-[4/3] lg:aspect-[4/5]">
          <Img src="images/shoot/warehouse.webp" loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 800px, 95vw" alt="Jute sacks and a mountain of paddy inside the mill’s godown" className="vf-settle w-full h-full object-cover" />
        </div>
      </section>

      <section className="bg-haldi-soft py-16 sm:py-24">
        <div className={`${WRAP} grid sm:grid-cols-3 gap-9 lg:gap-14`}>
          {EXPORT_PROPS.map((e) => (
            <div key={e.t}>
              <h2 className="font-head font-semibold text-[27px] leading-tight text-brand-dark mb-2.5">{e.t}</h2>
              <p className="text-[18px] leading-relaxed text-text-body">{e.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-28">
        <div className={`${WRAP} !max-w-[900px]`}>
          <div className="flex flex-wrap gap-5 items-center justify-between mb-7">
            <h2 className={H2}>{t.specsTitle}</h2>
            <div className="flex gap-1.5 p-1.5 rounded-full bg-haldi-soft">
              {SPEC_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={spec === tab.key}
                  aria-controls={`spec-${tab.key}`}
                  onClick={() => setSpec(tab.key)}
                  className={`px-5 min-h-[46px] rounded-full text-[17px] font-semibold transition-colors duration-200 ${spec === tab.key ? 'bg-white text-brand-dark' : 'text-text-body hover:text-brand-dark'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Both grades are in the page and the inactive one is hidden, so the steam-rice
              specification is crawlable too. */}
          {SPEC_TABS.map((tab) => (
            <dl key={tab.key} id={`spec-${tab.key}`} hidden={spec !== tab.key} className="bg-white rounded-[28px] px-6 sm:px-9 py-3">
              {EXPORT_SPECS[tab.key].map((row) => (
                <div key={row.p} className="flex items-baseline justify-between gap-5 py-4 border-b border-brand-line last:border-0">
                  <dt className="text-[18px] text-text-body">{row.p}</dt>
                  <dd className="font-head font-semibold text-[21px] sm:text-[23px] text-brand-dark text-end">{row.v}</dd>
                </div>
              ))}
            </dl>
          ))}
          <p className="text-[17px] leading-relaxed text-text-muted mt-5">These are typical figures. Every shipment comes with its own signed lab report, and we’re happy to quote to your specification.</p>
        </div>
      </section>

      <section className="pb-16 sm:pb-28">
        <div className={`${WRAP} grid lg:grid-cols-2 gap-10 lg:gap-20 items-center`}>
          <Print src="images/shoot/sample.webp" alt="Two of the lab team and a driver checking a tray of paddy beside a truck" caption="Checking the load, together" tilt={-1.4} sizes="(min-width: 1024px) 560px, 92vw" pos="45% center" />
          <div>
            <h2 className={`${H2} mb-5`}>We check it coming in and going out</h2>
            <p className="text-[19px] leading-relaxed text-text-body max-w-[52ch] mb-7">
              Every truck is sampled at the gate for moisture and quality, and anything that isn’t right goes back. Once it’s milled we test it again for whiteness, length and broken grain before a single bag is stitched.
            </p>
            <a href={wa(LAB_REPORT_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_MAIN}>Ask for a lab report</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessPage;
