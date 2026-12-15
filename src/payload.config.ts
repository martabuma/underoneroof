import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { r2Config } from './lib/storage/r2Config'
import { Faqs } from './payload/collections/Faqs'
import { Media } from './payload/collections/Media'
import { Rooms } from './payload/collections/Rooms'
import { Users } from './payload/collections/Users'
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

const r2 = r2Config(process.env)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Under One Roof' },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Rooms, Faqs, Media, Users],
  globals: [Hero, About, Included, Villa, Week, CommunityManager, WhyDaNang, Area, Closing, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: Boolean(r2),
      clientUploads: true,
      bucket: r2?.bucket ?? '',
      collections: {
        media: {
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) =>
            [r2?.publicUrl, prefix, filename].filter(Boolean).join('/'),
        },
      },
      config: {
        endpoint: r2?.endpoint,
        region: 'auto',
        forcePathStyle: true,
        credentials: {
          accessKeyId: r2?.accessKeyId ?? '',
          secretAccessKey: r2?.secretAccessKey ?? '',
        },
      },
    }),
  ],
})
