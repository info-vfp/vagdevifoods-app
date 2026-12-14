import React, { useEffect, useRef, useState } from 'react';

type Phase = 'idle' | 'heat' | 'off' | 'rest' | 'ready';

/** Seconds between whistles, and how long the sped-up 15-minute wait lasts. */
const HEAT_MS = 1500;
const WHISTLE_GAP_MS = 2300;
const REST_SECONDS = 15;

/**
 * The hiss-and-scream of an Indian pressure cooker: band-passed noise sweeping up, with a
 * fluttering tone inside it. Built on the spot, so there is no audio file to download.
 */
const whistle = (ctx: AudioContext) => {
  const t = ctx.currentTime;
  const dur = 1.25;
  const master = ctx.createGain();
  master.gain.value = 0.32;
  master.connect(ctx.destination);

  const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const hiss = ctx.createBufferSource();
  hiss.buffer = noise;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.value = 5;
  band.frequency.setValueAtTime(1300, t);
  band.frequency.exponentialRampToValueAtTime(2700, t + 0.35);
  band.frequency.setValueAtTime(2700, t + dur * 0.7);
  band.frequency.exponentialRampToValueAtTime(1700, t + dur);
  const hissGain = ctx.createGain();
  hissGain.gain.setValueAtTime(0.0001, t);
  hissGain.gain.exponentialRampToValueAtTime(0.9, t + 0.08);
  hissGain.gain.setValueAtTime(0.9, t + dur * 0.72);
  hissGain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  hiss.connect(band).connect(hissGain).connect(master);

  const tone = ctx.createOscillator();
  tone.type = 'triangle';
  tone.frequency.setValueAtTime(1500, t);
  tone.frequency.exponentialRampToValueAtTime(2750, t + 0.3);
  tone.frequency.exponentialRampToValueAtTime(2350, t + dur);
  const flutter = ctx.createOscillator();
  flutter.frequency.value = 19;
  const flutterDepth = ctx.createGain();
  flutterDepth.gain.value = 70;
  flutter.connect(flutterDepth).connect(tone.frequency);
  const toneGain = ctx.createGain();
  toneGain.gain.setValueAtTime(0.0001, t);
  toneGain.gain.exponentialRampToValueAtTime(0.16, t + 0.12);
  toneGain.gain.setValueAtTime(0.16, t + dur * 0.7);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  tone.connect(toneGain).connect(master);

  hiss.start(t);
  tone.start(t);
  flutter.start(t);
  hiss.stop(t + dur);
  tone.stop(t + dur);
  flutter.stop(t + dur);
};

interface Labels {
  play: string; whistle: string; stoveOff: string; wait: string; ready: string; spedUp: string; again: string; sound: string;
}

/**
 * A pressure cooker you can run: medium flame, three whistles, stove off, fifteen minutes'
 * wait (sped up), exactly as the back of the bag says. Every Indian kitchen counts whistles.
 */
const SuryaCooker: React.FC<{ t: Labels }> = ({ t }) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [count, setCount] = useState(0);
  const [puff, setPuff] = useState(0);
  const [left, setLeft] = useState(REST_SECONDS);
  const [sound, setSound] = useState(true);
  const timers = useRef<number[]>([]);
  const audio = useRef<AudioContext | null>(null);
  const soundRef = useRef(sound);
  useEffect(() => { soundRef.current = sound; }, [sound]);

  const clear = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  useEffect(() => () => {
    clear();
    audio.current?.close();
  }, []);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const start = () => {
    clear();
    if (!audio.current && typeof AudioContext !== 'undefined') audio.current = new AudioContext();
    audio.current?.resume();
    setPhase('heat');
    setCount(0);
    setLeft(REST_SECONDS);
    let at = HEAT_MS;
    for (let n = 1; n <= 3; n += 1) {
      later(at, () => {
        setCount(n);
        setPuff((p) => p + 1);
        if (soundRef.current && audio.current) whistle(audio.current);
      });
      at += WHISTLE_GAP_MS;
    }
    later(at - 600, () => setPhase('off'));
    later(at + 1400, () => setPhase('rest'));
    for (let s = 1; s <= REST_SECONDS; s += 1) later(at + 1400 + s * 1000, () => setLeft(REST_SECONDS - s));
    later(at + 1400 + REST_SECONDS * 1000 + 300, () => setPhase('ready'));
  };

  const flame = phase === 'heat';
  const message =
    phase === 'heat' ? (count === 0 ? '…' : t.whistle.replace('{n}', String(count)))
      : phase === 'off' ? t.stoveOff
        : phase === 'rest' ? t.wait
          : phase === 'ready' ? t.ready
            : '';

  return (
    <div className="sr-cooker flex flex-col items-center text-center">
      <div className="relative w-full max-w-[340px] aspect-square">
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="sr-steel" x1="0" x2="1">
              <stop offset="0" stopColor="#8E959C" />
              <stop offset=".28" stopColor="#E9EDF0" />
              <stop offset=".55" stopColor="#B8BFC6" />
              <stop offset="1" stopColor="#7A8188" />
            </linearGradient>
            <linearGradient id="sr-lid" x1="0" x2="1">
              <stop offset="0" stopColor="#9AA1A8" />
              <stop offset=".35" stopColor="#F4F6F8" />
              <stop offset="1" stopColor="#8B9299" />
            </linearGradient>
          </defs>

          {/* The rest timer, round the cooker */}
          {(phase === 'rest' || phase === 'ready') && (
            <g transform="rotate(-90 120 122)">
              <circle cx="120" cy="122" r="104" fill="none" stroke="#FCE3EE" strokeWidth="8" />
              <circle
                cx="120" cy="122" r="104" fill="none" stroke="#C2185B" strokeWidth="8" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 104}
                strokeDashoffset={(2 * Math.PI * 104 * left) / REST_SECONDS}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </g>
          )}

          {/* Stove */}
          <rect x="44" y="224" width="152" height="9" rx="4.5" fill="#3A2630" />
          <g className={`sr-flame ${flame ? 'is-on' : ''}`}>
            {[78, 100, 120, 140, 162].map((x, i) => (
              <path key={x} d={`M${x} 224c-6-8-5-15 0-21c5 6 6 13 0 21z`} fill={i % 2 ? '#FFB020' : '#3D7BFF'} style={{ animationDelay: `${i * 90}ms` }} />
            ))}
          </g>

          {/* Body */}
          <path d="M58 122h124v62c0 12-9 20-21 20H79c-12 0-21-8-21-20z" fill="url(#sr-steel)" />
          <path d="M58 150h124" stroke="#6E757C" strokeOpacity=".35" strokeWidth="2" />
          {/* Lid and handles */}
          <g className={`sr-lid ${count > 0 && phase === 'heat' ? 'is-rattle' : ''}`} key={`lid-${puff}`}>
            <ellipse cx="120" cy="121" rx="66" ry="9" fill="url(#sr-lid)" />
            <path d="M70 116c10-14 90-14 100 0" fill="url(#sr-lid)" />
            <rect x="178" y="111" width="54" height="11" rx="5.5" fill="#2A1C22" />
            <rect x="20" y="114" width="30" height="9" rx="4.5" fill="#2A1C22" />
            {/* The whistle weight */}
            <g className={puff > 0 && phase === 'heat' ? 'sr-weight is-up' : 'sr-weight'} key={`w-${puff}`}>
              <rect x="114" y="92" width="12" height="16" rx="3" fill="#2A1C22" />
              <rect x="111" y="88" width="18" height="7" rx="3.5" fill="#3B2A31" />
            </g>
          </g>

          {/* Steam, one burst per whistle */}
          {puff > 0 && phase !== 'idle' && (
            <g key={`steam-${puff}`} className="sr-steam" fill="#F3E6EC" stroke="#D8C0CB" strokeWidth="1.5">
              <circle cx="120" cy="80" r="9" style={{ animationDelay: '0ms' }} />
              <circle cx="110" cy="70" r="12" style={{ animationDelay: '120ms' }} />
              <circle cx="132" cy="62" r="14" style={{ animationDelay: '220ms' }} />
              <circle cx="116" cy="48" r="16" style={{ animationDelay: '340ms' }} />
            </g>
          )}
        </svg>

        {/* Whistle counter */}
        <div className="absolute top-2 end-0 flex gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`w-4 h-4 rounded-full border-2 border-[#C2185B] transition-colors ${count >= n ? 'bg-[#C2185B]' : 'bg-white'}`} />
          ))}
        </div>
        {phase === 'rest' && (
          <div className="absolute inset-x-0 bottom-[30%] text-center pointer-events-none" aria-hidden="true">
            <span className="font-head font-bold text-[34px] leading-none text-[#5E0A33] bg-white/85 rounded-xl px-2" dir="ltr">{left}′</span>
          </div>
        )}
      </div>

      <p className="min-h-[56px] text-[19px] font-semibold text-[#5E0A33] mt-2 max-w-[30ch]" aria-live="polite">{message}</p>
      {phase === 'rest' && <p className="text-[15px] text-[#7A4A5E] -mt-3 mb-2">{t.spedUp}</p>}

      <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
        <button
          type="button"
          onClick={start}
          disabled={phase === 'heat' || phase === 'off' || phase === 'rest'}
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full bg-[#C2185B] hover:bg-[#9C1048] disabled:opacity-60 disabled:cursor-default text-white text-[17px] font-semibold transition-colors"
        >
          {phase === 'ready' ? t.again : t.play}
        </button>
        <label className="inline-flex items-center gap-2 min-h-[44px] text-[16px] text-[#5E0A33] cursor-pointer">
          <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} className="w-5 h-5 accent-[#C2185B]" />
          {t.sound}
        </label>
      </div>
    </div>
  );
};

export default SuryaCooker;
