import { cn } from '@/lib/utils'

import { Emphasized } from './Emphasized'
import { Eyebrow } from './Eyebrow'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow?: string | null
  title: string
  lead?: string | null
  intro?: string | null
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  intro,
  align = 'left',
  tone = 'dark',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex max-w-3xl flex-col gap-heading',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow ? <Eyebrow className={cn(align === 'center' && 'justify-center')}>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          'font-display-soft text-title text-balance',
          tone === 'dark' ? 'text-sea' : 'text-sand',
        )}
      >
        <Emphasized text={title} emphasisClassName={tone === 'dark' ? 'text-terracotta' : 'text-gold-soft'} />
      </h2>
      {lead ? (
        <p className={cn('max-w-2xl text-lead font-semibold text-pretty', tone === 'dark' ? 'text-sea' : 'text-sand')}>
          {lead}
        </p>
      ) : null}
      {intro ? (
        <p
          className={cn(
            'max-w-2xl text-lead text-pretty',
            tone === 'dark' ? 'text-ink-muted' : 'text-sand/75',
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  )
}
