# Under One Roof

Landing page for Under One Roof, a one-month coliving pop-up in Da Nang, with a Payload CMS admin where the host edits every section.

## Stack

- Next.js App Router with Payload CMS in the same app: `src/app/(frontend)` is the site, `src/app/(payload)` is the admin at `/admin` and the API.
- Postgres: local Docker in development, Neon in production.
- Media: local `/media` folder in development, Vercel Blob in production (`BLOB_READ_WRITE_TOKEN`, injected when the Blob store is connected to the Vercel project).
- Hosting: Vercel.

## Local setup

Requirements: Node 22 (`.nvmrc`), pnpm 10, Docker.

```bash
cp .env.example .env    # set PAYLOAD_SECRET to any long random string
pnpm install
pnpm db:up              # Postgres on port 3241
pnpm dev                # http://localhost:3240
```

Optional sample content (copy and photos from a local folder):

```bash
SEED_ASSETS_DIR=/path/to/photos SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD=change-me pnpm seed
```

Without `SEED_ADMIN_*`, open `/admin` and create the first user there.

## Hero videos on Vercel

Production builds copy both selected videos from Blob into `public/hero-videos`. The file names
depend on the contents. The generated files and `build/hero-videos.json` stay out of Git.
If a copy is missing or out of date, the page uses the original upload for that video.

Create a [Deploy Hook](https://vercel.com/docs/deploy-hooks) for the production branch `main`.
Set these secrets only in the project's Production environment before the first deployment.

- `HERO_VIDEO_DEPLOY_HOOK_URL` holds the full hook URL.
- `CRON_SECRET` holds a separate random secret for the [daily check](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs).

An admin save that changes a selected video requests a build after the response. The daily
check requests another build only while the copies are out of date. A missing hook disables
automatic builds. A missing cron secret disables the daily check. Previews use the original uploads.

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm test:videos
pnpm check:tokens       # every design token is known to tailwind-merge
pnpm test:e2e           # Playwright, reuses the dev server
```

After changing a Payload collection or global, run `pnpm generate:types` and `pnpm generate:importmap`.
