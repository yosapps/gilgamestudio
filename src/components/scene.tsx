'use client';

import { useEffect, useRef } from 'react';

// Percentage positions on the landscape, leaving Gilgame's face clear.
const glints = [
  [58, 36],
  [88, 20],
  [63, 72],
  [96, 56],
  [61, 15],
  [86, 67],
  [56, 58],
  [91, 41],
  [78, 81],
  [94, 75],
];

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { width, height } = canvas;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let timer: number | undefined;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      glints.forEach(([left, top], i) => {
        const glow = Math.sin(frame / 6 + i * 2.4);
        if (glow <= 0) return;
        const x = Math.round((left * width) / 100);
        const y = Math.round((top * height) / 100);
        const size = Math.round(glow * 3);
        ctx.fillStyle = i % 2 ? '#fff4a4' : '#ffffff';
        ctx.globalAlpha = glow;
        ctx.fillRect(x - size, y, size * 2 + 1, 1);
        ctx.fillRect(x, y - size, 1, size * 2 + 1);
        if (size === 3) ctx.fillRect(x - 1, y - 1, 3, 3);
      });
      frame++;
    };

    function sync() {
      window.clearInterval(timer);
      if (!visible || document.hidden) return;
      draw();
      if (!reduced.matches) timer = window.setInterval(draw, 125);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="hero-canvas"
      width={720}
      height={320}
      aria-hidden="true"
    />
  );
}
