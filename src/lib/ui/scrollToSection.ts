import { animate } from 'motion'

import { SECTION_SCROLL } from '@/lib/motion'

const CANCEL_EVENTS = ['wheel', 'touchstart', 'keydown'] as const

export function sectionScrollDuration(distance: number): number {
  const { minDuration, maxDuration, pxPerSecond } = SECTION_SCROLL
  return Math.min(maxDuration, Math.max(minDuration, distance / pxPerSecond))
}

let running: { stop: () => void } | null = null

function sectionTop(target: HTMLElement): number {
  const maxTop = document.documentElement.scrollHeight - window.innerHeight
  return Math.min(maxTop, Math.max(0, target.getBoundingClientRect().top + window.scrollY))
}

export function scrollToSection(target: HTMLElement, instant: boolean): void {
  running?.stop()
  running = null
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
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
  running = controls
  const cancel = () => controls.stop()
  CANCEL_EVENTS.forEach((type) =>
    window.addEventListener(type, cancel, { once: true, passive: true }),
  )
  controls.finished.then(() => {
    CANCEL_EVENTS.forEach((type) => window.removeEventListener(type, cancel))
    if (running === controls) running = null
  })
}
