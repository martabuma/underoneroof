'use client'

import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { MediaImage } from '@/components/ui/MediaImage'
import type { Media } from '@/payload-types'

type RoomGalleryProps = { photos: Media[]; roomName: string }

export function RoomGallery({ photos, roomName }: RoomGalleryProps) {
  return (
    <Carousel opts={{ loop: photos.length > 1 }} className="group/gallery relative" aria-label={`${roomName} photos`}>
      <CarouselContent className="-ml-0">
        {photos.map((photo, index) => (
          <CarouselItem key={photo.id} className="pl-0">
            <div className="relative aspect-[4/3] overflow-hidden">
              <MediaImage
                media={photo}
                sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
                className="transition-transform duration-[1400ms] ease-soft group-hover/gallery:scale-[1.03]"
                priority={false}
              />
              <span className="sr-only">
                Photo {index + 1} of {photos.length}
              </span>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      {photos.length > 1 ? (
        <>
          <CarouselPrevious
            variant="light"
            size="icon-sm"
            className="top-1/2 left-3 opacity-0 transition-opacity duration-500 group-hover/gallery:opacity-100 focus-visible:opacity-100 disabled:opacity-0"
          />
          <CarouselNext
            variant="light"
            size="icon-sm"
            className="top-1/2 right-3 opacity-0 transition-opacity duration-500 group-hover/gallery:opacity-100 focus-visible:opacity-100 disabled:opacity-0"
          />
          <CarouselDots className="absolute inset-x-0 bottom-3 text-sand drop-shadow" />
        </>
      ) : null}
    </Carousel>
  )
}
