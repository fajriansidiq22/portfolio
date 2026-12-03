import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { Award, Maximize2, X } from 'lucide-react';
import ScrambleText from '../components/ScrambleText';
import SectionHeading from '../components/SectionHeading';
import { portfolioData, type Certification } from '../data/portfolio';
import { lensingTiltProps } from '../hooks/useInteractiveMotion';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Certifications() {
  const { certifications } = portfolioData;
  const watermarkRef = useParallax<HTMLSpanElement>(-56, 'x');
  const gridRef = useReveal<HTMLOListElement>(0.1);
  const tilt = lensingTiltProps(2.8);

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert]);

  return (
    <section
      className="relative overflow-hidden bg-transparent py-24 md:py-32"
      id="certifications"
    >
      <div className="wrap relative">
        {/* Header with subtle horizontal parallax watermark */}
        <div className="relative pb-10 pt-4 md:pb-14 md:pt-8">
          <span
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[clamp(3.5rem,12vw,8.75rem)] font-bold leading-none tracking-[-0.04em] text-[var(--watermark)] absolute -top-2 left-0 whitespace-nowrap will-change-transform md:-top-6"
          >
            SERTIFIKAT
          </span>

          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading>Pelatihan & Sertifikat</SectionHeading>
          </div>
        </div>

        {/* 3-column architectural credential cards with 16:10 preview, separated description & credential ID */}
        <ol ref={gridRef} className="grid items-stretch gap-5 md:grid-cols-3">
          {certifications.map((cert, idx) => {
            const hasImage = Boolean(cert.image) && !failedImages[cert.title];

            return (
              <li
                key={cert.title}
                style={stagger(idx)}
                {...tilt}
                className="surface-card reveal-stagger group relative flex h-full flex-col will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-20 h-3 w-3 rounded-tl-xl border-l border-t border-primary/0 transition-colors duration-300 group-hover:border-primary/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 z-20 h-3 w-3 rounded-br-xl border-b border-r border-primary/0 transition-colors duration-300 group-hover:border-primary/60"
                />

                {/* Top 16:10 Certificate Preview Area */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)] bg-surface-container">
                  {hasImage ? (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      aria-label={`Lihat pratinjau penuh sertifikat ${cert.title}`}
                      className="relative block h-full w-full text-left"
                    >
                      <img
                        src={cert.image}
                        alt={`Sertifikat ${cert.title}`}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [cert.title]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 inline-flex size-8 items-center justify-center rounded-lg border border-white/15 bg-surface/80 text-on-surface opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Maximize2 size={14} />
                      </span>
                    </button>
                  ) : (
                    <div className="arch-grid flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-container/70 px-4 text-center">
                      <div className="grid size-10 place-items-center rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] text-primary/80">
                        <Award size={18} aria-hidden="true" />
                      </div>
                      <span className="meta text-on-surface-variant">Preview Sertifikat</span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="relative flex flex-1 flex-col p-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-2 select-none font-display text-6xl font-bold leading-none tracking-tighter text-[var(--watermark)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="meta inline-flex items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-2.5 py-1 text-on-surface transition-colors duration-200 group-hover:border-[var(--hairline-hover)] group-hover:text-primary">
                      <ScrambleText text={cert.date} />
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-4 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-on-surface">
                    {cert.title}
                  </h3>

                  <p className="relative z-10 mt-2 text-sm font-medium text-primary">
                    {cert.issuer}
                  </p>

                  <p className="relative z-10 mt-3 text-sm leading-relaxed text-on-surface-variant">
                    {cert.description}
                  </p>

                  {/* Dedicated Credential ID Footer Row */}
                  <div className="relative z-10 mt-auto border-t border-[var(--hairline)] pt-3.5 mt-5">
                    <p className="truncate font-mono text-xs text-on-surface">
                      {cert.credentialId || '-'}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Lightbox modal for full certificate preview */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau sertifikat ${previewCert.title}`}
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--hairline)] bg-surface p-3 sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-on-surface sm:text-base">
                  {previewCert.title}
                </p>
                <p className="meta truncate text-primary">{previewCert.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] text-on-surface hover:border-[var(--hairline-hover)] hover:text-primary"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={`Sertifikat ${previewCert.title}`}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
