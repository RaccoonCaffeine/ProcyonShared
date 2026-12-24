import type { PyonMotionModule } from '../PyonMotionModule';

const PYON_SPOTLIGHT_SELECTOR = '.pyon-spotlight, .pyon-card, .bento-service-card, .pricing-card, .hero-stat-card';

export const PyonSpotlightModule: PyonMotionModule = {
  id: 'spotlight',
  respectsReducedMotion: true,
  init(): () => void {
    const touchTimers = new WeakMap<HTMLElement, number>();

    const updateSpot = (ev: PointerEvent, activateTouch: boolean) => {
      const target = ev.target;
      if (!(target instanceof Element)) return;
      const card = target.closest<HTMLElement>(PYON_SPOTLIGHT_SELECTOR);
      if (!card) return;
      if (!card.classList.contains('pyon-spotlight')) card.classList.add('pyon-spotlight');

      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${(ev.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--mouse-y', `${(ev.clientY - rect.top).toFixed(1)}px`);

      if (activateTouch && ev.pointerType !== 'mouse') {
        card.classList.add('is-touch-lit');
        const prevTimer = touchTimers.get(card);
        if (prevTimer) window.clearTimeout(prevTimer);
        const nextTimer = window.setTimeout(() => {
          card.classList.remove('is-touch-lit');
          touchTimers.delete(card);
        }, 650);
        touchTimers.set(card, nextTimer);
      }
    };

    const onMove = (ev: PointerEvent) => updateSpot(ev, false);
    const onDown = (ev: PointerEvent) => updateSpot(ev, true);

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
    };
  },
};
