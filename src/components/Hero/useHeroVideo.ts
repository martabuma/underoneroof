'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { PORTRAIT_QUERY } from '@/lib/ui/breakpoints'
import { prefersReducedData } from '@/lib/ui/connection'

export function useHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduceMotion !== false || prefersReducedData(window.navigator)) return
    const orientation = window.matchMedia(PORTRAIT_QUERY)
    const onPlaying = () => setPlaying(true)
    const play = () => {
      video.muted = true
      video.play().catch(() => undefined)
    }
    const reselectSource = () => {
      setPlaying(false)
      video.load()
      play()
    }
    video.addEventListener('playing', onPlaying)
    orientation.addEventListener('change', reselectSource)
    video.preload = 'auto'
    play()
    return () => {
      video.removeEventListener('playing', onPlaying)
      orientation.removeEventListener('change', reselectSource)
    }
  }, [reduceMotion])

  return { videoRef, playing }
}
