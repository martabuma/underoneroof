import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'eyebrow',
        'credit',
        'display-xl',
        'display-md',
        'display-sm',
        'lead',
        'hero',
        'title',
        'item',
        'list',
        'fact',
        'day',
        'h3',
        'block',
        'lead-serif',
        'body',
        'caption',
      ],
      radius: ['card', 'photo', 'arch', 'frame', 'window', 'block'],
      shadow: ['soft', 'lift'],
      spacing: ['gutter', 'section', 'heading', 'stack', 'content', 'group', 'my-maps-header'],
      ease: ['soft', 'drift', 'rise', 'wash'],
      animate: [
        'accordion-down',
        'accordion-up',
        'rise',
        'reveal',
        'menu-in',
        'menu-out',
        'menu-fade-in',
        'menu-fade-out',
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
