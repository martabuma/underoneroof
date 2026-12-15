set -e
if [ "$VERCEL_ENV" = "production" ]; then
  pnpm payload migrate
fi
pnpm build
