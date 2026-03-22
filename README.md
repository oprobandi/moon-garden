# 🌙 Moon Garden — v1.0.0

> *"Each feeling is a seed. Each night is a ritual."*

A mystical emotional sanctuary where you plant your feelings beneath the lunar cycle
and watch your inner world bloom across 28 days.

---

## Quick Start

```bash
npm install
npm run dev        # http://localhost:5173
npm run deploy     # → Vercel production (no local build needed)
```

## Deploy (Termux)

```bash
chmod +x setup.sh && ./setup.sh
```

Handles `npm install`, `git init + commit`, `gh repo create --public`, and `vercel --prod`.

---

## Project Structure

```
moon-garden/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── StarField.jsx       ← Memoized 120-star field
│   │   ├── OrbBg.jsx           ← Ambient orb + mandala rings
│   │   ├── Nav.jsx             ← Scroll-reactive + live lunar badge
│   │   ├── Ticker.jsx          ← Mystic quote marquee
│   │   ├── Hero.jsx            ← Full-bleed cosmic hero
│   │   ├── MysticQuotes.jsx    ← Rotating quotes from 14 mystics
│   │   ├── GardenDemo.jsx      ← Try-before-signup planter
│   │   ├── Ritual.jsx          ← 3-step sacred process
│   │   ├── Gallery.jsx         ← Asymmetric sepia gallery
│   │   ├── LunarWheel.jsx      ← All 8 phases, tonight highlighted
│   │   ├── Grimoire.jsx        ← 4-feature alternating layout
│   │   ├── Testimonials.jsx    ← 3 gardener stories
│   │   ├── CTA.jsx             ← Final conversion with Myles Munroe quote
│   │   ├── Footer.jsx          ← 5-column grimoire footer
│   │   ├── SignUpModal.jsx     ← Two-panel cosmic modal
│   │   └── Toast.jsx           ← Auto-dismiss notification
│   ├── App.jsx                 ← Root compositor
│   ├── constants.js            ← All data, quotes, moods, lunar fn
│   ├── index.css               ← CSS tokens, grain texture, keyframes
│   └── main.jsx                ← ReactDOM entry
├── docs/
│   └── adr/                    ← 7 Architecture Decision Records
├── CHANGELOG.md
├── setup.sh                    ← Termux one-shot bootstrap
├── vercel.json
├── vite.config.js
└── package.json
```

---

## Design System

| Token       | Value                                         |
|-------------|-----------------------------------------------|
| `--void`    | `#06040f` — deepest void                      |
| `--gold`    | `#c9a84c` — ancient gold                      |
| `--silver`  | `#c4bdd6` — moonlight silver                  |
| `--parch`   | `#e8e0ce` — aged parchment                    |
| `--display` | Cinzel Decorative (headings, logo)            |
| `--serif`   | Cinzel (nav, labels, UI)                      |
| `--body`    | Crimson Pro (all copy, italic quotes)         |

---

## The 6 Elemental Moods

| Mood      | Element | Planet  | Flower        |
|-----------|---------|---------|---------------|
| Luminous  | Fire    | Sun ☉   | Sunflower 🌻  |
| Serene    | Water   | Moon ☽  | Lotus 🪷      |
| Wistful   | Ether   | Saturn ♄| Faded Rose 🥀 |
| Restless  | Air     | Mars ♂  | Cherry Blossom 🌸 |
| Shadowed  | Earth   | Mercury ☿| Black Iris 🌑 |
| Grateful  | Wood    | Jupiter ♃| Bay Laurel 🌿 |

---

## Mystic Sources

Quotes drawn from: Manly P. Hall, Neville Goddard, Helena Petrovna Blavatsky,
Dolores Cannon, Carl Jung, Sadhguru, Myles Munroe, Jalāl ad-Dīn Rūmī,
Marcus Aurelius, Chief Seattle, Hermes Trismegistus, Carl Sagan, G.B. Shaw.

---

## Architecture Decisions

See [`docs/adr/`](./docs/adr/) — 7 ADRs covering typography, styling, framework,
data strategy, particle system, component structure, and deployment.

---

## Roadmap

| Version | Milestone                                            |
|---------|------------------------------------------------------|
| v1.0    | ✅ Landing page, try-before-signup, mock garden       |
| v1.1    | Supabase backend, dashboard, weekly transmission email |
| v1.2    | Mystic library, community garden, lunar calendar export |

---

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

---

*Est. MMXXVI · Beneath the Stars · One developer. One legend. Built in Termux.*
