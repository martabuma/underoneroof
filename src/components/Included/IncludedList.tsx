'use client'

import { MediaImage } from '@/components/ui/MediaImage'
import { PhotoViewer } from '@/components/ui/PhotoViewer'
import { PhotoViewerTrigger } from '@/components/ui/PhotoViewerTrigger'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { useIncluded } from './useIncluded'

export type IncludedEntry = { id: string; title: string; text: string | null; photo: Media | null }

type IncludedListProps = { items: IncludedEntry[] }

export function IncludedList({ items }: IncludedListProps) {
  const { activeIndex, activePhoto, hoveredIndex, setHoveredIndex, registerItem } =
    useIncluded(items)
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
      <ul className="flex flex-col gap-3 lg:col-span-7" onMouseLeave={() => setHoveredIndex(null)}>
        {items.map((item, index) => {
          const active = index === activeIndex
          return (
            <li
              key={item.id}
              ref={registerItem(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              className={cn(
                'transition-opacity duration-150 ease-rise',
                hoveredIndex !== null && !active && 'opacity-55',
              )}
            >
              <h3 className="font-display text-item font-bold text-balance">{item.title}</h3>
              {item.text ? (
                <div
                  className={cn(
                    'grid transition-[grid-template-rows] duration-350 ease-rise',
                    active ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <p className="overflow-hidden text-body">
                    <span className="block max-w-[52ch] pt-3 pb-2">{item.text}</span>
                  </p>
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
      <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
        <PhotoViewer photos={activePhoto ? [activePhoto] : []} label="What's included">
          <div className="sticky top-[18vh] aspect-[4/5] overflow-hidden rounded-frame">
            {items.map((item, index) =>
              item.photo ? (
                <div
                  key={item.id}
                  aria-hidden={index !== activeIndex}
                  className={cn(
                    'absolute inset-0 transition-opacity duration-350 ease-rise',
                    index === activeIndex ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  <MediaImage media={item.photo} sizes="(min-width: 1024px) 30vw, 0px" />
                </div>
              ) : null,
            )}
            {activePhoto ? <PhotoViewerTrigger index={0} label="View photo full screen" /> : null}
          </div>
        </PhotoViewer>
      </div>
    </div>
  )
}
