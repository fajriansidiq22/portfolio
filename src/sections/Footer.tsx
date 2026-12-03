import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Footer() {
  const { footer, contact, nav } = portfolioData;
  const ref = useReveal<HTMLDivElement>(0.05);
  const links = [
    nav[0],
    { label: 'Profil', href: nav[1].href },
    ...contact.socials.map((s) => ({ label: s.label, href: s.url })),
    nav[nav.length - 1],
  ];

  return (
    <footer className="relative z-10 bg-transparent">
      <div
        ref={ref}
        className="wrap reveal-stagger flex flex-col gap-6 border-t border-[var(--hairline)] py-10 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="text-sm text-on-surface">{footer.location}</p>
          <p className="mt-1 text-sm text-on-surface-variant">{footer.copyright}</p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {links.map((l) => {
            const external = l.href.startsWith('http');
            return (
              <a
                key={l.label}
                href={l.href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="link-draw inline-flex min-h-11 items-center text-on-surface-variant hover:text-on-surface"
              >
                {l.label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
