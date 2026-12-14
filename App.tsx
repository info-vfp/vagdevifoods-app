import React, { useEffect, lazy, Suspense, type ComponentType } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import MobileActionBar from './components/MobileActionBar';
import SkipLink from './components/SkipLink';
import LanguagePrompt from './components/LanguagePrompt';
import { LanguageProvider } from './context/LanguageContext';
import { WHATSAPP_BULK_QUOTE_LINK } from './constants';
import { BLOG_POSTS, loadPostBody } from './content/blog/posts';

// One chunk per route. Previously every visitor downloaded all seven pages up front —
// someone landing on the home page was paying for the contact form's EmailJS client and the
// whole Surya microsite before they had read a word.
//
// The page being opened is loaded *before* React starts (see preloadRoute and index.tsx).
// If React hydrates while the page's chunk is still on its way, the page waits behind its
// Suspense boundary, and the first state update anywhere above it (the saved language being
// restored, for one) makes React throw the pre-rendered page away and show the fallback until
// the chunk lands. That blanked the page and jumped the footer twice on every load (CLS 0.44).
// With the chunk already loaded, a page renders without suspending, and hydration keeps the
// server markup. In-app navigations still load lazily.
type Page = ComponentType & { preload: () => Promise<void> };

const lazyPage = (load: () => Promise<{ default: ComponentType }>): Page => {
  let Loaded: ComponentType | null = null;
  const remember = () => load().then((m) => { Loaded = m.default; return m; });
  const Lazy = lazy(remember);
  return Object.assign(() => (Loaded ? <Loaded /> : <Lazy />), {
    preload: () => remember().then(() => undefined),
  });
};

const HomePage = lazyPage(() => import('./pages/HomePage'));
const AboutPage = lazyPage(() => import('./pages/AboutPage'));
const MillPage = lazyPage(() => import('./pages/MillPage'));
const ProductsPage = lazyPage(() => import('./pages/ProductsPage'));
const BusinessPage = lazyPage(() => import('./pages/BusinessPage'));
const ContactPage = lazyPage(() => import('./pages/ContactPage'));
const SuryaPage = lazyPage(() => import('./pages/SuryaPage'));
const DwaarkaPage = lazyPage(() => import('./pages/DwaarkaPage'));
const FestivalPage = lazyPage(() => import('./pages/FestivalPage'));
const TamilExpressPage = lazyPage(() => import('./pages/TamilExpressPage'));
const NotFoundPage = lazyPage(() => import('./pages/NotFoundPage'));
const BlogIndexPage = lazyPage(() => import('./pages/BlogIndexPage'));

/**
 * One page per blog post, each loading the post layout and that post's Markdown together.
 * Loading the body here, rather than inside the page, is what lets preloadRoute fetch both
 * before React hydrates, so a pre-rendered post is never swapped for a blank fallback.
 */
const BLOG_POST_PAGES: Record<string, Page> = Object.fromEntries(
  BLOG_POSTS.map((post) => [
    `/blog/${post.slug}`,
    lazyPage(() =>
      Promise.all([import('./pages/BlogPostPage'), loadPostBody(post.slug)]).then(([m, body]) => ({
        default: () => <m.default slug={post.slug} body={body} />,
      })),
    ),
  ]),
);

const PAGES: Record<string, Page> = {
  '/': HomePage, '/about': AboutPage, '/mill': MillPage, '/products': ProductsPage, '/business': BusinessPage,
  '/contact': ContactPage, '/surya': SuryaPage, '/dwaarka': DwaarkaPage, '/festival': FestivalPage,
  '/tamil-express': TamilExpressPage, '/blog': BlogIndexPage, ...BLOG_POST_PAGES,
};

/** Loads the code for the page at `pathname`, so React can hydrate it without suspending. */
export const preloadRoute = (pathname: string) =>
  (PAGES[pathname.replace(/\/+$/, '') || '/'] ?? NotFoundPage).preload();

/**
 * Resets scroll on navigation — or, for a link like /products#brands, scrolls to that
 * section. The target lives in a lazily loaded route chunk that may not have rendered yet
 * when this runs, so it retries for a short while before giving up and staying at the top.
 */
const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Always start from the top. With a hash this also matters: left where the previous page
    // was scrolled, the browser's scroll anchoring drags the view toward the footer as the
    // new page renders, and the jump to the section then plays as a long scroll back up.
    // 'instant' overrides the stylesheet's smooth scrolling: a page change is a jump, and
    // animating it would scroll the visitor back up through the new page's content.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (!hash) return;
    let frame = 0;
    let tries = 0;
    const seek = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
      else if (++tries < 60) frame = requestAnimationFrame(seek);
    };
    seek();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

/**
 * Placeholder shown while a route chunk downloads. Deliberately blank and roughly a screen
 * tall: it only appears on an in-app navigation, where a spinner that flashes for 150ms is
 * more distracting than empty space, and the height stops the footer jumping up the page.
 */
const RouteFallback: React.FC = () => <div className="min-h-[70dvh]" aria-hidden="true" />;

const MainLayout: React.FC = () => (
  <div className="flex flex-col min-h-screen bg-brand-bg">
    <SkipLink />
    <Navbar />
    {/* tabIndex lets the skip link move focus here, not just scroll. */}
    <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
      <Suspense fallback={<RouteFallback />}>
        <Outlet />
      </Suspense>
    </main>
    <Footer />
    {/* Bottom padding on mobile keeps the sticky action bar from covering the footer. */}
    <div className="h-[68px] lg:hidden" aria-hidden="true" />
    <WhatsAppFAB link={WHATSAPP_BULK_QUOTE_LINK} />
    <MobileActionBar whatsappLink={WHATSAPP_BULK_QUOTE_LINK} />
  </div>
);

/**
 * Routes without a router around them, so the same tree can be driven by BrowserRouter
 * in the browser and by StaticRouter during the pre-render build.
 */
export const AppRoutes: React.FC = () => (
  <LanguageProvider>
    <ScrollToTop />
    <Routes>
      {/* The brand microsites render their own chrome, so they sit outside MainLayout — and
          therefore need their own boundaries rather than the one around the Outlet. */}
      <Route
        path="/surya"
        element={
          <Suspense fallback={<RouteFallback />}>
            <SuryaPage />
          </Suspense>
        }
      />
      <Route
        path="/dwaarka"
        element={
          <Suspense fallback={<RouteFallback />}>
            <DwaarkaPage />
          </Suspense>
        }
      />
      <Route
        path="/festival"
        element={
          <Suspense fallback={<RouteFallback />}>
            <FestivalPage />
          </Suspense>
        }
      />
      <Route
        path="/tamil-express"
        element={
          <Suspense fallback={<RouteFallback />}>
            <TamilExpressPage />
          </Suspense>
        }
      />
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/mill" element={<MillPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        {Object.entries(BLOG_POST_PAGES).map(([path, PostPage]) => (
          <Route key={path} path={path} element={<PostPage />} />
        ))}
        {/* A real "not found" page rather than a silent redirect to Home. GitHub Pages serves
            404.html for unknown paths with an HTTP 404 status, so this is a true 404 to search
            engines (not a soft one), and a visitor following a stale link learns why they are
            not where they expected and where to go next. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    {/* Asked once, on a first visit, on every page including the brand sites. */}
    <LanguagePrompt />
  </LanguageProvider>
);

const App: React.FC = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
