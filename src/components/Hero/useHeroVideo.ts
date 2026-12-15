'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { prefersReducedData } from '@/lib/ui/connection'

export function useHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduceMotion !== false || prefersReducedData(window.navigator)) return
    const onPlaying = () => setPlaying(true)
    const start = () => {
      video.muted = true
      video.preload = 'auto'
      video.play().catch(() => undefined)
    }
    video.addEventListener('playing', onPlaying)
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      video.removeEventListener('playing', onPlaying)
      window.removeEventListener('load', start)
    }
  }, [reduceMotion])

  return { videoRef, playing }
}
