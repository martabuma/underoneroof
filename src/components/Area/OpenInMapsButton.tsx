import { ArrowUpRight } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type OpenInMapsButtonProps = { className?: string }

export function OpenInMapsButton({ className }: OpenInMapsButtonProps) {
  return (
    <span
      className={cn(buttonVariants({ variant: 'light', size: 'sm' }), 'shadow-soft', className)}
    >
      Open in Google Maps
      <ArrowUpRight />
      <span className="sr-only">, area around the villa</span>
    </span>
  )
}
