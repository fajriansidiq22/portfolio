import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Star {
  x: number;
  y: number;
  r: number;
  depth: number;
  alpha: number;
  phase: number;
  speed: number;
  tint: 'white' | 'cyan' | 'dust';
}

function createStars(count: number): Star[] {
  const list: Star[] = [];
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    const isDust = i >= count - 18;
    const depth = isDust ? 0.14 + rand() * 0.14 : 0.08 + rand() * 0.36;
    list.push({
      x: rand(),
      y: rand(),
      r: isDust ? 1.6 + rand() * 1.8 : 0.55 + rand() * 1.15,
      depth,
      alpha: isDust ? 0.04 + rand() * 0.05 : 0.16 + rand() * 0.44,
      phase: rand() * Math.PI * 2,
      speed: 0.4 + rand() * 1.2,
      tint: isDust ? 'dust' : rand() > 0.72 ? 'cyan' : 'white',
    });
  }
  return list;
}

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stars = createStars(96);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let scrollY = window.scrollY;
    let lastScrollY = scrollY;
    let smoothScroll = scrollY;
    let scrollVelocity = 0;

    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    let rafId = 0;
    let startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (tSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';

      if (!reducedMotion) {
        const delta = scrollY - lastScrollY;
        lastScrollY = scrollY;
        scrollVelocity += (delta - scrollVelocity) * 0.18;
        scrollVelocity *= 0.88;
        smoothScroll += (scrollY - smoothScroll) * 0.08;

        mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.05;
        mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.05;
      }

      const absVel = Math.min(Math.abs(scrollVelocity), 70);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const driftX = reducedMotion ? 0 : tSec * (2.2 * s.depth);
        const driftY = reducedMotion ? 0 : tSec * (0.7 * s.depth);
        const parallaxY = reducedMotion ? 0 : smoothScroll * s.depth * 0.3;
        const mouseShiftX = reducedMotion ? 0 : mouseCurrent.x * 16 * s.depth;
        const mouseShiftY = reducedMotion ? 0 : mouseCurrent.y * 12 * s.depth;

        const px = (((s.x * width - driftX - mouseShiftX) % width) + width) % width;
        const py = (((s.y * height - parallaxY - driftY - mouseShiftY) % height) + height) % height;

        const twinkle = reducedMotion ? 1 : 0.74 + 0.26 * Math.sin(tSec * s.speed + s.phase);
        const a = s.alpha * twinkle * (isDark ? 1 : 0.42);

        const color =
          s.tint === 'dust'
            ? isDark
              ? `rgba(56, 189, 248, ${a.toFixed(3)})`
              : `rgba(3, 105, 161, ${(a * 0.7).toFixed(3)})`
            : s.tint === 'cyan'
              ? isDark
                ? `rgba(125, 211, 252, ${a.toFixed(3)})`
                : `rgba(3, 105, 161, ${a.toFixed(3)})`
              : isDark
                ? `rgba(226, 238, 255, ${a.toFixed(3)})`
                : `rgba(15, 23, 42, ${a.toFixed(3)})`;

        // Subtle velocity streak on fast scrolling for non-dust stars
        const streak = !reducedMotion && s.tint !== 'dust' ? absVel * s.depth * 0.65 : 0;
        if (streak > 1.8) {
          ctx.strokeStyle = color;
          ctx.lineWidth = Math.max(0.75, s.r * 1.15);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(px, py - streak * 0.5);
          ctx.lineTo(px, py + streak * 0.5);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      draw((now - startTime) * 0.001);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || !finePointer || e.pointerType !== 'mouse') return;
      mouseTarget.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      mouseTarget.y = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onResize = () => {
      resize();
      if (reducedMotion) draw(0);
    };

    resize();
    if (reducedMotion) {
      draw(0);
    } else {
      startTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.dispatchEvent(new Event('resize'));
  }, [theme]);

  const comets = [
    { top: '-60px', right: '15%', duration: '11s', delay: '1s', width: '130px' },
    { top: '22%', right: '-60px', duration: '15s', delay: '6.5s', width: '120px' },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="ambient-drift absolute -inset-12" />
      {comets.map((comet) => (
        <div
          key={comet.top + comet.right}
          className="comet-trail"
          style={{
            top: comet.top,
            right: comet.right,
            width: comet.width,
            animationDuration: comet.duration,
            animationDelay: comet.delay,
          }}
        />
      ))}
    </div>
  );
}
