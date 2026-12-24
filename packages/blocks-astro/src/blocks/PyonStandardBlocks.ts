import PyonHeroWithStats from './01-heros/PyonHeroWithStats.astro';
import PyonContactInfo from './02-content/PyonContactInfo.astro';
import PyonContentBento from './02-content/PyonContentBento.astro';
import PyonFeatureGrid from './02-content/PyonFeatureGrid.astro';
import PyonTimelineSteps from './02-content/PyonTimelineSteps.astro';
import PyonPricingMatrix from './03-collections/PyonPricingMatrix.astro';
import PyonBentoReviews from './04-trust/PyonBentoReviews.astro';
import PyonCTASection from './04-trust/PyonCTASection.astro';
import PyonFaqAccordion from './04-trust/PyonFaqAccordion.astro';
import PyonInfiniteTicker from './04-trust/PyonInfiniteTicker.astro';

export type PyonAstroBlockComponent = (_props: Record<string, unknown>) => unknown;

/**
 * Mapa central de bloques estándar Pyon* consumido por PyonBlockRenderer.
 * Separado del renderer (SRP/OCP) para facilitar extensión y composición.
 */
export const PYON_STANDARD_BLOCKS: Record<string, PyonAstroBlockComponent> = {
  HeroWithStats: PyonHeroWithStats,
  InfiniteTicker: PyonInfiniteTicker,
  ContentBento: PyonContentBento,
  FeatureGrid: PyonFeatureGrid,
  TimelineSteps: PyonTimelineSteps,
  BentoReviews: PyonBentoReviews,
  PricingMatrix: PyonPricingMatrix,
  FaqAccordion: PyonFaqAccordion,
  ContactInfo: PyonContactInfo,
  CTASection: PyonCTASection,
};
