'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

export function useHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduceMotion !== false) return
    const onPlaying = () => setPlaying(true)
    video.addEventListener('playing', onPlaying)
    video.muted = true
    video.play().catch(() => undefined)
    return () => video.removeEventListener('playing', onPlaying)
  }, [reduceMotion])

  return { videoRef, playing }
}
