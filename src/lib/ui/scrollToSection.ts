import { animate } from 'motion'

import { SECTION_SCROLL } from '@/lib/motion'

const CANCEL_EVENTS = ['wheel', 'touchstart', 'keydown'] as const

export function sectionScrollDuration(distance: number): number {
  const { minDuration, maxDuration, pxPerSecond } = SECTION_SCROLL
  return Math.min(maxDuration, Math.max(minDuration, distance / pxPerSecond))
}

function sectionTop(target: HTMLElement): number {
  const root = document.documentElement
  const offset = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
  const maxTop = root.scrollHeight - window.innerHeight
  return Math.min(maxTop, Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset))
}

export function scrollToSection(target: HTMLElement, instant: boolean): void {
  if (instant) {
    window.scrollTo({ top: sectionTop(target), behavior: 'instant' })
    return
  }
  const from = window.scrollY
  const controls = animate(0, 1, {
    duration: sectionScrollDuration(Math.abs(sectionTop(target) - from)),
    ease: [...SECTION_SCROLL.ease],
    onUpdate: (progress) => {
      const to = sectionTop(target)
      window.scrollTo({ top: from + (to - from) * progress, behavior: 'instant' })
    },
  })
  const cancel = () => controls.stop()
  CANCEL_EVENTS.forEach((type) =>
    window.addEventListener(type, cancel, { once: true, passive: true }),
  )
  controls.finished.then(() =>
    CANCEL_EVENTS.forEach((type) => window.removeEventListener(type, cancel)),
  )
}
