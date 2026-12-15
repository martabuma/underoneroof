'use client'

import { motion, useReducedMotion } from 'motion/react'

import { RISE_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

type MenuIconProps = { open: boolean; className?: string }

const LINE_STYLE = { transformBox: 'fill-box', transformOrigin: 'center' } as const

const TOP = { lines: { y: 0, rotate: 0 }, cross: { y: 6, rotate: 45 } }
const MIDDLE = { lines: { scaleX: 1, opacity: 1 }, cross: { scaleX: 0, opacity: 0 } }
const BOTTOM = { lines: { y: 0, rotate: 0 }, cross: { y: -6, rotate: -45 } }

export function MenuIcon({ open, className }: MenuIconProps) {
  const reduce = useReducedMotion()
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      aria-hidden
      className={cn('size-6', className)}
      initial="lines"
      animate={open ? 'cross' : 'lines'}
      transition={reduce ? { duration: 0 } : { duration: 0.32, ease: RISE_EASE }}
    >
      <motion.line x1="2" y1="6" x2="22" y2="6" variants={TOP} style={LINE_STYLE} />
      <motion.line x1="2" y1="12" x2="22" y2="12" variants={MIDDLE} style={LINE_STYLE} />
      <motion.line x1="2" y1="18" x2="22" y2="18" variants={BOTTOM} style={LINE_STYLE} />
    </motion.svg>
  )
}
