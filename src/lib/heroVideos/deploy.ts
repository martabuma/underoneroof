import type { Payload } from 'payload'

import { isSelectedVideo, resolveHeroVideos, type VideoCopy } from './videos'

export function deployHook() {
  const url = process.env.HERO_VIDEO_DEPLOY_HOOK_URL
  if (process.env.VERCEL_ENV !== 'production' || !url) return null
  return /^https:\/\/api\.vercel\.com\/v1\/integrations\/deploy\/prj_[\w-]+\/[\w-]+$/.test(url)
    ? url
    : null
}

export async function syncHeroVideos(
  payload: Payload,
  changedMediaId?: number,
  copies?: VideoCopy[],
) {
  const hook = deployHook()
  if (!hook) return 'disabled'
  const hero = await payload.findGlobal({ slug: 'hero', depth: 1 })
  if (changedMediaId !== undefined && !isSelectedVideo(hero, changedMediaId)) {
    return 'unrelated'
  }
  const { needsBuild, matchedByEtag } = await resolveHeroVideos(hero, copies)
  if (!needsBuild) return matchedByEtag ? 'refresh' : 'current'

  try {
    const response = await fetch(hook, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    return response.ok && (await response.json()).job?.id ? 'requested' : 'failed'
  } catch {
    return 'failed'
  }
}
