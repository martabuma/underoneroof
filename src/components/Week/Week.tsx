import { CaptionedPhoto } from '@/components/ui/CaptionedPhoto'
import { PhotoViewer } from '@/components/ui/PhotoViewer'
import { Reveal } from '@/components/ui/Reveal'
import { RiseWords } from '@/components/ui/RiseWords'
import { asMedia } from '@/lib/content/media'
import { placeWeekEvents, weekEventLabel, weekRowCount } from '@/lib/content/week'
import type { Week as WeekContent } from '@/payload-types'

import { WeekCalendar } from './WeekCalendar'

type WeekProps = { week: WeekContent }

export function Week({ week }: WeekProps) {
  const events = week.events ?? []
  if (!week.heading?.title || events.length === 0) return null
  const placements = placeWeekEvents(events)
  const calendar = events.map((event, index) => ({
    id: event.id ?? String(index),
    title: event.title,
    text: event.text ?? null,
    tone: event.tone,
    label: weekEventLabel(event),
    placement: placements[index],
  }))
  const photos = (week.photos ?? []).flatMap((entry) => {
    const media = asMedia(entry.photo)
    return media
      ? [{ id: entry.id ?? media.id, media, time: entry.time, caption: entry.caption }]
      : []
  })
  return (
    <section id="week" data-field="blush" className="py-section text-on-field">
      <div className="container-page">
        <div className="mb-content flex max-w-4xl flex-col gap-heading">
          <h2 className="font-display text-title font-bold">
            <RiseWords text={week.heading.title} stagger={0.05} duration={0.6} />
          </h2>
          {week.heading.lead ? (
            <p className="text-lg font-bold text-pretty">{week.heading.lead}</p>
          ) : null}
          {week.heading.intro ? (
            <p className="max-w-[60ch] text-body text-pretty">{week.heading.intro}</p>
          ) : null}
        </div>
        <WeekCalendar events={calendar} rows={weekRowCount(placements)} />
        {week.afterTitle ? (
          <div className="mt-group flex flex-col gap-1">
            <p className="font-display text-lead-serif font-bold text-field-accent">
              {week.afterTitle}
            </p>
            {week.afterText ? (
              <p className="max-w-[48ch] text-body text-pretty text-field-muted">
                {week.afterText}
              </p>
            ) : null}
          </div>
        ) : null}
        {photos.length > 0 ? (
          <PhotoViewer
            photos={photos.map((photo) => photo.media)}
            captions={photos.map((photo) => photo.caption)}
            label="A week at Under One Roof"
          >
            <Reveal className="mt-content grid gap-6 sm:grid-cols-3">
              {photos.map((photo, index) => (
                <CaptionedPhoto
                  key={photo.id}
                  media={photo.media}
                  time={photo.time}
                  caption={photo.caption}
                  sizes="(min-width: 640px) 30vw, 90vw"
                  className="aspect-[4/5]"
                  viewerIndex={index}
                />
              ))}
            </Reveal>
          </PhotoViewer>
        ) : null}
      </div>
    </section>
  )
}
