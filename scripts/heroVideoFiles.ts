import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { isLocalDatabase } from '@/lib/db/isLocalDatabase'
import { blobSource, type VideoCopy } from '@/lib/heroVideos/videos'
import type { Media } from '@/payload-types'

async function readVideo(media: Media) {
  const url = blobSource(media)
  if (url) {
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(60000) })
    const type = response.headers.get('content-type')?.split(';')[0]
    if (response.status !== 200 || type !== media.mimeType) {
      throw new Error(`Unexpected video response (${response.status}, ${type})`)
    }
    return { bytes: Buffer.from(await response.arrayBuffer()), etag: response.headers.get('etag') }
  }
  const name = media.filename
  if (
    process.env.VERCEL_ENV !== 'production' &&
    isLocalDatabase(process.env.DATABASE_URL) &&
    name &&
    path.basename(name) === name &&
    media.url === `/api/media/file/${name}`
  ) {
    return { bytes: await readFile(path.join('media', name)), etag: null }
  }
  throw new Error('Unexpected video source')
}

export async function copyVideo(media: Media, directory: string): Promise<VideoCopy> {
  const { id, url, mimeType, updatedAt, filesize } = media
  if (!url || (mimeType !== 'video/mp4' && mimeType !== 'video/webm')) {
    throw new Error('Unsupported video')
  }
  const { bytes, etag } = await readVideo(media)
  if (!bytes.length || bytes.length !== filesize) throw new Error('Incomplete video')
  const hash = createHash('sha256').update(bytes).digest('hex')
  const filename = `${hash}.${mimeType.slice('video/'.length)}`
  await writeFile(path.join(directory, filename), bytes)
  return { id, source: url, path: `/hero-videos/${filename}`, updatedAt, filesize, etag }
}
