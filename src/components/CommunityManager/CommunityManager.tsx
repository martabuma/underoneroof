import { WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Emphasized } from '@/components/ui/Emphasized'
import { MediaImage } from '@/components/ui/MediaImage'
import { Paragraphs } from '@/components/ui/Paragraphs'
import { Reveal } from '@/components/ui/Reveal'
import type { ContactLinks } from '@/lib/content/contact'
import { asMedia } from '@/lib/content/media'
import type { CommunityManager as CommunityManagerContent } from '@/payload-types'

type CommunityManagerProps = { manager: CommunityManagerContent; contact: ContactLinks }

export function CommunityManager({ manager, contact }: CommunityManagerProps) {
  const photo = asMedia(manager.photo)
  if (!manager.name || !photo) return null
  return (
    <section id="community" data-field="arena" className="bg-sand py-section text-sea">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-arch shadow-lift lg:max-w-none">
            <MediaImage media={photo} sizes="(min-width: 1024px) 38vw, 90vw" />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-6 -left-2 -z-10 hidden size-40 rounded-full border border-gold/50 sm:block lg:-left-8"
          />
        </Reveal>
        <div className="flex flex-col gap-7 lg:col-span-7 lg:pl-6">
          <Reveal className="flex flex-col gap-6">
            {manager.heading?.eyebrow ? <Eyebrow>{manager.heading.eyebrow}</Eyebrow> : null}
            {manager.heading?.title ? (
              <h2 className="font-display-soft text-display-lg text-balance text-sea">
                <Emphasized text={manager.heading.title} emphasisClassName="text-terracotta" />
              </h2>
            ) : null}
            {manager.heading?.lead ? <p className="text-lead font-semibold text-pretty text-sea">{manager.heading.lead}</p> : null}
          </Reveal>
          <Reveal delay={0.1} className="flex items-baseline gap-4">
            <span className="font-display-soft text-display-md text-terracotta">{manager.name}</span>
            {manager.role ? <span className="text-sm tracking-wide text-ink-muted uppercase">{manager.role}</span> : null}
          </Reveal>
          <Reveal delay={0.2}>
            <Paragraphs text={manager.bio} className="max-w-2xl" paragraphClassName="text-lead text-ink-muted" />
          </Reveal>
          {manager.signOff ? (
            <Reveal delay={0.3}>
              <p className="font-display-soft max-w-xl border-l-2 border-gold pl-6 text-display-sm text-sea italic">
                {manager.signOff}
              </p>
            </Reveal>
          ) : null}
          {contact.whatsapp ? (
            <Reveal delay={0.4}>
              <Button asChild size="lg">
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon className="size-5" />
                  {manager.cta || 'Say hi on WhatsApp'}
                </a>
              </Button>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  )
}
