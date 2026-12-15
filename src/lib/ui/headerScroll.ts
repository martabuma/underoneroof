const SCROLLED_AFTER = 48
const HIDE_AFTER = 160

export type HeaderScrollState = { scrolled: boolean; hidden: boolean }

export function headerScrollState(previousY: number, currentY: number): HeaderScrollState {
  const scrolled = currentY > SCROLLED_AFTER
  const goingDown = currentY > previousY
  return { scrolled, hidden: scrolled && goingDown && currentY > HIDE_AFTER }
}
