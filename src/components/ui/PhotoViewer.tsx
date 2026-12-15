'use client'

import type { ReactNode } from 'react'

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import type { Media } from '@/payload-types'

import { PhotoLightbox } from './PhotoLightbox'
import { PhotoViewerContext, usePhotoViewer } from './usePhotoViewer'

type PhotoViewerProps = {
  photos: Media[]
  captions?: (string | null | undefined)[]
  label: string
  children: ReactNode
}

export function PhotoViewer({ photos, captions, label, children }: PhotoViewerProps) {
  const { index, open, close, onOpenChange } = usePhotoViewer()
  return (
    <PhotoViewerContext value={open}>
      {children}
      <Dialog open={index !== null} onOpenChange={onOpenChange}>
        <DialogContent variant="fullscreen" showCloseButton={false} aria-describedby={undefined}>
          <DialogTitle className="sr-only">{label}</DialogTitle>
          {index !== null ? (
            <PhotoLightbox photos={photos} captions={captions} startIndex={index} onClose={close} />
          ) : null}
        </DialogContent>
      </Dialog>
    </PhotoViewerContext>
  )
}
