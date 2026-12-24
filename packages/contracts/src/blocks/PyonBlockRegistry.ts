import {
  PyonBentoReviewsSchema,
  PyonContactInfoSchema,
  PyonContentBentoSchema,
  PyonCTASectionSchema,
  PyonFaqAccordionSchema,
  PyonFeatureGridSchema,
  PyonHeroWithStatsSchema,
  PyonInfiniteTickerSchema,
  PyonPricingMatrixSchema,
  PyonTimelineStepsSchema,
} from './PyonBlockSchemas';
import type { PyonBlockDefinition } from './PyonBlockTypes';

export const PYON_BLOCK_REGISTRY: readonly PyonBlockDefinition[] = [
  {
    id: 'HeroWithStats',
    label: 'Hero con Estadísticas',
    category: 'heros',
    variants: ['basic', 'pro', 'business'],
    schema: PyonHeroWithStatsSchema,
    defaultContent: {
      badge: 'Destacado',
      titlePrefix: 'Impulsa tu negocio.',
      rotatingPhrases: ['Nosotros te acompañamos.'],
      subtitle: 'Propuesta de valor clara y orientada a resultados.',
      stats: [],
    },
    editorFields: [
      { key: 'badge', label: 'Etiqueta superior', type: 'text' },
      { key: 'titlePrefix', label: 'Título principal', type: 'text' },
      {
        key: 'rotatingPhrases',
        label: 'Frases rotativas',
        type: 'array',
        itemSchema: [{ key: 'value', label: 'Frase', type: 'text' }],
      },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      { key: 'video_url', label: 'Video de fondo', type: 'url' },
      { key: 'poster_url', label: 'Imagen poster', type: 'image' },
      { key: 'primary_cta', label: 'CTA Principal', type: 'cta' },
      { key: 'secondary_cta', label: 'CTA Secundario', type: 'cta' },
      {
        key: 'stats',
        label: 'Estadísticas',
        type: 'array',
        itemSchema: [
          { key: 'value', label: 'Valor', type: 'text' },
          { key: 'label', label: 'Etiqueta', type: 'text' },
          { key: 'icon', label: 'Icono', type: 'icon' },
        ],
      },
    ],
  },
  {
    id: 'InfiniteTicker',
    label: 'Ticker / Muro de Entidades',
    category: 'trust',
    variants: ['basic', 'pro', 'business'],
    schema: PyonInfiniteTickerSchema,
    defaultContent: { title: 'Respaldo y entidades', items: [] },
    editorFields: [
      { key: 'title', label: 'Título', type: 'text' },
      {
        key: 'items',
        label: 'Elementos',
        type: 'array',
        itemSchema: [
          { key: 'abbr', label: 'Sigla', type: 'text' },
          { key: 'name', label: 'Nombre', type: 'text' },
          { key: 'icon', label: 'Icono', type: 'icon' },
          { key: 'image_url', label: 'Logo', type: 'image' },
        ],
      },
    ],
  },
  {
    id: 'ContentBento',
    label: 'Bento Grid de Servicios',
    category: 'content',
    variants: ['basic', 'pro', 'business'],
    schema: PyonContentBentoSchema,
    defaultContent: { badge: 'Servicios', title: 'Nuestros Servicios', subtitle: '', items: [] },
    editorFields: [
      { key: 'badge', label: 'Etiqueta', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'titleHighlight', label: 'Texto destacado', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      {
        key: 'items',
        label: 'Tarjetas',
        type: 'array',
        itemSchema: [
          { key: 'title', label: 'Título', type: 'text' },
          { key: 'badge', label: 'Badge', type: 'text' },
          { key: 'description', label: 'Descripción', type: 'textarea' },
          { key: 'icon', label: 'Icono', type: 'icon' },
        ],
      },
    ],
  },
  {
    id: 'FeatureGrid',
    label: 'Grilla de Características',
    category: 'content',
    variants: ['basic', 'pro', 'business'],
    schema: PyonFeatureGridSchema,
    defaultContent: { title: 'Características', subtitle: '', features: [] },
    editorFields: [
      { key: 'kicker', label: 'Kicker', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      {
        key: 'features',
        label: 'Tarjetas',
        type: 'array',
        itemSchema: [
          { key: 'kicker', label: 'Kicker', type: 'text' },
          { key: 'title', label: 'Título', type: 'text' },
          { key: 'description', label: 'Descripción', type: 'textarea' },
          { key: 'price', label: 'Precio', type: 'text' },
          { key: 'image', label: 'Imagen', type: 'image' },
          { key: 'icon', label: 'Icono', type: 'icon' },
          { key: 'href', label: 'Enlace', type: 'url' },
        ],
      },
    ],
  },
  {
    id: 'TimelineSteps',
    label: 'Línea de Tiempo / Pasos',
    category: 'content',
    variants: ['basic', 'pro', 'business'],
    schema: PyonTimelineStepsSchema,
    defaultContent: { badge: 'Metodología', title: 'Cómo trabajamos', steps: [] },
    editorFields: [
      { key: 'badge', label: 'Etiqueta', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      {
        key: 'steps',
        label: 'Pasos',
        type: 'array',
        itemSchema: [
          { key: 'step', label: 'Etiqueta del paso', type: 'text' },
          { key: 'title', label: 'Título', type: 'text' },
          { key: 'description', label: 'Descripción', type: 'textarea' },
          { key: 'icon', label: 'Icono', type: 'icon' },
        ],
      },
    ],
  },
  {
    id: 'BentoReviews',
    label: 'Testimonios / Reseñas',
    category: 'trust',
    variants: ['basic', 'pro', 'business'],
    schema: PyonBentoReviewsSchema,
    defaultContent: { badge: 'Prueba Social', title: 'Lo que opinan nuestros clientes', reviews: [] },
    editorFields: [
      { key: 'badge', label: 'Etiqueta', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      {
        key: 'reviews',
        label: 'Reseñas',
        type: 'array',
        itemSchema: [
          { key: 'author', label: 'Autor', type: 'text' },
          { key: 'role', label: 'Cargo / Empresa', type: 'text' },
          { key: 'quote', label: 'Cita', type: 'textarea' },
          { key: 'source', label: 'Fuente', type: 'text' },
          {
            key: 'sourceType',
            label: 'Tipo de fuente',
            type: 'select',
            options: [
              { value: 'google', label: 'Google' },
              { value: 'whatsapp', label: 'WhatsApp' },
              { value: 'linkedin', label: 'LinkedIn' },
              { value: 'other', label: 'Otro' },
            ],
          },
          { key: 'avatar_url', label: 'Avatar', type: 'image' },
        ],
      },
    ],
  },
  {
    id: 'PricingMatrix',
    label: 'Matriz de Planes y Precios',
    category: 'collections',
    variants: ['basic', 'pro', 'business'],
    schema: PyonPricingMatrixSchema,
    defaultContent: { badge: 'Planes', title: 'Planes transparentes', plans: [] },
    editorFields: [
      { key: 'badge', label: 'Etiqueta', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      {
        key: 'plans',
        label: 'Planes',
        type: 'array',
        itemSchema: [
          { key: 'name', label: 'Nombre', type: 'text' },
          { key: 'price', label: 'Precio mostrado', type: 'text' },
          { key: 'period', label: 'Periodicidad', type: 'text' },
          { key: 'description', label: 'Descripción', type: 'textarea' },
          { key: 'popular', label: 'Destacado', type: 'boolean' },
          { key: 'cta', label: 'Botón CTA', type: 'cta' },
        ],
      },
    ],
  },
  {
    id: 'FaqAccordion',
    label: 'Preguntas Frecuentes',
    category: 'trust',
    variants: ['basic', 'pro', 'business'],
    schema: PyonFaqAccordionSchema,
    defaultContent: { badge: 'FAQ', title: 'Preguntas frecuentes', faqs: [] },
    editorFields: [
      { key: 'badge', label: 'Etiqueta', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      {
        key: 'faqs',
        label: 'Preguntas',
        type: 'array',
        itemSchema: [
          { key: 'question', label: 'Pregunta', type: 'text' },
          { key: 'answer', label: 'Respuesta', type: 'textarea' },
        ],
      },
    ],
  },
  {
    id: 'ContactInfo',
    label: 'Contacto Directo',
    category: 'content',
    variants: ['basic', 'pro', 'business'],
    schema: PyonContactInfoSchema,
    defaultContent: { badge: 'Contacto', title: 'Contáctanos', contacts: [], highlights: [] },
    editorFields: [
      { key: 'badge', label: 'Etiqueta', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      {
        key: 'contacts',
        label: 'Contactos',
        type: 'array',
        itemSchema: [
          { key: 'name', label: 'Nombre', type: 'text' },
          { key: 'initials', label: 'Iniciales', type: 'text' },
          { key: 'role', label: 'Rol', type: 'text' },
          { key: 'bio', label: 'Descripción', type: 'textarea' },
          { key: 'phoneDisplay', label: 'Teléfono', type: 'text' },
          { key: 'email', label: 'Email', type: 'text' },
          { key: 'whatsappUrl', label: 'URL WhatsApp', type: 'url' },
          { key: 'whatsappLabel', label: 'Texto botón WhatsApp', type: 'text' },
        ],
      },
      {
        key: 'highlights',
        label: 'Banner de información',
        type: 'array',
        itemSchema: [
          { key: 'icon', label: 'Icono', type: 'icon' },
          { key: 'title', label: 'Título', type: 'text' },
          { key: 'description', label: 'Descripción', type: 'text' },
        ],
      },
    ],
  },
  {
    id: 'CTASection',
    label: 'Banner CTA',
    category: 'trust',
    variants: ['basic', 'pro', 'business'],
    schema: PyonCTASectionSchema,
    defaultContent: {
      title: '¿Listo para comenzar?',
      subtitle: 'Agenda una conversación con nuestro equipo.',
      primary_cta: { text: 'Contactar', url: '#contacto' },
    },
    editorFields: [
      { key: 'badge', label: 'Etiqueta', type: 'text' },
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      { key: 'primary_cta', label: 'CTA Principal', type: 'cta' },
      { key: 'secondary_cta', label: 'CTA Secundario', type: 'cta' },
    ],
  },
];

export function getPyonBlockDefinition(name: string): PyonBlockDefinition | undefined {
  return PYON_BLOCK_REGISTRY.find((def) => def.id === name);
}

/**
 * Factory OCP: extiende el catálogo base con bloques propios de un sitio sin mutar PYON_BLOCK_REGISTRY.
 */
export function createPyonBlockRegistry(
  extraBlocks: readonly PyonBlockDefinition[] = [],
): readonly PyonBlockDefinition[] {
  const byId = new Map<string, PyonBlockDefinition>();
  for (const def of PYON_BLOCK_REGISTRY) byId.set(def.id, def);
  for (const extra of extraBlocks) byId.set(extra.id, extra);
  return Array.from(byId.values());
}
