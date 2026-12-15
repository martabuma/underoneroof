export function isPhotoOrControl(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest('img, button, a') !== null
}

const VIEWER_ENTRY = 'photoViewer'

export function withViewerEntry(state: unknown): Record<string, unknown> {
  return { ...(state && typeof state === 'object' ? state : {}), [VIEWER_ENTRY]: true }
}

export function isViewerEntry(state: unknown): boolean {
  return Boolean(state && typeof state === 'object' && VIEWER_ENTRY in state)
}
