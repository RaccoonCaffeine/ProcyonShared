import type { PyonMotionConfig } from '@procyon/contracts';
import type { PyonMotionModule } from '../PyonMotionModule';

const PYON_REVEAL_SELECTOR =
  '.pyon-reveal, [data-pyon-reveal], [data-pyon-benchmark], [data-pyon-flow], [data-pyon-icon][data-icon-trigger="inView"]';

export function showAllPyonReveals(): void {
  for (const el of document.querySelectorAll<HTMLElement>(PYON_REVEAL_SELECTOR)) {
    el.classList.add('is-visible', 'is-revealed');
  }
}

function applyPyonStagger(config: PyonMotionConfig): void {
  if (!config.enabled.stagger) return;
  for (const container of document.querySelectorAll<HTMLElement>('.pyon-stagger')) {
    const children = Array.from(container.children);
    for (let idx = 0; idx < children.length; idx++) {
      const child = children[idx];
      if (child instanceof HTMLElement) {
        child.style.transitionDelay = `${Math.min(idx * config.staggerStepMs, config.staggerMaxMs)}ms`;
      }
    }
  }
}

export const PyonRevealModule: PyonMotionModule = {
  id: 'reveal',
  respectsReducedMotion: true,
  init(config: PyonMotionConfig): () => void {
    if (!('IntersectionObserver' in window)) {
      showAllPyonReveals();
      return () => {};
    }

    const timers = new WeakMap<Element, number>();
    const observed = new WeakSet<Element>();
    let bottomRafId = 0;

    const enterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add('is-visible');
          const prev = timers.get(el);
          if (prev) window.clearTimeout(prev);
          const id = window.setTimeout(
            () => {
              if (el.classList.contains('is-visible')) {
                el.classList.add('is-revealed');
              }
              timers.delete(el);
            },
            Math.max(config.durationMs - 40, 200),
          );
          timers.set(el, id);
        }
      },
      { root: null, rootMargin: '0px 0px -30px 0px', threshold: 0.05 },
    );

    const exitObserver = config.bidirectionalReveal
      ? new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) {
                const el = entry.target as HTMLElement;
                el.classList.remove('is-visible', 'is-revealed');
              }
            }
          },
          { root: null, rootMargin: '80px 0px 80px 0px', threshold: 0 },
        )
      : null;

    const observeAll = () => {
      for (const el of document.querySelectorAll<HTMLElement>(PYON_REVEAL_SELECTOR)) {
        if (!observed.has(el)) {
          observed.add(el);
          enterObserver.observe(el);
          exitObserver?.observe(el);
        }
      }
    };

    const revealInViewNow = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const toReveal: HTMLElement[] = [];
      for (const el of document.querySelectorAll<HTMLElement>(PYON_REVEAL_SELECTOR)) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          toReveal.push(el);
        }
      }
      for (const el of toReveal) {
        el.classList.add('is-visible', 'is-revealed');
      }
    };

    const checkBottomScroll = () => {
      bottomRafId = 0;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 140) {
        for (const el of document.querySelectorAll<HTMLElement>(
          '.pyon-reveal:not(.is-visible), [data-pyon-reveal]:not(.is-visible)',
        )) {
          el.classList.add('is-visible', 'is-revealed');
        }
      }
    };

    const scheduleBottomScroll = () => {
      if (!bottomRafId) bottomRafId = window.requestAnimationFrame(checkBottomScroll);
    };

    observeAll();
    revealInViewNow();
    applyPyonStagger(config);
    if (window.scrollY > 0) {
      scheduleBottomScroll();
    }

    window.addEventListener('scroll', scheduleBottomScroll, { passive: true });
    window.addEventListener('hashchange', revealInViewNow);

    let mo: MutationObserver | null = null;
    if ('MutationObserver' in window && document.body) {
      mo = new MutationObserver(() => observeAll());
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      if (bottomRafId) window.cancelAnimationFrame(bottomRafId);
      enterObserver.disconnect();
      exitObserver?.disconnect();
      mo?.disconnect();
      window.removeEventListener('scroll', scheduleBottomScroll);
      window.removeEventListener('hashchange', revealInViewNow);
    };
  },
};
