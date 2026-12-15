import { ArrowUpRight, MapPin } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { mapEmbedUrl, mapLinkUrl } from '@/lib/content/map'
import type { Area as AreaContent } from '@/payload-types'

type AreaProps = { area: AreaContent }

export function Area({ area }: AreaProps) {
  if (!area.heading?.title || !area.mapQuery) return null
  const places = area.places ?? []
  return (
    <section id="area" data-field="arena" className="bg-sand py-section text-sea">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading {...area.heading} />
          {places.length > 0 ? (
            <ul className="flex flex-col">
              {places.map((place, index) => (
                <Reveal
                  as="li"
                  key={place.id ?? index}
                  delay={index * 0.06}
                  className="flex items-baseline justify-between gap-6 border-b border-sea/10 py-4 last:border-b-0"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-lg font-medium text-sea">{place.name}</span>
                    {place.note ? <span className="text-sm text-ink-muted">{place.note}</span> : null}
                  </div>
                  {place.distance ? (
                    <span className="shrink-0 text-sm text-terracotta tabular-nums">{place.distance}</span>
                  ) : null}
                </Reveal>
              ))}
            </ul>
          ) : null}
        </div>
        <Reveal delay={0.15} className="flex flex-col gap-4 lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-photo bg-sand-deep shadow-soft sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[32rem]">
            <iframe
              title="Map of the area"
              src={mapEmbedUrl(area.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 [filter:sepia(0.18)_saturate(0.85)]"
            />
          </div>
          <Button asChild variant="link" className="self-start">
            <a href={mapLinkUrl(area.mapQuery)} target="_blank" rel="noopener noreferrer">
              <MapPin className="text-terracotta" />
              Open in Google Maps
              <ArrowUpRight className="opacity-60" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
