# ADR-001 — Cinzel + Crimson Pro Typography Pairing

**Date:** 2026-03-22
**Status:** Accepted

---

## Context

Moon Garden's identity is mystical, ancient, and contemplative. The typography must
carry weight equivalent to an illuminated manuscript — it cannot be neutral.

Three pairings were evaluated:

| Display              | Body              | Verdict                                              |
|----------------------|-------------------|------------------------------------------------------|
| Cinzel Decorative    | Crimson Pro       | ✅ Chosen — Roman inscriptions meet candlelit serif  |
| Cormorant Garamond   | DM Sans           | Too refined; DM Sans reads corporate                 |
| Playfair Display     | Space Mono        | Already used by Torched — identity conflict          |
| IM Fell English      | Spectral          | Authentic but low x-height hurts readability         |

---

## Decision

**Cinzel Decorative** (display headings, logo, section titles) — modelled on classical
Roman inscriptions. The all-caps letterforms carry a gravitas that no other free font
achieves. Paired with regular **Cinzel** for subheadings and nav.

**Crimson Pro** (all body text, quotes, captions, UI labels) — a high-quality old-style
serif optimised for screen. Its italic cuts are exceptional — this is the workhorse of
the mystical voice. Light (300) weight for atmospheric copy; 400 for readable body;
600 for emphasis.

Both loaded from Google Fonts via `index.html` preconnect and preload.

---

## Consequences

### Positive
- Cinzel Decorative is immediately distinctive — no SaaS product uses it
- Crimson Pro italic carries the meditative, literary tone of the mystic quotes
- The pairing creates clear typographic hierarchy: Cinzel = the sacred / Crimson = the personal
- Both free, no licensing risk

### Negative
- Cinzel Decorative is display-only — never use below 18px or it becomes unreadable
- Crimson Pro at light weight (300) on dark backgrounds needs careful contrast tuning
- Four font files loaded (CD regular, C regular, CP 300/400/600 + italics)

---

## Revisit Trigger

If performance audits show font load as a Core Web Vitals issue, self-host both
fonts via `/public/fonts/` and replace the Google Fonts `@import` with `@font-face`.
