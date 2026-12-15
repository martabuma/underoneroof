import { ContactActions } from '@/components/Contact/ContactActions'
import { Emphasized } from '@/components/ui/Emphasized'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { MediaImage } from '@/components/ui/MediaImage'
import { Reveal } from '@/components/ui/Reveal'
import type { ContactLinks } from '@/lib/content/contact'
import { asMedia } from '@/lib/content/media'
import type { Closing as ClosingContent } from '@/payload-types'

type ClosingProps = { closing: ClosingContent; contact: ContactLinks }

export function Closing({ closing, contact }: ClosingProps) {
  if (!closing.heading?.title) return null
  const photo = asMedia(closing.photo)
  return (
    <section id="contact" data-field="arena" className="bg-sand px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-terracotta text-sand">
        {photo ? (
          <div className="absolute inset-0 -z-10">
            <MediaImage media={photo} sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-terracotta-deep/95 via-terracotta/80 to-terracotta/55" />
          </div>
        ) : null}
        <div className="container-page flex min-h-[70svh] flex-col items-center justify-center gap-8 py-28 text-center">
          <Reveal className="flex flex-col items-center gap-6">
            {closing.heading.eyebrow ? (
              <Eyebrow className="justify-center text-gold-soft">{closing.heading.eyebrow}</Eyebrow>
            ) : null}
            <h2 className="font-display-soft max-w-4xl text-display-xl text-balance">
              <Emphasized text={closing.heading.title} emphasisClassName="text-gold-soft" />
            </h2>
            {closing.heading.lead ? (
              <p className="max-w-xl text-lead font-semibold text-pretty text-sand">{closing.heading.lead}</p>
            ) : null}
            {closing.heading.intro ? (
              <p className="max-w-xl text-lead text-pretty text-sand/85">{closing.heading.intro}</p>
            ) : null}
          </Reveal>
          <Reveal delay={0.2}>
            <ContactActions contact={contact} tone="light" className="justify-center" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
