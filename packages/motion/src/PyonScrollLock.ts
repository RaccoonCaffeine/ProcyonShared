import type Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function getPyonLenis(): Lenis | null {
  return activeLenis;
}

export function setPyonLenis(instance: Lenis | null): void {
  activeLenis = instance;
}

/** Bloquea el scroll de fondo (solo en <html> para no romper position:sticky). */
export function lockPyonPageScroll(): void {
  if (typeof window === 'undefined') return;
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  if (scrollbarWidth > 0) {
    document.documentElement.style.paddingRight = `${scrollbarWidth}px`;
  }
  document.documentElement.style.overflow = 'hidden';
  activeLenis?.stop();
}

/** Restaura el scroll nativo de fondo y reanuda Lenis. */
export function unlockPyonPageScroll(): void {
  if (typeof window === 'undefined') return;
  document.documentElement.style.overflow = '';
  document.documentElement.style.paddingRight = '';
  activeLenis?.start();
}
