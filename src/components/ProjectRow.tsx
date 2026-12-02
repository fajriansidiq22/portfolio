import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
  const [imgFailed, setImgFailed] = useState(false);
  const hasLive = isUrl(project.liveUrl);
  const hasSource = isUrl(project.sourceUrl);
  const flip = index % 2 === 1;
  const tilt = lensingTiltProps(2.4);

  const media =
    project.image && !imgFailed ? (
      <img
        src={project.image}
        alt={`Tangkapan layar proyek ${project.title}`}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="curtain-reveal aspect-[16/10] w-full object-cover object-top transition-transform duration-[600ms] ease-out-expo group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    ) : (
      <div className="meta grid aspect-[16/10] w-full place-items-center px-6 text-center">
        {project.title}
      </div>
    );

  return (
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
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div className="group overflow-hidden rounded-xl border border-[var(--hairline)] bg-surface-container">
          {hasLive && isActive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka demo ${project.title} di tab baru`}
              className="block"
            >
              {media}
            </a>
          ) : (
            media
          )}
        </div>
      </div>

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

        <p className="mt-3.5 text-sm leading-relaxed text-on-surface-variant sm:text-base">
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
          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isActive ? 0 : -1}
              className="link-draw group/link inline-flex min-h-11 items-center gap-1.5 text-primary"
            >
              <span>Lihat demo</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 ease-out-expo group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
              <span className="sr-only"> (tab baru)</span>
            </a>
          )}
          {hasSource && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isActive ? 0 : -1}
              className="link-draw inline-flex min-h-11 items-center text-on-surface hover:text-primary"
            >
              Kode sumber<span className="sr-only"> (tab baru)</span>
            </a>
          )}
          {!hasLive && !hasSource && (
            <p className="meta">Demo dan kode sumber belum dipublikasikan.</p>
          )}
        </div>
      </div>
    </article>
  );
}
