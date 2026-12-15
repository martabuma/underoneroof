import { MediaImage } from '@/components/ui/MediaImage'
import { Reveal } from '@/components/ui/Reveal'
import type { Media } from '@/payload-types'

type AboutCollageProps = { photos: Media[] }

export function AboutCollage({ photos }: AboutCollageProps) {
  const [main, second, third] = photos
  if (!main) return null
  return (
    <div className="grid grid-cols-5 gap-3 sm:gap-4">
      <Reveal className="relative col-span-3 row-span-2 aspect-[3/4] overflow-hidden rounded-arch shadow-soft">
        <MediaImage media={main} sizes="(min-width: 1024px) 35vw, 60vw" />
      </Reveal>
      {second ? (
        <Reveal delay={0.15} className="relative col-span-2 aspect-[4/5] self-end overflow-hidden rounded-photo shadow-soft">
          <MediaImage media={second} sizes="(min-width: 1024px) 24vw, 40vw" />
        </Reveal>
      ) : null}
      {third ? (
        <Reveal delay={0.3} className="relative col-span-2 aspect-square overflow-hidden rounded-photo shadow-soft">
          <MediaImage media={third} sizes="(min-width: 1024px) 24vw, 40vw" />
        </Reveal>
      ) : null}
    </div>
  )
}
