import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectRow from '../components/ProjectRow';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Projects() {
  const { projects } = portfolioData;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const slide = track.children[clamped] as HTMLElement | undefined;
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth || 1;
    const idx = Math.round(track.scrollLeft / width);
    if (idx !== activeIndex && idx >= 0 && idx < projects.length) {
      setActiveIndex(idx);
    }
  };

  return (
    <section
      className="relative border-t border-[var(--hairline)] py-24 md:py-32"
      id="projects"
    >
      <div className="wrap">
        {/* Minimalist header + horizontal slider controls */}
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

        {/* Horizontal scroll-snap track (swipe / trackpad / buttons) */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Daftar proyek pilihan"
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth"
        >
          {projects.map((project, i) => (
            <ProjectRow key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Minimalist progress indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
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
      </div>
    </section>
  );
}
