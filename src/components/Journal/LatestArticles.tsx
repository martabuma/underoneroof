import Link from 'next/link'
import type { ComponentProps } from 'react'

import { SectionHeading } from '@/components/ui/SectionHeading'
import { journalIntro, journalPath, journalTitle } from '@/lib/content/journal'

import { ArticleCards } from './ArticleCards'

export function LatestArticles({ articles }: ComponentProps<typeof ArticleCards>) {
  if (!articles.length) return null
  return (
    <section className="bg-sand py-section text-sea">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title={journalTitle} intro={journalIntro} />
          <Link
            href={journalPath}
            className="font-semibold text-terracotta underline underline-offset-4"
          >
            View all articles
          </Link>
        </div>
        <ArticleCards articles={articles} heading="h3" />
      </div>
    </section>
  )
}
