import { z } from 'zod';
import { PyonGithubAccessLevelSchema, PyonPermissionsOverridesSchema, PyonRolePresetSchema } from './PyonPermissions';

/** Roles globales de la tabla `user` en ProcyonProxyDB */
export const PyonUserRoleSchema = z.enum(['super_admin', 'admin', 'soporte', 'cliente']);
export type PyonUserRole = z.infer<typeof PyonUserRoleSchema>;

/** Estados del ciclo de vida de una cuenta de usuario */
export const PyonAccountStatusSchema = z.enum(['active', 'pending_activation', 'suspended']);
export type PyonAccountStatus = z.infer<typeof PyonAccountStatusSchema>;

/** Modo de entrega al crear o invitar una cuenta */
export const PyonUserDeliveryModeSchema = z.enum(['activation_link', 'direct_password']);
export type PyonUserDeliveryMode = z.infer<typeof PyonUserDeliveryModeSchema>;

/** Preferencias personales del usuario */
export const PyonUserPreferencesSchema = z.object({
  emailNotifications: z.boolean().optional(),
  compactMode: z.boolean().optional(),
});
export type PyonUserPreferences = z.infer<typeof PyonUserPreferencesSchema>;

/** Actualización de perfil propio (campos editables por el propio usuario) */
export const PyonUserProfileUpdateSchema = z.object({
  name: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres').max(120).optional(),
  rut: z.string().trim().max(20).optional().nullable(),
  telefono: z.string().trim().max(40).optional().nullable(),
  cargo: z.string().trim().max(100).optional().nullable(),
  empresa: z.string().trim().max(120).optional().nullable(),
  bio: z.string().trim().max(500).optional().nullable(),
  timezone: z.string().trim().min(2).max(64).optional(),
  locale: z.string().trim().min(2).max(16).optional(),
  preferencias: PyonUserPreferencesSchema.optional(),
});
export type PyonUserProfileUpdate = z.infer<typeof PyonUserProfileUpdateSchema>;

/** Creación de cuenta desde el Gestor de Usuarios de Super Admin */
export const PyonAdminCreateUserSchema = z.object({
  email: z.string().trim().email('Correo electrónico inválido').max(200),
  name: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres').max(120),
  rol: PyonUserRoleSchema.default('cliente'),
  rut: z.string().trim().max(20).optional().nullable(),
  telefono: z.string().trim().max(40).optional().nullable(),
  cargo: z.string().trim().max(100).optional().nullable(),
  empresa: z.string().trim().max(120).optional().nullable(),
  bio: z.string().trim().max(500).optional().nullable(),
  notasInternas: z.string().trim().max(1000).optional().nullable(),
  clienteId: z.string().uuid().optional().nullable(),
  presetRol: PyonRolePresetSchema.optional().default('client_content_editor'),
  overrides: PyonPermissionsOverridesSchema.optional(),
  githubUsername: z.string().trim().max(100).optional().nullable(),
  githubAccessLevel: PyonGithubAccessLevelSchema.optional().default('none'),
  deliveryMode: PyonUserDeliveryModeSchema.default('activation_link'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres').max(128).optional(),
  sendEmail: z.boolean().default(true),
});
export type PyonAdminCreateUser = z.infer<typeof PyonAdminCreateUserSchema>;

/** Edición administrativa de cuenta de usuario */
export const PyonAdminUpdateUserSchema = z.object({
  userId: z.string().min(1),
  name: z.string().trim().min(2).max(120).optional(),
  rol: PyonUserRoleSchema.optional(),
  rut: z.string().trim().max(20).optional().nullable(),
  telefono: z.string().trim().max(40).optional().nullable(),
  cargo: z.string().trim().max(100).optional().nullable(),
  empresa: z.string().trim().max(120).optional().nullable(),
  bio: z.string().trim().max(500).optional().nullable(),
  timezone: z.string().trim().min(2).max(64).optional(),
  locale: z.string().trim().min(2).max(16).optional(),
  notasInternas: z.string().trim().max(1000).optional().nullable(),
  clienteId: z.string().uuid().optional().nullable(),
  accountStatus: PyonAccountStatusSchema.optional(),
  banned: z.boolean().optional(),
  banReason: z.string().trim().max(300).optional().nullable(),
});
export type PyonAdminUpdateUser = z.infer<typeof PyonAdminUpdateUserSchema>;

/** Activación pública de cuenta mediante token de un solo uso */
export const PyonActivateAccountSchema = z.object({
  token: z.string().trim().min(16).max(256),
  name: z.string().trim().min(2).max(120).optional(),
  telefono: z.string().trim().max(40).optional().nullable(),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres').max(128),
});
export type PyonActivateAccount = z.infer<typeof PyonActivateAccountSchema>;

export const PYON_USER_ROLE_LABELS: Record<PyonUserRole, { label: string; description: string }> = {
  super_admin: {
    label: 'Super Admin',
    description: 'Control total de cuentas, clientes, Studio e infraestructura.',
  },
  admin: {
    label: 'Administrador',
    description: 'Gestión interna de clientes, sitios web y usuarios.',
  },
  soporte: {
    label: 'Soporte',
    description: 'Atención técnica y apoyo en edición de sitios de clientes.',
  },
  cliente: {
    label: 'Cliente',
    description: 'Acceso acotado únicamente a los sitios web vinculados.',
  },
};

export const PYON_ACCOUNT_STATUS_LABELS: Record<
  PyonAccountStatus,
  { label: string; tone: 'success' | 'warning' | 'danger' }
> = {
  active: { label: 'Activo', tone: 'success' },
  pending_activation: { label: 'Pendiente de activación', tone: 'warning' },
  suspended: { label: 'Suspendido', tone: 'danger' },
};
