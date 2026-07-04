// ============================================================
// Tipos compartidos del ecosistema Procyon
// Convencion: prefijo Pyon* para todos los componentes y schemas
// ============================================================

// --- Pricing ---
export interface PyonPlanTier {
  id: string;
  name: string;
  priceOneTime: number;
  priceMonthly: number;
  currency: 'CLP' | 'USD';
  features: string[];
  category: 'landing' | 'ecommerce' | 'development';
}

export interface PyonExtraModule {
  id: string;
  name: string;
  priceOneTime: number;
  priceMonthly: number;
  description: string;
}

// --- Cliente / Tenancy ---
export interface PyonClient {
  id: string;
  name: string;
  slug: string;
  domain: string;
  planId: string;
  boilerplate: 'astro' | 'ecommerce';
  frozenSharedVersion?: string;
  createdAt: string;
  updatedAt: string;
}

// --- Bloque de pagina (Lego Engine) ---
export type PyonBlockCategory =
  | 'hero'
  | 'content'
  | 'collections'
  | 'trust'
  | 'interactive';

export interface PyonBlock {
  id: string;
  nombre_bloque: string;
  category: PyonBlockCategory;
  variant: string;
  content: Record<string, unknown>;
  order: number;
  enabled: boolean;
}

// --- Pagina ---
export interface PyonPage {
  id: string;
  clientId: string;
  slug: string;
  title: string;
  blocks: PyonBlock[];
  seo?: PyonSEO;
}

export interface PyonSEO {
  title: string;
  description: string;
  ogImage?: string;
}

// --- Lead / Prospecto ---
export interface PyonLead {
  id: string;
  clientId: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  source: string;
  createdAt: string;
}

// --- Transaccion ---
export interface PyonTransaction {
  id: string;
  clientId: string;
  amount: number;
  currency: 'CLP' | 'USD';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  mpPaymentId?: string;
  createdAt: string;
}

// --- Suscripcion ---
export interface PyonSubscription {
  id: string;
  clientId: string;
  planId: string;
  status: 'active' | 'cancelled' | 'past_due';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  mpPreapprovalId?: string;
}

// --- Dashboard ---
export interface PyonDashboardMetrics {
  totalClients: number;
  activeSubscriptions: number;
  monthlyRevenue: number;
  pendingLeads: number;
  recentTransactions: PyonTransaction[];
}
