import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import OrbitRings from '../components/OrbitRings';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const wordStyle = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Hero() {
  const { personal } = portfolioData;
  const ref = useReveal<HTMLDivElement>(0.1);
  const words = personal.displayName.split(' ');
  const [activeRole, setActiveRole] = useState(0);

  // Sorotan peran bergantian halus (berhenti otomatis jika reduced-motion aktif)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveRole((prev) => (prev + 1) % personal.roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [personal.roles.length]);

  return (
    <section className="relative overflow-hidden pb-24 pt-32 lg:pb-32 lg:pt-40" id="home">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div ref={ref} className="lg:col-span-7">
          {/* Animated role line with live subtle highlight */}
          <div
            className="fade-in mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5"
            style={{ '--d': '80ms' } as CSSProperties}
          >
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium tracking-wide sm:text-[13px]">
              {personal.roles.map((role, i) => (
                <span key={role} className="inline-flex items-center gap-2">
                  <span
                    className={`transition-colors duration-500 ease-out-expo ${
                      i === activeRole ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {role}
                  </span>
                  {i < personal.roles.length - 1 && (
                    <span aria-hidden="true" className="text-on-surface-variant/50">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          {/* Word-by-word masked reveal */}
          <h1 className="text-[clamp(2.75rem,7.8vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-on-surface">
            <span className="mask-line" style={wordStyle(0)}>
              <span>{words[0]}</span>
            </span>
            <span className="flex flex-wrap gap-x-[0.26em]">
              {words.slice(1).map((word, i) => (
                <span key={word} className="mask-line inline-block" style={wordStyle(i + 1)}>
                  <span>{word}</span>
                </span>
              ))}
            </span>
          </h1>

          {/* Minimalist single action */}
          <div
            className="fade-in mt-10 flex items-center gap-4"
            style={{ '--d': '380ms' } as CSSProperties}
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
