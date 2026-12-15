export const RISE_EASE = [0.16, 1, 0.3, 1] as const

export const POP_SPRING = { type: 'spring', stiffness: 260, damping: 20 } as const

export const BLOCK_STAGGER = 0.06

export const MENU_BLOCKS_DELAY = 0.14

export const MENU_FOOTER_DELAY = 0.38

export const REDUCED_MOTION_STILL =
  'motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:filter-none!'

export const SCROLL_SPRING = { stiffness: 120, damping: 30 } as const

export const SECTION_SCROLL = {
  ease: [0.65, 0, 0.35, 1],
  minDuration: 0.8,
  maxDuration: 1.8,
  pxPerSecond: 3500,
} as const
