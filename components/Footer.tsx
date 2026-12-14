import React from 'react';
import Img from './Img';
import { Link } from 'react-router';
import { Wall } from './Warm';
import {
  NAV_LINKS, BRAND_LINKS, SHORT_COMPANY_NAME, COMPANY_NAME, FOOTER_LOGO_URL, COMPANY_CONTACT_EMAIL,
  COMPANY_CONTACT_PHONE, COMPANY_TEL_HREF, MILL_ADDRESS_LINES, WHATSAPP_BULK_QUOTE_LINK,
} from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

const LINK = 'inline-flex items-center min-h-[40px] text-[17px] text-white/90 hover:text-haldi transition-colors duration-200';

/** Every page ends at the painted wall by the mill gate. */
const Footer: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  return (
    <footer className="bg-jaju-dark text-white">
      <Wall />
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr_1.2fr] gap-10 mb-12">
          <div>
            <Img src={FOOTER_LOGO_URL} sizes="190px" alt={`${SHORT_COMPANY_NAME} Logo`} className="h-14 w-auto brightness-0 invert mb-5" />
            <p lang="en" className="text-[18px] leading-relaxed text-white/90 max-w-xs">
              A rice mill in Yadgarpally, just outside Miryalaguda. Feeding people since 2017.
            </p>
          </div>

          <nav aria-label={t.explore} className="flex flex-col">
            {NAV_LINKS.map((link) => <Link key={link.path} to={link.path} className={LINK}>{t[link.labelKey]}</Link>)}
          </nav>

          <nav aria-label={t.navBrands} className="flex flex-col">
            {BRAND_LINKS.map((b) => <Link key={b.path} to={b.path} className={LINK}>{b.name}</Link>)}
          </nav>

          <div className="flex flex-col">
            <a href={wa(WHATSAPP_BULK_QUOTE_LINK)} target="_blank" rel="noopener noreferrer" className={LINK}>{t.wa}</a>
            <a href={COMPANY_TEL_HREF} className={LINK}><span dir="ltr">{COMPANY_CONTACT_PHONE}</span></a>
            <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className={LINK}>{COMPANY_CONTACT_EMAIL}</a>
            <p className="text-[16px] leading-relaxed text-white/80 mt-2">{t.hours}</p>
            <p lang="en" className="text-[16px] leading-relaxed text-white/80 mt-2">{MILL_ADDRESS_LINES.join(' ')}</p>
          </div>
        </div>

        <div lang="en" className="border-t border-white/20 pt-6 flex flex-col sm:flex-row gap-3 justify-between text-[15px] text-white/80">
          <span>© {new Date().getFullYear()} {COMPANY_NAME}</span>
          <span>FSSAI 13618008000475 · ISO 22000:2018 · APEDA 221976 · IEC AAGCV1018C</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
