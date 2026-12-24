import { z } from 'zod';

// --- Planes Landing ---
export const PYON_LANDING_PLANS = [
  {
    id: 'landing-basic',
    name: 'Landing Basic',
    priceOneTime: 449000,
    priceMonthly: 49900,
    currency: 'CLP' as const,
    category: 'landing' as const,
    features: [
      '1 pagina',
      'Hasta 5 bloques',
      'Formulario de contacto',
      'Dominio propio .cl',
      'Hosting 1 ano',
      'Boleta Electronica SII',
    ],
  },
  {
    id: 'landing-pro',
    name: 'Landing Pro',
    priceOneTime: 690000,
    priceMonthly: 79900,
    currency: 'CLP' as const,
    category: 'landing' as const,
    features: [
      'Hasta 5 paginas',
      'Todos los bloques',
      'Blog integrado',
      'SEO optimizado',
      'Dashboard de leads',
      'Chatbot basico',
      'Email marketing',
      'Dominio propio .cl',
      'Hosting 1 ano',
      'Boleta Electronica SII',
    ],
  },
  {
    id: 'landing-business',
    name: 'Landing Business',
    priceOneTime: 990000,
    priceMonthly: 99900,
    currency: 'CLP' as const,
    category: 'landing' as const,
    features: [
      'Paginas ilimitadas',
      'Multi-idioma',
      'Chatbot IA RAG',
      'Dashboard completo',
      'Panel admin',
      'Prioridad soporte',
      'Dominio propio .cl',
      'Hosting 1 ano',
      'Boleta Electronica SII',
    ],
  },
] as const;

// --- Planes Ecommerce ---
export const PYON_ECOMMERCE_PLANS = [
  {
    id: 'ecommerce-basic',
    name: 'Ecommerce Basic',
    priceOneTime: 1500000,
    priceMonthly: 79900,
    currency: 'CLP' as const,
    category: 'ecommerce' as const,
    features: [
      'Catalogo de productos',
      'Carrito de compras',
      'Checkout Mercado Pago',
      'Panel de pedidos',
      'Hosting 1 ano',
      'Boleta Electronica SII',
    ],
  },
  {
    id: 'ecommerce-pro',
    name: 'Ecommerce Pro',
    priceOneTime: 2500000,
    priceMonthly: 129900,
    currency: 'CLP' as const,
    category: 'ecommerce' as const,
    features: [
      'Todo lo de Basic',
      'Suscripciones',
      'Wishlist',
      'Dashboard ventas',
      'Notificaciones email',
      'Multi-idioma',
      'Hosting 1 ano',
      'Boleta Electronica SII',
    ],
  },
  {
    id: 'ecommerce-growth',
    name: 'Ecommerce Growth',
    priceOneTime: 3500000,
    priceMonthly: 149900,
    currency: 'CLP' as const,
    category: 'ecommerce' as const,
    features: [
      'Todo lo de Pro',
      'API publica',
      'App movil (Tauri + PWA)',
      'Multi-canal',
      'WhatsApp notificaciones',
      'Soporte prioritario 24/7',
      'Hosting 1 ano',
      'Boleta Electronica SII',
    ],
  },
] as const;

// --- Extras ---
export const PYON_EXTRAS = [
  {
    id: 'chatbot-ia',
    name: 'Chatbot IA RAG',
    priceOneTime: 299000,
    priceMonthly: 29900,
    description: 'Chatbot con IA y RAG',
  },
  {
    id: 'mobile-app',
    name: 'App Movil (Tauri)',
    priceOneTime: 499000,
    priceMonthly: 0,
    description: 'App mobile Tauri + PWA',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp API',
    priceOneTime: 199000,
    priceMonthly: 9900,
    description: 'Notificaciones WhatsApp',
  },
  {
    id: 'multi-lang',
    name: 'Multi-idioma',
    priceOneTime: 149000,
    priceMonthly: 0,
    description: 'Traduccion y i18n',
  },
] as const;

export const PYON_CURRENCY_SYMBOLS = {
  CLP: '$',
  USD: 'US$',
} as const;

export const PYON_DEFAULT_LOCALE = 'es-CL';

// --- Schemas Zod v4 ---
export const PyonPlanTierSchema = z.object({
  id: z.string(),
  name: z.string(),
  priceOneTime: z.number().positive(),
  priceMonthly: z.number().positive(),
  currency: z.enum(['CLP', 'USD']),
  features: z.array(z.string()),
  category: z.enum(['landing', 'ecommerce', 'development']),
});
export type PyonPlanTier = z.infer<typeof PyonPlanTierSchema>;

export interface PyonExtraModule {
  id: string;
  name: string;
  priceOneTime: number;
  priceMonthly: number;
  description: string;
}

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
export type PyonClient = z.infer<typeof PyonClientSchema>;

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
export type PyonLead = z.infer<typeof PyonLeadSchema>;

export const PyonSubscriptionSchema = z.object({
  id: z.string().uuid(),
  clientId: z.string().uuid(),
  planId: z.string(),
  status: z.enum(['active', 'cancelled', 'past_due']),
  currentPeriodStart: z.string().datetime(),
  currentPeriodEnd: z.string().datetime(),
  mpPreapprovalId: z.string().optional(),
});
export type PyonSubscription = z.infer<typeof PyonSubscriptionSchema>;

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
export type PyonTransaction = z.infer<typeof PyonTransactionSchema>;

export interface PyonDashboardMetrics {
  totalClients: number;
  activeSubscriptions: number;
  monthlyRevenue: number;
  pendingLeads: number;
  recentTransactions: PyonTransaction[];
}

export function validatePyonClient(data: unknown): PyonClient {
  return PyonClientSchema.parse(data);
}
