import config from '@payload-config'
import path from 'path'
import { getPayload, type Payload } from 'payload'

import { isLocalDatabase } from '@/lib/db/isLocalDatabase'

import { landingGlobals, SEED_FAQS } from './content'
import { SEED_MEDIA, SEED_ROOMS, type SeedMediaEntry, type SeedMediaKey } from './media'

const context = { disableRevalidate: true }

function storedFilename(file: string) {
  const { name, ext } = path.parse(file)
  return ext === '.mp4' ? file : `${name}.webp`
}

async function upsertMedia(payload: Payload, assetsDir: string, entry: SeedMediaEntry) {
  const data = { alt: entry.alt, focalX: entry.focalX, focalY: entry.focalY }
  const found = await payload.find({
    collection: 'media',
    where: { filename: { equals: storedFilename(entry.file) } },
    limit: 1,
    depth: 0,
  })
  const current = found.docs[0]
  if (current) {
    await payload.update({ collection: 'media', id: current.id, data, context })
    return current.id
  }
  const doc = await payload.create({ collection: 'media', data, filePath: path.join(assetsDir, entry.file), context })
  return doc.id
}

async function seedMedia(payload: Payload, assetsDir: string) {
  const ids = {} as Record<SeedMediaKey, number>
  for (const [key, entry] of Object.entries(SEED_MEDIA) as [SeedMediaKey, SeedMediaEntry][]) {
    ids[key] = await upsertMedia(payload, assetsDir, entry)
  }
  return ids
}

async function seedRoomPhotos(payload: Payload, assetsDir: string, slug: string, count: number, roomName: string) {
  const ids: number[] = []
  for (let index = 1; index <= count; index += 1) {
    ids.push(
      await upsertMedia(payload, assetsDir, { file: `room-${slug}-${index}.jpg`, alt: `${roomName} at Under One Roof coliving villa, Da Nang, photo ${index}` }),
    )
  }
  return ids
}

async function clearLists(payload: Payload) {
  for (const collection of ['rooms', 'faqs'] as const) {
    await payload.delete({ collection, where: { id: { exists: true } }, context })
  }
}

async function seed() {
  const assetsDir = process.env.SEED_ASSETS_DIR
  if (!assetsDir) throw new Error('Set SEED_ASSETS_DIR to the folder with the seed photos and video.')
  if (!isLocalDatabase(process.env.DATABASE_URL) && !process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error('Set BLOB_READ_WRITE_TOKEN to seed a remote database, or the media files never reach Blob.')
  }

  const payload = await getPayload({ config })
  const existing = await payload.count({ collection: 'rooms' })
  if (existing.totalDocs > 0 && process.env.SEED_FORCE !== '1') {
    payload.logger.warn('Content already exists. Nothing was changed. Run with SEED_FORCE=1 to replace it.')
    process.exit(0)
  }
  if (process.env.SEED_FORCE === '1') await clearLists(payload)

  const media = await seedMedia(payload, assetsDir)

  for (const room of SEED_ROOMS) {
    const photos = await seedRoomPhotos(payload, assetsDir, room.slug, room.photos, room.name)
    await payload.create({
      collection: 'rooms',
      data: {
        name: room.name,
        tagline: room.tagline,
        bed: room.bed,
        bathroom: room.bathroom,
        status: 'available',
        photos,
      },
      context,
    })
  }

  const globals = landingGlobals(media)
  await payload.updateGlobal({ slug: 'hero', data: globals.hero, context })
  await payload.updateGlobal({ slug: 'about', data: globals.about, context })
  await payload.updateGlobal({ slug: 'included', data: globals.included, context })
  await payload.updateGlobal({ slug: 'villa', data: globals.villa, context })
  await payload.updateGlobal({ slug: 'week', data: globals.week, context })
  await payload.updateGlobal({ slug: 'community-manager', data: globals['community-manager'], context })
  await payload.updateGlobal({ slug: 'why-da-nang', data: globals['why-da-nang'], context })
  await payload.updateGlobal({ slug: 'area', data: globals.area, context })
  await payload.updateGlobal({ slug: 'closing', data: globals.closing, context })
  await payload.updateGlobal({ slug: 'site-settings', data: globals['site-settings'], context })

  for (const faq of SEED_FAQS) {
    await payload.create({ collection: 'faqs', data: faq, context })
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL
  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  if (adminEmail && adminPassword) {
    const users = await payload.count({ collection: 'users', where: { email: { equals: adminEmail } } })
    if (users.totalDocs === 0) {
      await payload.create({ collection: 'users', data: { email: adminEmail, password: adminPassword }, context })
    }
  }

  payload.logger.info('Seed finished.')
  process.exit(0)
}

await seed()
