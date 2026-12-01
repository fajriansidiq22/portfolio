import { portfolioData } from '../data/portfolio';
import profileImg from '../assets/profile.jpg';

export default function OrbitRings() {
  const { personal } = portfolioData;
  const avatarSrc = personal.avatar || profileImg;

  return (
    <div className="relative flex aspect-square w-[min(100%,340px)] items-center justify-center sm:w-[400px]">
      {/* Cincin luar: dekorasi, berputar sangat pelan */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full animate-[spin_60s_linear_infinite] text-outline"
        fill="none"
        viewBox="0 0 400 400"
      >
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 8" strokeWidth="1" />
        <circle cx="200" cy="10" r="3" fill="currentColor" opacity="0.7" />
        <circle cx="390" cy="200" r="2.5" fill="currentColor" opacity="0.5" />
        <circle cx="200" cy="390" r="3.5" fill="currentColor" opacity="0.6" />
        <circle cx="10" cy="200" r="2" fill="currentColor" opacity="0.4" />
      </svg>

      {/* Cincin dalam: satu-satunya titik beraksen */}
      <svg
        aria-hidden="true"
        className="absolute inset-4 h-[calc(100%-32px)] w-[calc(100%-32px)] animate-[spin_40s_linear_infinite_reverse] text-outline"
        fill="none"
        viewBox="0 0 368 368"
      >
        <circle cx="184" cy="184" r="150" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.8" />
        <circle cx="334" cy="184" r="3.5" className="fill-primary" />
      </svg>

      {/* Bingkai kaca: satu-satunya permukaan kaca di halaman */}
      <div className="relative z-10 size-52 rounded-2xl border border-white/20 bg-surface-container-high/40 p-2 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.45)] backdrop-blur-xl sm:size-56 dark:border-white/10">
        <div className="h-full w-full overflow-hidden rounded-xl">
          <img
            src={avatarSrc}
            alt={`Foto ${personal.displayName}`}
            width={720}
            height={1160}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <span className="pointer-events-none absolute -right-3 -top-3 z-20 rounded-full border border-primary/30 bg-surface/80 px-3 py-1 font-mono text-xs font-medium text-primary backdrop-blur-md">
          &lt;Web Developer /&gt;
        </span>
        <span className="pointer-events-none absolute -bottom-3 -left-3 z-20 rounded-full border border-primary/30 bg-surface/80 px-3 py-1 font-mono text-xs font-medium text-primary backdrop-blur-md">
          UI/UX Designer
        </span>
      </div>
    </div>
  );
}
