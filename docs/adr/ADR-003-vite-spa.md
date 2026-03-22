# ADR-003 — Vite SPA over Next.js

**Date:** 2026-03-22
**Status:** Accepted

---

## Decision

Identical strategic rationale to Torched ADR-002. Moon Garden v1.0 is a
single-page marketing site + interactive demo. No server-rendered data,
no auth routes, no API calls at launch.

Vite's sub-300ms HMR was particularly important here because the mystical
aesthetic required many small visual adjustments — colour opacities, animation
timings, border glow values — that demanded rapid feedback cycles.

---

## Moon Garden Specific Consequence

The live lunar phase calculation (`getLunarPhase()` in `constants.js`) runs
entirely client-side. This is intentional — no server needed, no stale cache
risk, always accurate to the user's local time.

**Revisit trigger:** When `/dashboard` (authenticated, per-user garden history)
is added in v1.1. That feature will require Next.js App Router + Supabase.
