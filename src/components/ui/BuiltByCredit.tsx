import { ArrowUpRight } from 'lucide-react'

import { cn } from '@/lib/utils'

export function BuiltByCredit({ className }: { className?: string }) {
  return (
    <a
      href="https://itsmatias.com"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center gap-1.5 text-credit font-medium text-sea uppercase transition-colors hover:text-terracotta',
        className,
      )}
    >
      Built by itsmatias
      <ArrowUpRight
        size={12}
        strokeWidth={1.75}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}
