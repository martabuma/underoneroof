set -e
if [ "$VERCEL_ENV" = "production" ]; then
  pnpm payload migrate
  pnpm payload run scripts/prepareHeroVideos.ts
fi
pnpm build
