import React, { useEffect, useRef } from 'react';

const COLOURS = ['#E4187C', '#F59A2E', '#FFC90E', '#38B44A', '#1FA0E0', '#7B3FB5', '#FF5A36'];

interface Grain { x: number; y: number; vx: number; vy: number; r: number; c: string; life: number }

/**
 * Holi colour. Tap or click anywhere in the parent and a puff of gulal bursts from that spot,
 * settles, and slowly fades. A few puffs go off on their own when the page opens, so people
 * see that it can be done.
 *
 * Drawn on one 2D canvas, and only while there is colour on it to animate.
 */
const Gulal: React.FC<{ hint?: boolean }> = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let grains: Grain[] = [];
    let frame = 0;
    let quiet = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const size = () => {
      canvas.width = host.clientWidth * dpr;
      canvas.height = host.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = () => {
      frame = 0;
      // Fade what is already on the canvas a little each frame, so stains melt away.
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.018)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      for (const g of grains) {
        g.x += g.vx;
        g.y += g.vy;
        g.vx *= 0.93;
        g.vy = g.vy * 0.93 + 0.05;
        g.life -= 1;
        ctx.globalAlpha = Math.max(0, Math.min(0.55, g.life / 60));
        ctx.fillStyle = g.c;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      grains = grains.filter((g) => g.life > 0);
      quiet = grains.length ? 0 : quiet + 1;
      if (quiet < 260) frame = requestAnimationFrame(tick);
    };

    const burst = (x: number, y: number, count = 90) => {
      const base = COLOURS[Math.floor(Math.random() * COLOURS.length)];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.pow(Math.random(), 0.6) * 11;
        grains.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          r: 2 + Math.random() * 9,
          c: Math.random() < 0.75 ? base : COLOURS[Math.floor(Math.random() * COLOURS.length)],
          life: 40 + Math.random() * 50,
        });
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      // Buttons and links keep their own job; colour is for the empty space around them.
      if ((e.target as HTMLElement).closest('a, button, input, label')) return;
      const box = host.getBoundingClientRect();
      burst(e.clientX - box.left, e.clientY - box.top);
    };

    size();
    const sizes = new ResizeObserver(size);
    sizes.observe(host);
    host.addEventListener('pointerdown', onDown);
    const intro = [0.2, 0.75, 0.5].map((fx, i) =>
      window.setTimeout(() => burst(host.clientWidth * fx, host.clientHeight * (0.3 + i * 0.15), 70), 900 + i * 420),
    );

    return () => {
      intro.forEach(clearTimeout);
      cancelAnimationFrame(frame);
      sizes.disconnect();
      host.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
};

export default Gulal;
