import { z } from 'zod';
import { PyonMotionConfigSchema } from './motion/PyonMotionSchema';
import { PyonThemeConfigSchema } from './theme/PyonThemeSchema';

export const PYON_SNAPSHOT_VERSION = 1 as const;

export const PyonSnapshotBlockSchema = z.object({
  orden: z.number().int().min(0),
  tipo: z.enum(['heros', 'content', 'collections', 'trust', 'interactive', 'custom']),
  nombreBloque: z.string().min(1),
  layoutVariant: z.string().min(1).default('business'),
  contenido: z.record(z.string(), z.unknown()).default({}),
  activo: z.boolean().default(true),
});

export const PyonSiteSnapshotSchema = z.object({
  schemaVersion: z.literal(PYON_SNAPSHOT_VERSION),
  exportedAt: z.string().min(1),
  source: z.object({
    clienteId: z.string().optional(),
    clientName: z.string().optional(),
    pageSlug: z.string().default('/'),
    pageTitle: z.string().optional(),
  }),
  theme: PyonThemeConfigSchema.optional(),
  motion: PyonMotionConfigSchema.optional(),
  blocks: z.array(PyonSnapshotBlockSchema),
});

export type PyonSnapshotBlock = z.infer<typeof PyonSnapshotBlockSchema>;
export type PyonSiteSnapshot = z.infer<typeof PyonSiteSnapshotSchema>;

export function parsePyonSiteSnapshot(
  raw: unknown,
): { ok: true; data: PyonSiteSnapshot } | { ok: false; error: string } {
  const result = PyonSiteSnapshotSchema.safeParse(raw);
  if (result.success) {
    return { ok: true, data: result.data };
  }

  const details = result.error.issues
    .slice(0, 4)
    .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
    .join('; ');

  return {
    ok: false,
    error: `Snapshot JSON inválido (${details || 'formato no reconocido'})`,
  };
}
