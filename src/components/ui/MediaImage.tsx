import Image from 'next/image'

import { focalPosition } from '@/lib/content/media'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

type MediaImageProps = {
  media: Media
  sizes: string
  className?: string
  priority?: boolean
}

export function MediaImage({ media, sizes, className, priority = false }: MediaImageProps) {
  if (!media.url) return null
  return (
    <Image
      src={media.url}
      alt={media.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn('object-cover', className)}
      style={{ objectPosition: focalPosition(media) }}
    />
  )
}
