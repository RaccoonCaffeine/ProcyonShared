import type { PyonMotionModule } from '../PyonMotionModule';

export const PyonReadingProgressModule: PyonMotionModule = {
  id: 'readingProgress',
  respectsReducedMotion: false,
  init(): () => void {
    const bar = document.getElementById('pyon-scroll-progress');
    if (!bar) return () => {};

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        bar.style.transform = 'scaleX(0)';
        return;
      }
      const ratio = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const scheduleProgress = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', scheduleProgress, { passive: true });
    if (window.scrollY === 0) {
      bar.style.transform = 'scaleX(0)';
    } else {
      scheduleProgress();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleProgress);
    };
  },
};
