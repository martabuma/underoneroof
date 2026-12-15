'use client'

import { useEffect, useRef, useState } from 'react'

import { headerScrollState, type HeaderScrollState } from '@/lib/ui/headerScroll'

export function useSiteHeader() {
  const [state, setState] = useState<HeaderScrollState>({ scrolled: false, hidden: false })
  const lastY = useRef(0)

  useEffect(() => {
    const update = () => {
      const y = window.scrollY
      setState(headerScrollState(lastY.current, y))
      lastY.current = y
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return state
}
