import type { PyonMotionConfig } from '@procyon/contracts';
import { initPyonMotion } from './PyonMotionEngine';
import type { PyonMotionController, PyonMotionModule } from './PyonMotionModule';

export interface PyonMotionRuntime {
  update: (nextConfig?: Partial<PyonMotionConfig>) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    __pyonMotionRuntime?: PyonMotionRuntime;
  }
}

/**
 * Monta @procyon/motion con soporte de actualización en vivo (preview iframe)
 * sin fugas de listeners ni IntersectionObservers duplicados.
 */
export function mountPyonMotion(
  configInput?: Partial<PyonMotionConfig>,
  extraModules: readonly PyonMotionModule[] = [],
): PyonMotionController {
  if (typeof window === 'undefined') {
    return { destroy: () => {} };
  }

  window.__pyonMotionRuntime?.destroy();

  let current = initPyonMotion(configInput, extraModules);
  const runtime: PyonMotionRuntime = {
    update: (nextConfig) => {
      current.destroy();
      current = initPyonMotion(nextConfig, extraModules);
    },
    destroy: () => {
      current.destroy();
      if (window.__pyonMotionRuntime === runtime) {
        delete window.__pyonMotionRuntime;
      }
    },
  };

  window.__pyonMotionRuntime = runtime;
  return { destroy: runtime.destroy };
}

export function updatePyonMotion(nextConfig: Partial<PyonMotionConfig>): void {
  if (typeof window === 'undefined') return;
  window.__pyonMotionRuntime?.update(nextConfig);
}
