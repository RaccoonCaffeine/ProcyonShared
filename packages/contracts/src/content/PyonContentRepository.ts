import type { PyonBlockInstance } from '../blocks/PyonBlockTypes';
import type { PyonMotionConfig } from '../motion/PyonMotionSchema';
import type { PyonThemeConfig } from '../theme/PyonThemeSchema';

export interface PyonLoadedSiteContent {
  siteName: string;
  blocks: PyonBlockInstance[];
  theme: PyonThemeConfig;
  motion: PyonMotionConfig;
  source: 'remote' | 'local';
}

/**
 * Contrato DIP para carga de contenido de sitios Procyon.
 * Permite intercambiar ProxyDB, D1/KV, archivos locales o mocks de test sin acoplar las páginas Astro.
 */
export interface PyonContentRepository {
  load(): Promise<PyonLoadedSiteContent | null>;
}

/**
 * Composición OCP/DIP: intenta cargar desde un repositorio primario remoto
 * y cae de forma segura al repositorio de respaldo local.
 */
export function createPyonFallbackContentLoader(
  primary: PyonContentRepository | null,
  fallback: PyonContentRepository,
): () => Promise<PyonLoadedSiteContent> {
  return async () => {
    if (primary) {
      try {
        const remote = await primary.load();
        if (remote) return remote;
      } catch (err) {
        console.warn('[PyonContentLoader] Fallback al repositorio local:', err);
      }
    }

    const local = await fallback.load();
    if (!local) {
      throw new Error('[PyonContentLoader] El repositorio de respaldo no devolvió contenido');
    }
    return local;
  };
}
