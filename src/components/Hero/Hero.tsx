import type { ContactLinks } from '@/lib/content/contact'
import { asMedia } from '@/lib/content/media'
import { splitWords } from '@/lib/content/words'
import { FEATURES, HERO_FIELD } from '@/lib/featureFlags'
import type { CommunityManager, Hero as HeroContent } from '@/payload-types'

import { HeroCopy } from './HeroCopy'
import { HeroVideo } from './HeroVideo'

type HeroProps = {
  hero: HeroContent
  host: CommunityManager
  contact: ContactLinks
  facts: string[]
}

const WORD_STAGGER = 0.06
const SECOND_LINE_GAP = 0.25

export function Hero({ hero, host, contact, facts }: HeroProps) {
  const poster = asMedia(hero.poster)
  if (!hero.title || !poster) return null
  const video = asMedia(hero.video)
  const videoPortrait = asMedia(hero.videoPortrait)
  const copyProps = {
    hero,
    title: hero.title,
    secondLineDelay: splitWords(hero.title).length * WORD_STAGGER + SECOND_LINE_GAP,
    stagger: WORD_STAGGER,
    hostName: host.name,
    hostPhoto: asMedia(host.photo),
    contact,
    facts,
  }
  if (FEATURES.heroVariant === 'overlay') {
    return (
      <section
        id="top"
        data-field={HERO_FIELD}
        className="field-navy field-media relative flex min-h-svh flex-col justify-end overflow-hidden text-on-field"
      >
        <div className="absolute inset-0">
          <HeroVideo video={video} videoPortrait={videoPortrait} poster={poster} />
        </div>
        <div aria-hidden className="hero-scrim absolute inset-0" />
        <div className="container-page relative flex flex-1 flex-col justify-center pt-28 sm:pt-32">
          <HeroCopy {...copyProps} onMedia />
        </div>
      </section>
    )
  }
  return (
    <section id="top" data-field={HERO_FIELD} className="text-on-field">
      <div className="container-page pt-28 sm:pt-36">
        <HeroCopy {...copyProps} />
      </div>
      <div className="relative h-svh overflow-hidden">
        <HeroVideo video={video} videoPortrait={videoPortrait} poster={poster} />
      </div>
    </section>
  )
}
