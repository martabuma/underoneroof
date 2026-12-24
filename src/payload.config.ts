import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Articles } from './payload/collections/Articles'
import { Faqs } from './payload/collections/Faqs'
import { Media } from './payload/collections/Media'
import { Rooms } from './payload/collections/Rooms'
import { Users } from './payload/collections/Users'
import { isLocalDatabase } from './lib/db/isLocalDatabase'
import { About } from './payload/globals/About'
import { Area } from './payload/globals/Area'
import { Closing } from './payload/globals/Closing'
import { CommunityManager } from './payload/globals/CommunityManager'
import { Hero } from './payload/globals/Hero'
import { Included } from './payload/globals/Included'
import { SiteSettings } from './payload/globals/SiteSettings'
import { Villa } from './payload/globals/Villa'
import { Week } from './payload/globals/Week'
import { WhyDaNang } from './payload/globals/WhyDaNang'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const blobToken = process.env.BLOB_READ_WRITE_TOKEN

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Under One Roof' },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Articles, Rooms, Faqs, Media, Users],
  globals: [Hero, About, Included, Villa, Week, CommunityManager, WhyDaNang, Area, Closing, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    push: isLocalDatabase(process.env.DATABASE_URL),
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      alwaysInsertFields: true,
      clientUploads: true,
      token: blobToken,
      collections: {
        media: { disablePayloadAccessControl: true },
      },
    }),
  ],
})
