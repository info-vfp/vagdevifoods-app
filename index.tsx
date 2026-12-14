import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { preloadRoute } from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// The pre-rendered markup is for the path it was written for. When the URL was rewritten
// before the app booted (an old /#/products link, see index.html), the markup on screen is
// the home page's, so hydrating it would only produce a mismatch. Render fresh instead.
const renderedFor = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
const markupMatches = (() => {
  if (!renderedFor) return true;
  const path = (p: string) => p.replace(/\/+$/, '') || '/';
  return path(new URL(renderedFor).pathname) === path(window.location.pathname);
})();

// Hand metadata over to React.
//
// scripts/prerender.mjs writes this route's <title>/<meta>/<link> into <head> so crawlers that
// do not run JavaScript see them. React renders its own copies from components/SEO.tsx, but it
// only reconciles tags it rendered itself — it has no idea these exist. Left in place they
// never update, so one client-side navigation away from here would leave the page with two
// canonicals and two descriptions, the stale pair first. Removing them now, before the first
// render, means React's copies are the only ones and they track the route correctly.
document.querySelectorAll('[data-prerendered-meta]').forEach((el) => el.remove());

// Routes are pre-rendered to static HTML at build time, so in production there is already
// markup here to attach to. Fall back to a fresh render when there isn't — which happens
// on the dev server, and for any route that was not pre-rendered.
// Hydrate only once the page's own code is here; see preloadRoute in App.tsx.
const start = () => {
  if (rootElement.hasChildNodes() && markupMatches) {
    ReactDOM.hydrateRoot(
      rootElement,
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } else {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
};

preloadRoute(window.location.pathname).then(start, start);
