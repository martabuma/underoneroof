'use client'

import { useReducedMotion } from 'motion/react'
import { useCallback, useState } from 'react'

export function useHeroVideo() {
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const onPlaying = useCallback(() => setPlaying(true), [])
  return { showVideo: !reduceMotion, playing, onPlaying }
}
