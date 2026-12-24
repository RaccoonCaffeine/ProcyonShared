import { z } from 'zod';

export const PyonMotionEnabledSchema = z.object({
  reveal: z.boolean().default(true),
  stagger: z.boolean().default(true),
  spotlight: z.boolean().default(true),
  tilt3d: z.boolean().default(true),
  parallax: z.boolean().default(true),
  lenis: z.boolean().default(true),
  readingProgress: z.boolean().default(true),
  scrollSpy: z.boolean().default(true),
  animatedIcons: z.boolean().default(true),
});

export const PyonMotionConfigSchema = z.object({
  enabled: PyonMotionEnabledSchema.default({
    reveal: true,
    stagger: true,
    spotlight: true,
    tilt3d: true,
    parallax: true,
    lenis: true,
    readingProgress: true,
    scrollSpy: true,
    animatedIcons: true,
  }),
  durationMs: z.number().int().min(100).max(2000).default(500),
  staggerStepMs: z.number().int().min(0).max(400).default(90),
  staggerMaxMs: z.number().int().min(0).max(1200).default(360),
  easing: z.string().default('cubic-bezier(0.16, 1, 0.3, 1)'),
  headerOffsetPx: z.number().int().min(0).max(200).default(85),
  bidirectionalReveal: z.boolean().default(true),
});

export type PyonMotionEnabled = z.infer<typeof PyonMotionEnabledSchema>;
export type PyonMotionConfig = z.infer<typeof PyonMotionConfigSchema>;

export const PYON_DEFAULT_MOTION_CONFIG: PyonMotionConfig = {
  enabled: {
    reveal: true,
    stagger: true,
    spotlight: true,
    tilt3d: true,
    parallax: true,
    lenis: true,
    readingProgress: true,
    scrollSpy: true,
    animatedIcons: true,
  },
  durationMs: 500,
  staggerStepMs: 90,
  staggerMaxMs: 360,
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  headerOffsetPx: 85,
  bidirectionalReveal: true,
};
