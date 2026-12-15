'use client'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { MediaImage } from '@/components/ui/MediaImage'
import type { Media } from '@/payload-types'

import { PhotoLightboxBar } from './PhotoLightboxBar'
import { useOutsideClose } from './usePhotoViewer'

type PhotoLightboxProps = {
  photos: Media[]
  captions?: (string | null | undefined)[]
  startIndex: number
  onClose: () => void
}

export function PhotoLightbox({ photos, captions, startIndex, onClose }: PhotoLightboxProps) {
  const onOutsideClick = useOutsideClose(onClose)
  return (
    <Carousel
      opts={{ startIndex, loop: photos.length > 1 }}
      onClick={onOutsideClick}
      className="flex min-h-0 flex-1 flex-col"
    >
      <PhotoLightboxBar total={photos.length} captions={captions} />
      <CarouselContent viewportClassName="min-h-0 flex-1" className="ml-0 h-full">
        {photos.map((photo) => (
          <CarouselItem
            key={photo.id}
            className="flex h-full items-center justify-center px-gutter pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
          >
            <MediaImage
              media={photo}
              intrinsic
              sizes="100vw"
              className="max-h-full w-auto max-w-full rounded-frame shadow-soft"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      {photos.length > 1 ? (
        <>
          <CarouselPrevious variant="outline" className="left-4 hidden sm:inline-flex" />
          <CarouselNext variant="outline" className="right-4 hidden sm:inline-flex" />
        </>
      ) : null}
    </Carousel>
  )
}
