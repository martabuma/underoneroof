import type { Landing } from '@/lib/data/landing'
import type { Room } from '@/payload-types'

import { formatPrice } from './format'
import { pageDetails, SITE_NAME, siteUrl } from './metadata'
import { earlyBirdOpen, PRICE_BASIS, roomPrice } from './pricing'
import { ROOM_STATUS } from './roomStatus'

type SummaryData = Pick<Landing, 'settings' | 'hero' | 'faqs'> & {
  rooms: Pick<Room, 'status' | 'price' | 'earlyBirdPrice'>[]
  villa: Pick<Landing['villa'], 'earlyBirdRooms'>
}

export function landingSummary({ settings, hero, rooms, villa, faqs }: SummaryData) {
  const earlyBird = earlyBirdOpen(rooms, villa.earlyBirdRooms)
  const available = rooms.filter((room) => ROOM_STATUS[room.status].canBook)
  const rates = available.flatMap((room) => roomPrice(room, earlyBird)?.amount ?? [])
  const pricing = rates.length
    ? `From ${formatPrice(Math.min(...rates), settings.currency)} ${PRICE_BASIS}.`
    : available.length ? 'Ask for prices.' : 'Contact the host for availability.'
  return [
    `# ${SITE_NAME}`,
    '',
    `> ${pageDetails(settings, hero).description}`,
    '',
    `- [Coliving in Da Nang for remote workers and digital nomads](${siteUrl})`,
    `- [Villa, rooms and prices](${siteUrl}#villa): ${pricing}`,
    ...(faqs.length ? [`- [Frequently asked questions](${siteUrl}#faq)`] : []),
    `- [Contact the host](${siteUrl}#contact)`,
    '',
  ].join('\n')
}
