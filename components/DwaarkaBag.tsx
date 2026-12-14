import React, { useEffect, useRef, useState } from 'react';
import Img from './Img';
import { createBagRenderer, loadBagArt, type BagRenderer } from '../content/bagRenderer';
import { DWAARKA_PACKS, type DwaarkaPack } from '../content/dwaarkaContent';

export type BagFace = 'front' | 'back';

interface DwaarkaBagProps {
  colour: DwaarkaPack['key'];
  face: BagFace;
  /** Called when a drag leaves the bag showing its other side. */
  onFace: (face: BagFace) => void;
}

/**
 * The Dwaarka bag, in 3D, turning to whichever side and colour the page asks for. Drag it to
 * spin it by hand.
 *
 * The packshot photograph is what gets server-rendered, and stays on screen for anyone whose
 * browser cannot draw the 3D one or who has asked to save data, so nothing on the page depends on WebGL.
 */
const DwaarkaBag: React.FC<DwaarkaBagProps> = ({ colour, face, onFace }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const pack = DWAARKA_PACKS.find((p) => p.key === colour)!;

  // The animation loop reads these, so a change of props steers the running loop rather than
  // tearing it down.
  // Updated after each render (effects run in order, so before the wake-up below), never
  // during one: React may render without committing.
  const want = useRef({ colour, face, onFace });
  useEffect(() => { want.current = { colour, face, onFace }; });
  const wake = useRef<() => void>(() => {});
  useEffect(() => wake.current(), [colour, face]);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let bag: BagRenderer | null = null;
    let gone = false;
    let frame = 0;
    let visible = true;
    let last = 0;

    let turn = want.current.face === 'back' ? Math.PI : 0; // where the bag is
    let speed = 0;
    let goal = turn; // where it is heading
    let ink = want.current.colour === 'black' ? 1 : 0;
    let glint = 9;
    let lean = 0;
    let pointerLean = 0;
    let drag: { x: number; turn: number; moved: boolean } | null = null;

    const isBack = (a: number) => Math.abs(Math.round(a / Math.PI)) % 2 === 1;

    const tick = (now: number) => {
      frame = 0;
      if (!bag || gone) return;
      const dt = Math.min(0.04, (now - last) / 1000 || 0.016);
      last = now;

      if (!drag) {
        if (isBack(goal) !== (want.current.face === 'back')) goal += Math.PI;
        if (still) turn = goal;
        else {
          speed += ((goal - turn) * 26 - speed * 6.2) * dt;
          turn += speed * dt;
        }
      }
      const inkGoal = want.current.colour === 'black' ? 1 : 0;
      if (still) ink = inkGoal;
      else if (ink !== inkGoal) {
        const step = dt / 1.15;
        ink = inkGoal > ink ? Math.min(inkGoal, ink + step) : Math.max(inkGoal, ink - step);
        glint = -1.1 + 2.2 * Math.abs(inkGoal - ink);
      } else glint = 9;

      lean += (pointerLean - lean) * Math.min(1, dt * 4);
      const sway = still || drag ? 0 : Math.sin(now / 1500) * 0.2;
      bag.draw({ yaw: turn + sway + lean * 0.3, pitch: still ? 0 : Math.sin(now / 2100) * 0.035, ink, glint });

      if (visible && !document.hidden && (!still || drag)) frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame && bag && !gone) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    wake.current = run;

    const size = () => {
      const { width, height } = box.getBoundingClientRect();
      if (!bag || !width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      bag.resize(Math.round(width * dpr), Math.round(height * dpr));
      run();
    };

    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, turn, moved: false };
      speed = 0;
      box.setPointerCapture(e.pointerId);
      run();
    };
    const onMove = (e: PointerEvent) => {
      if (drag) {
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 4) drag.moved = true;
        turn = drag.turn + dx * 0.011;
      }
    };
    const onUp = () => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      if (moved) {
        // Settle on whichever side is nearest, and let the page know which that was.
        goal = Math.round(turn / Math.PI) * Math.PI;
        want.current.onFace(isBack(goal) ? 'back' : 'front');
        want.current.face = isBack(goal) ? 'back' : 'front';
      }
      run();
    };
    const onLook = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') pointerLean = (e.clientX / window.innerWidth) * 2 - 1;
    };
    const onLost = () => { gone = true; setReady(false); };

    box.addEventListener('pointerdown', onDown);
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerup', onUp);
    box.addEventListener('pointercancel', onUp);
    window.addEventListener('pointermove', onLook, { passive: true });
    document.addEventListener('visibilitychange', run);
    canvas.addEventListener('webglcontextlost', onLost);

    const sizes = new ResizeObserver(size);
    sizes.observe(box);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
    });
    views.observe(box);

    // Half a megabyte of artwork is not worth it to someone who has asked to save data.
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    // Wait for the page to settle first; the photograph stands in until then.
    const idle = (fn: () => void) =>
      typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 1200);
    if (!connection?.saveData) idle(() => loadBagArt()
      .then((art) => {
        if (gone) return;
        bag = createBagRenderer(canvas, art);
        size();
        setReady(true);
      })
      .catch(() => { /* No WebGL2, or the artwork did not arrive: the photograph stays. */ }));

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      canvas.removeEventListener('webglcontextlost', onLost);
      bag?.dispose();
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener('pointermove', onLook);
      document.removeEventListener('visibilitychange', run);
      box.removeEventListener('pointerdown', onDown);
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerup', onUp);
      box.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <div ref={boxRef} className="relative w-full h-full touch-pan-y select-none cursor-grab active:cursor-grabbing">
      <Img
        src={pack.img}
        loading="eager"
        fetchPriority="high"
        draggable={false}
        alt={`Vagdevi Dwaarka premium JSR raw rice, ${pack.short.toLowerCase()} 26 kg bag`}
        className={`absolute inset-0 w-full h-full object-contain p-[4%] transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`}
      />
      <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`} />
    </div>
  );
};

export default DwaarkaBag;
