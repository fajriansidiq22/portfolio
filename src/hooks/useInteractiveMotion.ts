import type { PointerEvent } from 'react';

const canHoverFine = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tarikan magnetik halus untuk tombol CTA utama (nonaktif di perangkat sentuh & reduced-motion). */
export function magneticProps(strength = 5) {
  return {
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (e.pointerType !== 'mouse' || !canHoverFine()) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      el.style.transform = `translate3d(${(nx * strength).toFixed(2)}px, ${(ny * strength).toFixed(2)}px, 0)`;
    },
    onPointerLeave(e: PointerEvent<HTMLElement>) {
      e.currentTarget.style.transform = '';
    },
  };
}

/** Kombinasi spotlight kursor + 3D perspective tilt halus (maks 3 deg) untuk kartu proyek & sertifikat. */
export function lensingTiltProps(maxDeg = 2.8) {
  return {
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);

      if (e.pointerType !== 'mouse' || !canHoverFine()) return;
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      const rx = (-ny * maxDeg).toFixed(2);
      const ry = (nx * maxDeg).toFixed(2);
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -2px, 0)`;
    },
    onPointerLeave(e: PointerEvent<HTMLElement>) {
      e.currentTarget.style.transform = '';
    },
  };
}
