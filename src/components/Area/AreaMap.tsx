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
    <div className="group absolute inset-0">
      <div ref={containerRef} className="size-full" />
      <a
        href={googleMapsAreaUrl(center)}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 flex items-start justify-end p-4"
      >
        <span
          className={cn(
            buttonVariants({ variant: 'light', size: 'sm' }),
            'shadow-soft group-hover:bg-white',
          )}
        >
          Open in Google Maps
          <ArrowUpRight />
          <span className="sr-only">, area around the villa</span>
        </span>
      </a>
    </div>
  )
}
