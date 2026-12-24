import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { resolveHeroVideos } from '@/lib/heroVideos/videos'

export const getSiteContent = cache(async () => {
  const payload = await getPayload({ config })
  const [settings, hero, communityManager] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.findGlobal({ slug: 'hero', depth: 1 }),
    payload.findGlobal({ slug: 'community-manager', depth: 1 }),
  ])
  return { settings, hero, communityManager }
})

async function loadLanding() {
  const payload = await getPayload({ config })
  const global = <T extends Parameters<typeof payload.findGlobal>[0]['slug']>(slug: T) =>
    payload.findGlobal({ slug, depth: 1 })

  const [{ hero, settings, communityManager }, about, included, villa, week, whyDaNang, area, closing, rooms, faqs] =
    await Promise.all([
      getSiteContent(),
      global('about'),
      global('included'),
      global('villa'),
      global('week'),
      global('why-da-nang'),
      global('area'),
      global('closing'),
      payload.find({ collection: 'rooms', depth: 1, limit: 50, sort: '_order' }),
      payload.find({ collection: 'faqs', depth: 0, limit: 100, sort: '_order' }),
    ])

  return {
    hero: (await resolveHeroVideos(hero)).hero,
    about,
    included,
    villa,
    week,
    communityManager,
    whyDaNang,
    area,
    closing,
    settings,
    rooms: rooms.docs,
    faqs: faqs.docs,
  }
}

export type Landing = Awaited<ReturnType<typeof getLanding>>

export const getLanding = cache(loadLanding)
