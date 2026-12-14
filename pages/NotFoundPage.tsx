import React from 'react';
import { Link } from 'react-router';
import SEO from '../components/SEO';
import WhatsAppIcon from '../components/WhatsAppIcon';
import Img from '../components/Img';
import { BTN_CHAT, BTN_QUIET, H1, LEAD, WRAP } from '../components/Warm';
import { NAV_LINKS, WHATSAPP_HELLO_LINK } from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

/**
 * Shown for any path the router does not know. Most people who land here followed an old
 * link, so the job is to get them moving again: every page is one tap away, and so are we.
 */
const NotFoundPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  return (
    <section className={`${WRAP} py-14 sm:py-24 grid lg:grid-cols-[1.2fr_.8fr] gap-12 items-center`}>
      <SEO title="Page not found" description="This page does not exist. Find the mill, products, exports and contact details from here." noindex />
      <div>
        <h1 className={`${H1} mb-5`}>This plate’s empty</h1>
        <p className={`${LEAD} max-w-[42ch] mb-8`}>The page you were after has moved, or was never here. Try one of these, or just ask us.</p>
        <nav aria-label="Pages" className="flex flex-wrap gap-3">
          {NAV_LINKS.map((link) => <Link key={link.path} to={link.path} className={BTN_QUIET}>{t[link.labelKey]}</Link>)}
          <a href={wa(WHATSAPP_HELLO_LINK)} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.ctaWhatsapp}</a>
        </nav>
      </div>
      <div className="rounded-full overflow-hidden aspect-square max-w-[380px] mx-auto border-[12px] border-white">
        <Img src="images/shoot/hands_pour.webp" alt="" sizes="570px" className="w-full h-full object-cover object-[35%_center]" />
      </div>
    </section>
  );
};

export default NotFoundPage;
