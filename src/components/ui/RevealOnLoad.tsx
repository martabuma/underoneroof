import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type RevealOnLoadProps = { children: ReactNode; className?: string; delay?: number }

export function RevealOnLoad({ children, className, delay = 0 }: RevealOnLoadProps) {
  return (
    <div className={cn('animate-reveal motion-reduce:animate-none', className)} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  )
}
