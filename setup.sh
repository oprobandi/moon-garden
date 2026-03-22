#!/data/data/com.termux/files/usr/bin/bash
# ─────────────────────────────────────────────────────
#  Moon Garden v1.0 — Termux Setup Script
#  Run once after unzipping.
#  Usage: chmod +x setup.sh && ./setup.sh
# ─────────────────────────────────────────────────────
set -e

REPO_NAME="moon-garden"

echo ""
echo "🌙 Moon Garden v1.0 — Termux Setup"
echo "────────────────────────────────────"

if [ ! -f "package.json" ]; then
  echo "❌  Run this script from inside the moon-garden/ directory."
  exit 1
fi

echo ""
echo "📦  Installing dependencies..."
npm install

echo ""
echo "🗂   Initialising git..."
git init
git add .
git commit -m "feat: Moon Garden v1.0.0 — initial launch build"

echo ""
echo "🐙  Creating public GitHub repo..."
gh repo create "$REPO_NAME" \
  --public \
  --description "Moon Garden — plant your emotions beneath the lunar cycle" \
  --source=. \
  --remote=origin \
  --push

echo ""
echo "✅  Pushed to: https://github.com/$(gh api user --jq .login)/$REPO_NAME"

echo ""
echo "🚀  Deploying to Vercel (CI build — Termux safe)..."
vercel --prod

echo ""
echo "🌙  Moon Garden is live."
