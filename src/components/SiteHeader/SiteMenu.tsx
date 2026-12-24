'use client'

import { motion } from 'motion/react'

import { InstagramIcon, WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import { colorBlockVariants } from '@/components/ui/colorBlock'
import { Logo } from '@/components/ui/Logo'
import { MenuIcon } from '@/components/ui/MenuIcon'
import { RoundPhoto } from '@/components/ui/RoundPhoto'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import type { ContactLinks } from '@/lib/content/contact'
import { BLOCK_STAGGER, MENU_BLOCKS_DELAY, MENU_FOOTER_DELAY, POP_SPRING } from '@/lib/motion'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import type { NavLink } from './navLinks'
import { useSiteMenu } from './useSiteMenu'

type SiteMenuProps = {
  homeHref: string
  links: readonly NavLink[]
  joinHref: string
  joinLabel: string
  facts: string[]
  contact: ContactLinks
  hostPhoto: Media | null
  scrolled: boolean
}

const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const

export function SiteMenu({
  homeHref,
  links,
  joinHref,
  joinLabel,
  facts,
  contact,
  hostPhoto,
  scrolled,
}: SiteMenuProps) {
  const { open, setOpen, goTo, onCloseAutoFocus, reduceMotion } = useSiteMenu()
  const external = joinHref.startsWith('http')
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="plain"
          size="icon"
          aria-label="Open menu"
          className="-mr-2.5 hover:no-underline hover:opacity-70 active:scale-[0.92] lg:hidden"
        >
          <MenuIcon open={open} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="full"
        showCloseButton={false}
        onCloseAutoFocus={onCloseAutoFocus}
        aria-describedby={undefined}
        className="field-arena group gap-0 overflow-y-auto overscroll-contain bg-field text-on-field"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="flex min-h-full flex-col transition-opacity duration-150 group-data-[state=closed]:opacity-0">
          <div
            className={cn(
              'container-page flex items-center justify-between gap-6',
              scrolled ? 'py-3' : 'py-5',
            )}
          >
            <a
              href={homeHref}
              onClick={goTo}
              aria-label={homeHref === '/' ? 'Under One Roof home' : 'Under One Roof, back to top'}
              className="text-[1.0625rem] sm:text-xl"
            >
              <Logo lockup="two-line" />
            </a>
            <SheetClose asChild>
              <Button
                variant="plain"
                size="icon"
                aria-label="Close menu"
                className="-mr-2.5 hover:no-underline hover:opacity-70 active:scale-[0.92]"
              >
                <MenuIcon open={open} />
              </Button>
            </SheetClose>
          </div>
          <div className="container-page flex flex-1 flex-col gap-8 pt-2 short:gap-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] wide:grid wide:grid-cols-12 wide:content-center wide:gap-x-6 wide:gap-y-0">
            <nav
              aria-label="Sections"
              className="flex flex-1 flex-col wide:col-span-7 wide:flex-none"
            >
              <ul className="grid max-h-[32.5rem] flex-1 grid-cols-2 grid-rows-[1.25fr_1fr_1fr] gap-3 wide:max-h-none wide:min-h-[min(35rem,calc(100dvh-9rem))] wide:flex-none">
                {links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...POP_SPRING, delay: MENU_BLOCKS_DELAY + index * BLOCK_STAGGER }}
                    className={cn('@container', index === 0 && links.length % 2 === 1 && 'col-span-2')}
                  >
                    <a
                      href={link.href}
                      onClick={goTo}
                      className={cn(
                        colorBlockVariants({ tone: link.tone }),
                        'flex h-full min-h-22 flex-col justify-end gap-2 p-4 font-display font-bold text-balance transition-transform duration-200 ease-rise hover:-translate-y-1 active:scale-[0.97] short:min-h-18 short:gap-1 short:p-3.5',
                        index === 0 && links.length % 2 === 1 ? 'text-item' : 'text-block',
                      )}
                    >
                      {link.showsHost && hostPhoto ? (
                        <RoundPhoto media={hostPhoto} className="mb-auto size-9 self-end" />
                      ) : null}
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: MENU_FOOTER_DELAY, duration: 0.3, ease: 'linear' }}
              className="flex flex-col gap-6 short:sticky short:bottom-0 short:bg-field short:pt-4 wide:col-span-5 wide:self-end"
            >
              {facts.length > 0 ? (
                <p className="flex flex-wrap justify-between gap-x-6 font-display text-fact font-bold wide:flex-col">
                  {facts.map((fact) => (
                    <span key={fact}>{fact}</span>
                  ))}
                </p>
              ) : null}
              <div className="flex gap-3 wide:flex-col wide:items-start">
                <Button asChild size="lg" variant="cta" className="flex-1 wide:flex-none">
                  <a href={joinHref} onClick={goTo} {...(external ? NEW_TAB : {})}>
                    {contact.whatsapp && joinHref === contact.whatsapp ? (
                      <WhatsappIcon className="size-5" />
                    ) : null}
                    {joinLabel}
                  </a>
                </Button>
                {contact.instagram ? (
                  <Button
                    asChild
                    size="icon-lg"
                    variant="outline"
                    className="wide:w-auto wide:px-6"
                  >
                    <a
                      href={contact.instagram}
                      onClick={goTo}
                      aria-label={
                        contact.instagramHandle
                          ? `Instagram @${contact.instagramHandle}`
                          : 'Instagram'
                      }
                      {...NEW_TAB}
                    >
                      <InstagramIcon className="size-5" />
                      {contact.instagramHandle ? (
                        <span className="hidden wide:inline">@{contact.instagramHandle}</span>
                      ) : null}
                    </a>
                  </Button>
                ) : null}
              </div>
            </motion.div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
