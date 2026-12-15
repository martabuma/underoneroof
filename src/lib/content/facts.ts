import type { SiteSetting } from '@/payload-types'

import { formatDateRange } from './format'

export function popUpFacts(settings: SiteSetting): string[] {
  const facts: string[] = []
  const dates = formatDateRange(settings.startDate, settings.endDate)
  if (dates) facts.push(dates)
  if (settings.places) facts.push(`Only ${settings.places} spots`)
  return facts
}
