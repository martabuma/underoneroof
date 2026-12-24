import type { ColorBlockTone } from '@/components/ui/colorBlock'
import { journalName, journalPath } from '@/lib/content/journalLinks'

export type NavLink = { href: string; label: string; tone: ColorBlockTone; showsHost?: boolean }

const NAV_LINKS: readonly NavLink[] = [
  { href: '#villa', label: 'The villa', tone: 'terracotta' },
  { href: '#week', label: 'Activities', tone: 'blush' },
  { href: '#community', label: 'Community Manager', tone: 'navy', showsHost: true },
  { href: '#da-nang', label: 'Da Nang', tone: 'gold' },
  { href: '#faq', label: 'FAQ', tone: 'arena-deep' },
]

const JOURNAL_LINKS: readonly NavLink[] = [
  ...NAV_LINKS,
  { href: journalPath, label: journalName, tone: 'navy-soft' },
]

export function navigation(hasJournal: boolean, onHome = true) {
  const links = hasJournal ? JOURNAL_LINKS : NAV_LINKS
  if (onHome) return links
  return links.map((link) => link.href.startsWith('#') ? { ...link, href: '/' + link.href } : link)
}
