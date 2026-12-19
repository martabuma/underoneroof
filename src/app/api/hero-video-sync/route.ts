import config from '@payload-config'
import { getPayload } from 'payload'

import { deployHook, syncHeroVideos } from '@/lib/heroVideos/deploy'

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response(null, { status: 401 })
  }
  if (!deployHook()) return new Response(null, { status: 503 })
  const payload = await getPayload({ config })
  const result = await syncHeroVideos(payload)
  return Response.json({ result }, { status: result === 'failed' ? 502 : 200 })
}
