import { WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import { RoundPhoto } from '@/components/ui/RoundPhoto'
import { RevealOnLoad } from '@/components/ui/RevealOnLoad'
import { RiseWordsOnLoad } from '@/components/ui/RiseWordsOnLoad'
import type { ContactLinks } from '@/lib/content/contact'
import { cn } from '@/lib/utils'
import type { Hero as HeroContent, Media } from '@/payload-types'

type HeroCopyProps = {
  hero: HeroContent
  title: string
  secondLineDelay: number
  stagger: number
  hostName: string | null | undefined
  hostPhoto: Media | null
  contact: ContactLinks
  facts: string[]
  onMedia?: boolean
}

export function HeroCopy({
  hero,
  title,
  secondLineDelay,
  stagger,
  hostName,
  hostPhoto,
  contact,
  facts,
  onMedia = false,
}: HeroCopyProps) {
  const media = onMedia && 'text-on-media'
  return (
    <>
      <h1 className={cn('font-display text-hero font-extrabold', media)}>
        <RiseWordsOnLoad text={title} className="text-field-accent" stagger={stagger} />
        {hero.titleSecondLine ? (
          <RiseWordsOnLoad text={hero.titleSecondLine} delay={secondLineDelay} stagger={stagger} />
        ) : null}
      </h1>
      <div className="mt-10 flex flex-col gap-10 pb-14 md:pb-20">
        <RevealOnLoad delay={0.5} className="flex max-w-xl flex-col gap-8">
          {hero.subtitle ? (
            <p className={cn('max-w-[40ch] font-display text-lead-serif text-pretty', media)}>
              {hero.subtitle}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button asChild size="lg" variant="cta">
              <a
                href={contact.whatsapp ?? '#villa'}
                {...(contact.whatsapp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {contact.whatsapp ? <WhatsappIcon className="size-5" /> : null}
                {hero.primaryCta || 'Save your spot'}
              </a>
            </Button>
            <a
              href="#villa"
              className="text-base font-semibold underline decoration-2 underline-offset-[6px]"
            >
              {hero.secondaryCta || 'See the villa'}
            </a>
          </div>
        </RevealOnLoad>
        <RevealOnLoad
          delay={0.7}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          {hostPhoto && hostName ? (
            <div className={cn('flex items-center gap-3 text-base font-semibold', media)}>
              <RoundPhoto media={hostPhoto} />
              Hosted by {hostName}
            </div>
          ) : null}
          {facts.length > 0 ? (
            <div className={cn('flex flex-col gap-1 md:items-end', media)}>
              {facts.map((fact) => (
                <p key={fact} className="font-display text-fact font-bold">
                  {fact}
                </p>
              ))}
            </div>
          ) : null}
        </RevealOnLoad>
      </div>
    </>
  )
}
