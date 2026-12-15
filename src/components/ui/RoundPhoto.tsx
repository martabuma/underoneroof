import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { MediaImage } from './MediaImage'

type RoundPhotoProps = { media: Media; className?: string }

export function RoundPhoto({ media, className }: RoundPhotoProps) {
  return (
    <span className={cn('relative block size-10 shrink-0 overflow-hidden rounded-full', className)}>
      <MediaImage media={media} sizes="40px" />
    </span>
  )
}
