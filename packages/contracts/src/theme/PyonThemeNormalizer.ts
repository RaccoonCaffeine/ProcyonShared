import { PYON_PROCYON_THEME } from './PyonThemePresets';
import { type PyonThemeConfig, PyonThemeConfigSchema } from './PyonThemeSchema';

/**
 * Normaliza un tema recibido desde D1 (tanto PyonThemeConfig v2 como formato legacy del Dashboard).
 */
export function pyonNormalizeTheme(raw: unknown, fallback: PyonThemeConfig = PYON_PROCYON_THEME): PyonThemeConfig {
  const parsed = PyonThemeConfigSchema.safeParse(raw);
  if (parsed.success) return parsed.data;

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return structuredClone(fallback);
  }

  const obj = raw as Record<string, unknown>;
  const legacyColors =
    obj.colors && typeof obj.colors === 'object' && !Array.isArray(obj.colors)
      ? (obj.colors as Record<string, unknown>)
      : null;
  const legacyFont =
    obj.font && typeof obj.font === 'object' && !Array.isArray(obj.font) ? (obj.font as Record<string, unknown>) : null;
  const legacyRadius =
    obj.radius && typeof obj.radius === 'object' && !Array.isArray(obj.radius)
      ? (obj.radius as Record<string, unknown>)
      : null;
  const legacyLogo =
    obj.logo && typeof obj.logo === 'object' && !Array.isArray(obj.logo) ? (obj.logo as Record<string, unknown>) : null;

  const str = (val: unknown, fb: string) => (typeof val === 'string' && val.trim() ? val.trim() : fb);
  const mode = fallback.defaultMode === 'light' ? 'light' : 'dark';
  const targetPalette = { ...fallback[mode] };

  if (legacyColors) {
    targetPalette.primary = str(legacyColors.primary, targetPalette.primary);
    targetPalette.secondary = str(legacyColors.secondary, targetPalette.secondary);
    targetPalette.accent = str(legacyColors.accent, targetPalette.accent);
    targetPalette.surface = str(legacyColors.surface, targetPalette.surface);
    targetPalette.surfaceAlt = str(legacyColors['surface-alt'], targetPalette.surfaceAlt);
    targetPalette.bg = str(legacyColors.background, targetPalette.bg);
    targetPalette.text = str(legacyColors['text-primary'], targetPalette.text);
    targetPalette.textMuted = str(legacyColors['text-secondary'], targetPalette.textMuted);
  }

  const headerStyle =
    obj.headerStyle === 'glass' || obj.headerStyle === 'solid' || obj.headerStyle === 'transparent'
      ? obj.headerStyle
      : fallback.headerStyle;

  return {
    ...fallback,
    light: mode === 'light' ? targetPalette : { ...fallback.light },
    dark: mode === 'dark' ? targetPalette : { ...fallback.dark },
    fonts: {
      ...fallback.fonts,
      ...(legacyFont?.name ? { display: String(legacyFont.name), sans: String(legacyFont.name) } : {}),
      ...(typeof legacyFont?.googleFontUrl === 'string' ? { googleFontsUrl: legacyFont.googleFontUrl } : {}),
    },
    radius: {
      ...fallback.radius,
      button: str(legacyRadius?.buttons ?? legacyRadius?.button, fallback.radius.button),
      card: str(legacyRadius?.cards ?? legacyRadius?.card, fallback.radius.card),
    },
    logo: legacyLogo
      ? {
          ...fallback.logo,
          text: typeof legacyLogo.text === 'string' ? legacyLogo.text : fallback.logo?.text,
          suffix: typeof legacyLogo.suffix === 'string' ? legacyLogo.suffix : fallback.logo?.suffix,
          lightUrl: typeof legacyLogo.lightUrl === 'string' ? legacyLogo.lightUrl : fallback.logo?.lightUrl,
          darkUrl: typeof legacyLogo.darkUrl === 'string' ? legacyLogo.darkUrl : fallback.logo?.darkUrl,
        }
      : fallback.logo,
    headerStyle,
    customCSS: typeof obj.customCSS === 'string' ? obj.customCSS : fallback.customCSS,
  };
}
