import { WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import { RoundPhoto } from '@/components/ui/RoundPhoto'
import { RevealOnLoad } from '@/components/ui/RevealOnLoad'
import { RiseWordsOnLoad } from '@/components/ui/RiseWordsOnLoad'
import type { ContactLinks } from '@/lib/content/contact'
import { asMedia } from '@/lib/content/media'
import { splitWords } from '@/lib/content/words'
import type { CommunityManager, Hero as HeroContent } from '@/payload-types'

import { HeroStage } from './HeroStage'

type HeroProps = { hero: HeroContent; host: CommunityManager; contact: ContactLinks; facts: string[] }

const WORD_STAGGER = 0.06
const SECOND_LINE_GAP = 0.25

export function Hero({ hero, host, contact, facts }: HeroProps) {
  const poster = asMedia(hero.poster)
  if (!hero.title || !poster) return null
  const hostPhoto = asMedia(host.photo)
  const secondLineDelay = splitWords(hero.title).length * WORD_STAGGER + SECOND_LINE_GAP
  return (
    <section id="top" data-field="arena" className="text-on-field">
      <div className="container-page pt-28 sm:pt-36">
        <h1 className="font-display text-hero font-extrabold">
          <RiseWordsOnLoad text={hero.title} className="text-field-accent" stagger={WORD_STAGGER} />
          {hero.titleSecondLine ? (
            <RiseWordsOnLoad text={hero.titleSecondLine} delay={secondLineDelay} stagger={WORD_STAGGER} />
          ) : null}
        </h1>
        <div className="mt-10 grid gap-10 pb-14 md:grid-cols-12 md:gap-6 md:pb-20">
          <RevealOnLoad delay={0.5} className="flex flex-col gap-8 md:col-span-6">
            {hero.subtitle ? (
              <p className="max-w-[40ch] font-display text-lead-serif text-pretty">{hero.subtitle}</p>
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
              <a href="#villa" className="text-base font-semibold underline decoration-2 underline-offset-[6px]">
                {hero.secondaryCta || 'See the villa'}
              </a>
            </div>
            {hostPhoto && host.name ? (
              <div className="flex items-center gap-3 text-caption text-field-muted">
                <RoundPhoto media={hostPhoto} />
                Hosted by {host.name}
              </div>
            ) : null}
          </RevealOnLoad>
          <RevealOnLoad delay={0.7} className="flex flex-col gap-2 self-end md:col-span-5 md:col-start-8 md:items-end">
            {facts.map((fact) => (
              <p key={fact} className="font-display text-fact font-bold">
                {fact}
              </p>
            ))}
          </RevealOnLoad>
        </div>
      </div>
      <HeroStage video={asMedia(hero.video)} poster={poster} />
    </section>
  )
}
