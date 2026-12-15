export type R2Config = {
  bucket: string
  endpoint: string
  accessKeyId: string
  secretAccessKey: string
  publicUrl: string
}

type Env = Record<string, string | undefined>

export function r2Config(env: Env): R2Config | null {
  const config = {
    bucket: env.R2_BUCKET,
    endpoint: env.R2_ENDPOINT,
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    publicUrl: env.R2_PUBLIC_URL?.replace(/\/+$/, ''),
  }
  const values = Object.values(config)
  if (values.every((value) => !value)) return null
  const missing = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([key]) => key)
  if (missing.length > 0) {
    throw new Error(`Incomplete R2 configuration, missing: ${missing.join(', ')}`)
  }
  return config as R2Config
}
