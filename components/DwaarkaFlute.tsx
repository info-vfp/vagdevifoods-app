import React, { useEffect, useRef, useState } from 'react';
import Img from './Img';
import { RAW_NOTES } from '../content/dwaarkaContent';
import { FLUTE_NOTES, playNote } from '../content/flute';

/** A short rising and falling phrase, as positions in FLUTE_NOTES with a length in beats. */
const TUNE: [note: number, beats: number][] = [
  [0, 1], [1, 1], [2, 2], [3, 1], [2, 1], [4, 2], [5, 3], [4, 1], [3, 1], [2, 1], [1, 1], [0, 3],
];
const BEAT = 270;

/** Which flute note each step sounds; the steps raw rice leaves out have none. */
const NOTE_OF_STEP = (() => {
  let n = 0;
  return RAW_NOTES.map((step) => (step.silent ? -1 : n++));
})();

/**
 * How raw rice is made, told on the flute from the Dwaarka logo: each finger hole is a step,
 * each sounds a note when pressed, and the steps raw rice skips are the holes that stay
 * closed. Lies across the page on a desktop and stands upright on a phone.
 */
const DwaarkaFlute: React.FC<{ playLabel: string }> = ({ playLabel }) => {
  const [lit, setLit] = useState<number | null>(null);
  // The step in the photograph: the last one played.
  const [shown, setShown] = useState(0);
  const timers = useRef<number[]>([]);

  const hush = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => hush, []);

  const sound = (note: number, length: number) => {
    playNote(FLUTE_NOTES[note], length / 1000);
    setLit(note);
    setShown(NOTE_OF_STEP.indexOf(note));
    timers.current.push(window.setTimeout(() => setLit((now) => (now === note ? null : now)), length));
  };

  const playTune = () => {
    hush();
    let at = 0;
    for (const [note, beats] of TUNE) {
      const length = beats * BEAT;
      timers.current.push(window.setTimeout(() => sound(note, length + 120), at));
      at += length;
    }
  };

  return (
    <>
      <div className="relative">
        <div aria-hidden="true" className="dw-tube absolute rounded-full inset-y-0 start-0 w-[60px] lg:inset-y-auto lg:top-0 lg:inset-x-0 lg:w-auto lg:h-[60px]">
          <span className="dw-binding start-0 end-0 top-5 h-3 lg:h-auto lg:top-0 lg:bottom-0 lg:start-6 lg:end-auto lg:w-3" />
          <span className="dw-binding start-0 end-0 bottom-5 h-3 lg:h-auto lg:top-0 lg:bottom-0 lg:end-6 lg:start-auto lg:w-3" />
          <Img src="images/logos/dwaarka_feather.webp" alt="" className="dw-plume hidden lg:block absolute w-[230px] h-auto bottom-[42px] end-2" />
        </div>

        <ol className="relative grid lg:grid-cols-8 gap-y-7 py-12 lg:py-0 lg:px-12">
          {RAW_NOTES.map((step, i) => {
            const note = NOTE_OF_STEP[i];
            const on = note >= 0 && lit === note;
            return (
              <li key={step.t} className="flex lg:flex-col items-center gap-5 lg:gap-6 lg:text-center">
                <div className="w-[60px] h-[60px] flex-shrink-0 grid place-items-center">
                  {step.silent ? (
                    <span aria-hidden="true" className="w-[26px] h-[26px] rounded-full border-2 border-dashed border-[#5A3C06]/80" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => { hush(); sound(note, 700); }}
                      aria-label={`${step.t}: play this note`}
                      className={`dw-hole ${on ? 'dw-hole-on' : ''}`}
                    />
                  )}
                </div>
                <div className={`lg:px-1.5 ${step.silent ? 'opacity-60' : ''}`}>
                  <h3 className={`font-display text-xl sm:text-2xl leading-tight mb-1 transition-colors duration-300 ${step.silent ? 'line-through decoration-[#F6CF63]/70 decoration-1' : ''} ${on ? 'text-[#F6CF63]' : ''}`}>{step.t}</h3>
                  <p className="text-[13.5px] leading-relaxed text-white/75">{step.d}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="relative mt-12 rounded-3xl overflow-hidden bg-[#0F5A4A]/40 aspect-[4/5] sm:aspect-[16/9] lg:aspect-[5/2]">
        {RAW_NOTES.map((step, i) => step.img && (
          <Img
            key={step.t}
            src={step.img}
            alt={shown === i ? `${step.t}, at the Vagdevi mill` : ''}
            sizes="(min-width: 1300px) 1250px, 100vw"
            className={`absolute inset-0 w-full h-full transition-[opacity,transform] duration-700 ${step.img.includes('/products/') ? 'object-contain py-6 pb-36 lg:pb-6' : 'object-cover'} ${shown === i ? '' : 'opacity-0 scale-105'}`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 pt-24 sm:pt-28 bg-gradient-to-t from-[#071210] to-transparent flex flex-wrap items-end justify-between gap-5">
          <div aria-live="polite">
            <p className="font-display text-3xl sm:text-5xl leading-tight">{RAW_NOTES[shown].t}</p>
            <p className="text-[15px] leading-relaxed text-white/85 max-w-md">{RAW_NOTES[shown].d}</p>
          </div>
      <button
        type="button"
        onClick={playTune}
        className="inline-flex items-center gap-3 bg-[#F6CF63] text-[#071210] hover:bg-white px-7 min-h-[52px] rounded-full text-[13px] font-extrabold tracking-[0.12em] uppercase transition-colors duration-300"
      >
        <svg viewBox="0 0 12 14" aria-hidden="true" className="w-3 h-3.5 fill-current"><path d="M0 0l12 7-12 7z" /></svg>
        {playLabel}
      </button>
        </div>
      </div>
    </>
  );
};

export default DwaarkaFlute;
