import { PYON_DEFAULT_MOTION_CONFIG, type PyonMotionConfig, PyonMotionConfigSchema } from './PyonMotionSchema';

const LEGACY_EASING_MAP: Record<string, string> = {
  ease: 'ease',
  'ease-in': 'ease-in',
  'ease-out': 'ease-out',
  'ease-in-out': 'ease-in-out',
  'cubic-bezier': 'cubic-bezier(0.16, 1, 0.3, 1)',
};

/**
 * Normaliza configuración de motion desde D1 (PyonMotionConfig v2 o formato legacy en segundos).
 */
export function pyonNormalizeMotion(
  raw: unknown,
  fallback: PyonMotionConfig = PYON_DEFAULT_MOTION_CONFIG,
): PyonMotionConfig {
  const parsed = PyonMotionConfigSchema.safeParse(raw);
  if (parsed.success) return parsed.data;

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return structuredClone(fallback);
  }

  const obj = raw as Record<string, unknown>;
  const rawEnabled =
    obj.enabled && typeof obj.enabled === 'object' && !Array.isArray(obj.enabled)
      ? (obj.enabled as Record<string, unknown>)
      : {};

  const bool = (key: keyof PyonMotionConfig['enabled'], legacyKey?: string) => {
    if (typeof rawEnabled[key] === 'boolean') return rawEnabled[key] as boolean;
    if (legacyKey && typeof rawEnabled[legacyKey] === 'boolean') return rawEnabled[legacyKey] as boolean;
    return fallback.enabled[key];
  };

  const durationMs =
    typeof obj.durationMs === 'number'
      ? Math.min(2000, Math.max(100, Math.round(obj.durationMs)))
      : typeof obj.duration === 'number'
        ? Math.min(2000, Math.max(100, Math.round(obj.duration * 1000)))
        : fallback.durationMs;

  const easingRaw = typeof obj.easing === 'string' ? obj.easing : fallback.easing;
  const easing = LEGACY_EASING_MAP[easingRaw] ?? easingRaw;

  return {
    enabled: {
      reveal: bool('reveal', 'scrollReveal'),
      stagger: bool('stagger'),
      spotlight: bool('spotlight'),
      tilt3d: bool('tilt3d'),
      parallax: bool('parallax'),
      lenis: bool('lenis'),
      readingProgress: bool('readingProgress'),
      scrollSpy: bool('scrollSpy'),
      animatedIcons: bool('animatedIcons'),
    },
    durationMs,
    staggerStepMs: typeof obj.staggerStepMs === 'number' ? obj.staggerStepMs : fallback.staggerStepMs,
    staggerMaxMs: typeof obj.staggerMaxMs === 'number' ? obj.staggerMaxMs : fallback.staggerMaxMs,
    easing,
    headerOffsetPx: typeof obj.headerOffsetPx === 'number' ? obj.headerOffsetPx : fallback.headerOffsetPx,
    bidirectionalReveal:
      typeof obj.bidirectionalReveal === 'boolean' ? obj.bidirectionalReveal : fallback.bidirectionalReveal,
  };
}
