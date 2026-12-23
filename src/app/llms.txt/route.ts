import { landingSummary } from '@/lib/content/summary'
import { getLanding } from '@/lib/data/landing'

export const dynamic = 'force-static'

export async function GET() {
  return new Response(landingSummary(await getLanding()), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
