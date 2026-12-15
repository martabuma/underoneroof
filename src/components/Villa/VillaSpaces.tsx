import { MediaImage } from '@/components/ui/MediaImage'
import { Rail, RailItem } from '@/components/ui/Rail'
import { asMedia } from '@/lib/content/media'
import type { Villa } from '@/payload-types'

type VillaSpacesProps = { spaces: NonNullable<Villa['spaces']> }

export function VillaSpaces({ spaces }: VillaSpacesProps) {
  const items = spaces
    .map((space) => ({ id: space.id, title: space.title, photo: asMedia(space.photo) }))
    .filter((space) => space.photo !== null)
  if (items.length === 0) return null
  return (
    <Rail label="Shared spaces">
      {items.map((space, index) => (
        <RailItem key={space.id ?? index} className="w-[78vw] sm:w-[46vw] lg:w-[31vw]">
          <figure className="group flex flex-col gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-photo shadow-soft">
              {space.photo ? (
                <MediaImage
                  media={space.photo}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 78vw"
                  className="transition-transform duration-[1600ms] ease-soft group-hover:scale-[1.04]"
                />
              ) : null}
            </div>
            <figcaption className="flex items-baseline gap-3">
              <span className="text-xs text-gold tabular-nums">{String(index + 1).padStart(2, '0')}</span>
              <span className="font-display-soft text-xl text-sea">{space.title}</span>
            </figcaption>
          </figure>
        </RailItem>
      ))}
    </Rail>
  )
}
