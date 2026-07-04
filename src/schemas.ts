// ============================================================
// Schemas compartidos (Zod) del ecosistema Procyon
// Convencion: Prefijo Pyon* para todos los schemas
// ============================================================

import { z } from 'zod';

// --- Cliente ---
export const PyonClientSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(100),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  domain: z.string().url(),
  planId: z.string(),
  boilerplate: z.enum(['astro', 'ecommerce']),
  frozenSharedVersion: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// --- Bloque ---
export const PyonBlockSchema = z.object({
  id: z.string().uuid(),
  nombre_bloque: z.string(),
  category: z.enum(['hero', 'content', 'collections', 'trust', 'interactive']),
  variant: z.string(),
  content: z.record(z.unknown()),
  order: z.number().int().min(0),
  enabled: z.boolean(),
});

// --- Pagina ---
export const PyonPageSchema = z.object({
  id: z.string().uuid(),
  clientId: z.string().uuid(),
  slug: z.string().regex(/^[a-z0-9-/]+$/),
  title: z.string().min(1).max(200),
  blocks: z.array(PyonBlockSchema),
  seo: z
    .object({
      title: z.string().max(70),
      description: z.string().max(160),
      ogImage: z.string().url().optional(),
    })
    .optional(),
});

// --- Lead ---
export const PyonLeadSchema = z.object({
  id: z.string().uuid(),
  clientId: z.string().uuid(),
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().max(2000).optional(),
  source: z.string(),
  createdAt: z.string().datetime(),
});

// --- Plan ---
export const PyonPlanTierSchema = z.object({
  id: z.string(),
  name: z.string(),
  priceOneTime: z.number().positive(),
  priceMonthly: z.number().positive(),
  currency: z.enum(['CLP', 'USD']),
  features: z.array(z.string()),
  category: z.enum(['landing', 'ecommerce', 'development']),
});

// --- Suscripcion ---
export const PyonSubscriptionSchema = z.object({
  id: z.string().uuid(),
  clientId: z.string().uuid(),
  planId: z.string(),
  status: z.enum(['active', 'cancelled', 'past_due']),
  currentPeriodStart: z.string().datetime(),
  currentPeriodEnd: z.string().datetime(),
  mpPreapprovalId: z.string().optional(),
});

// --- Transaccion ---
export const PyonTransactionSchema = z.object({
  id: z.string().uuid(),
  clientId: z.string().uuid(),
  amount: z.number().positive(),
  currency: z.enum(['CLP', 'USD']),
  status: z.enum(['pending', 'completed', 'failed', 'refunded']),
  paymentMethod: z.string(),
  mpPaymentId: z.string().optional(),
  createdAt: z.string().datetime(),
});

// --- Helpers de validacion ---
export function validatePyonClient(data: unknown) {
  return PyonClientSchema.parse(data);
}

export function validatePyonPage(data: unknown) {
  return PyonPageSchema.parse(data);
}
