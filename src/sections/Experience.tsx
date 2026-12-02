import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import ScrambleText from '../components/ScrambleText';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';
import { handleSpotlightMove } from '../hooks/useSpotlight';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Experience() {
  const { experience } = portfolioData;
  const watermarkRef = useParallax<HTMLSpanElement>(58, 'x');
  const timelineRef = useReveal<HTMLOListElement>(0.08);
  const beamRef = useRef<HTMLSpanElement>(null);
  const [litCount, setLitCount] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? experience.length
      : 1,
  );

  // Progressive luminous timeline beam driven by scroll progress through the timeline
  useEffect(() => {
    const list = timelineRef.current;
    const beam = beamRef.current;
    if (!list || !beam) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      beam.style.transform = 'scaleY(1)';
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = list.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.62;
      const progress = Math.max(0, Math.min(1, (triggerY - rect.top) / Math.max(rect.height, 1)));
      beam.style.transform = `scaleY(${progress.toFixed(4)})`;

      const illuminated = Math.max(
        1,
        Math.min(experience.length, Math.ceil(progress * experience.length + 0.12)),
      );
      setLitCount(illuminated);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [experience.length, timelineRef]);

  return (
    <section
      className="relative overflow-hidden bg-transparent py-24 md:py-32"
      id="experience"
    >
      <div className="wrap relative">
        {/* Header with subtle horizontal parallax watermark */}
        <div className="relative pb-10 pt-4 md:pb-14 md:pt-8">
          <span
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[clamp(3.25rem,11.5vw,8.5rem)] font-bold leading-none tracking-[-0.04em] text-[var(--watermark)] absolute -top-2 left-0 whitespace-nowrap will-change-transform md:-top-6"
          >
            PENGALAMAN
          </span>

          <div className="relative z-10">
            <SectionHeading>Pengalaman & Kontribusi</SectionHeading>
          </div>
        </div>

        {/* Split-rail timeline with progressive luminous beam */}
        <ol ref={timelineRef} className="relative space-y-6">
          {/* Continuous background rail + progressive cyan-blue beam on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[12.9rem] top-6 hidden w-px bg-[var(--hairline)] md:block"
          >
            <span
              ref={beamRef}
              className="absolute inset-0 origin-top bg-gradient-to-b from-primary via-primary to-primary/40 shadow-[0_0_12px_rgba(56,189,248,0.55)] will-change-transform"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          {experience.map((entry, idx) => {
            const isLit = idx < litCount;
            return (
              <li
                key={entry.company + entry.dateRange}
                style={stagger(idx)}
                className="reveal-stagger group relative grid gap-4 md:grid-cols-[12rem_1fr] md:gap-10"
              >
                {/* Left date rail */}
                <div className="relative flex items-center gap-3 md:flex-col md:items-end md:pt-6 md:text-right">
                  <span
                    className={`meta inline-flex items-center rounded-lg border px-3 py-1.5 transition-colors duration-300 ${
                      isLit
                        ? 'border-primary/35 bg-primary/10 text-primary'
                        : 'border-[var(--hairline)] bg-[var(--surface-pill)] text-on-surface group-hover:border-[var(--hairline-hover)] group-hover:text-primary'
                    }`}
                  >
                    <ScrambleText text={entry.dateRange} />
                  </span>
                </div>

                {/* Desktop milestone dot sitting directly on the progressive beam */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-[12.66rem] top-8 z-10 hidden size-2.5 rounded-full border transition-[transform,box-shadow,background-color,border-color] duration-500 ease-out-expo md:block ${
                    isLit
                      ? 'photon-dot scale-110 border-primary bg-primary'
                      : 'border-[var(--hairline-hover)] bg-surface group-hover:border-primary'
                  }`}
                />

                {/* Right elevated card */}
                <article
                  onMouseMove={handleSpotlightMove}
                  className="surface-card surface-card-lift relative p-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-primary transition-transform duration-300 ease-out-expo group-hover:scale-y-100"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-3 select-none font-display text-6xl font-bold leading-none tracking-tighter text-[var(--watermark)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="relative z-10 border-b border-[var(--hairline)] pb-4 pr-12">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`size-2 shrink-0 rounded-full transition-[transform,box-shadow,background-color] duration-300 group-hover:scale-125 md:hidden ${
                          isLit
                            ? 'photon-dot bg-primary'
                            : 'photon-dot-hover bg-[var(--hairline-hover)] group-hover:bg-primary'
                        }`}
                      />
                      <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-on-surface sm:text-xl">
                        {entry.role}
                      </h3>
                    </div>
                    <p className="mt-1.5 pl-4.5 text-sm font-medium text-primary md:pl-0">
                      {entry.company}
                    </p>
                  </div>

                  <p className="relative z-10 mt-4 max-w-3xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
                    {entry.description}
                  </p>

                  <ul className="relative z-10 mt-5 flex flex-wrap gap-2">
                    {entry.techStack.map((tech) => (
                      <li key={tech} className="skill-pill">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
