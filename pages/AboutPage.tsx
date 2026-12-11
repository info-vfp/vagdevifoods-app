import React from 'react';
import Arrow from '../components/Arrow';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Img from '../components/Img';
import ScrollReveal from '../components/ScrollReveal';
import { H1, H2, LEAD, LINK, Muggu, Print, WRAP } from '../components/Warm';
import { CERTIFICATIONS } from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';

const S = 'images/shoot/';
const P = 'text-[19px] sm:text-[21px] leading-relaxed text-text-body max-w-[60ch]';

const AboutPage: React.FC = () => {
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  return (
    <div className="overflow-x-clip">
      <SEO />

      <section className={`${WRAP} pt-8 sm:pt-12 pb-16 sm:pb-24`}>
        <div className="rounded-[36px] overflow-hidden h-[min(62dvh,600px)] mb-10 sm:mb-14">
          <Img src={`${S}crew_heap.webp`} loading="eager" fetchPriority="high" sizes="(min-width: 1240px) 1180px, 95vw" alt="Three of the mill crew resting on a golden heap of paddy in the evening sun" className="vf-settle w-full h-full object-cover object-[center_40%]" />
        </div>
        <h1 className={`${H1} max-w-[15ch] mb-7`}>{t.aboutTitle}</h1>
        <p className={`${LEAD} max-w-[56ch]`}>
          Vagdevi Foods is a rice mill in Yadgarpally, just outside Miryalaguda. We opened our doors in 2017, but the people who run it have been buying and milling paddy for more than thirty years.
        </p>
      </section>

      <section className="bg-haldi-soft py-16 sm:py-28">
        <div className={`${WRAP} grid lg:grid-cols-[.95fr_1.05fr] gap-10 lg:gap-20 items-center`}>
          <Print src={`${S}hall.webp`} alt="Farmers at the counter of the paddy hall" caption="The counter where every farmer is paid" tilt={-1.5} sizes="(min-width: 1024px) 560px, 92vw" />
          <div>
            <h2 className={`${H2} mb-5`}>The farmer goes home paid</h2>
            <div className="flex flex-col gap-4">
              <p className={P}>Farmers from the villages around us drive their paddy straight to our gate. We weigh it, check it and settle the price on the same visit, and the money goes into their own bank account.</p>
              <p className={P}>Do that fairly for long enough and people come back. Season after season, good paddy keeps arriving at our door, and that is where good rice begins.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-28">
        <div className={`${WRAP} grid lg:grid-cols-[1.05fr_.95fr] gap-10 lg:gap-20 items-center`}>
          <div className="lg:order-2">
            <Print src={`${S}inspect.webp`} alt="A man in a white shirt studying a handful of rice beside the milling machines" caption="The machines are good. A second look is better." tilt={1.5} sizes="(min-width: 1024px) 560px, 92vw" />
          </div>
          <div>
            <h2 className={`${H2} mb-5`}>We still look at the rice ourselves</h2>
            <div className="flex flex-col gap-4">
              <p className={P}>Our mill has silos, SATAKE polishers and optical sorters, and we’re proud of every one of them. But you’ll still find someone stopping at the line to scoop up a handful and hold it to the light.</p>
              <p className={P}>Rice is dried, milled, sorted and packed right here. Nothing is sent out to be done elsewhere, so when you open a bag you know exactly whose work it is.</p>
              <Link to="/mill" className={LINK}>{t.seeMill} <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-jaju text-white overflow-hidden py-20 sm:py-32">
        <Muggu className="absolute top-1/2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 w-[900px] max-w-none text-white/15" />
        <ScrollReveal width="100%">
          <p className={`${WRAP} relative font-head font-semibold text-[32px] sm:text-[52px] leading-[1.2] text-center max-w-[900px] [text-wrap:balance]`}>{t.promise}</p>
        </ScrollReveal>
      </section>

      <section className="py-16 sm:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} mb-4`}>The paperwork, in case you’re wondering</h2>
          <p className={`${LEAD} max-w-[56ch] mb-10`}>We’re certified for food safety, licensed to make food and registered to export it. Ask us for full copies any time.</p>
          <div className="grid sm:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((c) => (
              <div key={c.name} className="bg-white rounded-[28px] overflow-hidden flex flex-col">
                <div className="h-[190px] overflow-hidden bg-brand-cream">
                  <Img src={c.src} alt={`${c.name} certificate`} sizes="(min-width: 640px) 380px, 92vw" className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="font-head font-semibold text-[23px] leading-tight text-brand-dark mb-2">{c.name}</h3>
                  <p className="text-[17px] leading-relaxed text-text-body mb-3">{c.description}</p>
                  <p className="text-[16px] leading-relaxed text-text-muted">{c.numberLabel} {c.number}<br />Valid to {c.validTo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
