'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { Button } from './button'
import { useRail } from './useRail'

type RailProps = { children: ReactNode; className?: string; label: string }

const ARROW_CLASS =
  'absolute top-[40%] z-10 hidden -translate-y-1/2 shadow-soft transition-opacity duration-300 pointer-fine:inline-flex disabled:pointer-events-none disabled:opacity-0'

export function Rail({ children, className, label }: RailProps) {
  const { scrollerRef, canPrev, canNext, prev, next } = useRail()
  return (
    <div className="relative">
      <div ref={scrollerRef} className="scrollbar-none -mx-gutter overflow-x-auto overscroll-x-contain">
        <ul
          aria-label={label}
          className={cn('flex w-max snap-x snap-mandatory scroll-px-gutter gap-4 px-gutter pb-2', className)}
        >
          {children}
        </ul>
      </div>
      <Button
        variant="light"
        size="icon"
        className={cn(ARROW_CLASS, 'left-3')}
        disabled={!canPrev}
        onClick={prev}
        aria-label={`Previous: ${label}`}
      >
        <ArrowLeft />
      </Button>
      <Button
        variant="light"
        size="icon"
        className={cn(ARROW_CLASS, 'right-3')}
        disabled={!canNext}
        onClick={next}
        aria-label={`Next: ${label}`}
      >
        <ArrowRight />
      </Button>
    </div>
  )
}

type RailItemProps = { children: ReactNode; className?: string }

export function RailItem({ children, className }: RailItemProps) {
  return <li className={cn('shrink-0 snap-start', className)}>{children}</li>
}
