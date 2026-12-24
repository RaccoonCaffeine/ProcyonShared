import { z } from 'zod';

export const PyonColorPaletteSchema = z.object({
  primary: z.string(),
  primaryHover: z.string(),
  primarySoft: z.string(),
  primaryBorder: z.string(),
  secondary: z.string(),
  accent: z.string(),
  accentHover: z.string(),
  accentSoft: z.string(),
  accentBorder: z.string(),
  bg: z.string(),
  bgDeep: z.string(),
  surface: z.string(),
  surfaceAlt: z.string(),
  surfaceElevated: z.string(),
  border: z.string(),
  borderSubtle: z.string(),
  text: z.string(),
  textStrong: z.string(),
  textMuted: z.string(),
  textSubtle: z.string(),
  gradientCta: z.string(),
  gradientBrand: z.string(),
  success: z.string(),
  warning: z.string(),
  danger: z.string(),
  whatsapp: z.string(),
  whatsappHover: z.string(),
});
export type PyonColorPalette = z.infer<typeof PyonColorPaletteSchema>;

export const PyonThemeConfigSchema = z.object({
  id: z.string(),
  defaultMode: z.enum(['light', 'dark', 'system']).default('light'),
  allowToggle: z.boolean().default(false),
  light: PyonColorPaletteSchema,
  dark: PyonColorPaletteSchema,
  fonts: z.object({
    display: z.string(),
    sans: z.string(),
    mono: z.string(),
    googleFontsUrl: z.string().optional(),
  }),
  radius: z.object({
    sm: z.string(),
    md: z.string(),
    lg: z.string(),
    button: z.string(),
    card: z.string(),
  }),
  logo: z
    .object({
      text: z.string().optional(),
      suffix: z.string().optional(),
      lightUrl: z.string().optional(),
      darkUrl: z.string().optional(),
    })
    .optional(),
  headerStyle: z.enum(['glass', 'solid', 'transparent']).default('glass'),
  customCSS: z.string().optional(),
});
export type PyonThemeConfig = z.infer<typeof PyonThemeConfigSchema>;
