'use client'

import { useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'

export function useRiseWords() {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduceMotion = useReducedMotion() ?? false
  return { ref, shown: inView || reduceMotion, reduceMotion }
}
