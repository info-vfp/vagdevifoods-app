import React from 'react';
import { Link } from 'react-router';
import {
  BuildingStorefrontIcon, CheckCircleIcon, ChevronRightIcon, HomeIcon, ScaleIcon, TruckIcon, UserGroupIcon,
} from '@heroicons/react/24/outline';
import Img from './Img';
import WhatsAppIcon from './WhatsAppIcon';
import {
  BRAND_LINKS, RICE_VARIETIES_DATA, WHATSAPP_FIND_SHOP_LINK, WHATSAPP_STOCKIST_LINK, buildRateLink,
} from '../constants';
import { ORDER_TRANSLATIONS } from '../content/orderTranslations';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

/*
 * The practical blocks shared by the home page and Our rice: the three rices with a way to
 * ask today's rate, a path for each kind of visitor, the brands and the reasons to trust the
 * mill. Each is compact on purpose: on a phone a visitor should see what we sell and how to
 * order within a screen or two, without a long scroll through pictures.
 */

const WA_BUTTON =
  'inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-brand-whatsapp hover:bg-[#076B34] text-white text-[17px] font-semibold transition-colors';

/** Which bag each rice comes in, as a small picture beside it. */
const BAG_FOR: Record<string, string> = {
  JSR: 'images/products/surya/pack_pink_jsr.webp',
  HMT: 'images/products/surya/pack_black_hmt.webp',
  RNR: 'images/products/varieties/rnr_rice.webp',
};

/** JSR, HMT and RNR: what each is for, how it comes, and "ask today's rate". */
export const RiceCards: React.FC<{ headingLevel?: 'h2' | 'h3'; eager?: boolean }> = ({ headingLevel = 'h3', eager }) => {
  const { lang } = useLanguage();
  const t = ORDER_TRANSLATIONS[lang];
  const wa = useWa();
  const Heading = headingLevel;
  return (
    <>
      <div className="grid md:grid-cols-3 gap-4">
        {RICE_VARIETIES_DATA.map((v, i) => (
          <article key={v.name} className="bg-white rounded-[24px] p-5 sm:p-6 flex flex-col shadow-[0_14px_34px_-26px_rgba(58,27,18,0.5)]">
            <div className="flex items-center gap-4 mb-4">
              <span className="w-[72px] h-[72px] flex-shrink-0 rounded-full overflow-hidden border-4 border-haldi-soft grid place-items-center bg-haldi-soft">
                <Img
                  src={v.name === 'RNR' ? v.imageUrl : BAG_FOR[v.name]}
                  alt=""
                  sizes="72px"
                  loading={eager && i === 0 ? 'eager' : undefined}
                  className={v.name === 'RNR' ? 'w-full h-full object-cover' : 'h-[64px] w-auto'}
                />
              </span>
              <div>
                <Heading lang="en" className="font-head font-semibold text-[28px] leading-none text-brand-dark">{v.name}</Heading>
                <p lang="en" className="text-[16px] text-text-body mt-1">{v.altName}</p>
              </div>
            </div>
            <p className="text-[18px] leading-snug text-brand-dark mb-1">
              <span className="font-semibold">{t.bestFor}:</span> {t.dishes[v.name as 'JSR' | 'HMT' | 'RNR']}
            </p>
            <p className="text-[17px] text-text-body mb-5">{t.comesAs}</p>
            <a href={wa(buildRateLink(`${v.name} (${v.altName})`))} target="_blank" rel="noopener noreferrer" className={`${WA_BUTTON} mt-auto`}>
              <WhatsAppIcon className="w-5 h-5" />
              {t.rateCta}
            </a>
          </article>
        ))}
      </div>
      <p className="mt-4 text-[18px] font-semibold text-brand-dark" dir="auto">{t.bags}</p>
    </>
  );
};

/** One row per kind of visitor, each going straight to what they need. */
export const NeedPaths: React.FC = () => {
  const { lang } = useLanguage();
  const t = ORDER_TRANSLATIONS[lang];
  const wa = useWa();
  const rows = [
    { key: 'shop', Icon: BuildingStorefrontIcon, href: wa(WHATSAPP_STOCKIST_LINK) },
    { key: 'cater', Icon: UserGroupIcon, to: '/festival' },
    { key: 'bulk', Icon: TruckIcon, to: '/business' },
    { key: 'home', Icon: HomeIcon, href: wa(WHATSAPP_FIND_SHOP_LINK) },
    { key: 'farm', Icon: ScaleIcon, to: '/contact' },
  ] as const;
  const cls =
    'flex items-center gap-4 min-h-[72px] px-4 sm:px-5 py-3 bg-white rounded-[20px] shadow-[0_10px_26px_-22px_rgba(58,27,18,0.55)] hover:bg-haldi-soft/60 transition-colors';
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {rows.map((r) => {
        const p = t.paths[r.key];
        const inner = (
          <>
            <span className="w-12 h-12 flex-shrink-0 rounded-full bg-haldi-soft grid place-items-center text-jaju">
              <r.Icon className="w-6 h-6" aria-hidden="true" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block font-head font-semibold text-[20px] leading-tight text-brand-dark">{p.t}</span>
              <span className="block text-[16px] leading-snug text-text-body">{p.d}</span>
            </span>
            <ChevronRightIcon className="w-5 h-5 flex-shrink-0 text-jaju rtl:-scale-x-100" aria-hidden="true" />
          </>
        );
        return (
          <li key={r.key}>
            {'to' in r ? (
              <Link to={r.to} className={cls}>{inner}</Link>
            ) : (
              <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
            )}
          </li>
        );
      })}
    </ul>
  );
};

/** The four brands as small tiles: the bag, its name and one line. */
export const BrandTiles: React.FC = () => {
  const { lang } = useLanguage();
  const t = ORDER_TRANSLATIONS[lang];
  const BAGS: Record<string, string> = {
    '/surya': 'images/products/surya/pack_pink_jsr.webp',
    '/dwaarka': 'images/products/dwaarka/pack_black_jsr.webp',
    '/festival': 'images/products/festival/pack_pink_jsr.webp',
    '/tamil-express': 'images/products/tamil-express/pack_ponni.webp',
  };
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {BRAND_LINKS.map((b) => (
        <li key={b.path}>
          <Link
            to={b.path}
            className="group flex flex-col items-center text-center h-full bg-white rounded-[24px] px-3 pt-5 pb-4 shadow-[0_14px_34px_-26px_rgba(58,27,18,0.5)] hover:bg-haldi-soft/60 transition-colors"
          >
            <Img src={BAGS[b.path]} alt="" sizes="(min-width: 1024px) 110px, 90px" className="h-[150px] sm:h-[180px] w-auto drop-shadow-[0_12px_16px_rgba(58,27,18,0.3)] transition-transform duration-300 group-hover:-translate-y-1" />
            <span lang="en" className="mt-3 font-head font-semibold text-[21px] leading-tight text-brand-dark">{b.name}</span>
            <span className="mt-1 text-[15px] leading-snug text-text-body">{t.brandLines[b.name] ?? b.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

/** Four plain reasons to trust the mill. */
export const TrustList: React.FC = () => {
  const { lang } = useLanguage();
  const t = ORDER_TRANSLATIONS[lang];
  return (
    <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
      {t.trust.map((line) => (
        <li key={line} className="flex items-start gap-3 text-[18px] leading-snug text-brand-dark">
          <CheckCircleIcon className="w-7 h-7 flex-shrink-0 text-leaf" aria-hidden="true" />
          <span className="pt-0.5">{line}</span>
        </li>
      ))}
    </ul>
  );
};

