import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-28" id="certifications">
      <div className="wrap">
        <SectionHeading>Pelatihan & Certifications</SectionHeading>

        <ol className="mt-10 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {certifications.map((cert) => (
            <li key={cert.title} className="grid gap-1 py-5 sm:grid-cols-[5.5rem_1fr] sm:gap-6">
              <span className="meta pt-1">{cert.date}</span>
              <div>
                <h3 className="font-sans text-base font-semibold leading-snug text-on-surface">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-on-surface">{cert.issuer}</p>
                <p className="mt-2 text-sm text-on-surface-variant">{cert.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
