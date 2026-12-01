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
  const gridRef = useReveal<HTMLOListElement>(0.15);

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

        {/* Creative 3-column architectural credential cards with corner ticks & giant index watermark */}
        <ol ref={gridRef} className="grid gap-5 md:grid-cols-3">
          {certifications.map((cert, idx) => (
            <li
              key={cert.title}
              style={stagger(idx)}
              onMouseMove={handleSpotlightMove}
              className="surface-card surface-card-lift reveal-stagger group relative flex flex-col justify-between p-6"
            >
              {/* Subtle corner bracket ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-3 w-3 rounded-tl-xl border-l border-t border-primary/0 transition-colors duration-300 group-hover:border-primary/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 rounded-br-xl border-b border-r border-primary/0 transition-colors duration-300 group-hover:border-primary/60"
              />

              {/* Oversized faint index numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-2 select-none font-display text-6xl font-bold leading-none tracking-tighter text-[var(--watermark)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div>
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="meta inline-flex items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-2.5 py-1 text-on-surface transition-colors duration-200 group-hover:border-[var(--hairline-hover)] group-hover:text-primary">
                    {cert.date}
                  </span>
                </div>

                <h3 className="relative z-10 mt-5 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-on-surface">
                  {cert.title}
                </h3>

                <p className="relative z-10 mt-2 text-sm font-medium text-primary">
                  {cert.issuer}
                </p>
              </div>

              <p className="relative z-10 mt-5 border-t border-[var(--hairline)] pt-4 text-sm leading-relaxed text-on-surface-variant">
                {cert.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
