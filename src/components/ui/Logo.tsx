import { cn } from '@/lib/utils'

type LogoProps = {
  lockup?: 'stack' | 'two-line'
  className?: string
}

export function Logo({ lockup = 'stack', className }: LogoProps) {
  return (
    <span
      className={cn(
        'font-display inline-flex flex-col items-center leading-[0.86] font-bold tracking-[-0.02em]',
        className,
      )}
    >
      <span className="text-logo-first">under</span>
      <span className="text-logo-second">1 roof</span>
      {lockup === 'stack' ? (
        <span className="mt-[0.3em] font-sans text-[0.36em] leading-none font-semibold tracking-[0.18em] text-logo-tag uppercase">
          Coliving
        </span>
      ) : null}
    </span>
  )
}
