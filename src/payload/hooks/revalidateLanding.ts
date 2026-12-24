import { revalidatePath } from 'next/cache'
import { after } from 'next/server'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

import { deployHook, syncHeroVideos } from '@/lib/heroVideos/deploy'
import { hasDeployedCopy, isSelectedVideo, selectionChanged } from '@/lib/heroVideos/videos'

const LANDING_PATH = '/'

function revalidate(context: Record<string, unknown>) {
  if (context.disableRevalidate) return
  revalidatePath(LANDING_PATH)
  revalidatePath('/llms.txt')
  revalidatePath('/journal')
  revalidatePath('/sitemap.xml')
}

function canSync(req: PayloadRequest) {
  return !req.context.disableRevalidate && Boolean(req.user && deployHook())
}

function scheduleVideoSync(req: PayloadRequest, changedMediaId?: number) {
  if (!canSync(req)) return
  const { payload } = req
  after(async () => {
    try {
      if ((await syncHeroVideos(payload, changedMediaId)) === 'failed') {
        payload.logger.error('Could not request a hero video deployment.')
      }
    } catch {
      payload.logger.error('Could not check the saved hero videos.')
    }
  })
}

export const revalidateLandingAfterChange: CollectionAfterChangeHook = ({
  collection,
  doc,
  operation,
  req,
}) => {
  revalidate(req.context)
  if (
    collection.slug === 'media' &&
    operation === 'update' &&
    req.file &&
    (doc.mimeType?.startsWith('video/') || hasDeployedCopy(doc.id))
  ) {
    scheduleVideoSync(req, doc.id)
  }
  return doc
}

export const syncHeroBeforeMediaDelete: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const mediaId = Number(id)
  if (!hasDeployedCopy(mediaId) || !canSync(req)) return
  const hero = await req.payload.findGlobal({ slug: 'hero', depth: 0, req })
  if (isSelectedVideo(hero, mediaId)) scheduleVideoSync(req)
}

export const revalidateLandingAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidate(req.context)
  return doc
}

export const revalidateLandingAfterGlobalChange: GlobalAfterChangeHook = ({
  doc,
  global,
  previousDoc,
  req,
}) => {
  revalidate(req.context)
  if (global.slug === 'hero' && selectionChanged(previousDoc, doc)) scheduleVideoSync(req)
  return doc
}
