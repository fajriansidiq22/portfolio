import { useState } from 'react';
import type { FormEvent } from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

type Status = 'idle' | 'opened' | 'error';

const field =
  'w-full border-0 border-b border-outline bg-transparent px-0 py-3 text-base text-on-surface placeholder:text-on-surface-variant transition-colors duration-200 focus:border-primary';

export default function Contact() {
  const { contact } = portfolioData;
  const [status, setStatus] = useState<Status>('idle');

  // Tanpa backend: pesan dibawa ke aplikasi email pengunjung lewat mailto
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
    <section className="border-t border-outline-variant py-24 md:py-36" id="contact">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading>Kontak & Kolaborasi</SectionHeading>
          <p className="mt-6 max-w-[44ch] text-lg text-on-surface-variant">{contact.intro}</p>

          <dl className="mt-10 divide-y divide-outline-variant border-y border-outline-variant">
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="meta sm:pt-1.5">Email</dt>
              <dd>
                <a
                  className="link-draw text-lg font-medium text-on-surface [overflow-wrap:anywhere] hover:text-primary"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="meta sm:pt-1.5">WhatsApp</dt>
              <dd>
                <a
                  className="link-draw text-lg font-medium text-on-surface hover:text-primary"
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
              <dd className="text-on-surface">{contact.location}</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="meta sm:pt-0.5">Profil</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1">
                {contact.socials.map((s) => (
                  <a
                    key={s.label}
                    className="link-draw inline-flex min-h-11 items-center font-medium text-on-surface hover:text-primary"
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

        <form className="flex flex-col gap-6 lg:col-span-5 lg:col-start-8" onSubmit={handleSubmit}>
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

          <div className="flex flex-col gap-3">
            <button type="submit" className="btn btn-primary self-start">
              Kirim lewat email
            </button>
            <p aria-live="polite" className="min-h-[3rem] text-sm text-on-surface-variant">
              {status === 'idle' && 'Tombol ini membuka aplikasi email Anda dengan pesan yang sudah terisi.'}
              {status === 'opened' &&
                `Aplikasi email Anda terbuka dengan pesan siap kirim. Jika tidak terbuka, tulis langsung ke ${contact.email}.`}
              {status === 'error' && 'Lengkapi nama, email yang valid, dan pesan sebelum mengirim.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
