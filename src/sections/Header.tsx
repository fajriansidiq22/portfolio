import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

const CV_NAME = 'CV-Muhammad-Fajrian-Sidiq.pdf';

export default function Header() {
  const { nav, personal } = portfolioData;
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState('home');
  const lastY = useRef(0);

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setVisible(!(y > lastY.current && y > 80));
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [nav]);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const link = linkRefs.current[active];
      const container = navRef.current;
      if (!link || !container) return;
      setIndicator({
        left: link.offsetLeft,
        width: link.offsetWidth,
        ready: true,
      });
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [active]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-300 ease-out-expo focus-within:translate-y-0 ${
        visible || mobileOpen ? 'translate-y-0' : '-translate-y-full'
      } ${
        solid
          ? 'border-[var(--hairline)] bg-surface/95 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-on-surface transition-colors duration-200 hover:text-primary"
        >
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] font-mono text-[11px] font-medium text-primary"
          >
            FS
          </span>
          <span>{personal.name}</span>
        </a>

        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          className="relative hidden items-center rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] p-1 lg:flex"
        >
          {/* Smooth sliding active-section pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-lg border border-primary/25 bg-primary/12 transition-[transform,width,opacity] duration-300 ease-out-expo"
            style={{
              transform: `translate3d(${indicator.left}px, 0, 0)`,
              width: `${indicator.width}px`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />

          {nav.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[id] = el;
                }}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => setActive(id)}
                className={`relative z-10 inline-flex min-h-9 items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] text-on-surface-variant transition-[color,border-color,background-color] duration-200 hover:border-[var(--hairline-hover)] hover:text-primary"
          >
            {theme === 'dark' ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>

          <a href="./cv.pdf" download={CV_NAME} className="btn btn-primary hidden sm:inline-flex">
            <Download size={15} aria-hidden="true" />
            Unduh CV
          </a>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] text-on-surface-variant transition-colors hover:border-[var(--hairline-hover)] hover:text-on-surface lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="wrap flex flex-col border-t border-[var(--hairline)] pb-5 pt-2 lg:hidden"
        >
          {nav.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActive(id);
                  setMobileOpen(false);
                }}
                aria-current={isActive ? 'true' : undefined}
                className={`flex min-h-12 items-center justify-between border-b border-[var(--hairline)] text-base font-medium ${
                  isActive ? 'text-primary' : 'text-on-surface'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />}
              </a>
            );
          })}
          <a
            href="./cv.pdf"
            download={CV_NAME}
            onClick={() => setMobileOpen(false)}
            className="btn btn-primary mt-4"
          >
            <Download size={15} aria-hidden="true" />
            Unduh CV
          </a>
        </nav>
      )}
    </header>
  );
}
