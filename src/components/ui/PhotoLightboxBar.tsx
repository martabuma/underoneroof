'use client'

import { X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useCarousel } from '@/components/ui/carousel'
import { DialogClose } from '@/components/ui/dialog'

type PhotoLightboxBarProps = {
  total: number
  captions?: (string | null | undefined)[]
}

export function PhotoLightboxBar({ total, captions }: PhotoLightboxBarProps) {
  const { selectedIndex } = useCarousel()
  const caption = captions?.[selectedIndex]
  return (
    <div className="flex items-center justify-between gap-4 px-gutter pt-[max(1rem,env(safe-area-inset-top))] pb-2">
      <p className="flex min-w-0 items-baseline gap-3 text-caption" aria-live="polite">
        {total > 1 ? (
          <span className="shrink-0 text-ink-muted tabular-nums">
            {selectedIndex + 1} / {total}
          </span>
        ) : null}
        {caption ? (
          <span className="font-display-soft text-xl text-balance text-sea">{caption}</span>
        ) : null}
      </p>
      <DialogClose asChild>
        <Button variant="outline" size="icon" aria-label="Close photos">
          <X />
        </Button>
      </DialogClose>
    </div>
  )
}
