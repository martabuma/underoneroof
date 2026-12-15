import type { Metadata } from 'next'

import type { Hero, SiteSetting } from '@/payload-types'

import { asMedia } from './media'

const FALLBACK_TITLE = 'Under One Roof · Coliving pop-up in Da Nang'
const FALLBACK_DESCRIPTION = 'One month, seven people, one villa in Da Nang. A boutique coliving pop-up for digital nomads.'

export function siteMetadata(settings: SiteSetting, hero: Hero): Metadata {
  const title = settings.seo?.title || FALLBACK_TITLE
  const description = settings.seo?.description || hero.subtitle || FALLBACK_DESCRIPTION
  const image = asMedia(settings.seo?.image) ?? asMedia(hero.poster)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3240'
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: image?.url ? [{ url: image.url, alt: image.alt }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}
