import assert from 'node:assert/strict'
import test from 'node:test'

import robots from '../src/app/robots'
import { journalSitemap } from '../src/lib/content/journal'
import { landingJsonLd, siteMetadata, siteUrl } from '../src/lib/content/metadata'
import { landingSummary } from '../src/lib/content/summary'

const settings = { id: 1, currency: 'USD' as const, seo: { title: 'Villa', description: 'Coliving in Da Nang' } }
const hero = { id: 1, title: 'Welcome', poster: 1, video: null, videoPortrait: null, subtitle: 'One month' }
const faq = { id: 1, createdAt: '', updatedAt: '', question: 'When?', answer: 'February </script> & March' }

test('with no articles only the canonical landing page appears in the advertised sitemap', () => {
  const metadata = siteMetadata(settings, hero)
  assert.equal(metadata.alternates?.canonical, siteUrl)
  assert.equal(metadata.openGraph?.url, siteUrl)
  assert.equal(robots().sitemap, new URL('sitemap.xml', siteUrl).href)
  assert.deepEqual(journalSitemap([]), [{ url: siteUrl }])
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

test('the site uses the latest valid public update', () => {
  const page = JSON.parse(landingJsonLd({
    settings: { ...settings, updatedAt: '2026-12-01' },
    hero,
    faqs: [{ ...faq, updatedAt: '2026-12-22' }],
  }))
  assert.equal(page.dateModified, '2026-12-22T00:00:00.000Z')
  assert.equal(page.isPartOf.url, siteUrl)
})

test('summary uses only bookable prices and respects the early bird threshold', () => {
  const booked = { status: 'reserved' as const, price: 100 }
  const shared = { status: 'one_bed_left' as const, price: 500, earlyBirdPrice: 420 }
  const data = { settings, hero, faqs: [], rooms: [booked, shared], villa: { earlyBirdRooms: 3 } }
  assert.match(landingSummary(data), /From \$420/)
  assert.match(landingSummary({ ...data, villa: { earlyBirdRooms: 2 } }), /From \$500/)
  assert.doesNotMatch(landingSummary({ ...data, rooms: [booked] }), /\$|#faq/)
  assert.match(landingSummary({ ...data, rooms: [{ status: 'available' }] }), /Ask for prices/)
})
