'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

import { inPageTargetId } from '@/lib/ui/inPageLink'
import { scrollToSection } from '@/lib/ui/scrollToSection'

export function useInPageLinks() {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const id = inPageTargetId(event)
      const target = id ? document.getElementById(id) : null
      if (!target) return
      event.preventDefault()
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
      scrollToSection(target, reduceMotion === true)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [reduceMotion])
}
