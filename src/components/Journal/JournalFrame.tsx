import type { ReactNode } from 'react'

import { SiteFooter } from '@/components/SiteFooter/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader/SiteHeader'
import { siteHeaderProps } from '@/lib/content/siteHeader'
import { getSiteContent } from '@/lib/data/landing'

export async function JournalFrame({
  children,
  hasJournal = true,
}: {
  children: ReactNode
  hasJournal?: boolean
}) {
  const header = siteHeaderProps(await getSiteContent(), false)
  return (
    <div className="field-arena flex min-h-screen flex-col bg-sand text-sea">
      <SiteHeader {...header} hasJournal={hasJournal} />
      <main className="container-page flex-1 pt-32 pb-section [overflow-wrap:anywhere]">
        {children}
      </main>
      <SiteFooter contact={header.contact} year={new Date().getFullYear()} />
    </div>
  )
}
