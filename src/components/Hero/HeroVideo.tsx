'use client'

import { MediaImage } from '@/components/ui/MediaImage'
import { PORTRAIT_QUERY } from '@/lib/ui/breakpoints'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { useHeroVideo } from './useHeroVideo'

type HeroVideoProps = { video: Media | null; videoPortrait: Media | null; poster: Media }

export function HeroVideo({ video, videoPortrait, poster }: HeroVideoProps) {
  const { videoRef, playing } = useHeroVideo()
  return (
    <>
      <MediaImage media={poster} sizes="100vw" priority />
      {video?.url ? (
        <video
          ref={videoRef}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-500 ease-soft motion-reduce:hidden',
            playing ? 'opacity-100' : 'opacity-0',
          )}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden
        >
          {videoPortrait?.url ? (
            <source
              src={videoPortrait.url}
              type={videoPortrait.mimeType ?? 'video/mp4'}
              media={PORTRAIT_QUERY}
            />
          ) : null}
          <source src={video.url} type={video.mimeType ?? 'video/mp4'} />
        </video>
      ) : null}
    </>
  )
}
