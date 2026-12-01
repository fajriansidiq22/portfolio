import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import OrbitRings from '../components/OrbitRings';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const line = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Hero() {
  const { personal } = portfolioData;
  const ref = useReveal<HTMLDivElement>(0.1);
  const [first, ...rest] = personal.displayName.split(' ');
  const lines = [first, rest.join(' ')];

  return (
    <section className="relative overflow-hidden pb-24 pt-32 lg:pb-32 lg:pt-40" id="home">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div ref={ref} className="lg:col-span-7">
          {/* Kinetic role line with subtle accent highlight */}
          <div
            className="fade-in mb-6 flex flex-wrap items-center gap-x-3 gap-y-2"
            style={{ '--d': '80ms' } as CSSProperties}
          >
            <span aria-hidden="true" className="h-px w-7 bg-primary" />
            <p className="font-mono text-xs font-medium tracking-wide text-primary sm:text-[13px]">
              {personal.roles.join(' · ')}
            </p>
          </div>

          {/* Masked line-by-line display headline */}
          <h1 className="text-[clamp(2.5rem,7.2vw,5.15rem)] font-bold leading-[0.96] tracking-[-0.035em] text-on-surface">
            {lines.map((text, i) => (
              <span key={text} className="mask-line" style={line(i)}>
                <span className={i === 1 ? 'text-on-surface' : ''}>{text}</span>
              </span>
            ))}
          </h1>

          {/* Bio with comfortable reading measure */}
          <p
            className="fade-in mt-6 max-w-[54ch] text-base leading-relaxed text-on-surface-variant sm:text-[1.0625rem]"
            style={{ '--d': '360ms' } as CSSProperties}
          >
            {personal.heroBio}
          </p>

          {/* Action bar */}
          <div
            className="fade-in mt-9 flex flex-wrap items-center gap-3.5"
            style={{ '--d': '460ms' } as CSSProperties}
          >
            <a className="btn btn-primary group" href="#projects">
              <span>Lihat proyek</span>
              <ArrowRight size={15} aria-hidden="true" className="link-arrow-icon" />
            </a>
            <a className="btn btn-ghost" href="#about">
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
