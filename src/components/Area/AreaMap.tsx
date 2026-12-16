'use client'

import { useMemo } from 'react'

import { googleMapsAreaUrl } from '@/lib/content/map'

import { OpenInMapsButton } from './OpenInMapsButton'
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
        <OpenInMapsButton className="group-hover:bg-white" />
      </a>
    </div>
  )
}
