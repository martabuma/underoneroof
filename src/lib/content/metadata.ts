import type { Metadata } from 'next'

import type { Landing } from '@/lib/data/landing'
import type { Hero, SiteSetting } from '@/payload-types'

import { asMedia } from './media'

export const siteUrl = new URL('/', process.env.NEXT_PUBLIC_SITE_URL || 'https://www.under1roofcoliving.com').href
const SITE_NAME = 'Under One Roof'
const FALLBACK_TITLE = 'Under One Roof · Coliving pop-up in Da Nang'
const FALLBACK_DESCRIPTION = 'One month, seven people, one villa in Da Nang. A boutique coliving pop-up for digital nomads.'

function pageDetails(settings: SiteSetting, hero: Hero) {
  const title = settings.seo?.title || FALLBACK_TITLE
  const description = settings.seo?.description || hero.subtitle || FALLBACK_DESCRIPTION
  const image = asMedia(settings.seo?.image) ?? asMedia(hero.poster)
  return { title, description, image }
}

export function siteMetadata(settings: SiteSetting, hero: Hero): Metadata {
  const { title, description, image } = pageDetails(settings, hero)
  return {
    alternates: { canonical: siteUrl },
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: {
      url: siteUrl,
      siteName: SITE_NAME,
      title,
      description,
      type: 'website',
      images: image?.url ? [{ url: image.url, alt: image.alt }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export function landingJsonLd({ settings, hero, faqs }: Pick<Landing, 'settings' | 'hero' | 'faqs'>) {
  const { title, description, image } = pageDetails(settings, hero)
  const questions = faqs
    .filter(({ question, answer }) => question.trim() && answer.trim())
    .map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    }))

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: siteUrl,
    name: title,
    description,
    inLanguage: 'en',
    mainEntity: {
      '@type': 'LodgingBusiness',
      name: SITE_NAME,
      url: siteUrl,
      description,
      image: image?.url ? new URL(image.url, siteUrl).href : undefined,
      address: { '@type': 'PostalAddress', addressLocality: 'Da Nang', addressCountry: 'VN' },
    },
    hasPart: questions.length
      ? { '@type': 'FAQPage', url: siteUrl + '#faq', mainEntity: questions }
      : undefined,
  }).replace(/</g, '\\u003c')
}
