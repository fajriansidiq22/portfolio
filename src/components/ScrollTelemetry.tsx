import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';

/**
 * Indikator telemetri orbital ultra-minimal di sisi kanan layar desktop:
 * menampilkan progres scroll halus + indeks section aktif (01 / 06).
 */
export default function ScrollTelemetry() {
  const { nav } = portfolioData;
  const total = nav.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const barRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const idx = nav.findIndex((n) => n.href.slice(1) === e.target.id);
          if (idx !== -1) setActiveIndex(idx);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );

    sections.forEach((el) => io.observe(el));

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (barRef.current) {
        barRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(-50%, ${(p * 112).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [nav]);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 opacity-65 xl:flex"
    >
      <span className="font-mono text-[10px] tracking-[0.14em] text-primary">
        {String(activeIndex + 1).padStart(2, '0')}
      </span>

      <div className="relative h-28 w-px bg-[var(--hairline)]">
        <span
          ref={barRef}
          className="absolute inset-0 origin-top bg-primary will-change-transform"
          style={{ transform: 'scaleY(0)' }}
        />
        <span
          ref={dotRef}
          className="photon-dot absolute left-1/2 top-0 size-1.5 rounded-full bg-primary will-change-transform"
          style={{ transform: 'translate3d(-50%, 0, 0)' }}
        />
      </div>

      <span className="font-mono text-[10px] tracking-[0.14em] text-on-surface-variant">
        {String(total).padStart(2, '0')}
      </span>
    </aside>
  );
}
