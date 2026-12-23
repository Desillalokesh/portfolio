import type { MouseEvent } from 'react';

/** Feeds the cursor position to the .spotlight glow defined in index.css. */
export function trackPointer(event: MouseEvent<HTMLElement>): void {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
}
