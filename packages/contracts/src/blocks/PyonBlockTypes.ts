import { z } from 'zod';

export const PyonBlockCategorySchema = z.enum(['heros', 'content', 'collections', 'trust', 'interactive', 'custom']);
export type PyonBlockCategory = z.infer<typeof PyonBlockCategorySchema>;

export type PyonBlockScope = 'standard' | 'procyon' | 'medipc' | 'cpym';

export interface PyonBlockFieldOption {
  value: string;
  label: string;
}

export interface PyonBlockField {
  key: string;
  label: string;
  type:
    | 'text'
    | 'textarea'
    | 'number'
    | 'boolean'
    | 'image'
    | 'video'
    | 'url'
    | 'cta'
    | 'select'
    | 'array'
    | 'object'
    | 'icon';
  placeholder?: string;
  options?: PyonBlockFieldOption[];
  itemSchema?: PyonBlockField[];
  /** Para campos estructurados (type: 'object'), define sus subcampos declarativos. */
  fields?: PyonBlockField[];
  /** Para arrays de primitivos (ej: rotatingPhrases, communes, highlights, features). */
  itemType?: 'text' | 'url';
  /** Clasificación opcional en el inspector del editor visual. */
  section?: 'design' | 'content' | 'advanced';
}

export const PyonCtaSchema = z.object({
  text: z.string(),
  url: z.string(),
  variant: z.enum(['primary', 'secondary', 'accent', 'whatsapp']).optional(),
  external: z.boolean().optional(),
});
export type PyonCta = z.infer<typeof PyonCtaSchema>;

export const PyonBlockInstanceSchema = z.object({
  id: z.string(),
  orden: z.number().int().min(0).default(0),
  tipo: PyonBlockCategorySchema,
  nombre_bloque: z.string(),
  layout_variant: z.string().default('basic'),
  contenido: z.record(z.string(), z.unknown()).default({}),
  activo: z.boolean().default(true),
  anchorId: z.string().optional(),
});
export type PyonBlockInstance = z.infer<typeof PyonBlockInstanceSchema>;

export interface PyonBlockDefinition {
  id: string;
  label: string;
  category: Exclude<PyonBlockCategory, 'custom'>;
  scope?: PyonBlockScope;
  aliases?: string[];
  variants: string[];
  schema: z.ZodTypeAny;
  defaultContent: Record<string, unknown>;
  editorFields: PyonBlockField[];
}

const PYON_CATEGORY_MAP: Record<string, PyonBlockCategory> = {
  hero: 'heros',
  heros: 'heros',
  content: 'content',
  collections: 'collections',
  trust: 'trust',
  interactive: 'interactive',
  custom: 'custom',
};

/**
 * Normaliza un bloque recibido tanto en snake_case (Astro/JSON) como en camelCase (Drizzle/ProxyDB).
 */
export function normalizePyonBlock(raw: Record<string, unknown>, fallbackOrder = 0): PyonBlockInstance {
  const contenido =
    raw.contenido && typeof raw.contenido === 'object' && !Array.isArray(raw.contenido)
      ? (raw.contenido as Record<string, unknown>)
      : raw.content && typeof raw.content === 'object' && !Array.isArray(raw.content)
        ? (raw.content as Record<string, unknown>)
        : {};

  const tipoRaw = String(raw.tipo ?? raw.category ?? 'content');

  return {
    id: String(raw.id ?? crypto.randomUUID()),
    orden: typeof raw.orden === 'number' ? raw.orden : typeof raw.order === 'number' ? raw.order : fallbackOrder,
    tipo: PYON_CATEGORY_MAP[tipoRaw] ?? 'content',
    nombre_bloque: String(raw.nombre_bloque ?? raw.nombreBloque ?? ''),
    layout_variant: String(raw.layout_variant ?? raw.layoutVariant ?? raw.variant ?? 'basic'),
    contenido,
    activo: typeof raw.activo === 'boolean' ? raw.activo : typeof raw.enabled === 'boolean' ? raw.enabled : true,
    anchorId:
      typeof raw.anchorId === 'string'
        ? raw.anchorId
        : typeof contenido.anchor === 'string'
          ? contenido.anchor
          : undefined,
  };
}
