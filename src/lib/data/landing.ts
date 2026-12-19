import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { resolveHeroVideos } from '@/lib/heroVideos/videos'

async function loadLanding() {
  const payload = await getPayload({ config })
  const global = <T extends Parameters<typeof payload.findGlobal>[0]['slug']>(slug: T) =>
    payload.findGlobal({ slug, depth: 1 })

  const [hero, about, included, villa, week, communityManager, whyDaNang, area, closing, settings, rooms, faqs] =
    await Promise.all([
      global('hero'),
      global('about'),
      global('included'),
      global('villa'),
      global('week'),
      global('community-manager'),
      global('why-da-nang'),
      global('area'),
      global('closing'),
      global('site-settings'),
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
