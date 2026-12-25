import { z } from 'zod';
import { PyonCtaSchema } from './PyonBlockTypes';

export const PyonHeroWithStatsSchema = z.object({
  badge: z.string().optional(),
  title: z.string().optional(),
  titlePrefix: z.string().optional(),
  rotatingPhrases: z.array(z.string()).optional(),
  rotationIntervalMs: z.number().int().min(1000).max(15000).optional(),
  subtitle: z.string().optional(),
  video_url: z.string().optional(),
  video_fallback_url: z.string().optional(),
  poster_url: z.string().optional(),
  image_url: z.string().optional(),
  primary_cta: PyonCtaSchema.optional(),
  secondary_cta: PyonCtaSchema.optional(),
  stats: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
        description: z.string().optional(),
        prefix: z.string().optional(),
        suffix: z.string().optional(),
        icon: z.string().optional(),
      }),
    )
    .optional(),
});

export const PyonInfiniteTickerSchema = z.object({
  title: z.string().optional(),
  items: z.array(
    z.object({
      name: z.string(),
      abbr: z.string().optional(),
      icon: z.string().optional(),
      image_url: z.string().optional(),
    }),
  ),
});

export const PyonContentBentoSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  titleHighlight: z.string().optional(),
  subtitle: z.string().optional(),
  whatsappPhone: z.string().optional(),
  items: z.array(
    z.object({
      id: z.string().optional(),
      title: z.string(),
      badge: z.string().optional(),
      tag: z.string().optional(),
      icon: z.string().optional(),
      description: z.string(),
      highlights: z.array(z.string()).optional(),
      colSpan: z.number().int().min(1).max(12).optional(),
      size: z.enum(['default', 'large']).optional(),
      isPopular: z.boolean().optional(),
      popularBadge: z.string().optional(),
      footerHint: z.string().optional(),
      cta: PyonCtaSchema.optional(),
      modal: z.record(z.string(), z.unknown()).optional(),
    }),
  ),
});

export const PyonFeatureGridSchema = z.object({
  badge: z.string().optional(),
  kicker: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  features: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
      image: z.string().optional(),
      alt: z.string().optional(),
      kicker: z.string().optional(),
      price: z.string().optional(),
      href: z.string().optional(),
      ctaLabel: z.string().optional(),
    }),
  ),
});

export const PyonTimelineStepsSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  steps: z.array(
    z.object({
      step: z.string().optional(),
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
      date: z.string().optional(),
    }),
  ),
});

export const PyonBentoReviewsSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  reviews: z.array(
    z.object({
      author: z.string(),
      role: z.string().optional(),
      comment: z.string().optional(),
      quote: z.string().optional(),
      rating: z.number().min(1).max(5).optional(),
      avatar_url: z.string().optional(),
      source: z.string().optional(),
      sourceType: z.enum(['google', 'whatsapp', 'linkedin', 'other']).optional(),
      verified: z.boolean().optional(),
    }),
  ),
});

export const PyonPricingMatrixSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  currencyConfig: z
    .object({
      enabled: z.boolean().default(false),
      ufValueClp: z.number().positive().default(38500),
      defaultMode: z.enum(['uf', 'clp']).default('uf'),
      ufNote: z.string().optional(),
    })
    .optional(),
  plans: z.array(
    z.object({
      name: z.string(),
      price: z.string(),
      pricePrefix: z.string().optional(),
      period: z.string().optional(),
      ufAmount: z.number().positive().optional(),
      fixedClpNote: z.string().optional(),
      description: z.string().optional(),
      features: z.array(z.string()).default([]),
      badge: z.string().optional(),
      popular: z.boolean().optional(),
      featured: z.boolean().optional(),
      cta: PyonCtaSchema.optional(),
      cta_text: z.string().optional(),
      cta_url: z.string().optional(),
    }),
  ),
});

const PyonFaqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const PyonFaqAccordionSchema = z.preprocess(
  (val) => {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      const obj = val as Record<string, unknown>;
      if (!obj.faqs && Array.isArray(obj.faq)) {
        return { ...obj, faqs: obj.faq };
      }
    }
    return val;
  },
  z.object({
    badge: z.string().optional(),
    title: z.string(),
    subtitle: z.string().optional(),
    faqs: z.array(PyonFaqItemSchema).default([]),
  }),
);

export const PyonContactInfoSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  contacts: z
    .array(
      z.object({
        name: z.string(),
        initials: z.string().optional(),
        role: z.string(),
        bio: z.string().optional(),
        phone: z.string().optional(),
        phoneDisplay: z.string().optional(),
        email: z.string().optional(),
        whatsappUrl: z.string().optional(),
        whatsappLabel: z.string().optional(),
        avatar_url: z.string().optional(),
        accentVariant: z.enum(['primary', 'secondary']).optional(),
      }),
    )
    .default([]),
  highlights: z
    .array(
      z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    )
    .default([]),
});

export const PyonCTASectionSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  primary_cta: PyonCtaSchema,
  secondary_cta: PyonCtaSchema.optional(),
});

export const PyonCatalogQuoterItemSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  category: z.string().default('General'),
  price: z.number().min(0).default(0),
  compareAtPrice: z.number().min(0).optional(),
  isOffer: z.boolean().default(false),
  offerLabel: z.string().optional(),
  image_url: z.string().optional(),
  shortDescription: z.string().optional(),
  fullDescription: z.string().optional(),
  duration: z.string().optional(),
  available: z.boolean().default(true),
  featured: z.boolean().default(false),
});
export type PyonCatalogQuoterItem = z.infer<typeof PyonCatalogQuoterItemSchema>;

export const PyonCatalogQuoterSchema = z.object({
  kicker: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  layoutStyle: z.enum(['menu-cards', 'service-list', 'bento-grid']).default('menu-cards'),
  currencySymbol: z.string().default('$'),
  showPrices: z.boolean().default(true),
  allowQuantity: z.boolean().default(true),
  showCategories: z.boolean().default(true),
  enableQuoteCart: z.boolean().default(true),
  whatsappNumber: z.string().optional(),
  contactEmail: z.string().optional(),
  ctaLabel: z.string().default('Enviar pedido / cotización'),
  taxNote: z.string().optional(),
  items: z.array(PyonCatalogQuoterItemSchema).default([]),
});
export type PyonCatalogQuoter = z.infer<typeof PyonCatalogQuoterSchema>;
