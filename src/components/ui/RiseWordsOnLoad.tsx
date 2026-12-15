import { Fragment } from 'react'

import { stripEmphasis } from '@/lib/content/emphasis'
import { splitWords } from '@/lib/content/words'
import { cn } from '@/lib/utils'

type RiseWordsOnLoadProps = {
  text: string
  className?: string
  delay?: number
  stagger?: number
}

export function RiseWordsOnLoad({ text, className, delay = 0, stagger = 0.06 }: RiseWordsOnLoadProps) {
  const words = splitWords(stripEmphasis(text))
  return (
    <span className={cn('block', className)}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <span
              className="inline-block animate-rise motion-reduce:animate-none"
              style={{ animationDelay: `${delay + index * stagger}s` }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
