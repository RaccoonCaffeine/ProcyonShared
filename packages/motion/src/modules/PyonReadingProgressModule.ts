import type { PyonMotionModule } from '../PyonMotionModule';

export const PyonReadingProgressModule: PyonMotionModule = {
  id: 'readingProgress',
  respectsReducedMotion: false,
  init(): () => void {
    const bar = document.getElementById('pyon-scroll-progress');
    if (!bar) return () => {};

    const updateProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        bar.style.transform = 'scaleX(0)';
        return;
      }
      const ratio = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    return () => window.removeEventListener('scroll', updateProgress);
  },
};
