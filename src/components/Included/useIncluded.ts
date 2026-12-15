'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export function useIncluded(count: number) {
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const [scrolledIndex, setScrolledIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const index = itemRefs.current.indexOf(entry.target as HTMLLIElement)
          if (index >= 0) setScrolledIndex(index)
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    itemRefs.current.slice(0, count).forEach((item) => item && observer.observe(item))
    return () => observer.disconnect()
  }, [count])

  const registerItem = useCallback(
    (index: number) => (node: HTMLLIElement | null) => {
      itemRefs.current[index] = node
    },
    [],
  )

  const activeIndex = hoveredIndex ?? scrolledIndex
  return { activeIndex, hoveredIndex, setHoveredIndex, registerItem }
}
