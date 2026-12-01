import type { CSSProperties } from 'react';
import OrbitRings from '../components/OrbitRings';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const line = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Hero() {
  const { personal } = portfolioData;
  const ref = useReveal<HTMLDivElement>(0.1);
  const [first, ...rest] = personal.displayName.split(' ');
  // Dua baris: nama depan, lalu sisanya
  const lines = [first, rest.join(' ')];

  return (
    <section className="relative overflow-hidden pb-24 pt-32 lg:pb-32 lg:pt-40" id="home">
      <div className="wrap grid items-center gap-16 lg:grid-cols-12">
        <div ref={ref} className="lg:col-span-7">
          <h1 className="text-[clamp(2.25rem,8.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.035em] text-on-surface">
            {lines.map((text, i) => (
              <span key={text} className="mask-line" style={line(i)}>
                <span>{text}</span>
              </span>
            ))}
          </h1>

          <p
            className="fade-in mt-7 max-w-xl font-display text-lg font-medium text-on-surface md:text-xl"
            style={{ '--d': '420ms' } as CSSProperties}
          >
            {personal.roles.join(', ')}
          </p>

          <p
            className="fade-in mt-4 max-w-[52ch] text-on-surface-variant"
            style={{ '--d': '520ms' } as CSSProperties}
          >
            {personal.heroBio}
          </p>

          <div
            className="fade-in mt-9 flex flex-wrap items-center gap-x-8 gap-y-3"
            style={{ '--d': '620ms' } as CSSProperties}
          >
            <a className="btn btn-primary" href="#projects">
              Lihat proyek
            </a>
            <a
              className="link-draw inline-flex min-h-11 items-center text-sm font-semibold text-on-surface hover:text-primary"
              href="#about"
            >
              Tentang saya
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <OrbitRings />
        </div>
      </div>
    </section>
  );
}
