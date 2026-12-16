export function railEdges(scroller: HTMLElement) {
  const max = scroller.scrollWidth - scroller.clientWidth
  return { canPrev: scroller.scrollLeft > 1, canNext: scroller.scrollLeft < max - 1 }
}

export function railStep(scroller: HTMLElement) {
  const item = scroller.querySelector('li')
  if (!item) return scroller.clientWidth
  const gap = parseFloat(getComputedStyle(item.parentElement ?? item).columnGap) || 0
  return item.getBoundingClientRect().width + gap
}
