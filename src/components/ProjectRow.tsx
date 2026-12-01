import { useState } from 'react';
import type { Project } from '../data/portfolio';

const isUrl = (u: string) => u !== '' && u !== '#';

export default function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasLive = isUrl(project.liveUrl);
  const hasSource = isUrl(project.sourceUrl);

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
        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[600ms] ease-out-expo group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    ) : (
      <div className="meta grid aspect-[16/10] w-full place-items-center px-6 text-center">
        {project.title}
      </div>
    );

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div className="group overflow-hidden rounded-xl border border-outline-variant bg-surface-container">
          {hasLive ? (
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
        <p className="meta">{project.field}</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-on-surface md:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 text-on-surface-variant">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
          {project.tags.map((tag) => (
            <li key={tag} className="meta">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-semibold">
          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex min-h-11 items-center text-primary"
            >
              Lihat demo<span className="sr-only"> (tab baru)</span>
            </a>
          )}
          {hasSource && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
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
