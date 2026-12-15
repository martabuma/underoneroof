import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { Faq as FaqItem } from '@/payload-types'

type FaqProps = { title: string; faqs: FaqItem[] }

export function Faq({ title, faqs }: FaqProps) {
  if (faqs.length === 0) return null
  return (
    <section id="faq" data-field="arena" className="bg-sand-deep py-section text-sea">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={title} className="lg:sticky lg:top-32" />
        </div>
        <Reveal delay={0.1} className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t border-sea/10">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={String(faq.id)}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="whitespace-pre-line">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
