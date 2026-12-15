import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { MediaImage } from './MediaImage'
import { PhotoViewerTrigger } from './PhotoViewerTrigger'

type CaptionedPhotoProps = {
  media: Media
  sizes: string
  time?: string | null
  caption?: string | null
  className?: string
  viewerIndex?: number
}

export function CaptionedPhoto({
  media,
  sizes,
  time,
  caption,
  className,
  viewerIndex,
}: CaptionedPhotoProps) {
  return (
    <figure className="flex flex-col gap-3">
      <div className={cn('relative overflow-hidden rounded-frame', className)}>
        {viewerIndex === undefined ? (
          <MediaImage media={media} sizes={sizes} />
        ) : (
          <PhotoViewerTrigger index={viewerIndex}>
            <MediaImage media={media} sizes={sizes} />
          </PhotoViewerTrigger>
        )}
      </div>
      {time || caption ? (
        <figcaption className="text-caption">
          {time ? <span className="font-semibold text-field-accent">{time}. </span> : null}
          {caption ? <span className="text-field-muted">{caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
