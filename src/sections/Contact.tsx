import { useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { handleSpotlightMove } from '../hooks/useSpotlight';
import { magneticProps } from '../hooks/useInteractiveMotion';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

type Status = 'idle' | 'opened' | 'error';

const field =
  'mt-2 w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-pill)] px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant transition-[border-color,background-color] duration-200 focus:border-primary focus:bg-transparent focus:outline-none sm:text-base';

export default function Contact() {
  const { contact } = portfolioData;
  const [status, setStatus] = useState<Status>('idle');
  const sectionRef = useReveal<HTMLDivElement>(0.08);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error');
      return;
    }

    const subject = encodeURIComponent(`Pesan dari ${name} lewat portofolio`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus('opened');
  };

  return (
    <section className="relative bg-transparent py-24 md:py-32" id="contact">
      <div ref={sectionRef} className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading>Kontak & Kolaborasi</SectionHeading>
          <p
            style={stagger(0)}
            className="reveal-stagger mt-5 max-w-[42ch] text-base leading-relaxed text-on-surface-variant sm:text-lg"
          >
            {contact.intro}
          </p>

          <dl
            style={stagger(1)}
            className="reveal-stagger mt-9 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]"
          >
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="meta sm:pt-1">Email</dt>
              <dd>
                <a
                  className="link-draw text-base font-medium text-on-surface [overflow-wrap:anywhere] hover:text-primary sm:text-lg"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="meta sm:pt-1">WhatsApp</dt>
              <dd>
                <a
                  className="link-draw text-base font-medium text-on-surface hover:text-primary sm:text-lg"
                  href={contact.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contact.whatsapp.label}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="meta sm:pt-0.5">Lokasi</dt>
              <dd className="text-sm text-on-surface sm:text-base">{contact.location}</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="meta sm:pt-1">Profil</dt>
              <dd className="flex flex-wrap gap-2">
                {contact.socials.map((s) => (
                  <a
                    key={s.label}
                    className="skill-pill text-sm font-medium"
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label}
                    <span className="sr-only"> (tab baru)</span>
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div style={stagger(2)} className="reveal-stagger lg:col-span-6 lg:col-start-7">
          <form
            onMouseMove={handleSpotlightMove}
            className="surface-card flex flex-col gap-5 p-6 sm:p-8"
            onSubmit={handleSubmit}
          >
            <div>
              <label className="meta" htmlFor="contact-name">
                Nama atau instansi
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className={field}
                placeholder="Nama Anda atau perusahaan"
              />
            </div>

            <div>
              <label className="meta" htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={field}
                placeholder="email@domain.com"
              />
            </div>

            <div>
              <label className="meta" htmlFor="contact-message">
                Pesan
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                className={`${field} resize-none`}
                placeholder="Tulis pesan atau rencana kolaborasi"
              />
            </div>

            <div className="flex flex-col gap-3 pt-1">
              <button type="submit" {...magneticProps(5)} className="btn btn-primary group self-start">
                <span>Kirim lewat email</span>
                <Send size={14} aria-hidden="true" className="link-arrow-icon" />
              </button>
              <p aria-live="polite" className="min-h-[2.75rem] text-sm text-on-surface-variant">
                {status === 'idle' &&
                  'Tombol ini membuka aplikasi email Anda dengan pesan yang sudah terisi.'}
                {status === 'opened' &&
                  `Aplikasi email Anda terbuka dengan pesan siap kirim. Jika tidak terbuka, tulis langsung ke ${contact.email}.`}
                {status === 'error' &&
                  'Lengkapi nama, email yang valid, dan pesan sebelum mengirim.'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
