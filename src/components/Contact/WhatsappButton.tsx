import { WhatsappIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'

type WhatsappButtonProps = { href: string; label: string; variant?: 'default' | 'light' }

export function WhatsappButton({ href, label, variant = 'default' }: WhatsappButtonProps) {
  return (
    <Button asChild size="lg" variant={variant}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <WhatsappIcon className="size-5" />
        {label}
      </a>
    </Button>
  )
}
