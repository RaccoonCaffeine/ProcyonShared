// Resolver de íconos lucide para componentes Astro (solo build)
// Lee el SVG desde @iconify-json/lucide en tiempo de compilación: el sitio publica SVG inline.
import { icons } from '@iconify-json/lucide';
import { normalizePyonIconBody, PYON_ICON_VIEWBOX } from './PyonIconBody';
import type { PyonIconData } from './PyonIconTypes';

type IconifyEntry = {
  body?: string;
  parent?: string;
  hFlip?: boolean;
  vFlip?: boolean;
};

const iconSet = icons as unknown as {
  icons: Record<string, IconifyEntry>;
  aliases?: Record<string, IconifyEntry>;
};

const cache = new Map<string, PyonIconData>();

function findEntry(name: string): IconifyEntry | undefined {
  return iconSet.icons[name] ?? iconSet.aliases?.[name];
}

/** Obtiene el cuerpo SVG inline de un ícono lucide (acepta alias como code-2 o i-lucide-zap). */
export function getPyonIcon(rawName: string): PyonIconData {
  const name = rawName.replace(/^i-(lucide|ph)-/, '');
  const cached = cache.get(name);
  if (cached) return cached;

  const entry = findEntry(name);
  if (!entry) {
    throw new Error(`PyonAnimatedIcon: el ícono "${rawName}" no existe en @iconify-json/lucide.`);
  }

  let target = entry;
  let flipped = entry;
  if (!target.body && target.parent) {
    const parent = findEntry(target.parent);
    if (parent?.body) {
      target = parent;
      flipped = { ...parent, hFlip: entry.hFlip, vFlip: entry.vFlip };
    }
  }
  if (!target.body) {
    throw new Error(`PyonAnimatedIcon: el ícono "${rawName}" no tiene cuerpo SVG en lucide.`);
  }

  let body = normalizePyonIconBody(target.body);
  if (flipped.hFlip || flipped.vFlip) {
    const transforms: string[] = [];
    if (flipped.hFlip) transforms.push('translate(24, 0) scale(-1, 1)');
    if (flipped.vFlip) transforms.push('translate(0, 24) scale(1, -1)');
    body = `<g transform="${transforms.join(' ')}">${body}</g>`;
  }

  const data: PyonIconData = { body, viewBox: PYON_ICON_VIEWBOX };
  cache.set(name, data);
  return data;
}
