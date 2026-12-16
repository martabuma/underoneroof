import { WhatsappButton } from '@/components/Contact/WhatsappButton'
import { Reveal } from '@/components/ui/Reveal'
import type { Villa } from '@/payload-types'

type JoinStepsProps = {
  title: string
  steps: NonNullable<Villa['joinSteps']>
  whatsapp: string | null
  ctaLabel: string
}

export function JoinSteps({ title, steps, whatsapp, ctaLabel }: JoinStepsProps) {
  if (steps.length === 0) return null
  return (
    <div className="mt-group rounded-card bg-sand-deep/70 p-8 sm:p-12">
      <Reveal>
        <h3 className="font-display-soft text-display-md text-sea">{title}</h3>
      </Reveal>
      <ol className="mt-content grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, index) => (
          <Reveal
            as="li"
            key={step.id ?? index}
            delay={index * 0.12}
            className="flex flex-col gap-3"
          >
            <span className="font-display-soft text-4xl text-terracotta tabular-nums">
              {index + 1}
            </span>
            <h4 className="text-lg font-semibold text-sea">{step.title}</h4>
            {step.text ? (
              <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{step.text}</p>
            ) : null}
          </Reveal>
        ))}
      </ol>
      {whatsapp ? (
        <Reveal delay={0.4} className="mt-content">
          <WhatsappButton href={whatsapp} label={ctaLabel} />
        </Reveal>
      ) : null}
    </div>
  )
}
