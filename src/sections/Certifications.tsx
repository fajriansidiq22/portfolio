import type { CSSProperties } from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';
import { handleSpotlightMove } from '../hooks/useSpotlight';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Certifications() {
  const { certifications } = portfolioData;
  const watermarkRef = useParallax<HTMLSpanElement>(24);
  const listRef = useReveal<HTMLOListElement>(0.15);

  return (
    <section
      className="relative overflow-hidden border-t border-[var(--hairline)] py-24 md:py-32"
      id="certifications"
    >
      <div className="wrap relative">
        {/* Header with subtle parallax watermark */}
        <div className="relative pb-10 pt-4 md:pb-14 md:pt-8">
          <span
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[clamp(3.5rem,12vw,8.75rem)] font-bold leading-none tracking-[-0.04em] text-[var(--watermark)] absolute -top-2 left-0 whitespace-nowrap will-change-transform md:-top-6"
          >
            SERTIFIKAT
          </span>

          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading>Pelatihan & Certifications</SectionHeading>
          </div>
        </div>

        {/* Elevated surface container with crisp 1px hairline rows */}
        <ol
          ref={listRef}
          onMouseMove={handleSpotlightMove}
          className="surface-card divide-y divide-[var(--hairline)]"
        >
          {certifications.map((cert, idx) => (
            <li
              key={cert.title}
              style={stagger(idx)}
              className="reveal-stagger group relative grid gap-4 px-5 py-7 transition-colors duration-300 ease-out-expo hover:bg-[var(--surface-elevated-hover)] sm:px-7 md:grid-cols-12 md:items-start md:gap-8 md:py-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-primary transition-transform duration-300 ease-out-expo group-hover:scale-y-100"
              />

              <div className="flex items-center justify-between gap-4 md:col-span-2 md:block">
                <span className="meta inline-block transition-colors duration-200 group-hover:text-primary">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="meta inline-flex items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-2.5 py-1 md:hidden">
                  {cert.date}
                </span>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-on-surface transition-transform duration-300 ease-out-expo group-hover:translate-x-1 sm:text-xl">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-primary">{cert.issuer}</p>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
                  {cert.description}
                </p>
              </div>

              <div className="hidden md:col-span-2 md:flex md:justify-end">
                <span className="meta inline-flex items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-3 py-1.5 text-on-surface transition-colors duration-200 group-hover:border-[var(--hairline-hover)] group-hover:text-primary">
                  {cert.date}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
