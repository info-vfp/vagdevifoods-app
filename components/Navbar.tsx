import React, { useEffect, useRef, useState } from 'react';
import Img from './Img';
import { Link, useLocation } from 'react-router';
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { NAV_LINKS, BRAND_LINKS, SHORT_COMPANY_NAME, NAV_LOGO_URL, WHATSAPP_BULK_QUOTE_LINK } from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import LanguageStrip from './LanguageStrip';
import WhatsAppIcon from './WhatsAppIcon';
import { useWa } from '../context/useWa';

const Navbar: React.FC = () => {
  const wa = useWa();
  const [isOpen, setIsOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  // The phone menu is folded to zero height, not removed, so its brand logos would otherwise
  // download on every page load for a menu most visitors never open. Draw them once it opens.
  const [menuOpened, setMenuOpened] = useState(false);
  const brandsRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  // Escape closes whatever is open, as it does for any disclosure a keyboard user can open.
  useEffect(() => {
    if (!isOpen && !brandsOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setIsOpen(false); setBrandsOpen(false); } };
    const onDown = (e: PointerEvent) => { if (!brandsRef.current?.contains(e.target as Node)) setBrandsOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [isOpen, brandsOpen]);

  // Close both menus when the page changes. Adjusting state while rendering, rather than in
  // an effect, avoids a render with the old menu still open on the new page.
  const [shownPath, setShownPath] = useState(location.pathname);
  if (shownPath !== location.pathname) {
    setShownPath(location.pathname);
    setIsOpen(false);
    setBrandsOpen(false);
  }

  // Home is spelled out as well as being behind the logo: not every visitor knows the logo
  // is a link.
  const links = NAV_LINKS;
  // Tamil's menu words are long: the full menu needs about 1,210px at laptop width and
  // 1,420px at desktop width, more than the header ever has (960 and 1,176). In Tamil the
  // links stay behind the menu button at every width; every other language fits from 1024px.
  // Re-measure if menu labels change (see "Header menu width" in the README).
  const fullMenu = lang !== 'ta';
  // A blog post keeps "Blog" highlighted; Home only on the home page itself.
  const isCurrent = (path: string) =>
    location.pathname === path || (path !== '/' && location.pathname.startsWith(`${path}/`));
  const linkClass = (active: boolean) =>
    `inline-flex items-center gap-1 px-2.5 xl:px-3.5 min-h-[44px] rounded-full text-[16px] xl:text-[17px] font-medium whitespace-nowrap transition-colors duration-200 ${
      active ? 'bg-haldi-soft text-jaju-dark' : 'text-brand-dark hover:bg-haldi-soft/70'
    }`;

  return (
    <>
      <header className="sticky top-0 z-[80] bg-brand-bg/95 backdrop-blur-sm">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 flex items-center gap-4 h-[74px]">
          <Link to="/" aria-label={`${SHORT_COMPANY_NAME}, home`} className="flex items-center min-h-[44px] flex-shrink-0">
            <Img src={NAV_LOGO_URL} sizes="150px" loading="eager" alt={`${SHORT_COMPANY_NAME} Logo`} className="h-10 md:h-11 w-auto" />
          </Link>

          <nav className={`hidden ${fullMenu ? 'lg:flex' : ''} items-center gap-0.5 ms-auto`}>
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={location.pathname === link.path ? 'page' : isCurrent(link.path) ? 'true' : undefined}
                className={linkClass(isCurrent(link.path))}
              >
                {t[link.labelKey]}
              </Link>
            ))}
            <div ref={brandsRef} className="relative">
              <button type="button" aria-expanded={brandsOpen} aria-controls="brands-menu" onClick={() => setBrandsOpen(!brandsOpen)} className={linkClass(brandsOpen)}>
                {t.navBrands}
                <ChevronDownIcon aria-hidden="true" className={`w-4 h-4 transition-transform duration-200 ${brandsOpen ? 'rotate-180' : ''}`} />
              </button>
              <div id="brands-menu" hidden={!brandsOpen} className="absolute top-full end-0 mt-2 w-[300px] bg-white rounded-3xl p-2.5 shadow-[0_24px_60px_-18px_rgba(58,27,18,0.4)]">
                {BRAND_LINKS.map((b) => (
                  <Link key={b.path} to={b.path} className="flex items-center gap-4 p-2.5 rounded-2xl hover:bg-haldi-soft/60 transition-colors">
                    <span className="w-[74px] h-[62px] flex-shrink-0 grid place-items-center">
                      <Img src={b.logo} sizes="74px" alt="" className="max-w-full max-h-full w-auto h-auto" />
                    </span>
                    <span>
                      <span className="block font-head font-semibold text-[20px] leading-tight text-brand-dark">{b.name}</span>
                      <span lang="en" className="block text-[15px] leading-snug text-text-body">{b.line}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className={`hidden lg:flex items-center gap-2.5 flex-shrink-0 ${fullMenu ? '' : 'lg:ms-auto'}`}>
            <LanguageSwitcher />
            <a
              href={wa(WHATSAPP_BULK_QUOTE_LINK)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.wa}
              className="inline-flex items-center gap-2 bg-brand-whatsapp hover:bg-[#076B34] text-white px-4 min-h-[46px] rounded-full text-[16px] font-semibold transition-colors duration-200"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span className="hidden xl:inline">{t.wa}</span>
            </a>
          </div>

          <button
            onClick={() => { setIsOpen(!isOpen); setMenuOpened(true); }}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t.menuClose : t.menuOpen}
            className={`${fullMenu ? 'lg:hidden' : 'lg:ms-0'} ms-auto min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-full bg-haldi-soft text-brand-dark`}
          >
            {isOpen ? <XMarkIcon className="h-7 w-7" aria-hidden="true" /> : <Bars3Icon className="h-7 w-7" aria-hidden="true" />}
          </button>
        </div>

        {/* Collapses by animating the grid track from 0fr to 1fr, which is the one way to
            transition to a content-driven height in plain CSS. `inert` keeps the closed panel
            out of the tab order and away from screen readers. */}
        <div
          id="mobile-menu"
          className={`${fullMenu ? 'lg:hidden' : ''} grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
          inert={!isOpen}
        >
          <div className="overflow-hidden">
            <div className="px-4 lg:px-8 lg:max-w-[1240px] lg:mx-auto pb-6 max-h-[calc(100dvh-150px)] overflow-y-auto">
              {/* The strip under the header scrolls away with the page, so the menu, which is
                  always one tap from the sticky bar, carries the same choices. */}
              <LanguageStrip className="pb-3" chipClassName="text-brand-dark" activeChipClassName="bg-haldi text-brand-dark" />
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={location.pathname === link.path ? 'page' : isCurrent(link.path) ? 'true' : undefined}
                  className={`block px-4 py-2.5 rounded-2xl font-head text-[24px] font-semibold ${isCurrent(link.path) ? 'bg-haldi-soft text-jaju-dark' : 'text-brand-dark'}`}
                >
                  {t[link.labelKey]}
                </Link>
              ))}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
                {BRAND_LINKS.map((b) => (
                  <Link key={b.path} to={b.path} className="bg-white rounded-2xl p-3 grid place-items-center gap-1.5 text-center">
                    <span className="h-[58px] grid place-items-center">{menuOpened && <Img src={b.logo} sizes="100px" alt="" className="max-w-full max-h-[58px] w-auto h-auto" />}</span>
                    <span className="text-[15px] font-semibold text-brand-dark">{b.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Outside <header> deliberately: the header is sticky, and pinning another 44px there
          would cost a fourteenth of a phone screen on every scroll. Here it is unmissable on
          arrival, when language actually gets chosen, then scrolls away. Hidden while the menu
          is open, which shows the same row. */}
      <LanguageStrip
        className={`bg-brand-bg ${isOpen ? 'hidden' : ''}`}
        chipClassName="text-brand-dark hover:bg-haldi-soft"
        activeChipClassName="bg-haldi text-brand-dark"
      />
    </>
  );
};

export default Navbar;
