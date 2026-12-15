'use client'

import { MediaImage } from '@/components/ui/MediaImage'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { useHeroVideo } from './useHeroVideo'

type HeroVideoProps = { video: Media | null; poster: Media }

export function HeroVideo({ video, poster }: HeroVideoProps) {
  const { videoRef, playing } = useHeroVideo()
  return (
    <>
      <MediaImage media={poster} sizes="100vw" priority />
      {video?.url ? (
        <video
          ref={videoRef}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-700 ease-soft motion-reduce:hidden',
            playing ? 'opacity-100' : 'opacity-0',
          )}
          src={video.url}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden
        />
      ) : null}
    </>
  )
}
