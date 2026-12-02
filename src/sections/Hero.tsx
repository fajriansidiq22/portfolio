import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import BlackHoleCanvas from '../components/BlackHoleCanvas';
import OrbitRings from '../components/OrbitRings';
import { portfolioData } from '../data/portfolio';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';
import { magneticProps } from '../hooks/useInteractiveMotion';

const wordStyle = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Hero() {
  const { personal, contact } = portfolioData;
  const ref = useReveal<HTMLDivElement>(0.1);
  const watermarkRef = useParallax<HTMLSpanElement>(54, 'x');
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
    <section className="relative overflow-hidden pb-20 pt-28 lg:pb-28 lg:pt-36" id="home">
      {/* Custom WebGL Gargantua Black Hole background */}
      <BlackHoleCanvas className="z-0" />

      {/* Readability scrim behind left hero text + subtle vertical feather into global starfield */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-background/80 via-background/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-background/55 to-transparent"
      />

      <div className="wrap relative z-10">
        {/* Subtle architectural watermark matching other sections */}
        <span
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none font-display text-[clamp(4.25rem,15vw,11rem)] font-bold leading-none tracking-[-0.045em] text-[var(--watermark)] absolute -top-4 left-0 whitespace-nowrap will-change-transform lg:-top-8"
        >
          PORTOFOLIO
        </span>

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div ref={ref} className="lg:col-span-7">
            {/* Interactive role pills */}
            <div
              className="fade-in mb-7 flex flex-wrap items-center gap-2"
              style={{ '--d': '80ms' } as CSSProperties}
            >
              {personal.roles.map((role, i) => {
                const isCurrent = i === activeRole;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setActiveRole(i)}
                    onMouseEnter={() => setActiveRole(i)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-[border-color,background-color,color,transform] duration-300 ease-out-expo ${
                      isCurrent
                        ? 'border-primary/40 bg-primary/10 text-primary -translate-y-0.5'
                        : 'border-[var(--hairline)] bg-[var(--surface-elevated)] text-on-surface-variant hover:border-[var(--hairline-hover)] hover:text-on-surface'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-1.5 rounded-full transition-colors duration-300 ${
                        isCurrent ? 'bg-primary' : 'bg-on-surface-variant/40'
                      }`}
                    />
                    <span>{role}</span>
                  </button>
                );
              })}
            </div>

            {/* Word-by-word masked reveal */}
            <h1 className="text-[clamp(2.85rem,8vw,5.5rem)] font-bold leading-[0.94] tracking-[-0.035em] text-on-surface">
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

            {/* Action bar + quick social links */}
            <div
              className="fade-in mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
              style={{ '--d': '380ms' } as CSSProperties}
            >
              <a className="btn btn-primary group" href="#about" {...magneticProps(5)}>
                <span>Tentang saya</span>
                <ArrowDown
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5"
                />
              </a>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {contact.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw group/soc inline-flex min-h-10 items-center gap-1 text-sm font-medium text-on-surface-variant hover:text-primary"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-200 ease-out-expo group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="animate-float flex justify-center lg:col-span-5 lg:justify-end">
            <OrbitRings />
          </div>
        </div>
      </div>
    </section>
  );
}
