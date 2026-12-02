import type { CSSProperties } from 'react';
import ScrambleText from '../components/ScrambleText';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Education() {
  const { education } = portfolioData;
  const watermarkRef = useParallax<HTMLSpanElement>(60, 'x');
  const listRef = useReveal<HTMLDivElement>(0.1);

  return (
    <section className="relative overflow-hidden bg-transparent py-24 md:py-36" id="education">
      <div className="wrap relative">
        {/* Section header backed by oversized horizontal-parallax watermark */}
        <div className="relative pb-10 pt-4 md:pb-14 md:pt-8">
          <span
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[clamp(3.75rem,13vw,9.5rem)] font-bold leading-none tracking-[-0.04em] text-[var(--watermark)] absolute -top-2 left-0 whitespace-nowrap will-change-transform md:-top-6"
          >
            PENDIDIKAN
          </span>

          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading>Pendidikan</SectionHeading>
            <p className="meta">
              <ScrambleText text={education.degree} />
            </p>
          </div>
        </div>

        {/* Full-width editorial horizontal rows with animated 1px left-to-right line-draw dividers */}
        <div ref={listRef}>
          <span aria-hidden="true" className="line-draw-x" style={stagger(0)} />

          {/* Row 01: Prominent institution & degree hierarchy */}
          <article
            style={stagger(1)}
            className="reveal-stagger group relative grid gap-4 px-4 py-8 transition-colors duration-300 ease-out-expo hover:bg-[var(--surface-elevated)] sm:px-6 md:grid-cols-12 md:items-start md:gap-8 md:py-10"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-primary transition-transform duration-300 ease-out-expo group-hover:scale-y-100"
            />

            <div className="md:col-span-2">
              <span className="meta inline-block transition-colors duration-200 group-hover:text-primary">
                <ScrambleText text="01" />
              </span>
            </div>

            <div className="md:col-span-8">
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-on-surface transition-transform duration-300 ease-out-expo group-hover:translate-x-1 md:text-3xl">
                {education.program}
              </h3>
              <p className="mt-2 font-medium text-primary">{education.degree}</p>
              <p className="mt-3 max-w-2xl text-on-surface-variant">{education.description}</p>
            </div>

            <div className="flex md:col-span-2 md:justify-end">
              <span className="meta inline-flex items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-3 py-1.5 text-on-surface transition-colors duration-200 group-hover:border-[var(--hairline-hover)] group-hover:text-primary">
                <ScrambleText text={education.dateRange} />
              </span>
            </div>
          </article>

          {/* Rows 02+: Concise architectural detail rows from education.details */}
          {education.details.map((detail, idx) => (
            <div key={detail.label}>
              <span aria-hidden="true" className="line-draw-x" style={stagger(idx + 1)} />

              <div
                style={stagger(idx + 2)}
                className="reveal-stagger group relative grid gap-3 px-4 py-6 transition-colors duration-300 ease-out-expo hover:bg-[var(--surface-elevated)] sm:px-6 md:grid-cols-12 md:items-center md:gap-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-primary transition-transform duration-300 ease-out-expo group-hover:scale-y-100"
                />

                <div className="md:col-span-2">
                  <span className="meta inline-block transition-colors duration-200 group-hover:text-primary">
                    <ScrambleText text={String(idx + 2).padStart(2, '0')} />
                  </span>
                </div>

                <div className="md:col-span-7">
                  <p className="font-display text-lg font-medium text-on-surface transition-transform duration-300 ease-out-expo group-hover:translate-x-1 md:text-xl">
                    {detail.value}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <span className="meta">
                    <ScrambleText text={detail.label} />
                  </span>
                </div>
              </div>
            </div>
          ))}

          <span
            aria-hidden="true"
            className="line-draw-x"
            style={stagger(education.details.length + 1)}
          />
        </div>
      </div>
    </section>
  );
}
