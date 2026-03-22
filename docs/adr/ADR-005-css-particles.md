# ADR-005 — CSS-Only Particle Bursts over Canvas API

**Date:** 2026-03-22
**Status:** Accepted

---

## Context

The original MoodGarden prototype used a `<canvas>` element with a `requestAnimationFrame`
loop for particle effects. This worked but introduced a persistent animation loop running
even when no particles were active, and the canvas `ctx` reference had to be managed
carefully across React's render cycle.

---

## Decision

Replace the Canvas particle system with **CSS custom property particle bursts**:

```jsx
// Each particle uses CSS variables for its trajectory
<div style={{
  "--bx": `${dx}px`,
  "--by": `${dy}px`,
  animation: "burstPart .9s ease-out forwards",
}} />
```

```css
@keyframes burstPart {
  to { transform: translate(var(--bx), var(--by)) scale(0); opacity: 0; }
}
```

Burst components are mounted on planting and unmounted after 1.6s via `setTimeout`.
No persistent animation loop. No canvas context management.

---

## Consequences

### Positive
- Zero `requestAnimationFrame` overhead between plantings
- Burst geometry computed once via `useMemo` — no re-calculation on re-renders
- GPU-composited CSS transforms — smoother than canvas `fillRect` on mobile
- No canvas sizing/DPR issues on high-density Android screens

### Negative
- Maximum ~20 particles per burst (CSS animation per-element overhead)
  vs canvas which can handle hundreds
- No particle-particle interaction (not needed for this use case)

---

## Revisit Trigger

If a full-screen ambient particle field (stars reacting to mood) is added in v1.2,
reintroduce canvas for that specific layer only. The planting burst effect stays CSS.
