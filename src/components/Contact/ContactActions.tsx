import { ArrowUpRight } from 'lucide-react'

import { InstagramIcon, WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import type { ContactLinks } from '@/lib/content/contact'
import { cn } from '@/lib/utils'

type ContactActionsProps = {
  contact: ContactLinks
  tone?: 'dark' | 'light'
  whatsappLabel?: string
  className?: string
}

export function ContactActions({
  contact,
  tone = 'dark',
  whatsappLabel = 'Chat on WhatsApp',
  className,
}: ContactActionsProps) {
  if (!contact.whatsapp && !contact.instagram) return null
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {contact.whatsapp ? (
        <Button asChild size="lg" variant={tone === 'light' ? 'light' : 'default'}>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsappIcon className="size-5" />
            {whatsappLabel}
          </a>
        </Button>
      ) : null}
      {contact.instagram ? (
        <Button asChild size="lg" variant={tone === 'light' ? 'outline-light' : 'outline'}>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon className="size-5" />
            {contact.instagramHandle ? `@${contact.instagramHandle}` : 'Instagram'}
            <ArrowUpRight className="opacity-60 transition-transform duration-500 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
          </a>
        </Button>
      ) : null}
    </div>
  )
}
