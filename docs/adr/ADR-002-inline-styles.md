# ADR-002 — Inline Styles over Tailwind

**Date:** 2026-03-22
**Status:** Accepted

---

## Decision

Identical rationale to Torched ADR-001. Inline styles with CSS custom properties
in `index.css` give complete creative control without a compiler step.

Moon Garden requires an unusual number of one-off values — specific gold opacities,
animation delays tied to element index, dynamic colours derived from mood data.
Tailwind's scale would require extensive `arbitrary value` usage (`text-[rgba(201,168,76,0.35)]`)
which eliminates its primary benefit of constraint.

---

## Consequences

CSS custom properties (`--gold`, `--void`, `--parch`, etc.) provide the design-token
layer. All keyframes live in `index.css`. Component-specific pseudo-states handled
via `onMouseEnter`/`onMouseLeave`. The grain texture overlay uses an inline SVG
data URI in `body::after` — this would be awkward in Tailwind.

**Revisit trigger:** Team > 3 developers or Storybook integration needed.
