import assert from 'node:assert/strict'
import test from 'node:test'

import robots from '../src/app/robots'
import sitemap from '../src/app/sitemap'
import { landingJsonLd, siteMetadata, siteUrl } from '../src/lib/content/metadata'

const settings = { id: 1, currency: 'USD' as const, seo: { title: 'Villa', description: 'Coliving in Da Nang' } }
const hero = { id: 1, title: 'Welcome', poster: 1, video: null, videoPortrait: null, subtitle: 'One month' }
const faq = { id: 1, createdAt: '', updatedAt: '', question: 'When?', answer: 'February </script> & March' }

test('only the canonical landing page appears in the advertised sitemap', () => {
  const metadata = siteMetadata(settings, hero)
  assert.equal(metadata.alternates?.canonical, siteUrl)
  assert.equal(metadata.openGraph?.url, siteUrl)
  assert.equal(robots().sitemap, new URL('sitemap.xml', siteUrl).href)
  assert.deepEqual(sitemap(), [{ url: siteUrl }])
})

test('structured answers preserve CMS text without closing the script', () => {
  const json = landingJsonLd({ settings, hero, faqs: [faq, { ...faq, answer: ' ' }] })
  assert.ok(!json.includes('<'))
  const page = JSON.parse(json)
  assert.equal(page.name, settings.seo.title)
  assert.equal(page.mainEntity.description, settings.seo.description)
  assert.equal(page.mainEntity.image, undefined)
  assert.equal(page.hasPart.mainEntity.length, 1)
  assert.equal(page.hasPart.mainEntity[0].acceptedAnswer.text, faq.answer)
})

test('no FAQ section or SEO overrides', () => {
  const page = JSON.parse(landingJsonLd({ settings: { ...settings, seo: undefined }, hero, faqs: [] }))
  assert.equal(page.hasPart, undefined)
  assert.equal(page.description, hero.subtitle)
})
