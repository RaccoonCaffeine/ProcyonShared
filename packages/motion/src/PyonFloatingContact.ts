export interface PyonFloatingContactOptions {
  bubbleSelector?: string;
  hideZonesSelector?: string;
}

/**
 * Oculta el botón flotante cuando coincide con zonas directas de contacto o el footer.
 */
export function initPyonFloatingContact(options: PyonFloatingContactOptions = {}): () => void {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return () => {};
  const bubble = document.querySelector<HTMLElement>(options.bubbleSelector ?? '#pyon-floating-contact');
  const hideZones = document.querySelectorAll(options.hideZonesSelector ?? '.hero-ctas, #contacto, footer');
  if (!bubble || hideZones.length === 0) return () => {};

  const visibleHideZones = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleHideZones.add(entry.target);
        else visibleHideZones.delete(entry.target);
      }
      const shouldHide = visibleHideZones.size > 0;
      bubble.classList.toggle('opacity-0', shouldHide);
      bubble.classList.toggle('translate-y-4', shouldHide);
      bubble.classList.toggle('pointer-events-none', shouldHide);
      if (shouldHide) {
        bubble.setAttribute('aria-hidden', 'true');
        bubble.setAttribute('tabindex', '-1');
      } else {
        bubble.removeAttribute('aria-hidden');
        bubble.removeAttribute('tabindex');
      }
    },
    { threshold: 0.05 },
  );

  for (const zone of hideZones) observer.observe(zone);
  return () => observer.disconnect();
}
