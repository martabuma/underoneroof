import { InstagramIcon, WhatsappIcon } from '@/components/ui/BrandIcons'
import { BuiltByCredit } from '@/components/ui/BuiltByCredit'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/Logo'
import type { ContactLinks } from '@/lib/content/contact'

type SiteFooterProps = { contact: ContactLinks; year: number }

export function SiteFooter({ contact, year }: SiteFooterProps) {
  return (
    <footer data-field="arena" className="bg-sand py-12 text-sea">
      <div className="container-page flex flex-col items-center gap-8 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-y-10">
        <Logo className="text-3xl sm:justify-self-start" />
        <div className="flex items-center gap-1">
          {contact.whatsapp ? (
            <Button asChild variant="ghost" size="icon" className="hover:text-terracotta">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsappIcon className="size-5" />
              </a>
            </Button>
          ) : null}
          {contact.instagram ? (
            <Button asChild variant="ghost" size="icon" className="hover:text-terracotta">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon className="size-5" />
              </a>
            </Button>
          ) : null}
        </div>
        <p className="text-sm text-ink-faint sm:justify-self-end">
          © {year} Under One Roof · Da Nang
        </p>
        <BuiltByCredit className="mt-4 sm:col-span-3 sm:mt-0 sm:justify-self-center" />
      </div>
    </footer>
  )
}
