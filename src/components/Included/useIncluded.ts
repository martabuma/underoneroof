'use client'

import { useMotionValueEvent, useScroll } from 'motion/react'
import { useCallback, useRef, useState, type PointerEvent } from 'react'

import { progressIndex } from '@/lib/ui/progressIndex'
import type { Media } from '@/payload-types'

const LIST_SCROLL_OFFSET = ['start 0.6', 'end 0.4'] as const

export function useIncluded(items: { photo: Media | null }[]) {
  const count = items.length
  const listRef = useRef<HTMLUListElement>(null)
  const [scrolledIndex, setScrolledIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: [...LIST_SCROLL_OFFSET] })

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    setScrolledIndex(progressIndex(progress, count))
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
