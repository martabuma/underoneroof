export const WEEK_DAYS = [
  { value: 'mon', label: 'Monday', short: 'Mon' },
  { value: 'tue', label: 'Tuesday', short: 'Tue' },
  { value: 'wed', label: 'Wednesday', short: 'Wed' },
  { value: 'thu', label: 'Thursday', short: 'Thu' },
  { value: 'fri', label: 'Friday', short: 'Fri' },
  { value: 'sat', label: 'Saturday', short: 'Sat' },
  { value: 'sun', label: 'Sunday', short: 'Sun' },
] as const

export type WeekDay = (typeof WEEK_DAYS)[number]['value']

export const WEEK_TONES = ['navy', 'terracotta', 'gold', 'navy-soft', 'arena'] as const

export type WeekTone = (typeof WEEK_TONES)[number]

export type WeekEventInput = {
  startDay: WeekDay
  span?: number | null
  when?: string | null
}

export type WeekPlacement = { start: number; span: number; row: number }

const DAY_COUNT = WEEK_DAYS.length

function dayIndex(day: WeekDay): number {
  return WEEK_DAYS.findIndex((entry) => entry.value === day)
}

function clampSpan(start: number, span: number | null | undefined): number {
  const wanted = Math.max(1, Math.round(span ?? 1))
  return Math.min(wanted, DAY_COUNT - start)
}

export function placeWeekEvents(events: WeekEventInput[]): WeekPlacement[] {
  const rows: boolean[][] = []
  return events.map((event) => {
    const start = Math.max(0, dayIndex(event.startDay))
    const span = clampSpan(start, event.span)
    const days = Array.from({ length: span }, (_, offset) => start + offset)
    let row = rows.findIndex((taken) => days.every((day) => !taken[day]))
    if (row === -1) {
      rows.push(Array<boolean>(DAY_COUNT).fill(false))
      row = rows.length - 1
    }
    days.forEach((day) => {
      rows[row][day] = true
    })
    return { start, span, row }
  })
}

export function weekRowCount(placements: WeekPlacement[]): number {
  return placements.reduce((max, placement) => Math.max(max, placement.row + 1), 0)
}

export function weekEventLabel(event: WeekEventInput): string {
  if (event.when) return event.when
  const start = Math.max(0, dayIndex(event.startDay))
  const span = clampSpan(start, event.span)
  const first = WEEK_DAYS[start].label
  if (span === 1) return first
  if (start === 0 && span === 5) return 'Weekdays'
  if (start === 5 && span === 2) return 'Weekend'
  return `${first} to ${WEEK_DAYS[start + span - 1].label}`
}
