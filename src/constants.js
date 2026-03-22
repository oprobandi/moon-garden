// ─── Mystic Quotes ────────────────────────────────────────────────────────────
export const MYSTIC_QUOTES = [
  {
    text: "The moon is the mother of all things that grow; she nourishes with her light all that lives beneath her gaze.",
    author: "Manly P. Hall",
    source: "The Secret Teachings of All Ages",
  },
  {
    text: "Assume the feeling of your wish fulfilled and observe the route that your attention follows.",
    author: "Neville Goddard",
    source: "The Power of Awareness",
  },
  {
    text: "The moon is the first step of the ladder of wisdom. To know the moon is to begin to know oneself.",
    author: "Helena Petrovna Blavatsky",
    source: "Isis Unveiled",
  },
  {
    text: "You chose to come here to experience, to grow, and to evolve. Every emotion you feel is sacred data.",
    author: "Dolores Cannon",
    source: "The Convoluted Universe",
  },
  {
    text: "Until you make the unconscious conscious, it will direct your life and you will call it fate.",
    author: "Carl Gustav Jung",
    source: "The Archetypes and the Collective Unconscious",
  },
  {
    text: "The moon has a profound impact on human physiology and psychology. Ignore her at your own peril.",
    author: "Sadhguru",
    source: "Inner Engineering",
  },
  {
    text: "The graveyard is the richest place on earth, because it is here that you will find all the hopes and dreams that were never fulfilled.",
    author: "Myles Munroe",
    source: "Understanding Your Potential",
  },
  {
    text: "Out beyond ideas of wrongdoing and rightdoing, there is a field. I will meet you there.",
    author: "Jalāl ad-Dīn Rūmī",
    source: "Essential Rumi",
  },
  {
    text: "Everything in the universe is within you. Ask all from yourself.",
    author: "Jalāl ad-Dīn Rūmī",
    source: "Masnavi",
  },
  {
    text: "Man did not weave the web of life — he is merely a strand in it. Whatever he does to the web, he does to himself.",
    author: "Chief Seattle",
    source: "The Great Letter, 1854",
  },
  {
    text: "The soul becomes dyed with the colour of its thoughts. Guard your inner garden.",
    author: "Marcus Aurelius",
    source: "Meditations",
  },
  {
    text: "There is no coming to consciousness without pain. People will do anything to avoid facing their own soul.",
    author: "Carl Gustav Jung",
    source: "Psychology and Religion",
  },
  {
    text: "Imagination is the beginning of creation. You imagine what you desire; you will what you imagine; and at last you create what you will.",
    author: "George Bernard Shaw",
    source: "Back to Methuselah",
  },
  {
    text: "As above, so below; as below, so above. As within, so without; as without, so within.",
    author: "Hermes Trismegistus",
    source: "The Emerald Tablet",
  },
  {
    text: "The cosmos is within us. We are made of star-stuff. We are a way for the universe to know itself.",
    author: "Carl Sagan",
    source: "Cosmos",
  },
];

// ─── Ticker Quotes (shorter) ──────────────────────────────────────────────────
export const TICKER_QUOTES = [
  "✦ As above, so below — Hermes Trismegistus",
  "◈ The moon is the mother of all growth — Manly P. Hall",
  "✦ Assume the feeling of the wish fulfilled — Neville Goddard",
  "◈ Every emotion is sacred data — Dolores Cannon",
  "✦ Out beyond ideas, there is a field — Rūmī",
  "◈ The unconscious made conscious — Carl Jung",
  "✦ We are made of star-stuff — Carl Sagan",
  "◈ Guard your inner garden — Marcus Aurelius",
];

// ─── Moods ────────────────────────────────────────────────────────────────────
export const MOODS = [
  {
    key:     "luminous",
    name:    "Luminous",
    emoji:   "🌻",
    symbol:  "☀",
    color:   "#c9a84c",
    glow:    "rgba(201,168,76,0.3)",
    tagline: "Radiant & open",
    element: "Fire",
    flower:  "Sunflower",
    planet:  "Sun",
    affirmation: "I am a vessel of living light.",
  },
  {
    key:     "serene",
    name:    "Serene",
    emoji:   "🪷",
    symbol:  "☽",
    color:   "#8ab4c9",
    glow:    "rgba(138,180,201,0.3)",
    tagline: "Still & grounded",
    element: "Water",
    flower:  "Lotus",
    planet:  "Moon",
    affirmation: "I rest in the deep silence beneath all things.",
  },
  {
    key:     "wistful",
    name:    "Wistful",
    emoji:   "🥀",
    symbol:  "♄",
    color:   "#9b7fc9",
    glow:    "rgba(155,127,201,0.3)",
    tagline: "Deep & reflective",
    element: "Ether",
    flower:  "Faded Rose",
    planet:  "Saturn",
    affirmation: "In my longing lives the seed of becoming.",
  },
  {
    key:     "restless",
    name:    "Restless",
    emoji:   "🌸",
    symbol:  "♂",
    color:   "#c97a7a",
    glow:    "rgba(201,122,122,0.3)",
    tagline: "Electric & seeking",
    element: "Air",
    flower:  "Cherry Blossom",
    planet:  "Mars",
    affirmation: "My restlessness is sacred longing wearing disguise.",
  },
  {
    key:     "shadowed",
    name:    "Shadowed",
    emoji:   "🌑",
    symbol:  "☿",
    color:   "#6a7a8c",
    glow:    "rgba(106,122,140,0.3)",
    tagline: "Inward & releasing",
    element: "Earth",
    flower:  "Black Iris",
    planet:  "Mercury",
    affirmation: "The shadow is not my enemy — it is my teacher.",
  },
  {
    key:     "grateful",
    name:    "Grateful",
    emoji:   "🌿",
    symbol:  "♃",
    color:   "#6aab7a",
    glow:    "rgba(106,171,122,0.3)",
    tagline: "Abundant & present",
    element: "Wood",
    flower:  "Bay Laurel",
    planet:  "Jupiter",
    affirmation: "Gratitude is the sacred soil of miracles.",
  },
];

// ─── Lunar Phase Calculation ──────────────────────────────────────────────────
export function getLunarPhase() {
  const knownNew = new Date("2024-01-11");
  const diff     = (Date.now() - knownNew.getTime()) / 86400000;
  const cycle    = ((diff % 29.53) + 29.53) % 29.53;

  if (cycle < 1.85)  return { name: "New Moon",        symbol: "🌑", glyph: "⊕", pct: 2,   energy: "Intention Setting" };
  if (cycle < 7.38)  return { name: "Waxing Crescent", symbol: "🌒", glyph: "☽", pct: 30,  energy: "Gathering Strength" };
  if (cycle < 9.22)  return { name: "First Quarter",   symbol: "🌓", glyph: "◑", pct: 50,  energy: "Taking Action" };
  if (cycle < 14.77) return { name: "Waxing Gibbous",  symbol: "🌔", glyph: "◕", pct: 75,  energy: "Refinement" };
  if (cycle < 16.61) return { name: "Full Moon",        symbol: "🌕", glyph: "○", pct: 100, energy: "Peak Power" };
  if (cycle < 22.15) return { name: "Waning Gibbous",  symbol: "🌖", glyph: "◔", pct: 75,  energy: "Gratitude" };
  if (cycle < 23.99) return { name: "Last Quarter",    symbol: "🌗", glyph: "◐", pct: 50,  energy: "Release" };
  return               { name: "Waning Crescent",  symbol: "🌘", glyph: "☾", pct: 25,  energy: "Surrender" };
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    quote: "I've journalled for years but nothing felt sacred until Moon Garden. Choosing a mood by element and planet changed how I relate to my own feelings. The Wistful rose under Saturn made me weep — in the best way.",
    name: "Isadora V.",
    role: "Jungian therapist, Vienna",
    flower: "🥀",
    moon: "Waning Gibbous",
  },
  {
    quote: "Neville always said assume the feeling. Moon Garden gave me a ritual for it. Every night before bed I plant. Every morning I remember. My anxiety has a shape now — and that shape has a name.",
    name: "Théo M.",
    role: "Spiritual practitioner, Montréal",
    flower: "🌻",
    moon: "Full Moon",
  },
  {
    quote: "Sadhguru speaks of the moon's effect on our inner body. I was skeptical until I tracked three lunar cycles here. The patterns are undeniable. My worst nights cluster around the same phase every month.",
    name: "Priya A.",
    role: "Yoga teacher, Mysuru",
    flower: "🪷",
    moon: "New Moon",
  },
];

// ─── Features ─────────────────────────────────────────────────────────────────
export const RITUAL_STEPS = [
  {
    n: "I",
    title: "Choose Your Feeling",
    desc: "Six elemental moods — each assigned a planet, a flower, and an affirmation from the mystery traditions. Your emotion is not random. It is cosmically placed.",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80",
  },
  {
    n: "II",
    title: "Speak to Your Garden",
    desc: "Leave a whisper if you like. One sentence or ten. Your garden holds no judgement — only witness. As Jung taught, the unnamed shadow grows. The named shadow transforms.",
    image: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&w=800&q=80",
  },
  {
    n: "III",
    title: "Plant Beneath the Moon",
    desc: "Your flower blooms in the soil of tonight's lunar energy. Over time, your garden becomes a living map of your inner world — a grimoire written in petals and moonlight.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
];

// ─── Gallery Images ───────────────────────────────────────────────────────────
export const GALLERY = [
  {
    src:  "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1200&q=80",
    alt:  "Cosmic nebula in deep violet and gold",
    span: 2, h: 460,
    caption: "The cosmos within",
  },
  {
    src:  "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=700&q=80",
    alt:  "White night-blooming flowers",
    span: 1, h: 460,
    caption: "Night blooms",
  },
  {
    src:  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80",
    alt:  "Misty mountain valley at dawn",
    span: 2, h: 320,
    caption: "The valley of becoming",
  },
  {
    src:  "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=700&q=80",
    alt:  "Full moon close up",
    span: 1, h: 320,
    caption: "The great mirror",
  },
  {
    src:  "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    alt:  "Dark ancient forest",
    span: 1, h: 320,
    caption: "Sacred grove",
  },
];

// ─── Perks ────────────────────────────────────────────────────────────────────
export const PERKS = [
  "Unlimited nightly planting — forever free",
  "Full 28-day lunar cycle garden map",
  "Elemental mood pattern insights",
  "A weekly mystic letter from your garden",
  "Shareable garden portrait for each lunar cycle",
  "Access to the Moon Garden grimoire library",
];

// ─── Planetary Hours (flavour) ────────────────────────────────────────────────
export const PLANETARY_GLYPHS = ["☉", "☽", "♂", "☿", "♃", "♀", "♄"];
export const ELEMENT_SYMBOLS   = ["🜁", "🜂", "🜃", "🜄"]; // Air Fire Water Earth
