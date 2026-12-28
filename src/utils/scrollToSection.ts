import type { MouseEvent } from 'react';

/**
 * Smoothly scrolls to a section by ID without polluting the browser URL
 * with hash fragments like `#contact` or `#projects`.
 */
export function scrollToSection(event: MouseEvent<HTMLElement> | null, sectionId: string): void {
  event?.preventDefault();

  if (sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    const target = document.getElementById(sectionId);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (window.location.hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }
}
