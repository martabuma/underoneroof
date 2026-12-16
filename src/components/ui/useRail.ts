'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { railEdges, railStep } from '@/lib/ui/railStep'

export function useRail() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ canPrev: false, canNext: false })

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const update = () => setEdges(railEdges(scroller))
    update()
    scroller.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(scroller)
    return () => {
      scroller.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  const scrollByItem = useCallback((direction: 1 | -1) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    scroller.scrollBy({ left: direction * railStep(scroller), behavior: 'smooth' })
  }, [])

  const prev = useCallback(() => scrollByItem(-1), [scrollByItem])
  const next = useCallback(() => scrollByItem(1), [scrollByItem])

  return { scrollerRef, ...edges, prev, next }
}
