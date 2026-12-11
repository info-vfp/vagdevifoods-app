import React from 'react';
import { H2, WRAP } from './Warm';
import type { FaqItem } from '../content/faq';

interface FaqSectionProps {
  items: FaqItem[];
  title: string;
}

/**
 * Questions and answers as native <details> disclosures.
 *
 * Native rather than a scripted accordion on purpose: it works before the JavaScript arrives,
 * is keyboard- and screen-reader-accessible for free, and every answer stays in the
 * pre-rendered HTML, where search and AI crawlers read it. The FAQPage structured data is
 * built from the same array, so it can never claim an answer the page does not show.
 */
const FaqSection: React.FC<FaqSectionProps> = ({ items, title }) => (
  <section className="py-16 sm:py-28" aria-labelledby="faq-title">
    <div className={`${WRAP} !max-w-[900px]`}>
      <h2 id="faq-title" className={`${H2} mb-9 text-center`}>{title}</h2>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <details key={item.q} className="group bg-white rounded-3xl open:bg-haldi-soft/60 transition-colors duration-200">
            <summary className="flex items-center justify-between gap-5 px-6 sm:px-8 py-5 min-h-[44px] cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-jaju">
              <h3 className="font-head font-semibold text-[20px] sm:text-[22px] leading-snug text-brand-dark">{item.q}</h3>
              {/* A plus that turns into a cross when open: no icon font, no script. */}
              <span aria-hidden="true" className="relative w-[18px] h-[18px] flex-shrink-0 text-jaju transition-transform duration-300 group-open:rotate-45">
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-current" />
                <span className="absolute inset-y-0 start-1/2 w-[3px] -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-current" />
              </span>
            </summary>
            <p className="px-6 sm:px-8 pb-6 text-[18px] leading-relaxed text-text-body max-w-[68ch]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FaqSection;
