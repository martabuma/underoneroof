'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'

import { isPhotoOrControl, isViewerEntry, withViewerEntry } from '@/lib/ui/photoViewer'

export const PhotoViewerContext = createContext<((index: number) => void) | null>(null)

let staleEntryChecked = false

export function usePhotoViewer() {
  const [index, setIndex] = useState<number | null>(null)
  const ownsHistoryEntry = useRef(false)
  const scrollY = useRef(0)

  useEffect(() => {
    if (staleEntryChecked) return
    staleEntryChecked = true
    if (isViewerEntry(window.history.state)) window.history.back()
  }, [])

  useEffect(() => {
    const onPopState = () => {
      if (!ownsHistoryEntry.current) return
      ownsHistoryEntry.current = false
      setIndex(null)
      const top = scrollY.current
      window.requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const open = useCallback((next: number) => {
    scrollY.current = window.scrollY
    window.history.pushState(withViewerEntry(window.history.state), '')
    ownsHistoryEntry.current = true
    setIndex(next)
  }, [])

  const close = useCallback(() => {
    if (ownsHistoryEntry.current) window.history.back()
    else setIndex(null)
  }, [])

  const onOpenChange = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) close()
    },
    [close],
  )

  return { index, open, close, onOpenChange }
}

export function usePhotoViewerTrigger(index: number) {
  const open = useContext(PhotoViewerContext)
  if (!open) throw new Error('PhotoViewerTrigger must be rendered inside PhotoViewer')
  return useCallback(() => open(index), [open, index])
}

export function useOutsideClose(onClose: () => void) {
  return useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (!isPhotoOrControl(event.target)) onClose()
    },
    [onClose],
  )
}
