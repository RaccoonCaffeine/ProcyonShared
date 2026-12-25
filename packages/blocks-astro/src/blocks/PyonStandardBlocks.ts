import PyonHeroShowcase from './01-heros/PyonHeroShowcase.astro';
import PyonHeroWithStats from './01-heros/PyonHeroWithStats.astro';
import PyonContactInfo from './02-content/PyonContactInfo.astro';
import PyonContentBento from './02-content/PyonContentBento.astro';
import PyonCoverageTimeline from './02-content/PyonCoverageTimeline.astro';
import PyonEngineeringMetrics from './02-content/PyonEngineeringMetrics.astro';
import PyonFeatureGrid from './02-content/PyonFeatureGrid.astro';
import PyonProcessSteps from './02-content/PyonProcessSteps.astro';
import PyonTimelineSteps from './02-content/PyonTimelineSteps.astro';
import PyonBeforeAfterGallery from './03-collections/PyonBeforeAfterGallery.astro';
import PyonPricingMatrix from './03-collections/PyonPricingMatrix.astro';
import PyonBentoReviews from './04-trust/PyonBentoReviews.astro';
import PyonCTASection from './04-trust/PyonCTASection.astro';
import PyonFaqAccordion from './04-trust/PyonFaqAccordion.astro';
import PyonFaqWithCta from './04-trust/PyonFaqWithCta.astro';
import PyonInfiniteTicker from './04-trust/PyonInfiniteTicker.astro';
import PyonCatalogQuoter from './05-interactive/PyonCatalogQuoter.astro';

export type PyonAstroBlockComponent = (_props: Record<string, unknown>) => unknown;

/**
 * Mapa central de bloques estándar Pyon* consumido por PyonBlockRenderer.
 * Separado del renderer (SRP/OCP) para facilitar extensión y composición.
 */
export const PYON_STANDARD_BLOCKS: Record<string, PyonAstroBlockComponent> = {
  HeroWithStats: PyonHeroWithStats,
  HeroShowcase: PyonHeroShowcase,
  ProcyonHeroShowcase: PyonHeroShowcase,
  InfiniteTicker: PyonInfiniteTicker,
  ContentBento: PyonContentBento,
  FeatureGrid: PyonFeatureGrid,
  EngineeringMetrics: PyonEngineeringMetrics,
  ProcyonEngineeringMetrics: PyonEngineeringMetrics,
  ProcessSteps: PyonProcessSteps,
  ProcyonProcessSteps: PyonProcessSteps,
  CoverageTimeline: PyonCoverageTimeline,
  TimelineSteps: PyonTimelineSteps,
  BeforeAfterGallery: PyonBeforeAfterGallery,
  PricingMatrix: PyonPricingMatrix,
  BentoReviews: PyonBentoReviews,
  FaqAccordion: PyonFaqAccordion,
  FaqWithCta: PyonFaqWithCta,
  ProcyonFaqSection: PyonFaqWithCta,
  ContactInfo: PyonContactInfo,
  CTASection: PyonCTASection,
  CatalogQuoter: PyonCatalogQuoter,
  PyonCatalogQuoter,
};
