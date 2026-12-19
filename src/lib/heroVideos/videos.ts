import { asMedia } from '@/lib/content/media'
import type { Hero, Media } from '@/payload-types'

type Selection = Pick<Hero, 'video' | 'videoPortrait'>
export type VideoCopy = Pick<Media, 'id' | 'updatedAt' | 'filesize'> & {
  source: string
  path: string
  etag: string | null
}

const deployed: VideoCopy[] = JSON.parse(process.env.HERO_VIDEO_MANIFEST ?? '[]')

export function hasDeployedCopy(id: number) {
  return deployed.some((copy) => copy.id === id)
}

function mediaId(value: Hero['video']) {
  return typeof value === 'number' ? value : value?.id
}

export function isSelectedVideo(hero: Selection, id: number) {
  return mediaId(hero.video) === id || mediaId(hero.videoPortrait) === id
}

export function selectionChanged(previous: Selection | undefined, next: Selection) {
  return (
    mediaId(previous?.video) !== mediaId(next.video) ||
    mediaId(previous?.videoPortrait) !== mediaId(next.videoPortrait)
  )
}

export function selectedVideos(hero: Selection) {
  const videos = new Map<number, Media>()
  for (const item of [hero.video, hero.videoPortrait]) {
    const media = asMedia(item)
    if (media?.mimeType === 'video/mp4' || media?.mimeType === 'video/webm') {
      videos.set(media.id, media)
    }
  }
  return Array.from(videos.values())
}

export function blobSource(media: Media) {
  if (!media.url?.startsWith('https://') || !URL.canParse(media.url)) return null
  const url = new URL(media.url)
  if (
    !/^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(url.hostname) ||
    url.port ||
    url.username ||
    url.password
  ) {
    return null
  }
  url.searchParams.set('v', media.updatedAt)
  return url.href
}

async function matchingCopy(media: Media, copies: VideoCopy[]) {
  const copy = copies.find((item) => item.id === media.id && item.source === media.url)
  if (!copy || copy.filesize !== media.filesize) return null
  if (copy.updatedAt === media.updatedAt) return copy
  const url = blobSource(media)
  if (!url || !copy.etag) return null
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      redirect: 'error',
      signal: AbortSignal.timeout(3000),
    })
    return response.ok && response.headers.get('etag') === copy.etag ? copy : null
  } catch {
    return null
  }
}

export async function resolveHeroVideos(hero: Hero, copies = deployed) {
  const videos = selectedVideos(hero)
  const matches = await Promise.all(videos.map((video) => matchingCopy(video, copies)))
  function resolve(value: Hero['video']) {
    const media = videos.find((item) => item.id === mediaId(value))
    if (!media) return null
    const copy = matches.find((item) => item?.id === media.id)
    return { ...media, url: copy?.path ?? blobSource(media) ?? media.url }
  }
  return {
    hero: { ...hero, video: resolve(hero.video), videoPortrait: resolve(hero.videoPortrait) },
    needsBuild: matches.length !== copies.length || matches.includes(null),
    matchedByEtag: matches.some(
      (copy, index) => copy && copy.updatedAt !== videos[index].updatedAt,
    ),
  }
}
