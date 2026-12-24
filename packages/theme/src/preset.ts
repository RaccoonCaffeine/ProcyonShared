import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { type Preset, presetAttributify, presetIcons, presetUno, transformerDirectives, type UserConfig } from 'unocss';

export interface PyonUnoConfigOptions {
  safelist?: string[];
  extraShortcuts?: Record<string, string>;
  extraColors?: Record<string, string>;
  extraInclude?: (string | RegExp)[];
  extraFilesystem?: string[];
  /** Permite sobrescribir el glob de @procyon/blocks-astro si la estructura difiere */
  blocksAstroGlob?: string;
}

const currentDir = path.dirname(fileURLToPath(import.meta.url));

function resolveDefaultBlocksAstroGlobs(): string[] {
  const installedPkg = path.join(process.cwd(), 'node_modules/@procyon/blocks-astro');
  if (fs.existsSync(installedPkg)) {
    const globs = [path.join(installedPkg, 'src/**/*.{astro,ts,tsx}')];
    try {
      const realPkg = fs.realpathSync(installedPkg);
      const realGlob = path.join(realPkg, 'src/**/*.{astro,ts,tsx}');
      if (!globs.includes(realGlob)) {
        globs.push(realGlob);
      }
    } catch {
      // Ignorar si no se puede resolver symlink; usamos el path instalado
    }
    return globs;
  }
  return [path.resolve(currentDir, '../../blocks-astro/src/**/*.{astro,ts,tsx}')];
}

export const PYON_BASE_THEME_COLORS: Record<string, string> = {
  primary: 'var(--pyon-primary)',
  'primary-hover': 'var(--pyon-primary-hover)',
  secondary: 'var(--pyon-secondary)',
  accent: 'var(--pyon-accent)',
  'accent-hover': 'var(--pyon-accent-hover)',
  surface: 'var(--pyon-surface)',
  'surface-alt': 'var(--pyon-surface-alt)',
  background: 'var(--pyon-bg)',
  'text-primary': 'var(--pyon-text)',
  'text-strong': 'var(--pyon-text-strong)',
  'text-secondary': 'var(--pyon-text-muted)',
  'text-subtle': 'var(--pyon-text-subtle)',
  'pyon-bg': 'var(--pyon-bg)',
  'pyon-bg-deep': 'var(--pyon-bg-deep)',
  'pyon-surface': 'var(--pyon-surface)',
  'pyon-surface-alt': 'var(--pyon-surface-alt)',
  'pyon-surface-elevated': 'var(--pyon-surface-elevated)',
  'pyon-border': 'var(--pyon-border)',
  'pyon-border-subtle': 'var(--pyon-border-subtle)',
  'pyon-primary': 'var(--pyon-primary)',
  'pyon-primary-soft': 'var(--pyon-primary-soft)',
  'pyon-primary-border': 'var(--pyon-primary-border)',
  'pyon-secondary': 'var(--pyon-secondary)',
  'pyon-accent': 'var(--pyon-accent)',
  'pyon-accent-soft': 'var(--pyon-accent-soft)',
  'pyon-accent-border': 'var(--pyon-accent-border)',
  'pyon-text': 'var(--pyon-text)',
  'pyon-text-strong': 'var(--pyon-text-strong)',
  'pyon-text-muted': 'var(--pyon-text-muted)',
  'pyon-text-subtle': 'var(--pyon-text-subtle)',
  'pyon-success': 'var(--pyon-success)',
  'pyon-warning': 'var(--pyon-warning)',
  'pyon-danger': 'var(--pyon-danger)',
  'pyon-whatsapp': 'var(--pyon-whatsapp)',
};

export const PYON_BASE_SHORTCUTS: Record<string, string> = {
  'pyon-container': 'max-w-1200px mx-auto px-4 md:px-8',
  'pyon-section': 'py-16 md:py-24',
  'pyon-card':
    'bg-[var(--pyon-surface)] rounded-2xl border border-[var(--pyon-border)] p-6 md:p-8 shadow-sm hover:shadow-xl hover:border-[var(--pyon-primary-border)] transition-all duration-300',
  'pyon-card-hover':
    'transition-all duration-300 hover:border-[var(--pyon-primary-border)] hover:shadow-lg hover:-translate-y-1',
  'pyon-btn':
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-98 cursor-pointer',
  'pyon-btn-primary': 'pyon-btn bg-[image:var(--pyon-gradient-cta)] text-white hover:brightness-110 shadow-md',
  'pyon-btn-accent': 'pyon-btn bg-[var(--pyon-accent)] text-white hover:bg-[var(--pyon-accent-hover)] shadow-md',
  'pyon-btn-whatsapp': 'pyon-btn bg-[var(--pyon-whatsapp)] text-white hover:bg-[var(--pyon-whatsapp-hover)] shadow-md',
  'pyon-btn-secondary':
    'pyon-btn border-2 border-[var(--pyon-primary-border)] text-[var(--pyon-primary)] bg-[var(--pyon-surface)] hover:bg-[var(--pyon-primary-soft)]',
  'pyon-btn-outline':
    'pyon-btn border border-[var(--pyon-border)] text-[var(--pyon-text)] bg-[var(--pyon-surface)] hover:bg-[var(--pyon-surface-alt)]',
  'pyon-gradient-text': 'bg-[image:var(--pyon-gradient-brand)] bg-clip-text text-transparent',
  'pyon-glass': 'bg-[var(--pyon-surface)]/90 backdrop-blur-xl border-b border-[var(--pyon-border)] shadow-sm',
};

export function presetPyon(): Preset {
  return {
    name: '@procyon/theme',
    theme: {
      colors: PYON_BASE_THEME_COLORS,
      fontFamily: {
        sans: 'var(--font-sans)',
        heading: 'var(--font-display)',
        display: 'var(--font-display)',
        mono: 'var(--font-mono)',
      },
      breakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    shortcuts: PYON_BASE_SHORTCUTS,
    rules: [['scroll-smooth', { 'scroll-behavior': 'smooth' }]],
  };
}

export function createPyonUnoConfig(options: PyonUnoConfigOptions = {}): UserConfig {
  const blocksGlobs = options.blocksAstroGlob ? [options.blocksAstroGlob] : resolveDefaultBlocksAstroGlobs();

  return {
    content: {
      pipeline: {
        include: [
          /\.(vue|svelte|[jt]sx|mdx?|astro|elm|php|phtml|html)($|\?)/,
          /packages\/blocks-astro\/.*\.(astro|ts|tsx)$/,
          /@procyon\/blocks-astro\/.*\.(astro|ts|tsx)$/,
          ...(options.extraInclude ?? []),
        ],
      },
      filesystem: ['src/**/*.{astro,ts,tsx,html}', ...blocksGlobs, ...(options.extraFilesystem ?? [])],
    },
    safelist: options.safelist ?? [],
    presets: [
      presetUno(),
      presetIcons({
        collections: {
          lucide: () => import('@iconify-json/lucide').then((i) => i.icons),
          ph: () => import('@iconify-json/ph').then((i) => i.icons),
        },
        scale: 1.2,
        extraProperties: {
          display: 'inline-block',
          'vertical-align': 'middle',
        },
      }),
      presetAttributify(),
      presetPyon(),
    ],
    transformers: [transformerDirectives()],
    theme: {
      colors: {
        ...PYON_BASE_THEME_COLORS,
        ...(options.extraColors ?? {}),
      },
    },
    shortcuts: {
      ...PYON_BASE_SHORTCUTS,
      ...(options.extraShortcuts ?? {}),
    },
  };
}
