import React, { useEffect, useRef, useState } from 'react';
import { buildWhatsAppLink } from '../constants';
import { TAMIL_EXPRESS_BAG_KG, TAMIL_EXPRESS_VARIETY, TE_DEPARTURES } from '../content/tamilExpressContent';
import type { TamilExpressTranslation } from '../content/tamilExpressTranslations';
import { Stage } from './DwaarkaScenes';
import WhatsAppIcon from './WhatsAppIcon';
import { useWa } from '../context/useWa';

const GOLD = '#F2B21B';
const INK = '#0F0F0F';

/* ------------------------------------------------------------------------------------------
   The skyline along the top of the bag: palms, a gopuram, a temple and a pillared mandapam,
   in black against the yellow band.
   ------------------------------------------------------------------------------------------ */

const palm = (x: number, h: number, lean: number) => {
  const top = 160 - h;
  const tx = x + lean;
  const fronds = [-150, -120, -85, -55, -20, 15, 40].map((deg) => {
    const r = (deg * Math.PI) / 180;
    const len = 34 + (Math.abs(deg + 60) % 17);
    const ex = tx + Math.cos(r) * len;
    const ey = top + Math.sin(r) * len * 0.55 + 14;
    const cx = tx + Math.cos(r) * len * 0.5;
    const cy = top - 10 + Math.sin(r) * len * 0.2;
    return `M${tx} ${top}Q${cx} ${cy - 6} ${ex} ${ey}Q${cx} ${cy + 4} ${tx} ${top + 3}Z`;
  });
  return { trunk: `M${x} 160Q${x + lean * 0.2} ${top + h * 0.45} ${tx} ${top}`, fronds: fronds.join('') };
};

const gopuram = (cx: number, w: number, h: number) => {
  const tiers = 7;
  const step = (h - 26) / tiers;
  const inset = (w / 2 - 22) / tiers;
  const pts: string[] = [`${cx - w / 2},160`];
  for (let i = 0; i < tiers; i += 1) {
    const y = 160 - step * (i + 1);
    pts.push(`${cx - w / 2 + inset * i},${y}`, `${cx - w / 2 + inset * (i + 1)},${y}`);
  }
  const topY = 160 - step * tiers;
  const half = w / 2 - inset * tiers;
  const right = pts.map((p) => {
    const [px, py] = p.split(',').map(Number);
    return `${2 * cx - px},${py}`;
  }).reverse();
  const vault = `M${cx - half} ${topY}Q${cx} ${topY - 30} ${cx + half} ${topY}Z`;
  const spikes = [-0.6, -0.3, 0, 0.3, 0.6].map((f) => `M${cx + f * half - 2} ${topY - 10 - (f === 0 ? 8 : 0)}h4v12h-4Z`).join('');
  return `M${pts.join('L')}L${right.join('L')}Z${vault}${spikes}`;
};

export const TeSkyline: React.FC<{ className?: string }> = ({ className = '' }) => {
  const palms = [palm(70, 120, -14), palm(150, 92, 10), palm(1010, 110, 16), palm(1300, 128, -12), palm(1385, 90, 8)];
  return (
    <svg viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      <g fill={INK}>
        {palms.map((p, i) => (
          <g key={i}>
            <path d={p.trunk} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <path d={p.fronds} />
          </g>
        ))}
        {/* temple with a curved shikhara */}
        <path d="M330 160V122Q334 70 380 40Q426 70 430 122V160Z" />
        <circle cx="380" cy="36" r="7" />
        <path d="M379 30V8l14 6-14 6" />
        {/* the big gopuram */}
        <path d={gopuram(640, 190, 165)} />
        {/* mandapam */}
        <path d="M770 160V150h170v10ZM760 112h190v-8l-95-22-95 22Z" />
        {[778, 806, 834, 862, 890, 918].map((x) => <rect key={x} x={x} y="112" width="12" height="40" />)}
        {/* a smaller gopuram */}
        <path d={gopuram(1160, 120, 118)} />
        {/* the lamp, kuthu vilakku */}
        <path d="M1235 160h30l-8-6h-14ZM1248 154V98h4v56ZM1238 98h24l-4-8h-16ZM1250 90q-6-8 0-16q6 8 0 16Z" />
        <rect x="0" y="156" width="1440" height="14" />
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------------------------------
   The engine from the bag, in gold: two flat wagons of 26 kg bags behind it.
   ------------------------------------------------------------------------------------------ */

const Wheel: React.FC<{ cx: number; r: number }> = ({ cx, r }) => (
  <g className="te-wheel" style={{ transformOrigin: `${cx}px 104px` }}>
    <circle cx={cx} cy={104} r={r} fill={INK} stroke={GOLD} strokeWidth="4" />
    {[0, 45, 90, 135].map((a) => (
      <line key={a} x1={cx - r + 3} y1={104} x2={cx + r - 3} y2={104} stroke={GOLD} strokeWidth="2" transform={`rotate(${a} ${cx} 104)`} />
    ))}
    <circle cx={cx} cy={104} r={3.5} fill={GOLD} />
  </g>
);

const MiniBag: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x} y={56} width="26" height="36" rx="5" fill={INK} stroke={GOLD} strokeWidth="1.5" />
    <rect x={x + 1} y={57} width="24" height="10" rx="4" fill={GOLD} />
    <text x={x + 13} y={84} textAnchor="middle" fontSize="8" fontWeight="700" fill={GOLD} fontFamily="sans-serif">26</text>
  </g>
);

export const TeTrain: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 520 130" aria-hidden="true" className={className}>
    {/* steam, drifting back over the wagons */}
    <g className="te-steam" fill="#F7EBD0">
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={441} cy={10} r={9} style={{ animationDelay: `${i * 0.45}s` }} />)}
    </g>
    {/* wagons */}
    {[20, 138].map((x) => (
      <g key={x}>
        <MiniBag x={x + 6} /><MiniBag x={x + 34} /><MiniBag x={x + 62} />
        <rect x={x} y={88} width="98" height="10" rx="2" fill={GOLD} />
        <Wheel cx={x + 18} r={10} /><Wheel cx={x + 80} r={10} />
      </g>
    ))}
    <path d="M118 93h20M236 93h28" stroke={GOLD} strokeWidth="3" />
    {/* engine */}
    <rect x="262" y="14" width="78" height="10" rx="3" fill={GOLD} />
    <rect x="270" y="22" width="62" height="72" rx="4" fill={GOLD} />
    <rect x="282" y="34" width="28" height="22" rx="3" fill={INK} />
    <rect x="330" y="44" width="140" height="46" rx="10" fill={GOLD} />
    <path d="M370 44v46M410 44v46M450 44v46" stroke={INK} strokeWidth="2" opacity=".6" />
    <path d="M383 44a12 12 0 0 1 24 0Z" fill={GOLD} />
    <path d="M432 44V20h18v24ZM426 12h30l-4 9h-22Z" fill={GOLD} />
    <circle cx="472" cy="66" r="26" fill={GOLD} />
    <circle cx="472" cy="66" r="18" fill="none" stroke={INK} strokeWidth="3" />
    <circle cx="472" cy="66" r="6" fill={INK} />
    <rect x="262" y="92" width="236" height="6" fill={GOLD} />
    <path d="M480 98h32l-14 20h-28Z" fill={GOLD} />
    <Wheel cx={300} r={13} /><Wheel cx={355} r={18} /><Wheel cx={405} r={18} /><Wheel cx={460} r={10} />
    <g className="te-rod"><rect x="349" y="100" width="62" height="5" rx="2.5" fill={GOLD} stroke={INK} strokeWidth="1" /></g>
  </svg>
);

/* ------------------------------------------------------------------------------------------
   The departures board. Each English name flips in letter by letter when the board comes
   into view; the Tamil line fades in whole, since splitting it would break its letters.
   ------------------------------------------------------------------------------------------ */

export const TeBoard: React.FC<{ t: TamilExpressTranslation }> = ({ t }) => {
  const [clock, setClock] = useState('');
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <Stage className="te-board rounded-[20px] overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#2A2A2A]">
        <p className="font-mono font-bold text-[18px] sm:text-[22px] tracking-wide text-[#FFC72C]">
          {t.departures} <span lang="ta" className="font-body font-semibold">· புறப்பாடு</span>
        </p>
        <p className="font-mono text-[20px] sm:text-[24px] text-[#FFC72C] tabular-nums" aria-hidden="true">{clock || '--:--'}</p>
      </div>
      <table className="w-full text-start">
        <caption className="sr-only">{t.departures}</caption>
        <thead>
          <tr className="text-[14px] sm:text-[15px] text-[#BFAE7A]">
            <th scope="col" className="font-semibold text-start ps-5 sm:ps-7 py-3">{t.time}</th>
            <th scope="col" className="font-semibold text-start px-3 py-3">{t.dish}</th>
            <th scope="col" className="font-semibold text-center px-2 py-3 hidden sm:table-cell">{t.platform}</th>
            <th scope="col" className="font-semibold text-end pe-5 sm:pe-7 py-3">{t.status}</th>
          </tr>
        </thead>
        <tbody>
          {TE_DEPARTURES.map((d, row) => (
            <tr key={d.en} className="border-t border-[#222]">
              <td className="ps-5 sm:ps-7 py-3.5 align-top font-mono text-[18px] sm:text-[20px] text-[#FFC72C] tabular-nums" dir="ltr">{d.time}</td>
              <td className="px-3 py-3.5">
                <span lang="en" className="block font-mono font-bold text-[17px] sm:text-[21px] text-white uppercase leading-tight">
                  <span className="sr-only">{d.en}</span>
                  {/* Letters flip one by one, but a word never breaks across lines. */}
                  {d.en.split(' ').map((word, w, words) => {
                    const offset = words.slice(0, w).join(' ').length + (w ? 1 : 0);
                    return (
                      <React.Fragment key={w}>
                        {w > 0 && ' '}
                        <span aria-hidden="true" className="whitespace-nowrap">
                          {[...word].map((ch, i) => (
                            <span key={i} aria-hidden="true" className="te-flap" style={{ '--d': `${row * 120 + (offset + i) * 35}ms` } as React.CSSProperties}>{ch}</span>
                          ))}
                        </span>
                      </React.Fragment>
                    );
                  })}
                </span>
                <span lang="ta" className="te-fade block text-[16px] sm:text-[17px] text-[#E8D9A8] mt-0.5" style={{ '--d': `${row * 120 + 300}ms` } as React.CSSProperties}>{d.ta}</span>
              </td>
              <td className="px-2 py-3.5 text-center font-mono text-[20px] text-[#FFC72C] hidden sm:table-cell">{d.platform}</td>
              <td className="pe-5 sm:pe-7 py-3.5 text-end">
                <span className={`inline-block text-[14px] sm:text-[15px] font-semibold px-2.5 py-1 rounded ${d.boarding ? 'te-blink bg-[#FFC72C] text-[#0F0F0F]' : 'text-[#7FD08A]'}`}>
                  {d.boarding ? t.boarding : t.onTime}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Stage>
  );
};

/* ------------------------------------------------------------------------------------------
   The route: a track down the side, with a little engine that follows the reader down it.
   ------------------------------------------------------------------------------------------ */

export const TeRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / r.height));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="te-route relative ps-14 sm:ps-20">
      <div aria-hidden="true" className="te-track absolute top-2 bottom-2 start-4 sm:start-7 w-6" />
      <div aria-hidden="true" className="te-marker absolute start-[6px] sm:start-[18px] w-11 h-11 rounded-full bg-[#0F0F0F] grid place-items-center shadow-[0_8px_18px_-6px_rgba(0,0,0,0.6)]">
        <svg viewBox="0 0 40 40" className="w-7 h-7" fill={GOLD}>
          <path d="M8 26V12h10v6h10l4 4v4ZM24 10h4v8h-4Z" />
          <circle cx="13" cy="29" r="3.5" /><circle cx="27" cy="29" r="3.5" />
        </svg>
      </div>
      <ol className="flex flex-col gap-14 sm:gap-20">{children}</ol>
    </div>
  );
};

/** A yellow Indian station board, with the name in the scripts of the place. */
export const TeStationBoard: React.FC<{ en: string; other: { lang: string; text: string }[] }> = ({ en, other }) => (
  <div className="te-sign inline-block">
    <div className="bg-[#FFD60A] border-[3px] border-[#0F0F0F] rounded-md px-5 py-2.5 text-center text-[#0F0F0F]">
      {other.map((o) => <p key={o.lang} lang={o.lang} className="font-body font-bold text-[19px] leading-snug">{o.text}</p>)}
      <p lang="en" className="font-body font-bold text-[21px] tracking-[0.08em] leading-snug">{en}</p>
    </div>
    <div aria-hidden="true" className="flex justify-between px-6"><span className="w-1.5 h-5 bg-[#0F0F0F]" /><span className="w-1.5 h-5 bg-[#0F0F0F]" /></div>
  </div>
);

/* ------------------------------------------------------------------------------------------
   The ticket: how many bags, to where. Booking opens WhatsApp with the message written.
   ------------------------------------------------------------------------------------------ */

export const TeTicket: React.FC<{ t: TamilExpressTranslation }> = ({ t }) => {
  const wa = useWa();
  const [city, setCity] = useState('');
  const [bags, setBags] = useState(10);
  const clamp = (n: number) => Math.min(500, Math.max(1, Math.round(n) || 1));
  const link = buildWhatsAppLink(
    `Hello, I'd like to order Tamil Express ${TAMIL_EXPRESS_VARIETY} rice.\n• Number of ${TAMIL_EXPRESS_BAG_KG} kg bags: ${bags}\n• Delivery city: ${city.trim()}`,
  );

  return (
    <div className="te-ticket relative grid sm:grid-cols-[1fr_190px] bg-[#FFF6DC] text-[#1A1410] rounded-[24px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-[#1A1410]/20 pb-4 mb-5">
          <p lang="en" className="font-mono font-bold text-[18px] tracking-[0.12em]">TAMIL EXPRESS</p>
          <p lang="en" className="font-mono text-[14px] text-[#6B5A3A]">No. 26 KG</p>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3 mb-6">
          <div>
            <p className="text-[14px] font-semibold text-[#6B5A3A]">{t.from}</p>
            <p lang="en" className="font-head font-bold text-[22px] sm:text-[26px] leading-tight">Miryalaguda</p>
          </div>
          <svg viewBox="0 0 40 20" aria-hidden="true" className="w-10 h-5 mb-2 rtl:-scale-x-100"><path d="M2 10h32M28 4l7 6-7 6" fill="none" stroke="#B5850F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div>
            <label htmlFor="te-city" className="block text-[14px] font-semibold text-[#6B5A3A]">{t.to}</label>
            <input
              id="te-city"
              type="text"
              value={city}
              maxLength={40}
              onChange={(e) => setCity(e.target.value)}
              placeholder={t.cityPh}
              autoComplete="address-level2"
              className="w-full bg-transparent border-b-2 border-[#1A1410]/30 focus:border-[#B5850F] outline-none font-head font-bold text-[20px] sm:text-[24px] leading-tight min-h-[44px] py-1 placeholder:text-[#1A1410]/35 placeholder:font-medium placeholder:text-[15px] sm:placeholder:text-[17px]"
            />
          </div>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-5 mb-7">
          <div>
            <dt className="text-[14px] font-semibold text-[#6B5A3A]">{t.cls}</dt>
            <dd lang="en" className="font-semibold text-[17px] leading-snug">{TAMIL_EXPRESS_VARIETY}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1 order-first sm:order-none">
            <dt className="text-[14px] font-semibold text-[#6B5A3A]" id="te-bags-label">{t.bags}</dt>
            <dd className="flex items-center gap-1.5">
              <button type="button" aria-label={t.fewer} onClick={() => setBags((b) => clamp(b - 1))} className="flex-shrink-0 w-11 h-11 rounded-full border-2 border-[#1A1410]/25 text-[22px] leading-none hover:border-[#1A1410]">−</button>
              <input
                type="number" inputMode="numeric" min={1} max={500} value={bags} aria-labelledby="te-bags-label"
                onChange={(e) => setBags(clamp(Number(e.target.value)))}
                className="w-14 text-center bg-transparent font-head font-bold text-[24px] outline-none border-b-2 border-transparent focus:border-[#B5850F] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button type="button" aria-label={t.more} onClick={() => setBags((b) => clamp(b + 1))} className="flex-shrink-0 w-11 h-11 rounded-full border-2 border-[#1A1410]/25 text-[22px] leading-none hover:border-[#1A1410]">+</button>
            </dd>
          </div>
          <div>
            <dt className="text-[14px] font-semibold text-[#6B5A3A]">{t.total}</dt>
            <dd className="font-head font-bold text-[22px] leading-snug" dir="ltr" aria-live="polite">{(bags * TAMIL_EXPRESS_BAG_KG).toLocaleString('en-IN')} kg</dd>
          </div>
        </dl>

        <a
          href={wa(link)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full bg-brand-whatsapp hover:bg-[#076B34] text-white text-[17px] font-semibold transition-colors w-full sm:w-auto"
        >
          <WhatsAppIcon className="w-5 h-5" />{t.bookCta}
        </a>
      </div>

      {/* stub */}
      <div aria-hidden="true" className="te-stub relative hidden sm:flex flex-col items-center justify-center gap-4 p-6 border-s-2 border-dashed border-[#1A1410]/20">
        <p className="font-mono text-[14px] text-[#6B5A3A] tracking-widest">ADMIT ONE</p>
        <p className="font-head font-bold text-[40px] leading-none text-[#1A1410] tabular-nums">{bags}</p>
        <p className="font-mono text-[14px] text-[#6B5A3A]">× 26 KG</p>
        <div className="te-barcode w-full h-12" />
      </div>
    </div>
  );
};
