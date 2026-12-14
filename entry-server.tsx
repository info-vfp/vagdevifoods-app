import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';

// Re-exported so the build scripts read routes — and, for llms.txt / llms-full.txt, the
// site's facts — from the same modules the app renders from, rather than keeping their own
// copies that could drift.
export { ROUTES, SITE_URL, SITE_NAME } from './content/seo';
export * as SITE_FACTS from './constants';
export { MILL_STAGES, MILL_MACHINERY } from './content/millJourney';
export { SURYA_SKUS, SURYA_COLOURS, COOK_METHODS } from './content/suryaContent';
export { DWAARKA_SPECS, DWAARKA_COOKING, RICE_PROCESSES, DWAARKA_STEPS } from './content/dwaarkaContent';
export { FESTIVAL_PACKS, FESTIVAL_DAYS } from './content/festivalContent';
export { TE_COACHES, TE_STOPS, TE_DEPARTURES, TAMIL_EXPRESS_VARIETY } from './content/tamilExpressContent';
export { FAQ_ITEMS } from './content/faq';
export { BLOG_POSTS } from './content/blog/postIndex';

/**
 * Renders one route to static HTML at build time.
 *
 * Called by scripts/prerender.mjs once per route. The point is that crawlers — and in
 * particular AI crawlers, most of which do not execute JavaScript — receive the real page
 * text and metadata instead of an empty shell.
 *
 * Uses `prerenderToNodeStream` rather than `renderToString` because the route components are
 * loaded with React.lazy (see App.tsx). renderToString cannot wait for a lazy chunk: it would
 * emit the Suspense fallback and every pre-rendered page would ship an empty shell again,
 * undoing the whole point of this file. The static prerender API resolves the tree completely
 * before handing back the markup.
 *
 * Metadata tags come back embedded in this markup rather than as a separate head string:
 * React hoists <title>/<meta>/<link> into <head> on the client, but a server render leaves
 * them in the stream. The prerender script lifts them into <head> so the two agree.
 *
 * `progressiveChunkSize: Infinity` keeps every page body in place. Left at React's default,
 * any page over about 12 KB was written as an empty placeholder in <main>, with the real
 * content in a `<div hidden>` at the end of the body and an inline script to swap it in.
 * Browsers coped, but a crawler that does not run JavaScript saw the whole page as hidden.
 */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
    { progressiveChunkSize: Infinity },
  );

  const chunks: Buffer[] = [];
  for await (const chunk of prelude) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks).toString('utf8');
}
