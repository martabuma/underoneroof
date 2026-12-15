import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

const LANDING_PATH = '/'

function revalidate(context: Record<string, unknown>) {
  if (context.disableRevalidate) return
  revalidatePath(LANDING_PATH)
}

export const revalidateLandingAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidate(req.context)
  return doc
}

export const revalidateLandingAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidate(req.context)
  return doc
}

export const revalidateLandingAfterGlobalChange: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidate(req.context)
  return doc
}
