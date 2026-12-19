import { revalidatePath } from 'next/cache'
import { after } from 'next/server'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

import { deployHook, syncHeroVideos } from '@/lib/heroVideos/deploy'
import { hasDeployedCopy, selectionChanged } from '@/lib/heroVideos/videos'

const LANDING_PATH = '/'

function revalidate(context: Record<string, unknown>) {
  if (context.disableRevalidate) return
  revalidatePath(LANDING_PATH)
}

function scheduleVideoSync(req: PayloadRequest, changedMediaId?: number) {
  if (req.context.disableRevalidate || !req.user || !deployHook()) return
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

export const revalidateLandingAfterDelete: CollectionAfterDeleteHook = ({
  collection,
  doc,
  req,
}) => {
  revalidate(req.context)
  if (collection.slug === 'media' && hasDeployedCopy(doc.id)) scheduleVideoSync(req, doc.id)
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
