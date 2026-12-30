import Lenis from 'lenis';
import type { PyonMotionModule } from '../PyonMotionModule';
import { getPyonLenis, setPyonLenis } from '../PyonScrollLock';

export function initPyonSmoothAnchors(offsetPx: number): () => void {
  const onClick = (e: Event) => {
    const targetNode = e.target;
    if (!(targetNode instanceof Element)) return;
    const anchor = targetNode.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#' || hash.length < 2) return;
    const dest = document.querySelector<HTMLElement>(hash);
    if (!dest) return;

    e.preventDefault();
    const targetY = Math.max(0, Math.round(dest.getBoundingClientRect().top + window.scrollY - offsetPx));
    const lenis = getPyonLenis();
    if (lenis) {
      lenis.scrollTo(targetY, {
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
    history.pushState(null, '', hash);
  };

  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

export const PyonLenisModule: PyonMotionModule = {
  id: 'lenis',
  respectsReducedMotion: true,
  init(): () => void {
    try {
      const instance = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: true,
      });
      setPyonLenis(instance);
      let rafId = 0;
      const raf = (time: number) => {
        instance.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);

      return () => {
        window.cancelAnimationFrame(rafId);
        instance.destroy();
        if (getPyonLenis() === instance) setPyonLenis(null);
      };
    } catch (err) {
      console.warn('[PyonLenisModule] Fallback al scroll nativo:', err);
      return () => {};
    }
  },
};
