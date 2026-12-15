'use client'

import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { usePhotoViewerTrigger } from './usePhotoViewer'

type PhotoViewerTriggerProps = {
  index: number
  children?: ReactNode
  label?: string
  className?: string
}

export function PhotoViewerTrigger({ index, children, className, label }: PhotoViewerTriggerProps) {
  const open = usePhotoViewerTrigger(index)
  return (
    <button
      type="button"
      onClick={open}
      aria-haspopup="dialog"
      aria-label={label}
      className={cn(
        'absolute inset-0 block size-full cursor-zoom-in outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-inset',
        className,
      )}
    >
      {children}
    </button>
  )
}
