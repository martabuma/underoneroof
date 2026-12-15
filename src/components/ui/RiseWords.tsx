'use client'

import { motion } from 'motion/react'
import { Fragment } from 'react'

import { stripEmphasis } from '@/lib/content/emphasis'
import { splitWords } from '@/lib/content/words'
import { REDUCED_MOTION_STILL, RISE_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

import { useRiseWords } from './useRiseWords'

type RiseWordsProps = {
  text: string
  className?: string
  delay?: number
  stagger?: number
  duration?: number
}

export function RiseWords({ text, className, delay = 0, stagger = 0.06, duration = 0.7 }: RiseWordsProps) {
  const { ref, shown } = useRiseWords()
  const words = splitWords(stripEmphasis(text))
  return (
    <span ref={ref} className={cn('block', className)}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span
              className={cn('inline-block', REDUCED_MOTION_STILL)}
              initial={{ y: '110%' }}
              animate={shown ? { y: '0%' } : { y: '110%' }}
              transition={{ duration, delay: delay + index * stagger, ease: RISE_EASE }}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
