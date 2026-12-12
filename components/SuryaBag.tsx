import React, { useState } from 'react';
import Img from './Img';
import type { BagMark } from '../content/suryaContent';

type Side = 'front' | 'back';

interface Props {
  marks: { front: BagMark[]; back: BagMark[] };
  t: { front: string; back: string; turnOver: string; turnBack: string };
}

const IMG: Record<Side, string> = { front: 'images/surya/bag_front.webp', back: 'images/surya/bag_back.webp' };

/**
 * The 30 kg pink bag as printed, front and back, with a numbered dot on each mark. The list
 * beside it carries every explanation in the page itself, so it reads without JavaScript
 * and to a screen reader; the dots only point at where each one is on the bag.
 */
const SuryaBag: React.FC<Props> = ({ marks, t }) => {
  const [side, setSide] = useState<Side>('front');
  const [active, setActive] = useState<string>(marks.front[0].key);

  const turn = (to: Side) => {
    setSide(to);
    setActive(marks[to][0].key);
  };

  const face = (s: Side) => (
    <div className={`sr-face sr-face-${s}`} inert={side !== s}>
      <Img
        src={IMG[s]}
        alt={s === 'front' ? 'Front of the Surya 30 kg pink bag of JSR Lachkari Kolam rice' : 'Back of the Surya 30 kg pink bag, with cooking instructions and nutrition facts'}
        sizes="(min-width: 768px) 380px, 78vw"
        className="w-full h-auto rounded-[10px]"
      />
      {marks[s].map((m, i) => (
        <button
          key={m.key}
          type="button"
          onClick={() => setActive(m.key)}
          aria-label={`${i + 1}. ${m.t}`}
          aria-pressed={active === m.key}
          className={`sr-dot ${active === m.key ? 'is-on' : ''}`}
          style={{ left: `${m.x}%`, top: `${m.y}%` }}
        >
          <span>{i + 1}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="grid md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-8 lg:gap-14 items-start">
      <div className="mx-auto w-[min(78vw,380px)]">
        <div className="sr-flip" data-side={side}>
          <div className="sr-flip-inner">
            {face('front')}
            {face('back')}
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-5" role="group" aria-label={`${t.front} / ${t.back}`}>
          {(['front', 'back'] as Side[]).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={side === s}
              onClick={() => turn(s)}
              className={`min-h-[48px] px-5 rounded-full text-[17px] font-semibold border-2 transition-colors ${side === s ? 'bg-[#5E0A33] border-[#5E0A33] text-white' : 'border-[#5E0A33]/25 text-[#5E0A33] hover:border-[#5E0A33]'}`}
            >
              {s === 'front' ? t.front : t.back}
            </button>
          ))}
        </div>
      </div>

      <div>
        {(['front', 'back'] as Side[]).map((s) => (
          // `hidden` sits on a wrapper: on the list itself, the flex class would override it.
          <div key={s} hidden={side !== s}>
          <ol className="flex flex-col gap-2.5">
            {marks[s].map((m, i) => {
              const on = active === m.key;
              return (
                <li key={m.key}>
                  <div className={`rounded-2xl border-2 transition-colors ${on ? 'border-[#C2185B] bg-white shadow-[0_14px_30px_-22px_rgba(94,10,51,0.6)]' : 'border-transparent bg-white/60'}`}>
                    <button type="button" onClick={() => setActive(m.key)} aria-current={on} className="w-full flex items-center gap-3.5 text-start px-4 py-3 min-h-[56px]">
                      <span className={`flex-shrink-0 w-8 h-8 rounded-full grid place-items-center font-head font-bold text-[16px] ${on ? 'bg-[#C2185B] text-white' : 'bg-[#FCE3EE] text-[#7A0A3E]'}`}>{i + 1}</span>
                      <span lang="en" className="font-head font-semibold text-[20px] leading-tight text-[#3A0A22]">{m.t}</span>
                    </button>
                    <div className={`sr-more ${on ? 'is-open' : ''}`}>
                      <div>
                        <p lang="en" className="ps-[62px] pe-4 pb-4 text-[17px] leading-relaxed text-[#4A2A38]">
                          {m.d}
                          {m.link && (
                            <>
                              {' '}
                              <a href={m.link.href} className="font-semibold text-[#C2185B] underline underline-offset-4 whitespace-nowrap" dir="ltr">{m.link.label}</a>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          </div>
        ))}
        <button
          type="button"
          onClick={() => turn(side === 'front' ? 'back' : 'front')}
          className="mt-5 inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-full bg-[#C2185B] hover:bg-[#9C1048] text-white text-[17px] font-semibold transition-colors"
        >
          <span aria-hidden="true" className="sr-turn-icon">↻</span>
          {side === 'front' ? t.turnOver : t.turnBack}
        </button>
      </div>
    </div>
  );
};

export default SuryaBag;
