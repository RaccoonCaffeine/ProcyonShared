import type { PyonMotionModule } from '../PyonMotionModule';

export const PyonScrollSpyModule: PyonMotionModule = {
  id: 'scrollSpy',
  respectsReducedMotion: false,
  init(): () => void {
    const navLinks = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-target]'));
    if (navLinks.length === 0) return () => {};

    const targetIds = Array.from(
      new Set(navLinks.map((link) => link.getAttribute('data-nav-target')).filter((id): id is string => Boolean(id))),
    );
    const sections = targetIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((item): item is { id: string; el: HTMLElement } => item.el !== null);
    if (sections.length === 0) return () => {};

    let currentActiveId: string | null | undefined;
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const innerHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;
      const sorted = sections
        .map((s) => ({ id: s.id, top: s.el.getBoundingClientRect().top + scrollY }))
        .sort((a, b) => a.top - b.top);
      const probeY = scrollY + 180;
      const firstTop = sorted[0].top;
      const atBottom = innerHeight + scrollY >= scrollHeight - 80;

      let nextActiveId: string | null = null;
      if (atBottom) {
        nextActiveId = sorted[sorted.length - 1].id;
      } else if (probeY >= firstTop) {
        for (const sec of sorted) {
          if (sec.top <= probeY) {
            nextActiveId = sec.id;
          }
        }
      }

      if (nextActiveId === currentActiveId) return;
      currentActiveId = nextActiveId;

      for (const link of navLinks) {
        const isCurrent = nextActiveId !== null && link.getAttribute('data-nav-target') === nextActiveId;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };

    const scheduleSpy = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener('scroll', scheduleSpy, { passive: true });
    window.addEventListener('resize', scheduleSpy, { passive: true });
    scheduleSpy();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSpy);
      window.removeEventListener('resize', scheduleSpy);
    };
  },
};
