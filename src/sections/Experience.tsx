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

        {/* Sleek vertical timeline + elevated surface cards */}
        <ol
          ref={timelineRef}
          className="relative space-y-6 border-l border-[var(--hairline)] pl-6 sm:pl-9"
        >
          {experience.map((entry, idx) => (
            <li
              key={entry.company + entry.dateRange}
              style={stagger(idx)}
              className="reveal-stagger relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-7 size-2.5 rounded-full border sm:-left-[41px] ${
                  idx === 0
                    ? 'border-primary bg-primary'
                    : 'border-[var(--hairline-hover)] bg-surface'
                }`}
              />

              <article
                onMouseMove={handleSpotlightMove}
                className="surface-card surface-card-lift p-6 sm:p-7"
              >
                <div className="flex flex-col gap-3 border-b border-[var(--hairline)] pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-on-surface sm:text-xl">
                      {entry.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary">{entry.company}</p>
                  </div>

                  <span className="meta inline-flex shrink-0 self-start rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-3 py-1.5 text-on-surface">
                    {entry.dateRange}
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  {entry.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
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
