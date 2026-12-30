import { z } from 'zod';
import { PyonCtaSchema } from './PyonBlockTypes';

// ── Schemas Zod v4 para bloques reutilizables avanzados del ecosistema Procyon ──

export const PyonHeroShowcaseSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  primaryCta: z.object({ label: z.string(), href: z.string() }).optional(),
  secondaryCta: z.object({ label: z.string(), href: z.string() }).optional(),
  metrics: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
        detail: z.string().optional(),
        icon: z.string().optional(),
        href: z.string().optional(),
      }),
    )
    .default([]),
  slides: z
    .array(
      z.object({
        id: z.string(),
        label: z.string(),
        statusText: z.string().optional(),
        videoSrc: z.string().optional(),
        posterSrc: z.string(),
        mobileSrc: z.string().optional(),
        mobileAlt: z.string().optional(),
        alt: z.string().optional(),
      }),
    )
    .default([]),
});

export const PyonEngineeringMetricsSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  benchmark: z
    .object({
      title: z.string(),
      badge: z.string().optional(),
      ariaLabel: z.string().optional(),
      rows: z
        .array(
          z.object({
            label: z.string(),
            valueText: z.string(),
            percent: z.number().min(0).max(100),
            variant: z.enum(['fast', 'slow']).default('fast'),
            note: z.string().optional(),
          }),
        )
        .default([]),
      axisLabels: z.array(z.string()).length(3).optional(),
      caption: z.string().optional(),
    })
    .optional(),
  deliveryFlow: z
    .object({
      title: z.string(),
      badge: z.string().optional(),
      ariaLabel: z.string().optional(),
      nodes: z
        .array(
          z.object({
            stepLabel: z.string(),
            title: z.string(),
            highlighted: z.boolean().optional(),
          }),
        )
        .default([]),
      finalNode: z
        .object({
          stepLabel: z.string(),
          title: z.string(),
        })
        .optional(),
      caption: z.string().optional(),
    })
    .optional(),
  pillars: z
    .array(
      z.object({
        icon: z.string().optional(),
        title: z.string(),
        description: z.string(),
      }),
    )
    .default([]),
});

export const PyonProcessStepsSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  steps: z
    .array(
      z.object({
        step: z.string(),
        title: z.string(),
        description: z.string(),
        icon: z.string().optional(),
      }),
    )
    .default([]),
});

export const PyonFaqWithCtaSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  email: z.string().optional(),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    )
    .default([]),
  cta: z
    .object({
      title: z.string(),
      description: z.string().optional(),
      primaryHref: z.string().optional(),
      primaryLabel: z.string().optional(),
      secondaryLabel: z.string().optional(),
    })
    .optional(),
});

export const PyonBeforeAfterGallerySchema = z.object({
  kicker: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  badge: z.string().optional(),
  cases: z
    .array(
      z.object({
        id: z.string(),
        category: z.string(),
        tabLabel: z.string(),
        title: z.string(),
        summary: z.string(),
        beforeImg: z.string(),
        beforeAlt: z.string().optional(),
        afterImg: z.string(),
        afterAlt: z.string().optional(),
      }),
    )
    .default([]),
  detailsTitle: z.string().optional(),
  detailsSubtitle: z.string().optional(),
  details: z
    .array(
      z.object({
        image: z.string(),
        alt: z.string().optional(),
        badge: z.string().optional(),
        title: z.string(),
        caption: z.string(),
      }),
    )
    .default([]),
  loops: z
    .array(
      z.object({
        poster: z.string().optional(),
        webm: z.string().optional(),
        mp4: z.string().optional(),
        tag: z.string().optional(),
        title: z.string(),
        subtitle: z.string().optional(),
      }),
    )
    .default([]),
});

export const PyonCoverageTimelineSchema = z.object({
  coverageKicker: z.string().optional(),
  coverageTitle: z.string(),
  coverageDescription: z.string().optional(),
  routeGroups: z
    .array(
      z.object({
        title: z.string(),
        tag: z.string().optional(),
        price: z.string().optional(),
        highlight: z.boolean().optional(),
        communes: z.array(z.string()).default([]),
        schedule: z.string().optional(),
        links: z
          .array(
            z.object({
              label: z.string(),
              href: z.string(),
            }),
          )
          .default([]),
      }),
    )
    .default([]),
  infoCards: z
    .array(
      z.object({
        icon: z.string().optional(),
        title: z.string(),
        description: z.string(),
      }),
    )
    .default([]),
  stepsKicker: z.string().optional(),
  stepsTitle: z.string().optional(),
  steps: z
    .array(
      z.object({
        num: z.string().optional(),
        icon: z.string().optional(),
        title: z.string(),
        desc: z.string(),
      }),
    )
    .default([]),
});

export const PyonShowroomGallerySchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  labTitle: z.string().optional(),
  projects: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string(),
        category: z.string().optional(),
        summary: z.string().optional(),
        url: z.string().optional(),
        image: z.string().optional(),
        videoUrl: z.string().optional(),
        tag: z.string().optional(),
        businessTags: z.array(z.string()).default([]),
      }),
    )
    .default([]),
  labProjects: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string(),
        status: z.string().optional(),
        summary: z.string().optional(),
        image: z.string().optional(),
      }),
    )
    .default([]),
});

export const PyonPricingShowcaseSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  launchBannerTitle: z.string().optional(),
  launchBannerText: z.string().optional(),
  domainFootnote: z.string().optional(),
  taxShort: z.string().optional(),
  taxNote: z.string().optional(),
  paymentTerms: z.string().optional(),
  hourlyRateDisplay: z.string().optional(),
  customSoftwareNote: z.string().optional(),
  guaranteeTitle: z.string().optional(),
  guaranteeText: z.string().optional(),
  plans: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string(),
        tagline: z.string().optional(),
        priceDisplay: z.string().optional(),
        priceValue: z.number().optional(),
        badge: z.string().optional(),
        featured: z.boolean().optional(),
        deliveryTime: z.string().optional(),
        features: z.array(z.string()).default([]),
      }),
    )
    .default([]),
});

export const PyonGuidedQuoterSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  contactEmail: z.string().optional(),
  whatsappNumber: z.string().optional(),
  taxNote: z.string().optional(),
  paymentTerms: z.string().optional(),
  hourlyRateDisplay: z.string().optional(),
  guaranteeText: z.string().optional(),
  showPache: z.boolean().optional(),
  plans: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string(),
        priceDisplay: z.string().optional(),
        priceValue: z.number().optional(),
        tagline: z.string().optional(),
      }),
    )
    .default([]),
  extras: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string(),
        priceDisplay: z.string().optional(),
        priceValue: z.number().optional(),
        description: z.string().optional(),
        group: z.enum(['atraer', 'vender', 'imagen']).optional(),
      }),
    )
    .default([]),
});

export const PyonInteractiveQuoteSchema = z.object({
  kicker: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  whatsappNumber: z.string().optional(),
  expressLabel: z.string().optional(),
  expressSurchargeText: z.string().optional(),
  promos: z
    .array(
      z.object({
        id: z.string().optional(),
        title: z.string(),
        description: z.string().optional(),
        badge: z.string().optional(),
        kind: z.string().optional(),
      }),
    )
    .default([]),
  services: z
    .array(
      z.object({
        id: z.string().optional(),
        category: z.string().optional(),
        name: z.string(),
        price: z.number().optional(),
        description: z.string().optional(),
        duration: z.string().optional(),
      }),
    )
    .default([]),
});

export const PyonControl360PulseSchema = z.object({
  badge: z.string().optional(),
  badgeIcon: z.string().optional(),
  title: z.string(),
  titleHighlight: z.string().optional(),
  description: z.string().optional(),
  primaryCta: PyonCtaSchema.optional(),
  secondaryCta: PyonCtaSchema.optional(),
  pillars: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
      }),
    )
    .default([]),
});

export const PyonTaxCalendarSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  titleHighlight: z.string().optional(),
  subtitle: z.string().optional(),
  events: z
    .array(
      z.object({
        day: z.string(),
        title: z.string(),
        description: z.string().optional(),
        tag: z.string().optional(),
      }),
    )
    .default([]),
});

export const PyonPymeCalculatorSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  titleHighlight: z.string().optional(),
  subtitle: z.string().optional(),
  ctaLabel: z.string().optional(),
  whatsappNumber: z.string().optional(),
});

export const PyonMiniQuoterSchema = z.object({
  badge: z.string().optional(),
  title: z.string(),
  titleHighlight: z.string().optional(),
  subtitle: z.string().optional(),
  ctaLabel: z.string().optional(),
  whatsappNumber: z.string().optional(),
});
