import type { ReactNode } from 'react'

import { JournalFrame } from '@/components/Journal/JournalFrame'

export default function JournalLayout({ children }: { children: ReactNode }) {
  return <JournalFrame>{children}</JournalFrame>
}
