import { cva, type VariantProps } from 'class-variance-authority'

export const colorBlockVariants = cva('rounded-block', {
  variants: {
    tone: {
      navy: 'bg-sea text-sand',
      'navy-soft': 'bg-sea-soft text-sand',
      terracotta: 'bg-terracotta text-sand',
      gold: 'bg-gold text-sea',
      arena: 'bg-sand text-sea',
      'arena-deep': 'bg-sand-deep text-sea',
      blush: 'bg-blush text-sea',
    },
  },
  defaultVariants: { tone: 'arena' },
})

export type ColorBlockTone = NonNullable<VariantProps<typeof colorBlockVariants>['tone']>
