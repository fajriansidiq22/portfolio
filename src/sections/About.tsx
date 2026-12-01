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
  const watermarkRef = useParallax<HTMLSpanElement>(24);
  const gridRef = useReveal<HTMLDivElement>(0.15);

  return (
    <section
      className="relative overflow-hidden border-t border-[var(--hairline)] py-24 md:py-32"
      id="about"
    >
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
          <div onMouseMove={handleSpotlightMove} className="surface-card p-6 sm:p-8">
            <p className="max-w-[44ch] font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-on-surface sm:text-2xl">
              {about.intro}
            </p>

            <figure className="mt-6 flex gap-3.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] p-4">
              <Quote size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
              <blockquote className="text-sm italic leading-relaxed text-on-surface-variant">
                {about.quote}
              </blockquote>
            </figure>

            <p className="prose-justify mt-6 max-w-4xl text-on-surface-variant" lang="id">
              {about.body}
            </p>
          </div>

          <div ref={gridRef} className="grid gap-4 sm:grid-cols-2">
            {skills.map((group, idx) => (
              <div
                key={group.category}
                style={stagger(idx)}
                onMouseMove={handleSpotlightMove}
                className="surface-card surface-card-lift reveal-stagger p-5 sm:p-6"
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
