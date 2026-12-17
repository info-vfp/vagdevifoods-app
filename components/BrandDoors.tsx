import React from 'react';
import { Link } from 'react-router';
import Arrow from './Arrow';
import Img from './Img';
import {
  DWAARKA_MEDALLION_URL, DWAARKA_PACK_BLACK_URL, FESTIVAL_LOGO_URL, FESTIVAL_PACK_PINK_URL, SURYA_PACK_PINK_URL,
  TAMIL_EXPRESS_LOGO_URL, TAMIL_EXPRESS_PACK_URL,
} from '../constants';
import { IMAGE_SIZES } from '../content/imageSizes';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';

/** How wide an image is drawn at a given height (or within a width cap), for `sizes`. */
const drawnWidth = (src: string, height: number, maxWidth = Infinity) => {
  const s = IMAGE_SIZES[src];
  return s ? Math.ceil(Math.min(maxWidth, (height * s.w) / s.h)) : maxWidth;
};

/** The size hint for a bag standing in a door; reused wherever the same bag appears beside the doors. */
export const doorPackSizes = (pack: string) =>
  `(min-width: 640px) ${drawnWidth(pack, 340)}px, ${drawnWidth(pack, 200)}px`;

/**
 * The brands as coloured doors, each with its bag standing in it. On a phone the doors stand
 * two by two with smaller bags, and the button shrinks to its arrow (the words stay for screen
 * readers), so all four fit in about one screen instead of three.
 */
const BrandDoors: React.FC = () => {
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];
  const brands = [
    {
      path: '/surya', name: 'Surya', logo: 'images/logos/surya_brand_logo.webp', pack: SURYA_PACK_PINK_URL, cta: t.suryaCta,
      line: 'For every day. Pink for pulao, black for sambar, and a bag that lasts the month.',
      door: 'bg-[linear-gradient(165deg,#E4187C,#A00B54)] text-white', ring: 'bg-white/20',
    },
    {
      path: '/festival', name: 'Festival', logo: FESTIVAL_LOGO_URL, pack: FESTIVAL_PACK_PINK_URL, cta: t.festivalCta,
      line: 'For the big days, when the whole family comes home and the pots get bigger.',
      door: 'bg-[linear-gradient(165deg,#FFE27A,#FBC24B_50%,#F59A2E)] text-brand-dark', ring: 'bg-white/50',
    },
    {
      path: '/tamil-express', name: 'Tamil Express', logo: TAMIL_EXPRESS_LOGO_URL, pack: TAMIL_EXPRESS_PACK_URL, cta: t.tamilCta,
      line: 'Aged Akshaya Ponni: soft, fragrant and a little sweet, from the house of Surya.',
      door: 'bg-[linear-gradient(165deg,#2A2418,#0F0F0F)] text-white', ring: 'bg-[#FFC72C]/25',
    },
    {
      path: '/dwaarka', name: 'Dwaarka', logo: DWAARKA_MEDALLION_URL, pack: DWAARKA_PACK_BLACK_URL, cta: t.dwaarkaCta,
      line: 'Our premium raw rice, kept for a small circle of traders.',
      door: 'bg-[linear-gradient(165deg,#12493D,#071210)] text-white', ring: 'bg-[#F6CF63]/25',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 pt-12 sm:pt-24 gap-y-16 sm:gap-y-24">
      {brands.map((b) => (
        <Link key={b.path} to={b.path} className={`group relative rounded-[26px] sm:rounded-[36px] px-3 sm:px-7 pb-5 sm:pb-8 flex flex-col items-center text-center ${b.door}`}>
          <span className="relative -mt-12 sm:-mt-24 h-[200px] sm:h-[340px] w-full grid place-items-center">
            <span aria-hidden="true" className={`absolute w-[130px] h-[130px] sm:w-[210px] sm:h-[210px] rounded-full top-1/2 -translate-y-1/3 ${b.ring}`} />
            <Img src={b.pack} sizes={doorPackSizes(b.pack)} alt={`${b.name} rice bag`} className="relative h-[200px] sm:h-[340px] w-auto drop-shadow-[0_22px_26px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:rotate-2" />
          </span>
          <span className="h-[56px] sm:h-[84px] grid place-items-center my-3 sm:my-4">
            <Img
              src={b.logo}
              sizes={`(min-width: 640px) ${drawnWidth(b.logo, 84, 190)}px, ${drawnWidth(b.logo, 56, 130)}px`}
              alt={b.name}
              className="max-h-[56px] max-w-[130px] sm:max-h-[84px] sm:max-w-[190px] w-auto h-auto"
            />
          </span>
          <span lang="en" className="text-[15px] leading-snug sm:text-[19px] sm:leading-relaxed mb-4 sm:mb-6 max-w-[26ch]">{b.line}</span>
          <span className="mt-auto inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] sm:min-h-[50px] sm:px-6 rounded-full bg-white text-brand-dark text-[17px] font-semibold">
            <span className="sr-only sm:not-sr-only">{b.cta}</span> <Arrow />
          </span>
        </Link>
      ))}
    </div>
  );
};

export default BrandDoors;
