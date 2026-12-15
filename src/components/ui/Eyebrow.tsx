import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type EyebrowProps = { children: ReactNode; className?: string }

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn('flex items-center gap-3 text-eyebrow font-medium uppercase text-gold', className)}>
      <span aria-hidden className="h-px w-8 bg-current opacity-70" />
      {children}
    </p>
  )
}
