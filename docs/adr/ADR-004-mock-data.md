# ADR-004 — Mock Garden Data for v1.0

**Date:** 2026-03-22
**Status:** Accepted

---

## Context

Moon Garden's value proposition requires a persistent backend: user accounts,
mood entries stored with timestamps and lunar phase context, pattern analytics
over 28+ days. None of this exists in v1.0.

---

## Decision

Launch with fully client-side session state only. Garden plantings live in React
`useState` — they vanish on page reload. The 3-plant free trial gate triggers signup
after the third planting, but the signup itself stores nothing.

The "47,291 gardens blooming" stat in the modal is hardcoded.

This mirrors the same validated-before-built approach used in Torched ADR-003.

---

## Rationale

Supabase integration (the chosen backend for v1.1) requires:
- Database schema design for mood entries
- Row-level security policies
- Auth flow (magic link or OAuth)
- Dashboard route with data visualisation

This is a full sprint of work. Shipping the UX first validates the planting
mechanic and conversion funnel before investing in persistence infrastructure.

---

## Mitigations

- The session garden is genuinely functional — flowers grow, affirmations show,
  bursts fire. The experience feels real even without persistence.
- Signup confirmation copy says "Your garden has been planted" which is emotionally
  true even if technically aspirational.
- v1.1 Supabase integration is the top post-launch engineering priority.

---

## Revisit Trigger

Implement Supabase persistence in v1.1. The data model:

```sql
CREATE TABLE mood_entries (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    uuid REFERENCES auth.users NOT NULL,
  mood_key   text NOT NULL,
  note       text,
  lunar_phase text NOT NULL,
  lunar_pct  integer,
  planted_at timestamptz DEFAULT now()
);
```
