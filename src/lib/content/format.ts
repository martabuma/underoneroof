const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Ho_Chi_Minh' })
const DATE_FORMAT_YEAR = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Ho_Chi_Minh',
})

export function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDateRange(start: string | null | undefined, end: string | null | undefined): string | null {
  if (!start || !end) return null
  const from = new Date(start)
  const to = new Date(end)
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return null
  return `${DATE_FORMAT.format(from)} – ${DATE_FORMAT_YEAR.format(to)}`
}

const ARTICLE_DATE = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'Asia/Ho_Chi_Minh',
})

export function formatArticleDate(date: string) {
  return ARTICLE_DATE.format(new Date(date))
}
