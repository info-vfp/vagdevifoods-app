/**
 * A small bamboo flute, for the one on the Dwaarka page. Synthesised in the browser, so there
 * is no audio file to download, and nothing sounds until a visitor presses something.
 */

/** Bhupali, a five-note raga at home on the bansuri: Sa Re Ga Pa Dha Sa. */
export const FLUTE_NOTES = [392, 441, 490, 588, 653.3, 784];

let ctx: AudioContext | null = null;

export function playNote(hz: number, length = 0.9) {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  ctx ??= new Ctor();
  void ctx.resume();
  const t = ctx.currentTime + 0.01;

  const out = ctx.createGain();
  out.gain.setValueAtTime(0, t);
  out.gain.linearRampToValueAtTime(0.2, t + 0.07);
  out.gain.setTargetAtTime(0.14, t + 0.1, 0.2);
  out.gain.setTargetAtTime(0, t + length * 0.7, length * 0.16);
  out.connect(ctx.destination);

  // One quiet echo, so a note does not stop dead.
  const echo = ctx.createDelay(1);
  const echoLevel = ctx.createGain();
  echo.delayTime.value = 0.24;
  echoLevel.gain.value = 0.22;
  out.connect(echo).connect(echoLevel).connect(ctx.destination);

  // Vibrato that arrives late, the way a player leans into a held note.
  const wobble = ctx.createOscillator();
  const wobbleDepth = ctx.createGain();
  wobble.frequency.value = 5.2;
  wobbleDepth.gain.setValueAtTime(0, t);
  wobbleDepth.gain.linearRampToValueAtTime(hz * 0.007, t + 0.5);
  wobble.connect(wobbleDepth);

  const end = t + length * 1.8;
  [[1, 1], [2, 0.22], [3, 0.09]].forEach(([multiple, level]) => {
    const osc = ctx!.createOscillator();
    const gain = ctx!.createGain();
    // Slides up into pitch from just below.
    osc.frequency.setValueAtTime(hz * multiple * 0.97, t);
    osc.frequency.exponentialRampToValueAtTime(hz * multiple, t + 0.07);
    gain.gain.value = level;
    wobbleDepth.connect(osc.frequency);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(end);
  });
  wobble.start(t);
  wobble.stop(end);

  // Breath across the mouth hole.
  const noise = ctx.createBufferSource();
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  noise.buffer = buffer;
  noise.loop = true;
  const breath = ctx.createBiquadFilter();
  breath.type = 'bandpass';
  breath.frequency.value = hz * 2;
  breath.Q.value = 1.4;
  const breathLevel = ctx.createGain();
  breathLevel.gain.value = 0.07;
  noise.connect(breath).connect(breathLevel).connect(out);
  noise.start(t);
  noise.stop(end);
}
