import { useEffect, useRef, useState } from 'react';

const GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ/-·';

interface ScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

/** Efek decode monospace singkat (0.35s) saat label/tanggal masuk viewport, 100% diam pada reduced-motion. */
export default function ScrambleText({
  text,
  className = '',
  durationMs = 360,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    let rafId = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        const locked = Math.floor(t * text.length);
        let out = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (i < locked || ch === ' ') {
            out += ch;
          } else {
            out += GLYPHS[(i * 7 + Math.floor(now * 0.04)) % GLYPHS.length];
          }
        }
        setDisplay(out);
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    io.observe(el);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [text, durationMs]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
