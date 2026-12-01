import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function About() {
  const { about, skills } = portfolioData;

  return (
    <section className="border-t border-outline-variant py-24 md:py-32" id="about">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading>{about.headline}</SectionHeading>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="meta">Status</dt>
                <dd className="mt-1 text-on-surface">{about.status}</dd>
              </div>
              <div>
                <dt className="meta">Lokasi</dt>
                <dd className="mt-1 text-on-surface">{about.location}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="max-w-[34ch] font-display text-2xl font-medium leading-snug tracking-[-0.01em] text-on-surface md:text-[1.75rem]">
            {about.intro}
          </p>

          <figure className="mt-8 flex max-w-prose gap-4">
            <Quote size={20} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
            <blockquote className="italic text-on-surface-variant">{about.quote}</blockquote>
          </figure>

          <p className="prose-justify mt-8 max-w-prose text-on-surface-variant" lang="id">
            {about.body}
          </p>

          <div className="mt-14 border-t border-outline-variant">
            {skills.map((group) => (
              <div
                key={group.category}
                className="grid gap-2 border-b border-outline-variant py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
              >
                <h3 className="font-sans text-sm font-semibold text-on-surface">{group.category}</h3>
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-on-surface-variant">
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
