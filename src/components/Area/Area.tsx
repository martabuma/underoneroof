import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { DEFAULT_AREA_RADIUS, googleMapsAreaUrl, MY_MAPS_EMBED_URL } from '@/lib/content/map'
import { FEATURES } from '@/lib/featureFlags'
import type { Area as AreaContent } from '@/payload-types'

import { AreaMap } from './AreaMap'
import { OpenInMapsButton } from './OpenInMapsButton'

type AreaProps = { area: AreaContent }

export function Area({ area }: AreaProps) {
  if (!area.heading?.title) return null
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
                    {place.note ? (
                      <span className="text-sm text-ink-muted">{place.note}</span>
                    ) : null}
                  </div>
                  {place.distance ? (
                    <span className="shrink-0 text-sm text-terracotta tabular-nums">
                      {place.distance}
                    </span>
                  ) : null}
                </Reveal>
              ))}
            </ul>
          ) : null}
        </div>
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-photo bg-sand-deep shadow-soft sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[32rem]">
            {FEATURES.areaMap === 'myMaps' ? (
              <>
                <iframe
                  title="Map of the area around the villa"
                  src={MY_MAPS_EMBED_URL}
                  loading="lazy"
                  className="absolute inset-x-0 -top-my-maps-header h-[calc(100%+var(--spacing-my-maps-header))] w-full border-0"
                />
                <a
                  href={googleMapsAreaUrl({ lat: area.mapLatitude, lng: area.mapLongitude })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group absolute top-4 right-4"
                >
                  <OpenInMapsButton className="group-hover:bg-white" />
                </a>
              </>
            ) : (
              <AreaMap
                lat={area.mapLatitude}
                lng={area.mapLongitude}
                radiusMeters={area.mapRadius ?? DEFAULT_AREA_RADIUS}
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
