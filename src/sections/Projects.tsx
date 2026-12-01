import type { CSSProperties, PointerEvent } from 'react';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectRow from '../components/ProjectRow';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Projects() {
  const { projects } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const revealRef = useReveal<HTMLDivElement>(0.08);

  const goTo = (index: number) => {
    setActiveIndex(Math.max(0, Math.min(projects.length - 1, index)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta < -48) goTo(activeIndex + 1);
    else if (delta > 48) goTo(activeIndex - 1);
  };

  const trackVars = {
    '--active': activeIndex,
  } as CSSProperties;

  return (
    <section
      className="relative overflow-hidden border-t border-[var(--hairline)] py-24 md:py-32"
      id="projects"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading>Proyek Pilihan</SectionHeading>

          <div className="flex items-center gap-3">
            <span aria-live="polite" className="meta mr-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Proyek sebelumnya"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] text-on-surface transition-[border-color,color,background-color,opacity] duration-200 hover:border-[var(--hairline-hover)] hover:text-primary disabled:opacity-35"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Proyek berikutnya"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] text-on-surface transition-[border-color,color,background-color,opacity] duration-200 hover:border-[var(--hairline-hover)] hover:text-primary disabled:opacity-35"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Peek carousel: prev/next slides appear as faint silhouettes on the edges */}
      <div
        ref={revealRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Daftar proyek pilihan"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goTo(activeIndex + 1);
          if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
        }}
        style={trackVars}
        className="reveal-stagger relative mx-auto mt-10 max-w-[90rem] overflow-hidden touch-pan-y [--slide-gap:1rem] [--slide-w:84%] sm:[--slide-gap:1.5rem] sm:[--slide-w:78%] lg:[--slide-gap:2rem] lg:[--slide-w:72%] [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
      >
        <div
          className="flex items-stretch gap-[var(--slide-gap)] transition-transform duration-700 ease-out-expo will-change-transform"
          style={{
            transform:
              'translate3d(calc((100% - var(--slide-w)) / 2 - var(--active) * (var(--slide-w) + var(--slide-gap))), 0, 0)',
          }}
        >
          {projects.map((project, i) => (
            <ProjectRow
              key={project.title}
              project={project}
              index={i}
              isActive={i === activeIndex}
              onSelect={() => goTo(i)}
            />
          ))}
        </div>
      </div>

      <div className="wrap mt-7 flex items-center justify-center gap-2">
        {projects.map((project, i) => {
          const isCurrent = i === activeIndex;
          return (
            <button
              key={project.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Tampilkan proyek ${i + 1}: ${project.title}`}
              aria-current={isCurrent ? 'true' : undefined}
              className="inline-flex min-h-8 items-center px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out-expo ${
                  isCurrent ? 'w-8 bg-primary' : 'w-2.5 bg-[var(--hairline-hover)]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
