'use client'

import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'

import { DESKTOP_QUERY } from '@/lib/ui/breakpoints'
import { scrollToSection } from '@/lib/ui/scrollToSection'

export function useSiteMenu() {
  const [open, setOpen] = useState(false)
  const pendingHref = useRef<string | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const close = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  const goTo = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute('href')
    if (href?.startsWith('#')) {
      event.preventDefault()
      pendingHref.current = href
    }
    setOpen(false)
  }, [])

  const onCloseAutoFocus = useCallback(
    (event: Event) => {
      const href = pendingHref.current
      if (!href) return
      event.preventDefault()
      pendingHref.current = null
      const target = document.getElementById(decodeURIComponent(href.slice(1)))
      if (!target) return
      scrollToSection(target, reduceMotion === true)
    },
    [reduceMotion],
  )

  return { open, setOpen, goTo, onCloseAutoFocus, reduceMotion }
}
