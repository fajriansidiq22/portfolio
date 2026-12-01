import type { CSSProperties } from 'react';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { handleSpotlightMove } from '../hooks/useSpotlight';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export default function About() {
  const { about, skills } = portfolioData;
  const gridRef = useReveal<HTMLDivElement>(0.15);

  return (
    <section className="border-t border-[var(--hairline)] py-24 md:py-32" id="about">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Sticky left rail: section title + elevated status/location card */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading>{about.headline}</SectionHeading>

            <div
              onMouseMove={handleSpotlightMove}
              className="surface-card mt-8 p-5"
            >
              <dl className="divide-y divide-[var(--hairline)]">
                <div className="pb-4">
                  <dt className="meta">Status</dt>
                  <dd className="mt-1.5 flex items-center gap-2.5 text-sm font-medium text-on-surface">
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full bg-primary"
                    />
                    <span>{about.status}</span>
                  </dd>
                </div>
                <div className="pt-4">
                  <dt className="meta">Lokasi</dt>
                  <dd className="mt-1.5 text-sm font-medium text-on-surface">{about.location}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Right column: elevated bio surface + 2x2 structured tech stack pill grid */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <div
            onMouseMove={handleSpotlightMove}
            className="surface-card p-6 sm:p-8"
          >
            <p className="max-w-[38ch] font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-on-surface sm:text-2xl">
              {about.intro}
            </p>

            <figure className="mt-6 flex gap-3.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] p-4">
              <Quote size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
              <blockquote className="text-sm italic leading-relaxed text-on-surface-variant">
                {about.quote}
              </blockquote>
            </figure>

            <p className="prose-justify mt-6 text-on-surface-variant" lang="id">
              {about.body}
            </p>
          </div>

          {/* Tech Stack structured 2x2 grid with clean scannable skill pills */}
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
