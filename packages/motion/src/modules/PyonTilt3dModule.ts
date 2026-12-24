import type { PyonMotionModule } from '../PyonMotionModule';

export const PyonTilt3dModule: PyonMotionModule = {
  id: 'tilt3d',
  respectsReducedMotion: true,
  init(): () => void {
    const surfaces = Array.from(
      document.querySelectorAll<HTMLElement>('[data-pyon-tilt], .hero-stat-card, .mpc-tilt-card, .pyon-tilt-surface'),
    );
    const removers: Array<() => void> = [];

    for (const el of surfaces) {
      const defaultMax = el.classList.contains('mpc-tilt-card') ? 5 : 7;
      const maxDeg = Number.parseFloat(el.dataset.pyonTiltMax ?? '') || defaultMax;

      const onMove = (ev: PointerEvent) => {
        if (ev.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const px = (ev.clientX - rect.left) / rect.width - 0.5;
        const py = (ev.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-py * maxDeg * 2).toFixed(2);
        const rotateY = (px * maxDeg * 2).toFixed(2);
        el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      };
      const onLeave = () => {
        el.style.transform = '';
      };
      el.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerleave', onLeave, { passive: true });
      removers.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    }

    return () => {
      for (const remove of removers) remove();
    };
  },
};
