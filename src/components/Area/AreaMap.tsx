'use client'

import { ArrowUpRight } from 'lucide-react'
import { useMemo } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { googleMapsAreaUrl } from '@/lib/content/map'
import { cn } from '@/lib/utils'

import { useAreaMap } from './useAreaMap'

type AreaMapProps = { lat: number; lng: number; radiusMeters: number }

export function AreaMap({ lat, lng, radiusMeters }: AreaMapProps) {
  const center = useMemo(() => ({ lat, lng }), [lat, lng])
  const containerRef = useAreaMap(center, radiusMeters)
  return (
    <a
      href={googleMapsAreaUrl(center)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open the area around the villa in Google Maps"
      className="group absolute inset-0 block"
    >
      <div ref={containerRef} aria-hidden className="size-full" />
      <span
        className={cn(
          buttonVariants({ variant: 'light', size: 'sm' }),
          'absolute top-4 right-4 shadow-soft group-hover:bg-white',
        )}
      >
        Open in Google Maps
        <ArrowUpRight />
      </span>
    </a>
  )
}
