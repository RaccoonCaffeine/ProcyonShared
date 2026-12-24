import type { PyonColorPalette, PyonThemeConfig } from './PyonThemeSchema';

function hexToRgbTriplet(hex: string): string | null {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function paletteToVars(palette: PyonColorPalette): Record<string, string> {
  const vars: Record<string, string> = {
    '--pyon-primary': palette.primary,
    '--pyon-primary-hover': palette.primaryHover,
    '--pyon-primary-soft': palette.primarySoft,
    '--pyon-primary-border': palette.primaryBorder,
    '--pyon-secondary': palette.secondary,
    '--pyon-accent': palette.accent,
    '--pyon-accent-hover': palette.accentHover,
    '--pyon-accent-soft': palette.accentSoft,
    '--pyon-accent-border': palette.accentBorder,
    '--pyon-bg': palette.bg,
    '--pyon-bg-deep': palette.bgDeep,
    '--pyon-surface': palette.surface,
    '--pyon-surface-alt': palette.surfaceAlt,
    '--pyon-surface-elevated': palette.surfaceElevated,
    '--pyon-border': palette.border,
    '--pyon-border-subtle': palette.borderSubtle,
    '--pyon-text': palette.text,
    '--pyon-text-strong': palette.textStrong,
    '--pyon-text-muted': palette.textMuted,
    '--pyon-text-subtle': palette.textSubtle,
    '--pyon-gradient-cta': palette.gradientCta,
    '--pyon-gradient-brand': palette.gradientBrand,
    '--pyon-success': palette.success,
    '--pyon-warning': palette.warning,
    '--pyon-danger': palette.danger,
    '--pyon-whatsapp': palette.whatsapp,
    '--pyon-whatsapp-hover': palette.whatsappHover,
    // Aliases de compatibilidad para UnoCSS / bloques legacy
    '--pyon-background': palette.bg,
    '--pyon-text-primary': palette.text,
    '--pyon-text-secondary': palette.textMuted,
  };

  const primaryRgb = hexToRgbTriplet(palette.primary);
  const secondaryRgb = hexToRgbTriplet(palette.secondary);
  const accentRgb = hexToRgbTriplet(palette.accent);
  if (primaryRgb) vars['--pyon-primary-rgb'] = primaryRgb;
  if (secondaryRgb) vars['--pyon-secondary-rgb'] = secondaryRgb;
  if (accentRgb) vars['--pyon-accent-rgb'] = accentRgb;

  return vars;
}

function serializeVars(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([k, v]) => `${k}: ${v};`)
    .join(' ');
}

export function pyonThemeToCssVars(theme: PyonThemeConfig, mode?: 'light' | 'dark'): Record<string, string> {
  const resolvedMode: 'light' | 'dark' = mode ?? (theme.defaultMode === 'dark' ? 'dark' : 'light');
  const palette = resolvedMode === 'dark' ? theme.dark : theme.light;
  return {
    ...paletteToVars(palette),
    '--font-display': theme.fonts.display,
    '--font-sans': theme.fonts.sans,
    '--font-mono': theme.fonts.mono,
    '--pyon-font-sans': theme.fonts.sans,
    '--pyon-font-display': theme.fonts.display,
    '--pyon-font-mono': theme.fonts.mono,
    '--radius-sm': theme.radius.sm,
    '--radius-md': theme.radius.md,
    '--radius-lg': theme.radius.lg,
    '--pyon-radius-button': theme.radius.button,
    '--pyon-radius-card': theme.radius.card,
    '--pyon-spotlight-color': `rgba(${hexToRgbTriplet(palette.primary) ?? '61, 20, 180'}, 0.08)`,
  };
}

export function pyonThemeToStyleBlock(theme: PyonThemeConfig): string {
  const defaultMode: 'light' | 'dark' = theme.defaultMode === 'dark' ? 'dark' : 'light';
  const rootVars = pyonThemeToCssVars(theme, defaultMode);
  const lightVars = paletteToVars(theme.light);
  const darkVars = paletteToVars(theme.dark);
  const lightSpotlight = `rgba(${hexToRgbTriplet(theme.light.primary) ?? '61, 20, 180'}, 0.07)`;
  const darkSpotlight = `rgba(${hexToRgbTriplet(theme.dark.primary) ?? '79, 124, 255'}, 0.14)`;

  const blocks = [
    `:root { color-scheme: ${defaultMode}; ${serializeVars(rootVars)} }`,
    `[data-theme="light"] { color-scheme: light; ${serializeVars(lightVars)} --pyon-spotlight-color: ${lightSpotlight}; }`,
    `[data-theme="dark"] { color-scheme: dark; ${serializeVars(darkVars)} --pyon-spotlight-color: ${darkSpotlight}; }`,
  ];

  if (theme.customCSS?.trim()) {
    blocks.push(theme.customCSS.trim());
  }

  return blocks.join('\n');
}
