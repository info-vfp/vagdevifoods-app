import React from 'react';
import Img from './Img';

/** Shared pieces of the main site's look: buttons, headings, muggu and photo prints. */

export const WRAP = 'max-w-[1240px] mx-auto px-5 sm:px-8';
export const H1 = 'font-head font-semibold text-[46px] sm:text-[68px] lg:text-[84px] leading-[1.02] text-brand-dark';
export const H2 = 'font-head font-semibold text-[34px] sm:text-[48px] leading-[1.08] text-brand-dark';
export const LEAD = 'text-[19px] sm:text-[22px] leading-relaxed text-text-body';

const BTN = 'inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3 rounded-full text-[17px] font-semibold text-center transition-colors duration-200';
export const BTN_MAIN = `${BTN} bg-jaju text-white hover:bg-jaju-dark`;
export const BTN_CHAT = `${BTN} bg-brand-whatsapp text-white hover:bg-[#076B34]`;
export const BTN_QUIET = `${BTN} border-2 border-brand-dark/25 text-brand-dark hover:border-brand-dark`;
export const LINK = 'inline-flex items-center gap-1.5 min-h-[44px] text-[17px] font-semibold text-jaju underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-jaju transition-colors';

/** The foot of the mill's front wall: red ochre, painted with white muggu. */
export const Wall: React.FC<{ className?: string }> = ({ className = 'h-[76px] sm:h-[96px]' }) => (
  <div aria-hidden="true" className={`vf-wall ${className}`} />
);

/**
 * A muggu, the pattern drawn in white at a Telangana doorstep each morning to welcome
 * whoever comes. It draws itself when the page opens.
 */
export const Muggu: React.FC<{ className?: string }> = ({ className = '' }) => {
  const around = (n: number, offset: number, children: (i: number) => React.ReactNode) =>
    Array.from({ length: n }, (_, i) => (
      <g key={`${n}-${offset}-${i}`} transform={`rotate(${(360 / n) * i + offset})`}>{children(i)}</g>
    ));
  const line = (d: string, order: number) => <path d={d} pathLength={1} style={{ animationDelay: `${order * 0.16}s` }} />;

  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true" className={`vf-muggu pointer-events-none ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {around(8, 0, () => line('M0 -22C20 -42 18 -68 0 -88C-18 -68 -20 -42 0 -22', 1))}
        {around(8, 22.5, () => line('M0 -58C26 -82 24 -112 0 -132C-24 -112 -26 -82 0 -58', 3))}
        {around(16, 11.25, () => line('M-25 -140C-25 -172 25 -172 25 -140', 5))}
        {around(8, 0, () => line('M0 -150C10 -166 8 -180 0 -192C-8 -180 -10 -166 0 -150', 7))}
      </g>
      <g fill="currentColor">
        <circle r="6" />
        {around(8, 22.5, () => <circle cy="-30" r="3" />)}
        {around(8, 0, () => <circle cy="-104" r="3.4" />)}
        {around(16, 11.25, () => <circle cy="-174" r="3.2" />)}
      </g>
    </svg>
  );
};

/** A photograph as a print: white border, a slight tilt, and a handwritten caption. */
export const Print: React.FC<{ src: string; alt: string; caption?: string; tilt?: number; sizes?: string; className?: string; ratio?: string; pos?: string }> = ({
  src, alt, caption, tilt = 0, sizes = '(min-width: 1024px) 400px, 90vw', className = '', ratio = 'aspect-[4/3]', pos,
}) => (
  <figure className={`vf-print bg-white p-2.5 sm:p-3 ${className}`} style={{ '--tilt': `${tilt}deg` } as React.CSSProperties}>
    <Img src={src} alt={alt} sizes={sizes} className={`w-full ${ratio} object-cover`} style={{ objectPosition: pos }} />
    {caption && <figcaption lang="en" className="font-hand text-[17px] sm:text-[19px] leading-snug text-brand-dark/90 text-center pt-2.5 pb-1">{caption}</figcaption>}
  </figure>
);
