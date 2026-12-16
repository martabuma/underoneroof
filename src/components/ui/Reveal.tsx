'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { REDUCED_MOTION_STILL } from '@/lib/motion'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'p' | 'section' | 'span'
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: RevealProps) {
  const Component = motion[as]
  return (
    <Component
      className={cn(REDUCED_MOTION_STILL, className)}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </Component>
  )
}
