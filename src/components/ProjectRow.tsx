import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import ScrambleText from './ScrambleText';
import type { Project } from '../data/portfolio';
import { lensingTiltProps } from '../hooks/useInteractiveMotion';

const isUrl = (u: string) => u !== '' && u !== '#';

export default function ProjectRow({
  project,
  index,
  isActive,
  onSelect,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const images = project.images;
  const activeSrc = images[selectedImg] ?? images[0];
  const hasCtaUrl = isUrl(project.ctaUrl);
  const flip = index % 2 === 1;
  const isContain = project.imageFit === 'contain';
  const tilt = lensingTiltProps(2.4);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setSelectedImg((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedImg((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, images.length]);

  const activeFailed = !activeSrc || Boolean(failedImgs[activeSrc]);

  return (
    <>
      <article
        {...(isActive ? tilt : {})}
        onClick={!isActive ? onSelect : undefined}
        aria-hidden={!isActive}
        className={`surface-card grid w-[var(--slide-w)] shrink-0 items-center gap-6 p-4 transition-[transform,opacity,filter,border-color,background-color] duration-700 ease-out-expo will-change-transform sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8 ${
          isActive
            ? 'scale-100 opacity-100 blur-0'
            : 'cursor-pointer scale-[0.92] opacity-25 blur-[1px] hover:opacity-45'
        }`}
      >
        {/* Left Media Column: 16:10 main preview + 3 mini-thumbnails */}
        <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-slate-950/60">
            {!activeFailed ? (
              <button
                type="button"
                disabled={!isActive}
                onClick={() => isActive && setLightboxOpen(true)}
                aria-label={`Perbesar pratinjau ${project.title}`}
                className="relative block h-full w-full"
              >
                <img
                  src={activeSrc}
                  alt={`Tangkapan layar ${project.title} (${selectedImg + 1})`}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  onError={() =>
                    setFailedImgs((prev) => ({ ...prev, [activeSrc]: true }))
                  }
                  className={`curtain-reveal h-full w-full transition-transform duration-[600ms] ease-out-expo group-hover:scale-[1.03] motion-reduce:transition-none ${
                    isContain ? 'object-contain p-2' : 'object-cover object-top'
                  }`}
                />
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 inline-flex size-8 items-center justify-center rounded-lg border border-white/15 bg-surface/80 text-on-surface opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Maximize2 size={14} />
                  </span>
                )}
              </button>
            ) : (
              <div className="meta grid h-full w-full place-items-center px-6 text-center">
                {project.title}
              </div>
            )}
          </div>

          {/* 3 Mini-Thumbnails */}
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {images.slice(0, 3).map((src, imgIdx) => {
              const isSelected = imgIdx === selectedImg;
              const thumbFailed = Boolean(failedImgs[src]);
              return (
                <button
                  key={src}
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => isActive && setSelectedImg(imgIdx)}
                  aria-label={`Pilih gambar ${imgIdx + 1} untuk ${project.title}`}
                  aria-pressed={isSelected}
                  className={`relative aspect-[16/10] overflow-hidden rounded-lg border bg-slate-950/60 transition-[border-color,opacity,transform] duration-200 ${
                    isSelected
                      ? 'border-primary ring-1 ring-primary/40 opacity-100'
                      : 'border-white/10 opacity-60 hover:border-white/30 hover:opacity-90'
                  }`}
                >
                  {!thumbFailed ? (
                    <img
                      src={src}
                      alt={`${project.title} pratinjau ${imgIdx + 1}`}
                      width={480}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImgs((prev) => ({ ...prev, [src]: true }))
                      }
                      className={`h-full w-full ${
                        isContain ? 'object-contain p-1' : 'object-cover object-top'
                      }`}
                    />
                  ) : (
                    <span className="meta grid h-full w-full place-items-center text-[10px]">
                      0{imgIdx + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Info Column */}
        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <div className="flex items-center justify-between gap-3">
            <p className="meta">
              <ScrambleText text={project.field} />
            </p>
            <span className="meta">
              <ScrambleText text={String(index + 1).padStart(2, '0')} />
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-on-surface md:text-[1.75rem]">
            {project.title}
          </h3>

          <p
            className="prose-justify mt-3.5 text-justify text-sm leading-relaxed text-on-surface-variant sm:text-base"
            lang="id"
          >
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="skill-pill text-xs">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--hairline)] pt-5 text-sm font-semibold">
            {hasCtaUrl ? (
              <a
                href={project.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="link-draw group/link inline-flex min-h-11 items-center gap-1.5 text-primary"
              >
                <span>{project.ctaLabel}</span>
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-out-expo group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
                <span className="sr-only"> (tab baru)</span>
              </a>
            ) : (
              <span
                title="Tautan belum tersedia"
                className="inline-flex min-h-11 cursor-not-allowed items-center gap-1.5 text-on-surface-variant/60"
              >
                <span>{project.ctaLabel}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
      </article>

      {/* Lightbox Modal via Portal so card 3D transform never clips fixed positioning */}
      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Galeri ${project.title}`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--hairline)] bg-surface p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-4 px-1">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-on-surface sm:text-base">
                    {project.title}
                  </p>
                  <p className="meta">
                    {selectedImg + 1} / {images.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Tutup pratinjau proyek"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] text-on-surface hover:border-[var(--hairline-hover)] hover:text-primary"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex items-center justify-center">
                <img
                  src={activeSrc}
                  alt={`${project.title} ${selectedImg + 1}`}
                  className="max-h-[75vh] w-full rounded-xl object-contain"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Gambar sebelumnya"
                      onClick={() =>
                        setSelectedImg((prev) => (prev - 1 + images.length) % images.length)
                      }
                      className="absolute left-2 inline-flex size-10 items-center justify-center rounded-lg border border-white/15 bg-surface/85 text-on-surface backdrop-blur-sm hover:border-primary/50 hover:text-primary"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Gambar berikutnya"
                      onClick={() => setSelectedImg((prev) => (prev + 1) % images.length)}
                      className="absolute right-2 inline-flex size-10 items-center justify-center rounded-lg border border-white/15 bg-surface/85 text-on-surface backdrop-blur-sm hover:border-primary/50 hover:text-primary"
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
