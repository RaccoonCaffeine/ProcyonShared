import { z } from 'zod';
import { PyonBlockInstanceSchema } from './blocks/PyonBlockTypes';
import { PyonMotionConfigSchema } from './motion/PyonMotionSchema';
import { PyonThemeConfigSchema } from './theme/PyonThemeSchema';

export const PyonSeoSchema = z.object({
  title: z.string().max(120),
  description: z.string().max(320),
  ogImage: z.string().optional(),
  canonicalUrl: z.string().optional(),
});
export type PyonSeo = z.infer<typeof PyonSeoSchema>;

export const PyonBusinessHoursSchema = z.object({
  timeZone: z.string().default('America/Santiago'),
  weekdays: z.array(z.number().int().min(0).max(6)).default([1, 2, 3, 4, 5]),
  startHour: z.number().int().min(0).max(23).default(9),
  startMinute: z.number().int().min(0).max(59).default(0),
  endHour: z.number().int().min(0).max(23).default(18),
  endMinute: z.number().int().min(0).max(59).default(30),
  openText: z.string().default('En línea ahora'),
  closedText: z.string().default('Fuera de horario'),
});
export type PyonBusinessHours = z.infer<typeof PyonBusinessHoursSchema>;

export const PyonSiteConfigSchema = z.object({
  name: z.string(),
  tagline: z.string().optional(),
  description: z.string(),
  url: z.string(),
  preloader: z
    .object({
      enabled: z.boolean().default(false),
      tagline: z.string().optional(),
      minDurationMs: z.number().int().min(0).max(3000).default(700),
    })
    .optional(),
  announcementBar: z
    .object({
      enabled: z.boolean().default(false),
      tag: z.string(),
      text: z.string(),
      ctaText: z.string(),
      ctaUrl: z.string(),
    })
    .optional(),
  navLinks: z
    .array(
      z.object({
        label: z.string(),
        href: z.string(),
        targetId: z.string().optional(),
      }),
    )
    .optional(),
  floatingContact: z
    .object({
      enabled: z.boolean().default(false),
      href: z.string(),
      title: z.string(),
      ariaLabel: z.string().optional(),
    })
    .optional(),
  businessHours: PyonBusinessHoursSchema.optional(),
});
export type PyonSiteConfig = z.infer<typeof PyonSiteConfigSchema>;

export const PyonPageSchema = z.object({
  id: z.string(),
  clientId: z.string().optional(),
  slug: z.string().regex(/^[a-z0-9\-/]*$/),
  title: z.string().min(1).max(200),
  status: z.enum(['draft', 'published']).default('published'),
  seo: PyonSeoSchema.optional(),
  blocks: z.array(PyonBlockInstanceSchema),
});
export type PyonPage = z.infer<typeof PyonPageSchema>;

export const PyonSitePayloadSchema = z.object({
  siteConfig: PyonSiteConfigSchema,
  theme: PyonThemeConfigSchema,
  motion: PyonMotionConfigSchema,
  pages: z.array(PyonPageSchema),
});
export type PyonSitePayload = z.infer<typeof PyonSitePayloadSchema>;

export function validatePyonPage(data: unknown): PyonPage {
  return PyonPageSchema.parse(data);
}
