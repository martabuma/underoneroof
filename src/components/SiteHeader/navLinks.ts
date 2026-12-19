import type { ColorBlockTone } from '@/components/ui/colorBlock'

type NavLink = { href: string; label: string; tone: ColorBlockTone; showsHost?: boolean }

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#villa', label: 'The villa', tone: 'terracotta' },
  { href: '#week', label: 'Activities', tone: 'blush' },
  { href: '#community', label: 'Community Manager', tone: 'navy', showsHost: true },
  { href: '#da-nang', label: 'Da Nang', tone: 'gold' },
  { href: '#faq', label: 'FAQ', tone: 'arena-deep' },
]
