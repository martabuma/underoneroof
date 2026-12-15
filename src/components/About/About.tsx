import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { asMediaList } from '@/lib/content/media'
import { cn } from '@/lib/utils'
import type { About as AboutContent } from '@/payload-types'

import { AboutCollage } from './AboutCollage'

type AboutProps = { about: AboutContent }

export function About({ about }: AboutProps) {
  if (!about.heading?.title) return null
  const photos = asMediaList(about.photos)
  const chapters = about.chapters ?? []
  const benefits = about.benefits ?? []
  return (
    <section id="about" data-field="arena" className="bg-sand py-section text-sea">
      <div className="container-page">
        <SectionHeading {...about.heading} />
        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <ol className="flex flex-col gap-12 lg:col-span-5 lg:pt-10">
            {chapters.map((chapter, index) => (
              <Reveal as="li" key={chapter.id ?? index} delay={index * 0.12} className="flex gap-6">
                <span className="font-display-soft pt-1 text-lg text-gold tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3">
                  {chapter.title ? <h3 className="font-display-soft text-display-sm text-sea">{chapter.title}</h3> : null}
                  <p className="text-lead text-pretty text-ink-muted">{chapter.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="lg:col-span-7">
            <AboutCollage photos={photos} />
          </div>
        </div>
        {about.benefitsTitle && benefits.length > 0 ? (
          <Reveal as="span" className="mt-20 block lg:mt-28">
            <h3 className="font-display-soft text-display-md text-balance text-sea">{about.benefitsTitle}</h3>
          </Reveal>
        ) : null}
        {benefits.length > 0 ? (
          <ul className={cn('grid gap-3 sm:grid-cols-2 lg:grid-cols-3', about.benefitsTitle ? 'mt-10' : 'mt-20 lg:mt-28')}>
            {benefits.map((benefit, index) => (
              <Reveal
                as="li"
                key={benefit.id ?? index}
                delay={(index % 3) * 0.1}
                className="group flex flex-col gap-2 rounded-card border border-sea/8 bg-sand-deep/60 p-7 transition-colors duration-700 ease-soft hover:bg-sand-deep"
              >
                <span aria-hidden className="mb-3 size-2 rounded-full bg-terracotta transition-transform duration-700 ease-soft group-hover:scale-150" />
                <h3 className="font-display-soft text-xl text-sea">{benefit.title}</h3>
                {benefit.text ? <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{benefit.text}</p> : null}
              </Reveal>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
