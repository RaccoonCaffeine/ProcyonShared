import type { PyonBlockInstance } from './blocks/PyonBlockTypes';
import type { PyonMotionConfig } from './motion/PyonMotionSchema';
import type { PyonThemeConfig } from './theme/PyonThemeSchema';

/** Mensajes enviados desde el iframe de preview Astro hacia ProcyonDashboard */
export type PyonPreviewToHostMessage =
  | { type: 'pyon:preview-ready'; blockIds?: string[]; slug?: string }
  | { type: 'pyon:block-select'; blockId: string; blockName: string }
  | { type: 'pyon:block-hover'; blockId: string | null }
  | { type: 'pyon:block-reorder'; blockId: string; targetIndex: number };

/** Mensajes enviados desde ProcyonDashboard hacia el iframe de preview Astro */
export type PyonHostToPreviewMessage =
  | { type: 'pyon:ping'; canReorderBlocks?: boolean }
  | { type: 'pyon:sync-theme'; theme: PyonThemeConfig; mode?: 'light' | 'dark' }
  | { type: 'pyon:sync-motion'; motion: PyonMotionConfig }
  | { type: 'pyon:highlight-block'; blockId: string | null; scrollIntoView?: boolean }
  | {
      type: 'pyon:sync-blocks';
      blocks: PyonBlockInstance[];
      selectedBlockId?: string | null;
      canReorderBlocks?: boolean;
    };

export function isPyonPreviewMessage(data: unknown): data is PyonPreviewToHostMessage {
  if (!data || typeof data !== 'object' || !('type' in data)) return false;
  const t = (data as { type?: unknown }).type;
  return (
    t === 'pyon:preview-ready' || t === 'pyon:block-select' || t === 'pyon:block-hover' || t === 'pyon:block-reorder'
  );
}

export function isPyonHostMessage(data: unknown): data is PyonHostToPreviewMessage {
  if (!data || typeof data !== 'object' || !('type' in data)) return false;
  const t = (data as { type?: unknown }).type;
  return (
    t === 'pyon:ping' ||
    t === 'pyon:sync-theme' ||
    t === 'pyon:sync-motion' ||
    t === 'pyon:highlight-block' ||
    t === 'pyon:sync-blocks'
  );
}
