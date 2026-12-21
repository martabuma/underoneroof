'use client'

import { useEffect, useLayoutEffect, useState } from 'react'

import { myMapsEmbedUrl } from '@/lib/content/map'

export function useMapInteraction() {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const [active, setActive] = useState(false)

  const src = container ? myMapsEmbedUrl(navigator.language) : undefined
  const activate = () => setActive(true)

  useLayoutEffect(() => {
    if (active || !container) return

    const preventPinch = (event: Event) => {
      if (event.cancelable) event.preventDefault()
    }
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) preventPinch(event)
    }
    container.addEventListener('wheel', onWheel, { passive: false })
    container.addEventListener('gesturestart', preventPinch, { passive: false })
    container.addEventListener('gesturechange', preventPinch, { passive: false })
    return () => {
      container.removeEventListener('wheel', onWheel)
      container.removeEventListener('gesturestart', preventPinch)
      container.removeEventListener('gesturechange', preventPinch)
    }
  }, [active, container])

  useEffect(() => {
    if (!active || !container) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setActive(false)
    })
    observer.observe(container)

    const viewport = window.visualViewport
    const checkZoomedViewport = () => {
      if (!viewport || viewport.scale === 1) return
      const { top, right, bottom, left } = container.getBoundingClientRect()
      const { offsetTop, offsetLeft, width, height } = viewport
      if (
        bottom <= offsetTop ||
        top >= offsetTop + height ||
        right <= offsetLeft ||
        left >= offsetLeft + width
      ) {
        setActive(false)
      }
    }

    const controller = new AbortController()
    const { signal } = controller
    for (const target of [window, viewport]) {
      target?.addEventListener('scroll', checkZoomedViewport, { signal })
      target?.addEventListener('resize', checkZoomedViewport, { signal })
    }
    checkZoomedViewport()

    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [active, container])

  return { containerRef: setContainer, src, active, activate }
}
