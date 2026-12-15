'use client'

import { MediaImage } from '@/components/ui/MediaImage'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { useHeroVideo } from './useHeroVideo'

type HeroVideoProps = { video: Media | null; poster: Media }

export function HeroVideo({ video, poster }: HeroVideoProps) {
  const { showVideo, playing, onPlaying } = useHeroVideo()
  return (
    <>
      <MediaImage media={poster} sizes="100vw" priority />
      {video?.url && showVideo ? (
        <video
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-700 ease-soft',
            playing ? 'opacity-100' : 'opacity-0',
          )}
          src={video.url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onPlaying={onPlaying}
          aria-hidden
        />
      ) : null}
    </>
  )
}
