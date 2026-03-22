# ADR-007 — Vercel Deployment (Termux-Safe Configuration)

**Date:** 2026-03-22
**Status:** Accepted

---

## Decision

Identical platform choice as Torched ADR-007. Vercel with a critical
Termux-specific configuration: `deploy` script is `vercel --prod` only,
with **no local `vite build` step**.

---

## The Termux Constraint

Termux on Android crashes during local Vite production builds due to the
workbox/terser service worker generation step (confirmed in shaka-zulu
v1.1.0 and documented there). Vercel's CI build environment runs cleanly.

```json
"scripts": {
  "dev":     "vite --host",
  "build":   "vite build",
  "deploy":  "vercel --prod"
}
```

The `--host` flag on `dev` exposes the Vite server on `0.0.0.0`, making
it accessible from Android Chrome on the same device at `http://localhost:5173`
or from any device on the same network.

---

## Deploy Workflow (Termux)

```bash
# First deploy
chmod +x setup.sh && ./setup.sh

# Subsequent deploys
git add .
git commit -m "feat: description"
git push
npm run deploy
```

---

## Environment Variables (v1.1)

When Supabase is added, set via Vercel dashboard:

| Key                         | Environment | Notes                          |
|-----------------------------|-------------|--------------------------------|
| `VITE_SUPABASE_URL`         | All         | Public — safe to expose        |
| `VITE_SUPABASE_ANON_KEY`    | All         | Public — RLS protects the data |
| `RESEND_API_KEY`            | Production  | Server only — Edge Function    |

Never prefix server secrets with `VITE_` — Vite inlines `VITE_*` into
the client bundle at build time.
