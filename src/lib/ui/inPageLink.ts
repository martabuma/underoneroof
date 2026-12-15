type ClickLike = Pick<
  MouseEvent,
  'button' | 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey' | 'defaultPrevented' | 'target'
>

export function inPageTargetId(event: ClickLike): string | null {
  if (event.defaultPrevented || event.button !== 0) return null
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null
  if (!(event.target instanceof Element)) return null
  const anchor = event.target.closest('a')
  const href = anchor?.getAttribute('href')
  if (!anchor || !href || !href.startsWith('#') || href.length < 2 || anchor.target === '_blank')
    return null
  return decodeURIComponent(href.slice(1))
}
