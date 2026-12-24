import type { PyonMotionModule } from '../PyonMotionModule';

export const PyonParallaxModule: PyonMotionModule = {
  id: 'parallax',
  respectsReducedMotion: true,
  init(): () => void {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-pyon-parallax]'));
    if (nodes.length === 0) return () => {};

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const midVh = vh * 0.5;

      for (const el of nodes) {
        const speed = Number.parseFloat(el.dataset.pyonParallax ?? '') || 0.06;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const elCenter = rect.top + rect.height * 0.5;
        const clamped = Math.max(-28, Math.min(28, (midVh - elCenter) * speed));
        el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  },
};
