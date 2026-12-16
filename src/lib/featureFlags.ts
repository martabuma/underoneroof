export const FEATURES = {
  heroVariant: 'overlay' as 'full' | 'overlay',
  popUpBenefits: false,
  includedCard: true,
  areaMap: 'circle' as 'circle' | 'myMaps',
}

export const HERO_FIELD = FEATURES.heroVariant === 'overlay' ? 'navy' : 'arena'
