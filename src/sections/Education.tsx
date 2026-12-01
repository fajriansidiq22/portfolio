import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Education() {
  const { education, certifications } = portfolioData;

  return (
    <section className="border-t border-outline-variant py-20 md:py-28" id="education">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading>Pendidikan & Sertifikat</SectionHeading>

          <div className="mt-10">
            <p className="meta">Pendidikan</p>
            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.015em] text-on-surface">
              {education.program}
            </h3>
            <p className="mt-2 text-on-surface">
              {education.degree} <span className="meta">({education.dateRange})</span>
            </p>
            <p className="mt-4 max-w-prose text-on-surface-variant">{education.description}</p>

            <dl className="mt-6 divide-y divide-outline-variant border-y border-outline-variant text-sm">
              {education.details.map((d) => (
                <div key={d.label} className="flex justify-between gap-6 py-3">
                  <dt className="text-on-surface-variant">{d.label}</dt>
                  <dd className="text-right font-medium text-on-surface">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="meta">Pelatihan & Certifications</h3>
          <ol className="mt-4 divide-y divide-outline-variant border-y border-outline-variant">
            {certifications.map((cert) => (
              <li key={cert.title} className="grid gap-1 py-5 sm:grid-cols-[5rem_1fr] sm:gap-6">
                <span className="meta pt-1">{cert.date}</span>
                <div>
                  <h4 className="font-semibold leading-snug text-on-surface">{cert.title}</h4>
                  <p className="mt-1 text-sm text-on-surface">{cert.issuer}</p>
                  <p className="mt-2 text-sm text-on-surface-variant">{cert.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
