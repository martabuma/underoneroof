import { MediaImage } from '@/components/ui/MediaImage'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { asMedia } from '@/lib/content/media'
import type { WhyDaNang as WhyDaNangContent } from '@/payload-types'

type WhyDaNangProps = { content: WhyDaNangContent }

export function WhyDaNang({ content }: WhyDaNangProps) {
  const reasons = content.reasons ?? []
  if (!content.heading?.title || reasons.length === 0) return null
  return (
    <section id="da-nang" data-field="navy" className="relative overflow-hidden bg-sea py-section text-sand">
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-40 size-[40rem] rounded-full bg-gold/15 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading tone="light" {...content.heading} />
        <ol className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const photo = asMedia(reason.photo)
            return (
              <Reveal as="li" key={reason.id ?? index} delay={(index % 3) * 0.12} className="flex flex-col gap-5">
                {photo ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-photo">
                    <MediaImage media={photo} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
                  </div>
                ) : null}
                <div className="flex gap-5 border-t border-sand/15 pt-6">
                  <span className="font-display-soft text-lg text-gold tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display-soft text-display-sm">{reason.title}</h3>
                    {reason.text ? <p className="leading-relaxed text-pretty text-sand/70">{reason.text}</p> : null}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
