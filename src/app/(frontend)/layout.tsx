import type { Metadata, Viewport } from 'next'
import { Figtree, Literata } from 'next/font/google'
import type { ReactNode } from 'react'

import { MotionProvider } from '@/components/ui/MotionProvider'
import { siteMetadata } from '@/lib/content/metadata'
import { getLanding } from '@/lib/data/landing'
import { HERO_FIELD } from '@/lib/featureFlags'

import './globals.css'

const literata = Literata({
  subsets: ['latin'],
  variable: '--font-literata',
  axes: ['opsz'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings, hero } = await getLanding()
  return siteMetadata(settings, hero)
}

export const viewport: Viewport = {
  themeColor: '#faf5eb',
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-field={HERO_FIELD} className={`${literata.variable} ${figtree.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
