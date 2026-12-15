'use client'

import { motion } from 'motion/react'

import type { Media } from '@/payload-types'

import { HeroVideo } from './HeroVideo'
import { useHeroStage } from './useHeroStage'

type HeroStageProps = { video: Media | null; poster: Media }

export function HeroStage({ video, poster }: HeroStageProps) {
  const { stageRef, progress, reduceMotion } = useHeroStage()
  return (
    <div ref={stageRef} className={reduceMotion ? 'h-svh' : 'h-[200svh]'}>
      <motion.div
        className="hero-window sticky top-0 h-svh overflow-hidden"
        style={reduceMotion ? undefined : { ['--p' as string]: progress }}
      >
        <div className="hero-window-clip absolute inset-0">
          <HeroVideo video={video} poster={poster} />
        </div>
      </motion.div>
    </div>
  )
}
