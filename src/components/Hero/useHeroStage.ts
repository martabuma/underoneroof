'use client'

import { useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'

import { SCROLL_SPRING } from '@/lib/motion'

export function useHeroStage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, SCROLL_SPRING)
  return { stageRef, progress }
}
