import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Img from './Img';
import { DWAARKA_PACKS, type RiceProcess } from '../content/dwaarkaContent';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Holds its contents' entrance until they scroll into view, by flipping `data-seen`. As in
 * ScrollReveal, the server render counts as seen, so nothing is hidden without JavaScript.
 */
export const Stage: React.FC<React.HTMLAttributes<HTMLDivElement>> = (props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(true);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setSeen(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} data-seen={seen} {...props} />;
};

/** The gold filigree ring from the bag, with light travelling round it. */
export const Ring: React.FC<{ className?: string; draw?: boolean }> = ({ className = '', draw = false }) => (
  <div aria-hidden="true" className={`aspect-square pointer-events-none ${className}`}>
    <div className={`w-full h-full ${draw ? 'dw-ring-draw' : ''}`}>
      <div className="dw-ring-turn w-full h-full">
        <div className="dw-ring relative w-full h-full overflow-hidden"><i className="dw-ring-light" /></div>
      </div>
    </div>
  </div>
);

/** The lace along the foot of the bag, used as the edge of a section. */
export const Lace: React.FC<{ className?: string; hanging?: boolean }> = ({ className = '', hanging = false }) => (
  <div aria-hidden="true" className={`dw-lace h-[44px] sm:h-[60px] ${hanging ? '-scale-y-100' : ''} ${className}`} />
);

const GRAINS = [[8, 62, -24], [22, 40, 30], [34, 70, -58], [45, 34, 12], [54, 64, 74], [64, 42, -34], [75, 68, 20], [86, 44, -70], [40, 54, 88]];

/** A scatter of rice as each process leaves it: white and dry, steaming, or golden from the pot. */
export const Grains: React.FC<{ kind: RiceProcess['key'] }> = ({ kind }) => (
  <div aria-hidden="true" className={`dw-grains dw-grains-${kind} relative h-[130px]`}>
    {kind === 'raw' && <i className="dw-sun" />}
    {kind !== 'raw' && [18, 38, 57, 78].map((x, i) => (
      <i key={x} className={kind === 'steam' ? 'dw-steam' : 'dw-bubble'} style={{ insetInlineStart: `${x}%`, animationDelay: `${i * -0.9}s` }} />
    ))}
    {GRAINS.map(([x, y, turn], i) => (
      <i key={i} className="dw-grain" style={{ insetInlineStart: `${x}%`, top: `${y}%`, rotate: `${turn}deg` }} />
    ))}
  </div>
);

const SHELF = 11;
const OURS = 6;

/** A row of plain bags on a shelf, with one Dwaarka among them. */
export const Shelf: React.FC = () => (
  <Stage aria-hidden="true" className="dw-shelf flex items-end justify-center gap-1.5 sm:gap-2.5 h-[210px] sm:h-[290px] border-b-[10px] border-[#C9A44A] overflow-x-clip">
    {Array.from({ length: SHELF }, (_, i) =>
      i === OURS ? (
        <Img key={i} src={DWAARKA_PACKS[1].img} alt="" className="dw-shelf-ours relative z-[1] h-full w-auto flex-shrink-0 drop-shadow-[0_14px_22px_rgba(28,24,18,0.45)]" />
      ) : (
        <span key={i} className="dw-shelf-bag" style={{ transitionDelay: `${i * 45}ms`, height: `${62 + ((i * 7) % 5) * 3}%` }} />
      ),
    )}
  </Stage>
);
