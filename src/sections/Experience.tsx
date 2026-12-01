import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section className="border-t border-outline-variant py-24 md:py-32" id="experience">
      <div className="wrap">
        <SectionHeading>Pengalaman & Kontribusi</SectionHeading>

        <ol className="mt-12 border-t border-outline-variant">
          {experience.map((entry) => (
            <li
              key={entry.company + entry.dateRange}
              className="grid gap-3 border-b border-outline-variant py-8 md:grid-cols-12 md:gap-8"
            >
              <p className="meta md:col-span-3 md:pt-1.5">{entry.dateRange}</p>

              <div className="md:col-span-9">
                <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em] text-on-surface">
                  {entry.role}
                </h3>
                <p className="mt-1 text-on-surface">{entry.company}</p>
                <p className="mt-4 max-w-prose text-on-surface-variant">{entry.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                  {entry.techStack.map((tech) => (
                    <li key={tech} className="meta">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
