import config from '@payload-config'
import { mkdir, readdir, unlink, writeFile } from 'node:fs/promises'
import { getPayload } from 'payload'

import { selectedVideos, type VideoCopy } from '@/lib/heroVideos/videos'

import { copyVideo } from './heroVideoFiles'

const directory = 'public/hero-videos'
const payload = await getPayload({ config })
try {
  const hero = await payload.findGlobal({ slug: 'hero', depth: 1 })
  await mkdir(directory, { recursive: true })
  await mkdir('build', { recursive: true })
  const copies: VideoCopy[] = []
  for (const video of selectedVideos(hero)) {
    try {
      copies.push(await copyVideo(video, directory))
    } catch {
      payload.logger.warn(`Hero video ${video.id} could not be copied. Using its original URL.`)
    }
  }
  for (const name of await readdir(directory)) {
    if (
      /^[a-f0-9]{64}\.(mp4|webm)$/.test(name) &&
      !copies.some((copy) => copy.path === `/hero-videos/${name}`)
    ) {
      await unlink(`${directory}/${name}`)
    }
  }
  await writeFile('build/hero-videos.json', JSON.stringify(copies))
  payload.logger.info(`Prepared ${copies.length} hero videos.`)
} finally {
  await payload.destroy()
}
