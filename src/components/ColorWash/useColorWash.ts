'use client'

import { useEffect } from 'react'

export function useColorWash() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-field]'))
    const root = document.documentElement
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const field = entry.target.getAttribute('data-field')
          if (entry.isIntersecting && field) root.dataset.field = field
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
}
