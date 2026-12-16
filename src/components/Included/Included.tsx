import { RiseWords } from '@/components/ui/RiseWords'
import { asMedia } from '@/lib/content/media'
import { FEATURES } from '@/lib/featureFlags'
import { cn } from '@/lib/utils'
import type { Included as IncludedContent } from '@/payload-types'

import { IncludedList } from './IncludedList'

type IncludedProps = { included: IncludedContent }

export function Included({ included }: IncludedProps) {
  const items = included.items ?? []
  if (!included.heading?.title || items.length === 0) return null
  const fallback = asMedia(included.photo)
  const entries = items.map((item, index) => ({
    id: item.id ?? String(index),
    title: item.title,
    text: item.text ?? null,
    photo: asMedia(item.photo) ?? fallback,
  }))
  return (
    <section id="included" data-field="terracotta" className="py-section text-on-field">
      <div className="container-page">
        <div
          className={cn(
            FEATURES.includedCard &&
              'field-arena rounded-card bg-field p-7 text-on-field sm:p-12 lg:p-16',
          )}
        >
          <div className="mb-content flex max-w-3xl flex-col gap-heading">
            <h2 className="font-display text-title font-bold">
              <RiseWords text={included.heading.title} />
            </h2>
            {included.heading.lead ? (
              <p className="text-lg font-bold text-pretty">{included.heading.lead}</p>
            ) : null}
          </div>
          <IncludedList items={entries} />
          {included.footnote ? (
            <p className="mt-content text-[0.9375rem]">{included.footnote}</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
