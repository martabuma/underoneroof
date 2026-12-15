import { InstagramIcon, WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/Logo'
import type { ContactLinks } from '@/lib/content/contact'

type SiteFooterProps = { contact: ContactLinks; year: number }

export function SiteFooter({ contact, year }: SiteFooterProps) {
  return (
    <footer data-field="arena" className="bg-sand py-12 text-sea">
      <div className="container-page flex flex-col items-center justify-between gap-8 sm:flex-row">
        <Logo className="text-3xl" />
        <div className="flex items-center gap-1">
          {contact.whatsapp ? (
            <Button asChild variant="ghost" size="icon" className="hover:text-terracotta">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsappIcon className="size-5" />
              </a>
            </Button>
          ) : null}
          {contact.instagram ? (
            <Button asChild variant="ghost" size="icon" className="hover:text-terracotta">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon className="size-5" />
              </a>
            </Button>
          ) : null}
        </div>
        <p className="text-sm text-ink-faint">© {year} Under One Roof · Da Nang</p>
      </div>
    </footer>
  )
}
