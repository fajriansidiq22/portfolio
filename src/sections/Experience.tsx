import type { CSSProperties } from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';
import { handleSpotlightMove } from '../hooks/useSpotlight';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Experience() {
  const { experience } = portfolioData;
  const watermarkRef = useParallax<HTMLSpanElement>(24);
  const timelineRef = useReveal<HTMLOListElement>(0.12);

  return (
    <section
      className="relative overflow-hidden border-t border-[var(--hairline)] py-24 md:py-32"
      id="experience"
    >
      <div className="wrap relative">
        {/* Header with subtle parallax watermark */}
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

        {/* Creative split-rail timeline: left date rail + interactive node + elevated card with watermark index */}
        <ol ref={timelineRef} className="space-y-6">
          {experience.map((entry, idx) => (
            <li
              key={entry.company + entry.dateRange}
              style={stagger(idx)}
              className="reveal-stagger group relative grid gap-4 md:grid-cols-[12.5rem_1fr] md:gap-8"
            >
              {/* Left date & timeline rail */}
              <div className="relative flex items-center gap-3 md:flex-col md:items-end md:pt-6 md:text-right">
                <span className="meta inline-flex items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-3 py-1.5 text-on-surface transition-colors duration-200 group-hover:border-[var(--hairline-hover)] group-hover:text-primary">
                  {entry.dateRange}
                </span>

                {/* Vertical connector line on desktop */}
                {idx < experience.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none hidden md:block md:mt-4 md:mr-3 md:h-full md:w-px md:bg-[var(--hairline)]"
                  />
                )}
              </div>

              {/* Right elevated card with interactive left node & watermark index */}
              <article
                onMouseMove={handleSpotlightMove}
                className="surface-card surface-card-lift relative p-6 sm:p-7"
              >
                {/* Left accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-primary transition-transform duration-300 ease-out-expo group-hover:scale-y-100"
                />

                {/* Oversized faint index numeral */}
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
                      className={`size-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125 ${
                        idx === 0 ? 'bg-primary' : 'bg-[var(--hairline-hover)] group-hover:bg-primary'
                      }`}
                    />
                    <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-on-surface sm:text-xl">
                      {entry.role}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-4.5 text-sm font-medium text-primary">{entry.company}</p>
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
          ))}
        </ol>
      </div>
    </section>
  );
}
