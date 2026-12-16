'use client'

import { useEffect, useRef } from 'react'

import { circleBounds, circleFeature, type GeoPoint, MAP_STYLE_URL } from '@/lib/content/map'

const LOAD_MARGIN = '600px'
const FIT_PADDING = 48
const CONTEXT_SCALE = 3

function cssColor(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

export function useAreaMap(center: GeoPoint, radiusMeters: number) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let map: { remove: () => void } | null = null
    let cancelled = false

    const mount = async () => {
      const [{ Map: MapLibre, AttributionControl, setWorkerUrl }] = await Promise.all([
        import('maplibre-gl'),
        import('maplibre-gl/dist/maplibre-gl.css'),
      ])
      if (cancelled) return
      setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href)
      const circle = circleFeature(center, radiusMeters)
      const instance = new MapLibre({
        container,
        style: MAP_STYLE_URL,
        bounds: circleBounds(circleFeature(center, radiusMeters * CONTEXT_SCALE)),
        fitBoundsOptions: { padding: FIT_PADDING },
        interactive: false,
        attributionControl: false,
      })
      instance.addControl(new AttributionControl({ compact: true }))
      instance.on('load', () => {
        const accent = cssColor('--color-terracotta')
        instance.addSource('area', { type: 'geojson', data: circle })
        instance.addLayer({
          id: 'area-fill',
          type: 'fill',
          source: 'area',
          paint: { 'fill-color': accent, 'fill-opacity': 0.18 },
        })
        instance.addLayer({
          id: 'area-line',
          type: 'line',
          source: 'area',
          paint: { 'line-color': accent, 'line-width': 2 },
        })
      })
      map = instance
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        void mount()
      },
      { rootMargin: LOAD_MARGIN },
    )
    observer.observe(container)
    return () => {
      cancelled = true
      observer.disconnect()
      map?.remove()
    }
  }, [center, radiusMeters])

  return containerRef
}
