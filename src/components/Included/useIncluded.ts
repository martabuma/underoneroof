'use client'

import { useMotionValueEvent, useScroll } from 'motion/react'
import { useCallback, useRef, useState, type PointerEvent } from 'react'

import { lastIndexAboveLine } from '@/lib/ui/lineIndex'
import type { Media } from '@/payload-types'

const ACTIVE_LINE = 0.55

export function useIncluded(items: { photo: Media | null }[]) {
  const listRef = useRef<HTMLUListElement>(null)
  const [scrolledIndex, setScrolledIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', () => {
    const list = listRef.current
    if (!list) return
    const tops = Array.from(list.children, (item) => item.getBoundingClientRect().top)
    setScrolledIndex(lastIndexAboveLine(tops, window.innerHeight * ACTIVE_LINE))
  })

  const hoverItem = useCallback(
    (index: number) => (event: PointerEvent<HTMLLIElement>) => {
      if (event.pointerType === 'mouse') setHoveredIndex(index)
    },
    [],
  )

  const clearHover = useCallback(() => setHoveredIndex(null), [])

  const activeIndex = hoveredIndex ?? scrolledIndex
  const activePhoto = items[activeIndex]?.photo ?? null
  return { listRef, activeIndex, activePhoto, hoveredIndex, hoverItem, clearHover }
}
