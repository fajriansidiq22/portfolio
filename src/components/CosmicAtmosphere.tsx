/**
 * Asymmetric, ultra-low-opacity atmospheric accretion glows and 1px curved orbital arcs
 * distributed down the page so the cosmic continuity flows seamlessly from Hero to Footer.
 */
export default function CosmicAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {/* Upper-right orbital arc & soft accretion wash (around Profil & Tech Stack) */}
      <div className="absolute -right-44 top-[22%] h-[540px] w-[540px]">
        <div className="absolute inset-12 rounded-full bg-[radial-gradient(circle,var(--ambient-glow)_0%,transparent_68%)]" />
        <svg
          className="h-full w-full animate-[spin_110s_linear_infinite] text-primary/15"
          fill="none"
          viewBox="0 0 540 540"
        >
          <circle cx="270" cy="270" r="248" stroke="currentColor" strokeWidth="1" strokeDasharray="4 10" />
          <circle cx="270" cy="270" r="196" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.75" />
          <circle cx="270" cy="22" r="2.5" fill="currentColor" opacity="0.8" />
        </svg>
      </div>

      {/* Mid-left gravitational arc & deep-slate glow (around Pendidikan / Sertifikat / Pengalaman) */}
      <div className="absolute -left-56 top-[50%] h-[620px] w-[620px]">
        <div className="absolute inset-16 rounded-full bg-[radial-gradient(circle,var(--ambient-glow-2)_0%,transparent_70%)]" />
        <svg
          className="h-full w-full animate-[spin_140s_linear_infinite_reverse] text-primary/12"
          fill="none"
          viewBox="0 0 620 620"
        >
          <circle cx="310" cy="310" r="290" stroke="currentColor" strokeWidth="1" />
          <circle cx="310" cy="310" r="230" stroke="currentColor" strokeDasharray="2 12" strokeWidth="1" />
          <circle cx="600" cy="310" r="2.5" fill="currentColor" opacity="0.7" />
        </svg>
      </div>

      {/* Lower-right orbital hairline (around Proyek Pilihan) */}
      <div className="absolute -right-52 top-[76%] h-[500px] w-[500px]">
        <div className="absolute inset-12 rounded-full bg-[radial-gradient(circle,var(--ambient-glow)_0%,transparent_70%)]" />
        <svg
          className="h-full w-full animate-[spin_120s_linear_infinite] text-primary/12"
          fill="none"
          viewBox="0 0 500 500"
        >
          <circle cx="250" cy="250" r="230" stroke="currentColor" strokeWidth="0.85" strokeDasharray="3 9" />
        </svg>
      </div>

      {/* Bottom curved horizon glow behind Kontak & Footer */}
      <div className="absolute inset-x-0 bottom-0 h-[420px]">
        <div className="absolute inset-x-[-10%] -bottom-44 h-[360px] rounded-[100%] border-t border-primary/15 bg-[radial-gradient(ellipse_at_top,var(--ambient-glow)_0%,transparent_65%)]" />
      </div>
    </div>
  );
}
