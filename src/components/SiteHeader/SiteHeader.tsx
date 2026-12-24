'use client'

import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/Logo'
import type { ContactLinks } from '@/lib/content/contact'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { navigation } from './navLinks'
import { SiteMenu } from './SiteMenu'
import { useSiteHeader } from './useSiteHeader'

type SiteHeaderProps = {
  onHome?: boolean
  hasJournal: boolean
  joinHref: string
  joinLabel: string
  facts: string[]
  contact: ContactLinks
  hostPhoto: Media | null
}

export function SiteHeader({ joinHref, joinLabel, facts, contact, hostPhoto, hasJournal, onHome = true }: SiteHeaderProps) {
  const { scrolled, hidden, headerRef } = useSiteHeader()
  const links = navigation(hasJournal, onHome)
  const homeHref = onHome ? '#top' : '/'
  const external = joinHref.startsWith('http')
  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-on-field transition-[transform,background-color,padding] duration-300 ease-rise',
        scrolled ? 'bg-field py-3' : 'bg-transparent py-5',
        hidden && '-translate-y-full',
      )}
    >
      <div className="container-page flex items-center justify-between gap-6">
        <a href={homeHref} aria-label={onHome ? 'Under One Roof, back to top' : 'Under One Roof home'} className="text-[1.0625rem] sm:text-xl">
          <Logo lockup="two-line" />
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-4 lg:flex xl:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.9375rem] font-medium transition-opacity duration-200 hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 min-[360px]:gap-3 md:gap-4 lg:gap-5">
          <Button asChild variant="cta">
            <a href={joinHref} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {joinLabel}
            </a>
          </Button>
          <SiteMenu
            homeHref={homeHref}
            links={links}
            joinHref={joinHref}
            joinLabel={joinLabel}
            facts={facts}
            contact={contact}
            hostPhoto={hostPhoto}
            scrolled={scrolled}
          />
        </div>
      </div>
    </header>
  )
}
