import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type RailProps = { children: ReactNode; className?: string; label: string }

export function Rail({ children, className, label }: RailProps) {
  return (
    <div className="scrollbar-none -mx-gutter overflow-x-auto overscroll-x-contain">
      <ul aria-label={label} className={cn('flex w-max snap-x snap-mandatory scroll-px-gutter gap-4 px-gutter pb-2', className)}>
        {children}
      </ul>
    </div>
  )
}

type RailItemProps = { children: ReactNode; className?: string }

export function RailItem({ children, className }: RailItemProps) {
  return <li className={cn('shrink-0 snap-start', className)}>{children}</li>
}
