import { MediaImage } from '@/components/ui/MediaImage'
import { PhotoViewer } from '@/components/ui/PhotoViewer'
import { PhotoViewerTrigger } from '@/components/ui/PhotoViewerTrigger'
import { Reveal } from '@/components/ui/Reveal'
import type { Media } from '@/payload-types'

type AboutCollageProps = { photos: Media[] }

export function AboutCollage({ photos }: AboutCollageProps) {
  const [main, second, third] = photos
  if (!main) return null
  return (
    <PhotoViewer photos={photos} label="The villa">
      <div className="grid grid-cols-5 gap-3 sm:gap-4">
        <Reveal className="relative col-span-3 row-span-2 aspect-[3/4] overflow-hidden rounded-arch shadow-soft">
          <PhotoViewerTrigger index={0}>
            <MediaImage media={main} sizes="(min-width: 1024px) 35vw, 60vw" />
          </PhotoViewerTrigger>
        </Reveal>
        {second ? (
          <Reveal
            delay={0.15}
            className="relative col-span-2 aspect-[4/5] self-end overflow-hidden rounded-photo shadow-soft"
          >
            <PhotoViewerTrigger index={1}>
              <MediaImage media={second} sizes="(min-width: 1024px) 24vw, 40vw" />
            </PhotoViewerTrigger>
          </Reveal>
        ) : null}
        {third ? (
          <Reveal
            delay={0.3}
            className="relative col-span-2 aspect-square overflow-hidden rounded-photo shadow-soft"
          >
            <PhotoViewerTrigger index={2}>
              <MediaImage media={third} sizes="(min-width: 1024px) 24vw, 40vw" />
            </PhotoViewerTrigger>
          </Reveal>
        ) : null}
      </div>
    </PhotoViewer>
  )
}
