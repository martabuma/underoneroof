import { Bath, BedDouble, Maximize2, User } from 'lucide-react'

import { WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/content/format'
import { guestIconCount, guestsLabel } from '@/lib/content/guests'
import { EARLY_BIRD_LABEL, PRICE_BASIS, type RoomPrice } from '@/lib/content/pricing'
import { asMediaList } from '@/lib/content/media'
import { ROOM_STATUS } from '@/lib/content/roomStatus'
import { cn } from '@/lib/utils'
import type { Room } from '@/payload-types'

import { RoomGallery } from './RoomGallery'

const badgeStyles = {
  available: 'bg-sand/90 text-sea backdrop-blur-md',
  reserved: 'bg-sea text-white',
  one_bed_left: 'bg-sun text-sea',
} satisfies Record<Room['status'], string>

type RoomCardProps = {
  room: Room
  price: RoomPrice | null
  earlyBirdLabel?: string | null
  currency: string
  priceNote?: string | null
  reserveHref: string | null
}

export function RoomCard({
  room,
  price,
  earlyBirdLabel,
  currency,
  priceNote,
  reserveHref,
}: RoomCardProps) {
  const photos = asMediaList(room.photos)
  const status = ROOM_STATUS[room.status]
  const details = [
    room.guests
      ? { icon: User, label: guestsLabel(room.guests), icons: guestIconCount(room.guests) }
      : null,
    room.bed ? { icon: BedDouble, label: room.bed, icons: 1 } : null,
    room.bathroom ? { icon: Bath, label: room.bathroom, icons: 1 } : null,
    room.sizeSqm ? { icon: Maximize2, label: `${room.sizeSqm} m²`, icons: 1 } : null,
  ].filter((detail) => detail !== null)
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card bg-white/70 shadow-soft ring-1 ring-sea/5">
      <div className="relative">
        {photos.length > 0 ? (
          <RoomGallery photos={photos} roomName={room.name} />
        ) : (
          <div className="aspect-[4/3] bg-sand-deep" />
        )}
        <span
          className={cn(
            'pointer-events-none absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase',
            badgeStyles[room.status],
          )}
        >
          {status.label}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-display-soft text-display-sm text-sea">{room.name}</h3>
          {room.tagline ? <p className="text-[0.9375rem] text-ink-muted">{room.tagline}</p> : null}
        </div>
        {details.length > 0 ? (
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted">
            {details.map((detail) => (
              <li key={detail.label} className="flex items-center gap-2">
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: detail.icons }, (_, icon) => (
                    <detail.icon
                      key={icon}
                      className="-mr-1 size-4 text-gold last:mr-0"
                      strokeWidth={1.6}
                    />
                  ))}
                </span>
                {detail.label}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-sea/10 pt-5">
          <div className="flex flex-col">
            {price ? (
              <>
                {price.regular !== null ? (
                  <span className="mb-1.5 flex items-center gap-2 text-sm">
                    <s className="text-ink-faint">{formatPrice(price.regular, currency)}</s>
                    <span className="font-semibold text-terracotta">
                      {earlyBirdLabel || EARLY_BIRD_LABEL}
                    </span>
                  </span>
                ) : null}
                <span className="font-display-soft text-[1.75rem] leading-none text-sea">
                  {formatPrice(price.amount, currency)}
                </span>
                <span className="mt-1.5 text-xs text-ink-faint">{PRICE_BASIS}</span>
                {priceNote ? (
                  <span className="mt-0.5 text-xs text-ink-faint">{priceNote}</span>
                ) : null}
              </>
            ) : (
              <span className="font-display-soft text-xl text-sea">Ask for the price</span>
            )}
          </div>
          {!status.canBook ? (
            <Button size="sm" variant="outline" disabled>
              {status.label}
            </Button>
          ) : reserveHref ? (
            <Button asChild size="sm">
              <a href={reserveHref} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon className="size-4" />
                Reserve
              </a>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  )
}
