# ADR-006 — Flat Component Structure

**Date:** 2026-03-22
**Status:** Accepted

---

## Decision

Flat `src/components/` directory, one file per component. Identical rationale
to Torched ADR-004.

Moon Garden's 12-section structure maps cleanly to 12 component files plus
3 utility components (StarField, OrbBg, Toast). All static and mock data
lives in `src/constants.js` — the single source of truth for:

- Mystic quotes (15 entries with author + source)
- Mood definitions (6 moods with element, planet, flower, affirmation)
- Testimonials, gallery images, ritual steps, perks, ticker quotes
- Lunar phase calculation function

This means all copy changes — quotes, mood descriptions, testimonial text —
require editing exactly one file.

```
src/
  App.jsx
  main.jsx
  index.css
  constants.js
  components/
    StarField.jsx      OrbBg.jsx
    Nav.jsx            Ticker.jsx
    Hero.jsx           MysticQuotes.jsx
    GardenDemo.jsx     Ritual.jsx
    Gallery.jsx        LunarWheel.jsx
    Grimoire.jsx       Testimonials.jsx
    CTA.jsx            Footer.jsx
    SignUpModal.jsx    Toast.jsx
```

**Revisit trigger:** > 25 components or any route beyond `/` added.
