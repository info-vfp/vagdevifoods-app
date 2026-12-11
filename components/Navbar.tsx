import React, { useEffect, useState } from 'react';
import Img from './Img';
import { Link, useLocation } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { NAV_LINKS, SHORT_COMPANY_NAME, NAV_LOGO_URL, WHATSAPP_BULK_QUOTE_LINK } from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import LanguageStrip from './LanguageStrip';
import WhatsAppIcon from './WhatsAppIcon';
import type { NavLink as NavLinkType } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  // Escape closes the open menu, as it does for any disclosure a keyboard user can open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-[80] bg-brand-cream/90 backdrop-blur-md border-b border-brand-line">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 h-[74px]">
        <Link to="/" aria-label={`${SHORT_COMPANY_NAME} — home`} className="flex items-center min-h-[44px] flex-shrink-0">
          <Img src={NAV_LOGO_URL} loading="eager" alt={`${SHORT_COMPANY_NAME} Logo`} className="h-9 md:h-10 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 ms-auto">
          {NAV_LINKS.map((link: NavLinkType) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                className={`px-1.5 xl:px-3 py-2 text-[11px] xl:text-[11.5px] font-bold uppercase tracking-normal xl:tracking-wider border-b-2 transition-colors duration-300 whitespace-nowrap ${active
                  ? 'text-brand-orange-ink border-brand-secondary'
                  : 'text-brand-primary border-transparent hover:text-brand-orange-ink'
                  }`}
              >
                {t[link.labelKey]}
              </Link>
            );
          })}
          <Link
            to="/surya"
            className="px-1.5 xl:px-3 py-2 text-[11px] xl:text-[11.5px] font-bold uppercase tracking-normal xl:tracking-wider border-b-2 border-transparent whitespace-nowrap text-[#C4136F] hover:text-[#8E0B4E] hover:border-[#C4136F] transition-colors duration-300"
          >
            Surya ✦
          </Link>
          <Link
            to="/dwaarka"
            className="px-1.5 xl:px-3 py-2 text-[11px] xl:text-[11.5px] font-bold uppercase tracking-normal xl:tracking-wider border-b-2 border-transparent whitespace-nowrap text-[#85631A] hover:text-[#5C430C] hover:border-[#85631A] transition-colors duration-300"
          >
            Dwaarka ✦
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
          <LanguageSwitcher />
          <a
            href={WHATSAPP_BULK_QUOTE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.wa}
            className="inline-flex items-center gap-2 bg-brand-dark text-white px-4 py-3 rounded-full text-[11.5px] font-bold uppercase tracking-wider transition-colors duration-300 hover:bg-brand-whatsapp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{t.wa}</span>
          </a>
        </div>

        <div className="lg:hidden flex items-center ms-auto gap-2">
          {/* No language control here on purpose: a <select> reading "EN" is unreadable to
              someone who does not read Latin script, and it hides the other five behind a
              tap. LanguageStrip below the header shows all six outright. */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t.menuClose : t.menuOpen}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-brand-primary hover:text-brand-orange-ink focus:outline-none focus:ring-2 focus:ring-brand-secondary/40"
          >
            {!isOpen ? <Bars3Icon className="block h-7 w-7" aria-hidden="true" /> : <XMarkIcon className="block h-7 w-7" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Collapses by animating the grid track from 0fr to 1fr, which is the one way to
          transition to a content-driven height in plain CSS. The panel stays mounted so the
          transition has something to run on; `inert` keeps it out of the tab order and away
          from screen readers while it is closed. */}
      <div
        id="mobile-menu"
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        inert={!isOpen}
      >
        <div className="overflow-hidden bg-brand-cream/95 backdrop-blur-xl">
          <div className="px-4 pt-4 pb-6 space-y-1 border-t border-brand-line">
            {/* The strip under the header scrolls away with the page, so the menu — which is
                always one tap from the sticky bar — carries the same choices. */}
            <div className="pb-3 mb-2 border-b border-brand-line">
              <LanguageStrip
                className=""
                chipClassName="bg-white border border-brand-line text-brand-primary"
                activeChipClassName="bg-brand-dark text-white border border-brand-dark"
              />
            </div>
            {/* The active row's tint is 6%, not 10%: on the stronger tint the burnt-orange
                label drops to 4.45:1, just under AA for 16px text. */}
            {NAV_LINKS.map((link: NavLinkType) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                aria-current={location.pathname === link.path ? 'page' : undefined}
                className={`block px-4 py-3 rounded-xl text-base font-bold uppercase tracking-wider transition-all duration-300
                  ${location.pathname === link.path
                    ? 'bg-brand-secondary/[.06] text-brand-orange-ink ps-6'
                    : 'text-brand-primary hover:bg-brand-primary/5 hover:ps-6'
                  }`}
              >
                {t[link.labelKey]}
              </Link>
            ))}
            <Link
              to="/surya"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-bold uppercase tracking-wider text-[#C4136F] hover:bg-[#C4136F]/5 hover:ps-6 transition-all duration-300"
            >
              Surya ✦
            </Link>
            <Link
              to="/dwaarka"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-bold uppercase tracking-wider text-[#85631A] hover:bg-[#85631A]/5 hover:ps-6 transition-all duration-300"
            >
              Dwaarka ✦
            </Link>
            <a
              href={WHATSAPP_BULK_QUOTE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 bg-brand-dark text-white px-5 py-3 rounded-full text-sm font-bold uppercase tracking-wider"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {t.wa}
            </a>
          </div>
        </div>
      </div>
    </header>

      {/* Outside <header> deliberately: the header is sticky, and pinning another 44px there
          would cost a fourteenth of a phone screen on every scroll. Here it is unmissable on
          arrival — when language actually gets chosen — then scrolls away.

          Hidden while the menu is open, or a visitor at the top of the page would see two
          identical language rows stacked on top of each other. */}
      <LanguageStrip
        className={`border-b border-brand-line bg-brand-cream ${isOpen ? 'hidden' : ''}`}
      />
    </>
  );
};

export default Navbar;
