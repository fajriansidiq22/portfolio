import type { CSSProperties } from 'react';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';
import { handleSpotlightMove } from '../hooks/useSpotlight';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export default function About() {
  const { about, skills } = portfolioData;
  const watermarkRef = useParallax<HTMLSpanElement>(-56, 'x');
  const bioRef = useReveal<HTMLDivElement>(0.08);
  const gridRef = useReveal<HTMLDivElement>(0.08);

  return (
    <section className="relative overflow-hidden bg-transparent py-24 md:py-32" id="about">
      <div className="wrap relative">
        {/* Top header with subtle parallax watermark */}
        <div className="relative pb-10 pt-4 md:pb-14 md:pt-8">
          <span
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[clamp(3.75rem,13vw,9.5rem)] font-bold leading-none tracking-[-0.04em] text-[var(--watermark)] absolute -top-2 left-0 whitespace-nowrap will-change-transform md:-top-6"
          >
            PROFIL
          </span>

          <div className="relative z-10">
            <SectionHeading>{about.headline}</SectionHeading>
          </div>
        </div>

        {/* Full-width bio surface + 2x2 structured tech stack grid */}
        <div className="flex flex-col gap-6">
          <div
            ref={bioRef}
            onMouseMove={handleSpotlightMove}
            className="surface-card reveal-stagger p-6 sm:p-8"
          >
            <p className="prose-justify w-full max-w-none text-justify text-on-surface-variant" lang="id">
              {about.body}
            </p>

            <figure className="mt-5 flex items-center gap-3 rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-4 py-2.5">
              <Quote size={16} aria-hidden="true" className="shrink-0 text-primary" />
              <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <blockquote className="text-xs italic leading-relaxed text-on-surface-variant sm:text-sm">
                  “{about.quote}”
                </blockquote>
                <figcaption className="meta shrink-0 text-right text-on-surface-variant">
                  — {about.quoteAuthor}
                </figcaption>
              </div>
            </figure>
          </div>

          <div ref={gridRef} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skills.map((group, idx) => (
              <div
                key={group.category}
                style={stagger(idx)}
                onMouseMove={handleSpotlightMove}
                className={`surface-card surface-card-lift reveal-stagger p-5 sm:p-6 ${
                  idx === skills.length - 1 && skills.length % 2 === 1 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] pb-3">
                  <h3 className="font-display text-base font-semibold tracking-tight text-on-surface">
                    {group.category}
                  </h3>
                  <span className="meta">{String(idx + 1).padStart(2, '0')}</span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
