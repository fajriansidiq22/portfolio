import type { CSSProperties } from 'react';
import { ArrowDown } from 'lucide-react';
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
          {/* Animated role line */}
          <div
            className="fade-in mb-6 flex flex-wrap items-center gap-x-3 gap-y-2"
            style={{ '--d': '80ms' } as CSSProperties}
          >
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            <p className="font-mono text-xs font-medium tracking-wide text-primary sm:text-[13px]">
              {personal.roles.join(' · ')}
            </p>
          </div>

          {/* Masked line-by-line display headline */}
          <h1 className="text-[clamp(2.75rem,7.8vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.035em] text-on-surface">
            {lines.map((text, i) => (
              <span key={text} className="mask-line" style={line(i)}>
                <span>{text}</span>
              </span>
            ))}
          </h1>

          {/* Minimalist single action */}
          <div
            className="fade-in mt-10 flex items-center gap-4"
            style={{ '--d': '360ms' } as CSSProperties}
          >
            <a className="btn btn-ghost group" href="#about">
              <span>Tentang saya</span>
              <ArrowDown
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <div className="animate-float flex justify-center lg:col-span-5 lg:justify-end">
          <OrbitRings />
        </div>
      </div>
    </section>
  );
}
