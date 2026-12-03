import { portfolioData } from '../data/portfolio';
import profileImg from '../assets/profile.jpg';

export default function OrbitRings() {
  const { personal } = portfolioData;
  const avatarSrc = personal.avatar || profileImg;

  return (
    <div className="relative mx-auto flex aspect-square w-[260px] items-center justify-center sm:w-[320px] lg:w-[410px]">
      {/* Precision architectural outer ring with subtle orbital tick marks */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full animate-[spin_64s_linear_infinite] text-outline"
        fill="none"
        viewBox="0 0 400 400"
      >
        <circle
          cx="200"
          cy="200"
          r="190"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeDasharray="3 9"
          strokeWidth="1"
        />
        <circle cx="200" cy="10" r="2.5" fill="currentColor" opacity="0.65" />
        <circle cx="390" cy="200" r="2" fill="currentColor" opacity="0.45" />
        <circle cx="200" cy="390" r="3" fill="currentColor" opacity="0.55" />
        <circle cx="10" cy="200" r="2" fill="currentColor" opacity="0.4" />
      </svg>

      {/* Inner hairline orbital ring with single accent marker */}
      <svg
        aria-hidden="true"
        className="absolute inset-4 h-[calc(100%-32px)] w-[calc(100%-32px)] animate-[spin_42s_linear_infinite_reverse] text-outline"
        fill="none"
        viewBox="0 0 368 368"
      >
        <circle cx="184" cy="184" r="152" stroke="currentColor" strokeOpacity="0.32" strokeWidth="0.8" />
        <circle cx="336" cy="184" r="3.5" className="fill-primary" />
      </svg>

      {/* Layered architectural bevel frame + glass portrait card */}
      <div className="group relative z-10 rounded-[22px] border border-[var(--hairline)] bg-[var(--surface-elevated)] p-2.5 transition-[border-color,transform] duration-500 ease-out-expo hover:border-[var(--hairline-hover)]">
        {/* Precision corner ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-px -top-px h-3 w-3 rounded-tl-[22px] border-l border-t border-primary/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 rounded-br-[22px] border-b border-r border-primary/55"
        />

        {/* Glass photo frame */}
        <div className="relative size-44 rounded-2xl border border-white/15 bg-surface-container-high/35 p-1.5 shadow-[0_22px_44px_-22px_rgb(0_0_0/0.55)] backdrop-blur-xl sm:size-52 lg:size-60 dark:border-white/10">
          <div className="h-full w-full overflow-hidden rounded-xl bg-surface-container">
            <img
              src={avatarSrc}
              alt={`Foto ${personal.displayName}`}
              width={720}
              height={1160}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
            />
          </div>

          <span className="pointer-events-none absolute -right-2 -top-3 z-20 rounded-lg border border-primary/35 bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-primary shadow-sm sm:-right-4 sm:-top-4 sm:px-3 sm:py-1.5 sm:text-xs">
            &lt;Web Developer /&gt;
          </span>
          <span className="pointer-events-none absolute -bottom-3 -left-2 z-20 rounded-lg border border-primary/35 bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-primary shadow-sm sm:-bottom-4 sm:-left-4 sm:px-3 sm:py-1.5 sm:text-xs">
            UI/UX Designer
          </span>
        </div>
      </div>
    </div>
  );
}
