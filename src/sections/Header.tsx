import { useEffect, useRef, useState } from 'react';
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

  // Sembunyikan saat scroll turun, tampil lagi saat scroll naik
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

  // Tautan aktif mengikuti section yang melewati tengah layar
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [nav]);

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
      } ${solid ? 'border-outline-variant bg-surface' : 'border-transparent bg-transparent'}`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="font-display text-base font-semibold tracking-tight text-on-surface hover:text-primary"
        >
          {personal.name}
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center lg:flex">
          {nav.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`inline-flex min-h-11 items-center px-3 text-sm transition-colors duration-200 ${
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
            className="inline-flex size-11 items-center justify-center rounded-full text-on-surface-variant transition-colors duration-200 hover:text-primary"
          >
            {theme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <a href="./cv.pdf" download={CV_NAME} className="btn btn-primary hidden sm:inline-flex">
            <Download size={15} aria-hidden="true" />
            Unduh CV
          </a>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:text-on-surface lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="wrap flex flex-col border-t border-outline-variant pb-5 pt-2 lg:hidden"
        >
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              aria-current={active === link.href.slice(1) ? 'true' : undefined}
              className={`flex min-h-12 items-center border-b border-outline-variant text-base ${
                active === link.href.slice(1) ? 'text-primary' : 'text-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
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
