import type { Metadata } from 'next'

import type { Article } from '@/payload-types'

import { journalPath } from './journalLinks'
import { asMedia } from './media'
import { SITE_NAME, siteUrl } from './metadata'

export { journalPath, journalName } from './journalLinks'
export const journalTitle = 'The Nomad Journal'
export const journalIntro =
  'Stories, local tips and honest advice about coliving, remote work and life in Da Nang.'

export function articlePath(slug: string) {
  return `${journalPath}/${encodeURIComponent(slug)}`
}

export function journalUrl(slug?: string) {
  return new URL(slug ? articlePath(slug) : journalPath, siteUrl).href
}

export function journalMetadata(article?: Article): Metadata {
  const title = `${article?.title ?? journalTitle} | ${SITE_NAME}`
  const description = article?.summary ?? journalIntro
  const url = journalUrl(article?.slug)
  const cover = asMedia(article?.cover)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: article ? 'article' : 'website',
      images: cover?.url ? [{ url: new URL(cover.url, siteUrl).href, alt: cover.alt }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

function pageDetails(article?: Article) {
  const links = [
    { name: SITE_NAME, item: siteUrl },
    { name: journalTitle, item: journalUrl() },
    ...(article ? [{ name: article.title, item: journalUrl(article.slug) }] : []),
  ]
  return {
    '@type': article ? 'WebPage' : 'CollectionPage',
    name: article?.title ?? journalTitle,
    url: journalUrl(article?.slug),
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: siteUrl },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: links.map((link, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        ...link,
      })),
    },
  }
}

const publisher = { '@type': 'Organization', name: SITE_NAME, url: siteUrl }

export function journalJsonLd(articles: Pick<Article, 'title' | 'slug' | 'updatedAt'>[]) {
  const updates = articles.map(({ updatedAt }) => Date.parse(updatedAt)).filter(Number.isFinite)
  return JSON.stringify({
    '@context': 'https://schema.org',
    ...pageDetails(),
    publisher,
    description: journalIntro,
    dateModified: updates.length ? new Date(Math.max(...updates)).toISOString() : undefined,
    hasPart: articles.map(({ title, slug }) => ({
      '@type': 'Article',
      headline: title,
      url: journalUrl(slug),
    })),
  }).replace(/</g, '\\u003c')
}

export function articleJsonLd(article: Article) {
  const cover = asMedia(article.cover)
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    mainEntityOfPage: pageDetails(article),
    author: { '@type': 'Person', name: article.author },
    publisher,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    image: cover?.url ? new URL(cover.url, siteUrl).href : undefined,
    inLanguage: 'en',
  }).replace(/</g, '\\u003c')
}

export function journalSitemap(articles: Pick<Article, 'slug' | 'updatedAt'>[]) {
  return [
    { url: siteUrl },
    ...(articles.length ? [{ url: journalUrl() }] : []),
    ...articles.map(({ slug, updatedAt }) => ({ url: journalUrl(slug), lastModified: updatedAt })),
  ]
}
