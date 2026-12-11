import React, { useId } from 'react';
import {
  DWAARKA_CAPS, DWAARKA_FLUTE, DWAARKA_LETTERS, DWAARKA_PREMIUM, DWAARKA_QUALITY, DWAARKA_TASSEL, DWAARKA_VAGDEVI,
} from '../content/dwaarkaArt';

interface DwaarkaLogoProps {
  className?: string;
  /** Plays the entrance: the flute draws, the letters swing down from it, the feather lands. */
  animate?: boolean;
  /** Adds the "Premium Quality" line, as on the bag's medallion. */
  full?: boolean;
}

/** Vagdevi Dwaarka: a flute with the name hanging from it and a peacock feather resting on top. */
const DwaarkaLogo: React.FC<DwaarkaLogoProps> = ({ className = '', animate = false, full = false }) => {
  const id = useId().replace(/\W/g, '');
  const gold = `url(#${id}g)`;
  const on = (cls: string) => (animate ? cls : undefined);

  return (
    <svg
      viewBox={full ? '98 116 330 296' : '98 116 330 186'}
      role="img"
      aria-label="Vagdevi Dwaarka"
      className={`overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="100" y1="210" x2="420" y2="330">
          <stop offset="0" stopColor="#FFE78A" />
          <stop offset=".28" stopColor="#F2B632" />
          <stop offset=".5" stopColor="#FFF0AE" />
          <stop offset=".72" stopColor="#EFAE26" />
          <stop offset="1" stopColor="#FFDF74" />
        </linearGradient>
      </defs>
      <path d={DWAARKA_VAGDEVI} fill="#FFE27A" className={on('dw-fade')} />
      <g fill={gold} fillRule="evenodd">
        <g className={on('dw-flute')}>
          <path d={DWAARKA_FLUTE} />
          <path d={DWAARKA_CAPS} />
        </g>
        {DWAARKA_LETTERS.map((d, i) => (
          <path key={i} d={d} className={on('dw-letter')} style={animate ? { animationDelay: `${0.75 + i * 0.11}s` } : undefined} />
        ))}
        <path d={DWAARKA_TASSEL} className={on('dw-tassel')} />
        {full && (
          <>
            <path d={DWAARKA_PREMIUM} />
            <path d={DWAARKA_QUALITY} fill="#FFFFFF" />
          </>
        )}
      </g>
      <g className={on('dw-feather-fall')}>
        <image href="/images/logos/dwaarka_feather.webp" x="237.8" y="122.8" width="185.8" height="116.2" className={on('dw-feather-sway')} />
      </g>
    </svg>
  );
};

export default DwaarkaLogo;
