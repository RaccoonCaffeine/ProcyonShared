import type { PyonMotionConfig, PyonMotionEnabled } from '@procyon/contracts';

/**
 * Contrato OCP/ISP para módulos enchufables de @procyon/motion.
 * Permite agregar nuevas animaciones sin modificar el motor principal.
 */
export interface PyonMotionModule {
  readonly id: keyof PyonMotionEnabled;
  readonly respectsReducedMotion?: boolean;
  init(config: PyonMotionConfig): () => void;
}

export interface PyonMotionController {
  destroy: () => void;
}
