#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Rebuild the static site and update the gh-pages branch of the GitHub repo.
#
# Usage:
#   GITHUB_TOKEN=ghp_xxx ./scripts/deploy-github.sh
#   OWNER (default: vakildez)   REPO (default: karami)
# ---------------------------------------------------------------------------
set -euo pipefail

OWNER="${OWNER:-vakildez}"
REPO="${REPO:-karami}"
SITE_URL="${SITE_URL:-https://$OWNER.github.io/$REPO/}"
TOKEN="${GITHUB_TOKEN:?GITHUB_TOKEN is required}"

cd "$(dirname "$0")/.."
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' exit

# 1. copy the project into a temp workspace (API routes excluded from export)
rsync -a --exclude .git --exclude .next --exclude node_modules --exclude db \
      --exclude dev.log --exclude "*.log" ./ "$WORK/site/"
cp -al node_modules "$WORK/site/node_modules" 2>/dev/null || cp -a node_modules "$WORK/site/node_modules"

mv "$WORK/site/src/app/api" "$WORK/api-backup"
( cd "$WORK/site" && STATIC_EXPORT=1 NEXT_PUBLIC_SITE_URL="$SITE_URL" NEXT_PUBLIC_ASSET_BASE="/$REPO" bunx next build )
mv "$WORK/api-backup" "$WORK/site/src/app/api"

# 2. publish ./out to the orphan gh-pages branch
#    (out/ is wiped on every build, so the git repo lives in a separate dir)
PAGES_DIR="$WORK/pages"
mkdir -p "$PAGES_DIR"
cp -r "$WORK/site/out/." "$PAGES_DIR/"
touch "$PAGES_DIR/.nojekyll"
cd "$PAGES_DIR"
git init -q -b gh-pages
git config user.email "deploy@local"
git config user.name "deploy-bot"
git add -A
git commit -qm "Deploy static site — $(date -u '+%Y-%m-%d %H:%M UTC')"
git remote add origin "https://x-access-token:$TOKEN@github.com/$OWNER/$REPO.git"
git push -qf origin gh-pages

echo "✓ Deployed → https://$OWNER.github.io/$REPO/"
