import { PYON_DEFAULT_MOTION_CONFIG, type PyonMotionConfig } from '@procyon/contracts';
import { initPyonSmoothAnchors, PyonLenisModule } from './modules/PyonLenisModule';
import { PyonParallaxModule } from './modules/PyonParallaxModule';
import { PyonReadingProgressModule } from './modules/PyonReadingProgressModule';
import { PyonRevealModule, showAllPyonReveals } from './modules/PyonRevealModule';
import { PyonScrollSpyModule } from './modules/PyonScrollSpyModule';
import { PyonSpotlightModule } from './modules/PyonSpotlightModule';
import { PyonTilt3dModule } from './modules/PyonTilt3dModule';
import type { PyonMotionController, PyonMotionModule } from './PyonMotionModule';

export const PYON_DEFAULT_MOTION_MODULES: readonly PyonMotionModule[] = [
  PyonReadingProgressModule,
  PyonScrollSpyModule,
  PyonLenisModule,
  PyonRevealModule,
  PyonSpotlightModule,
  PyonTilt3dModule,
  PyonParallaxModule,
];

function mergePyonMotionConfig(override?: Partial<PyonMotionConfig>): PyonMotionConfig {
  return {
    ...PYON_DEFAULT_MOTION_CONFIG,
    ...override,
    enabled: {
      ...PYON_DEFAULT_MOTION_CONFIG.enabled,
      ...(override?.enabled ?? {}),
    },
  };
}

/**
 * Motor extensible (OCP) de animaciones y microinteracciones del ecosistema Procyon.
 * Acepta módulos adicionales que implementen PyonMotionModule sin modificar el núcleo.
 */
export function initPyonMotion(
  configInput?: Partial<PyonMotionConfig>,
  extraModules: readonly PyonMotionModule[] = [],
): PyonMotionController {
  if (typeof window === 'undefined') {
    return { destroy: () => {} };
  }

  const config = mergePyonMotionConfig(configInput);
  const cleanups: Array<() => void> = [];
  const root = document.documentElement;

  root.style.setProperty('--pyon-motion-duration', `${config.durationMs}ms`);
  root.style.setProperty('--pyon-motion-easing', config.easing);

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const allModules = [...PYON_DEFAULT_MOTION_MODULES, ...extraModules];

  cleanups.push(initPyonSmoothAnchors(config.headerOffsetPx));

  for (const mod of allModules) {
    if (!config.enabled[mod.id]) {
      if (mod.id === 'reveal') showAllPyonReveals();
      continue;
    }
    if (prefersReduced && mod.respectsReducedMotion) {
      if (mod.id === 'reveal') showAllPyonReveals();
      continue;
    }
    cleanups.push(mod.init(config));
  }

  return {
    destroy: () => {
      for (const cleanup of cleanups) cleanup();
    },
  };
}
