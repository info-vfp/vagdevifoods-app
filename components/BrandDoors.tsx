import React from 'react';
import { Link } from 'react-router-dom';
import Arrow from './Arrow';
import Img from './Img';
import {
  DWAARKA_MEDALLION_URL, DWAARKA_PACK_BLACK_URL, FESTIVAL_LOGO_URL, FESTIVAL_PACK_PINK_URL, SURYA_PACK_PINK_URL,
  TAMIL_EXPRESS_LOGO_URL, TAMIL_EXPRESS_PACK_URL,
} from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';

/** The brands as coloured doors, each with its bag standing in it. */
const BrandDoors: React.FC = () => {
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];
  const brands = [
    {
      path: '/surya', name: 'Surya', logo: 'images/logos/surya_brand_logo.webp', pack: SURYA_PACK_PINK_URL, packSm: '', cta: t.suryaCta,
      line: 'For every day. Pink for pulao, black for sambar, and a bag that lasts the month.',
      door: 'bg-[linear-gradient(165deg,#E4187C,#A00B54)] text-white', ring: 'bg-white/20',
    },
    {
      path: '/festival', name: 'Festival', logo: FESTIVAL_LOGO_URL, pack: FESTIVAL_PACK_PINK_URL, packSm: 'images/products/festival/pack_pink_jsr-sm.webp', cta: t.festivalCta,
      line: 'For the big days, when the whole family comes home and the pots get bigger.',
      door: 'bg-[linear-gradient(165deg,#FFE27A,#FBC24B_50%,#F59A2E)] text-brand-dark', ring: 'bg-white/50',
    },
    {
      path: '/tamil-express', name: 'Tamil Express', logo: TAMIL_EXPRESS_LOGO_URL, pack: TAMIL_EXPRESS_PACK_URL, packSm: 'images/products/tamil-express/pack_ponni-sm.webp', cta: t.tamilCta,
      line: 'Aged Akshaya Ponni: soft, fragrant and a little sweet, from the house of Surya.',
      door: 'bg-[linear-gradient(165deg,#2A2418,#0F0F0F)] text-white', ring: 'bg-[#FFC72C]/25',
    },
    {
      path: '/dwaarka', name: 'Dwaarka', logo: DWAARKA_MEDALLION_URL, pack: DWAARKA_PACK_BLACK_URL, packSm: 'images/products/dwaarka/pack_black_jsr-sm.webp', cta: t.dwaarkaCta,
      line: 'Our premium raw rice, kept for a small circle of traders.',
      door: 'bg-[linear-gradient(165deg,#12493D,#071210)] text-white', ring: 'bg-[#F6CF63]/25',
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-16 sm:pt-24 gap-y-24">
      {brands.map((b) => (
        <Link key={b.path} to={b.path} className={`group relative rounded-[36px] px-7 pb-8 flex flex-col items-center text-center ${b.door}`}>
          <span className="relative -mt-16 sm:-mt-24 h-[290px] sm:h-[340px] w-full grid place-items-center">
            <span aria-hidden="true" className={`absolute w-[210px] h-[210px] rounded-full top-1/2 -translate-y-1/3 ${b.ring}`} />
            <Img src={b.pack} srcSet={b.packSm ? `/${b.packSm} 300w, /${b.pack} ${b.path === '/tamil-express' ? 733 : 640}w` : undefined} sizes="220px" alt={`${b.name} rice bag`} className="relative h-[290px] sm:h-[340px] w-auto drop-shadow-[0_22px_26px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:rotate-2" />
          </span>
          <span className="h-[84px] grid place-items-center my-4">
            <Img src={b.logo} alt={b.name} className="max-h-[84px] max-w-[190px] w-auto h-auto" />
          </span>
          <span lang="en" className="text-[19px] leading-relaxed mb-6 max-w-[26ch]">{b.line}</span>
          <span className="mt-auto inline-flex items-center gap-2 min-h-[50px] px-6 rounded-full bg-white text-brand-dark text-[17px] font-semibold">{b.cta} <Arrow /></span>
        </Link>
      ))}
    </div>
  );
};

export default BrandDoors;
