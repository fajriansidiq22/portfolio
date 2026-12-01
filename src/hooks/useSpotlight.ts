import type { MouseEvent } from 'react';

/** Mengisi koordinat kursor (--mx, --my) untuk spotlight halus pada kartu elevated. */
export function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}
