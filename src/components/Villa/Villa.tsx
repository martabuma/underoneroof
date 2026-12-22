import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { type ContactLinks, roomWhatsappHref } from '@/lib/content/contact'
import { earlyBirdNote, earlyBirdOpen, roomPrice } from '@/lib/content/pricing'
import { ROOM_STATUS } from '@/lib/content/roomStatus'
import type { Room, SiteSetting, Villa as VillaContent } from '@/payload-types'

import { JoinSteps } from './JoinSteps'
import { RoomCard } from './RoomCard'
import { VillaSpaces } from './VillaSpaces'

type VillaProps = {
  villa: VillaContent
  rooms: Room[]
  settings: SiteSetting
  contact: ContactLinks
}

export function Villa({ villa, rooms, settings, contact }: VillaProps) {
  if (!villa.heading?.title) return null
  const earlyBird = earlyBirdOpen(rooms, villa.earlyBirdRooms)
  const note = earlyBird ? earlyBirdNote(villa.earlyBirdNote, villa.earlyBirdRooms) : null
  return (
    <section id="villa" data-field="arena" className="overflow-hidden bg-sand py-section text-sea">
      <div className="container-page">
        <SectionHeading {...villa.heading} />
        <div className="mt-content">
          <VillaSpaces spaces={villa.spaces ?? []} />
        </div>
        {rooms.length > 0 ? (
          <div className="mt-group">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-display-soft text-display-md text-sea">
                {villa.roomsTitle || 'Pick your room'}
              </h3>
              <p className="text-sm text-ink-muted">
                {rooms.filter((room) => ROOM_STATUS[room.status].canBook).length} of {rooms.length}{' '}
                rooms available
              </p>
            </Reveal>
            {note ? (
              <Reveal as="p" className="mt-3 text-body font-semibold text-pretty text-terracotta">
                {note}
              </Reveal>
            ) : null}
            <ul className="mt-content grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {rooms.map((room, index) => (
                <Reveal as="li" key={room.id} delay={(index % 3) * 0.1}>
                  <RoomCard
                    room={room}
                    price={roomPrice(room, earlyBird)}
                    earlyBirdLabel={villa.earlyBirdLabel}
                    currency={settings.currency}
                    priceNote={villa.priceNote}
                    reserveHref={roomWhatsappHref(settings, room.name)}
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        ) : null}
        <JoinSteps
          title={villa.joinTitle || 'How to join'}
          steps={villa.joinSteps ?? []}
          whatsapp={contact.whatsapp}
          ctaLabel="Say hi on WhatsApp"
        />
      </div>
    </section>
  )
}
