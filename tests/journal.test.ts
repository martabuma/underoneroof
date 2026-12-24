import assert from 'node:assert/strict'
import test from 'node:test'

import { navigation } from '../src/components/SiteHeader/navLinks'
import {
  articleJsonLd,
  journalJsonLd,
  journalMetadata,
  journalSitemap,
  journalUrl,
} from '../src/lib/content/journal'
import { siteUrl } from '../src/lib/content/metadata'
import type { Article } from '../src/payload-types'

const article: Article = {
  id: 1,
  title: 'Da Nang </script>',
  slug: 'da-nang',
  summary: 'A guide',
  cover: 1,
  author: 'Marta',
  createdAt: '2026-12-20',
  updatedAt: '2026-12-23',
  publishedAt: '2026-12-21',
  body: {
    root: { type: 'root', version: 1, direction: null, format: '', indent: 0, children: [] },
  },
}

test('the menu and sitemap expose the journal with its first published article', () => {
  assert.ok(!navigation(false).some((link) => link.href === '/journal'))
  assert.equal(navigation(true).filter((link) => link.href === '/journal').length, 1)
  assert.deepEqual(journalSitemap([article]), [
    { url: siteUrl },
    { url: journalUrl() },
    { url: journalUrl(article.slug), lastModified: article.updatedAt },
  ])
})

test('article data preserves dates and text and uses the same URL as the share preview', () => {
  const metadata = journalMetadata(article)
  const json = articleJsonLd(article)
  assert.ok(!json.includes('<'))
  const data = JSON.parse(json)
  assert.equal(data.headline, article.title)
  assert.equal(data.author.name, article.author)
  assert.equal(data.datePublished, article.publishedAt)
  assert.equal(data.dateModified, article.updatedAt)
  assert.equal(data.mainEntityOfPage.url, metadata.alternates?.canonical)
  assert.equal(data.mainEntityOfPage.url, metadata.openGraph?.url)
  assert.equal(data.image, undefined)
})

test('journal links return to the landing sections without changing home navigation', () => {
  assert.ok(navigation(false, false).every((link) => link.href.startsWith('/#')))
  const links = navigation(true, false)
  assert.deepEqual(
    links.map((link) => link.href),
    ['/#villa', '/#week', '/#community', '/#da-nang', '/#faq', '/journal'],
  )
  assert.equal(navigation(true)[0].href, '#villa')
})

test('the public journal lists canonical articles, escapes text and uses the latest edit', () => {
  const json = journalJsonLd([article, { ...article, slug: 'second', updatedAt: '2026-12-24' }])
  assert.ok(!json.includes('<'))
  const page = JSON.parse(json)
  assert.equal(page.hasPart[0].url, journalUrl(article.slug))
  assert.equal(page.dateModified, '2026-12-24T00:00:00.000Z')
  assert.equal(page.isPartOf.url, siteUrl)
  assert.deepEqual(
    JSON.parse(articleJsonLd(article)).mainEntityOfPage.breadcrumb.itemListElement.map(
      (link: { item: string }) => link.item,
    ),
    [siteUrl, journalUrl(), journalUrl(article.slug)],
  )
})
