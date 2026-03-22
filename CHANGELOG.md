# Changelog — Moon Garden

All notable changes documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html)

---

## [Unreleased]

### Planned — v1.1
- Supabase backend: user auth, persistent garden storage
- `/dashboard` route: 28-day lunar garden map visualisation
- Real mood pattern analytics (dominant element per phase, etc.)
- Weekly transmission email (Resend API)
- Shareable garden portrait (Vercel OG image generation)
- LinkedIn / Google SSO
- Mobile-responsive pass
- Dark / sepia theme toggle
- Cover letter roasting integration (cross-project)

### Planned — v1.2
- Mystic library: full searchable grimoire of quotes by author
- Push notifications for nightly planting reminders
- Community garden: opt-in public bloom feed
- Lunar calendar export (iCal format)

---

## [1.0.0] — 2026-03-22

> *"The first seed has been planted beneath the moon."*

### Added

**Core Experience**
- Interactive garden demo — mood picker, note field, flower planting — all before signup
- 6 elemental moods: Luminous (Sun/Fire), Serene (Moon/Water), Wistful (Saturn/Ether),
  Restless (Mars/Air), Shadowed (Mercury/Earth), Grateful (Jupiter/Wood)
- Each mood carries a planet, element, flower, affirmation, and particle burst colour
- 3 free plantings per session — gates to signup on the 4th plant
- Particle burst animation on planting using CSS custom properties
- Flower bed renders planted blooms with `growIn` + `sway` animations
- Live lunar phase calculation (accurate based on known New Moon epoch)
- All 8 phases shown in `LunarWheel` with energy descriptions

**Design System**
- Cinzel Decorative (display) + Cinzel (serif) + Crimson Pro (body) typography
- Deep void palette: `--void #06040f`, `--gold #c9a84c`, `--silver #c4bdd6`, `--parch #e8e0ce`
- Grain texture overlay via inline SVG noise filter (CSS `body::after`)
- Memoized 120-star field — zero re-render flicker
- 4 ambient orb background elements with slow float animation
- Decorative rotating ring geometry (CSS-only mandala effect)
- Candle flicker animation on all moon phase symbols
- Gold shimmer text effect on key display elements
- Ornamental corner bracket decorations

**Sections (12 total)**
- `Hero` — full-bleed cosmic nebula bg, live lunar badge, two CTAs, scroll pulse
- `MysticQuotes` — 15 rotating quotes from Manly P. Hall, Neville Goddard,
  Helena Blavatsky, Dolores Cannon, Carl Jung, Sadhguru, Myles Munroe, Rūmī,
  Marcus Aurelius, Chief Seattle, Hermes Trismegistus, Carl Sagan, G.B. Shaw
- `GardenDemo` — try-before-signup interactive planter (see above)
- `Ritual` — 3-step sacred process with sepia-toned Unsplash images
- `Gallery` — 5-image asymmetric grid (2+1+1 / 2+1 layout), sepia-filtered
- `LunarWheel` — all 8 phases with descriptions; tonight's phase highlighted
- `Grimoire` — 4 alternating image+text features with inline mystic quotes
- `Testimonials` — 3 user stories with moon phase context
- `CTA` — moonlit landscape bg, Myles Munroe quote, ornamental corners
- `Nav` — scroll-reactive, live moon phase + energy badge, Cinzel typography
- `Ticker` — gold italic quote strip with left/right vignette fade
- `Footer` — 5-column grimoire layout, planetary glyph social icons

**Signup Modal**
- Two-panel: cosmic nebula left (perks list + stat) / form right
- Cormorant-style Cinzel heading, Crimson Pro italic copy
- Neville Goddard quote in form panel
- Myles Munroe quote in success step
- Live moon phase personalisation in success message
- `onSuccess` toast: "Your garden has been planted. Welcome home. 🌙"

**Infrastructure**
- Vite 5 + React 18 SPA
- `vercel.json` SPA rewrite + immutable asset cache headers
- `deploy` script: `vercel --prod` only (no local build — Termux safe)
- `dev` script: `vite --host` (accessible from Android Chrome on same device)
- `.gitignore` includes `node_modules/`, `dist/`, `.vercel`
- `setup.sh` one-shot Termux bootstrap

**Docs**
- `CHANGELOG.md` (this file)
- `docs/adr/` — 7 Architecture Decision Records (ADR-001 through ADR-007)

---

## [0.2.0] — 2026-03-21 *(design merge)*

### Added
- Merged MoonGarden aesthetic (MoonGarden.jsx, file 1) with
  MoodGarden mechanic (vanilla HTML, file 2)
- Fixed `Math.random()` star flicker via `useMemo`
- Fixed implicit global `event` in mood selector (now passed explicitly)
- Added `useMemo` for particle geometry
- Replaced `location.reload()` on signup success with modal dismiss + toast
- Added live lunar phase calculation
- Added `ScoreBreakdown` component (later removed in v1.0 redesign)

---

## [0.1.0] — 2026-03-20 *(initial concept)*

### Added
- MoonGarden React landing page (dark, indigo palette, Cormorant Garamond)
- MoodGarden vanilla HTML prototype (mood planting mechanic, canvas particles)
- Initial Unsplash image selections
- First pass sign-up modal
