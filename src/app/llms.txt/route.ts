import { journalTitle, journalUrl } from '@/lib/content/journal'
import { getArticles } from '@/lib/data/articles'
import { landingSummary } from '@/lib/content/summary'
import { getLanding } from '@/lib/data/landing'

export const dynamic = 'force-static'

export async function GET() {
  const [landing, articles] = await Promise.all([getLanding(), getArticles(3)])
  const journal = articles.length
    ? [
        '',
        `## [${journalTitle}](${journalUrl()})`,
        ...articles.map(({ title, slug }) => `- [${title}](${journalUrl(slug)})`),
        '',
      ].join('\n')
    : ''
  return new Response(landingSummary(landing) + journal, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
