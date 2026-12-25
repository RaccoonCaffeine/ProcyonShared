import { z } from 'zod';

/** Presets de rol RBAC por vínculo (usuario, cliente) */
export const PyonRolePresetSchema = z.enum([
  'procyon_super_admin',
  'client_content_editor',
  'client_reviewer',
  'custom',
]);
export type PyonRolePreset = z.infer<typeof PyonRolePresetSchema>;

/** Nivel opcional de acceso al repositorio GitHub (add-on empresarial) */
export const PyonGithubAccessLevelSchema = z.enum(['none', 'read', 'pr_data_only']);
export type PyonGithubAccessLevel = z.infer<typeof PyonGithubAccessLevelSchema>;

/** Flags granulares de permisos (fail-closed: default false) */
export const PyonPermissionsSchema = z.object({
  canEditContent: z.boolean().default(false),
  canUploadMedia: z.boolean().default(false),
  canReorderBlocks: z.boolean().default(false),
  canAddDeleteBlocks: z.boolean().default(false),
  canEditBlockLayout: z.boolean().default(false),
  canEditTheme: z.boolean().default(false),
  canEditMotion: z.boolean().default(false),
  canEditPagesSeo: z.boolean().default(false),
  canManageSnapshots: z.boolean().default(false),
  canPublish: z.boolean().default(false),
  canManageTeam: z.boolean().default(false),
  canAccessGithubRepo: z.boolean().default(false),
});

export type PyonPermissions = z.infer<typeof PyonPermissionsSchema>;
export type PyonPermissionFlag = keyof PyonPermissions;

/** Overrides parciales persistidos en cliente_miembros.permisos_json (sin .default(false)) */
export const PyonPermissionsOverridesSchema = z.object({
  canEditContent: z.boolean().optional(),
  canUploadMedia: z.boolean().optional(),
  canReorderBlocks: z.boolean().optional(),
  canAddDeleteBlocks: z.boolean().optional(),
  canEditBlockLayout: z.boolean().optional(),
  canEditTheme: z.boolean().optional(),
  canEditMotion: z.boolean().optional(),
  canEditPagesSeo: z.boolean().optional(),
  canManageSnapshots: z.boolean().optional(),
  canPublish: z.boolean().optional(),
  canManageTeam: z.boolean().optional(),
  canAccessGithubRepo: z.boolean().optional(),
});
export type PyonPermissionsOverrides = z.infer<typeof PyonPermissionsOverridesSchema>;

/** Lista ordenada y tipada de todos los flags de permisos */
export const PYON_PERMISSION_FLAGS: readonly PyonPermissionFlag[] = [
  'canEditContent',
  'canUploadMedia',
  'canReorderBlocks',
  'canAddDeleteBlocks',
  'canEditBlockLayout',
  'canEditTheme',
  'canEditMotion',
  'canEditPagesSeo',
  'canManageSnapshots',
  'canPublish',
  'canManageTeam',
  'canAccessGithubRepo',
] as const;

/** Matriz oficial de presets RBAC */
export const PYON_ROLE_PRESETS: Record<PyonRolePreset, PyonPermissions> = {
  procyon_super_admin: {
    canEditContent: true,
    canUploadMedia: true,
    canReorderBlocks: true,
    canAddDeleteBlocks: true,
    canEditBlockLayout: true,
    canEditTheme: true,
    canEditMotion: true,
    canEditPagesSeo: true,
    canManageSnapshots: true,
    canPublish: true,
    canManageTeam: true,
    canAccessGithubRepo: true,
  },
  client_content_editor: {
    canEditContent: true,
    canUploadMedia: true,
    canReorderBlocks: false,
    canAddDeleteBlocks: false,
    canEditBlockLayout: false,
    canEditTheme: false,
    canEditMotion: false,
    canEditPagesSeo: false,
    canManageSnapshots: false,
    canPublish: true,
    canManageTeam: false,
    canAccessGithubRepo: false,
  },
  client_reviewer: {
    canEditContent: false,
    canUploadMedia: false,
    canReorderBlocks: false,
    canAddDeleteBlocks: false,
    canEditBlockLayout: false,
    canEditTheme: false,
    canEditMotion: false,
    canEditPagesSeo: false,
    canManageSnapshots: false,
    canPublish: false,
    canManageTeam: false,
    canAccessGithubRepo: false,
  },
  custom: {
    canEditContent: false,
    canUploadMedia: false,
    canReorderBlocks: false,
    canAddDeleteBlocks: false,
    canEditBlockLayout: false,
    canEditTheme: false,
    canEditMotion: false,
    canEditPagesSeo: false,
    canManageSnapshots: false,
    canPublish: false,
    canManageTeam: false,
    canAccessGithubRepo: false,
  },
};

export interface PyonPermissionMeta {
  label: string;
  description: string;
  group: 'content' | 'structure' | 'design' | 'admin';
}

/** Metadatos en español compartidos para la UI de Equipo y Permisos */
export const PYON_PERMISSION_METADATA: Record<PyonPermissionFlag, PyonPermissionMeta> = {
  canEditContent: {
    label: 'Editar contenido',
    description: 'Modificar textos, precios, ofertas e ítems dentro de bloques existentes.',
    group: 'content',
  },
  canUploadMedia: {
    label: 'Subir y gestionar medios',
    description: 'Cargar, seleccionar y eliminar imágenes o videos en Cloudflare R2 del cliente.',
    group: 'content',
  },
  canReorderBlocks: {
    label: 'Reordenar bloques',
    description: 'Mover bloques con drag-and-drop (canvas o iframe) y flechas arriba/abajo.',
    group: 'structure',
  },
  canAddDeleteBlocks: {
    label: 'Agregar y eliminar bloques',
    description: 'Insertar bloques desde la paleta o borrar bloques existentes de la página.',
    group: 'structure',
  },
  canEditBlockLayout: {
    label: 'Editar layout y visibilidad',
    description: 'Cambiar variante visual, #anchor y visibilidad (activo/oculto) de bloques.',
    group: 'structure',
  },
  canEditTheme: {
    label: 'Editar tema visual',
    description: 'Modificar colores, tipografías, radios y customCSS del sitio.',
    group: 'design',
  },
  canEditMotion: {
    label: 'Editar animaciones',
    description: 'Configurar efectos de movimiento y transiciones en vivo.',
    group: 'design',
  },
  canEditPagesSeo: {
    label: 'Páginas y SEO',
    description: 'Crear o eliminar subpáginas y editar slugs o metadatos SEO.',
    group: 'design',
  },
  canManageSnapshots: {
    label: 'Snapshots JSON',
    description: 'Exportar e importar copias de respaldo JSON de la página.',
    group: 'admin',
  },
  canPublish: {
    label: 'Publicar sitio',
    description: 'Disparar el Deploy Hook de Cloudflare para publicar cambios en producción.',
    group: 'admin',
  },
  canManageTeam: {
    label: 'Gestionar equipo',
    description: 'Invitar o revocar usuarios y ajustar permisos de su cliente.',
    group: 'admin',
  },
  canAccessGithubRepo: {
    label: 'Acceso a repositorio GitHub',
    description: 'Habilita el add-on empresarial con acceso regulado a datos en GitHub.',
    group: 'admin',
  },
};

export const PYON_ROLE_PRESET_LABELS: Record<PyonRolePreset, { label: string; description: string }> = {
  procyon_super_admin: {
    label: 'Procyon Super Admin',
    description: 'Control total del Studio, diseño, páginas, publicación y equipo.',
  },
  client_content_editor: {
    label: 'Editor de Contenido',
    description: 'Edita textos, precios e imágenes y publica; sin mover ni borrar bloques.',
  },
  client_reviewer: {
    label: 'Revisor (Solo lectura)',
    description: 'Visualiza páginas, bloques y preview sin permiso de edición ni publicación.',
  },
  custom: {
    label: 'Personalizado',
    description: 'Permisos granulares definidos manualmente mediante toggles.',
  },
};

/**
 * Parsea overrides desde un string JSON o un objeto parcial.
 * Comportamiento fail-closed: ante JSON inválido o esquema incorrecto retorna `{}`.
 */
export function parsePyonPermissionsOverrides(raw: unknown): PyonPermissionsOverrides {
  if (raw === undefined || raw === null) return {};

  let candidate: unknown = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return {};
    try {
      candidate = JSON.parse(trimmed);
    } catch {
      return {};
    }
  }

  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
    return {};
  }

  const result = PyonPermissionsOverridesSchema.safeParse(candidate);
  if (!result.success) return {};

  const clean: PyonPermissionsOverrides = {};
  for (const flag of PYON_PERMISSION_FLAGS) {
    const val = result.data[flag];
    if (typeof val === 'boolean') {
      clean[flag] = val;
    }
  }
  return clean;
}

/**
 * Resuelve los permisos efectivos fusionando preset base + overrides válidos.
 * Si el preset es desconocido o inválido, cae de forma segura a `client_reviewer`.
 */
export function resolvePyonPermissions(preset: unknown, overrides?: unknown): PyonPermissions {
  const parsedPreset = PyonRolePresetSchema.safeParse(preset);
  const safePreset: PyonRolePreset = parsedPreset.success ? parsedPreset.data : 'client_reviewer';
  const base = PYON_ROLE_PRESETS[safePreset];
  const cleanOverrides = parsePyonPermissionsOverrides(overrides);

  const resolved: PyonPermissions = { ...base };
  for (const flag of PYON_PERMISSION_FLAGS) {
    const overrideValue = cleanOverrides[flag];
    if (typeof overrideValue === 'boolean') {
      resolved[flag] = overrideValue;
    }
  }
  return resolved;
}

/** Helper de consulta explícita sobre permisos ya resueltos */
export function hasPyonPermission(permissions: PyonPermissions, flag: PyonPermissionFlag): boolean {
  return Boolean(permissions[flag]);
}
