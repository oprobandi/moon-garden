const GRIMOIRE_ENTRIES = [
  {
    glyph:  "☽",
    title:  "The Elemental Moods",
    body:   "Six feeling-states drawn from elemental philosophy — each assigned a planetary ruler, a sacred flower, and an affirmation from the mystery traditions. Your mood is not random. It is cosmically placed.",
    quote:  "Man's emotions are the alphabet of the soul.",
    author: "Manly P. Hall",
    image:  "https://images.unsplash.com/photo-1490750967868-88df5691cc6b?auto=format&fit=crop&w=700&q=80",
  },
  {
    glyph:  "✦",
    title:  "The Living Garden",
    body:   "Each feeling you plant grows as a flower in your personal garden, positioned by lunar phase and coloured by emotion. Over 28 days a living portrait of your inner life emerges — a grimoire written in petals.",
    quote:  "Your imagination is your preview of life's coming attractions.",
    author: "Neville Goddard",
    image:  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=700&q=80",
  },
  {
    glyph:  "◈",
    title:  "The Pattern Reveal",
    body:   "After one full lunar cycle, your garden speaks. You will see which phases bring which feelings, which elements recur, and which flowers never bloom. The unconscious made visible — as Jung always insisted it must be.",
    quote:  "Until you make the unconscious conscious, it will direct your life.",
    author: "Carl Gustav Jung",
    image:  "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=700&q=80",
  },
  {
    glyph:  "⊕",
    title:  "The Weekly Transmission",
    body:   "Every Sunday at dusk, your garden sends a letter. It reads your week's plantings, names the dominant energy, and offers a teaching from the mystic library — drawn from Blavatsky, Cannon, Sadhguru, and the ancient texts.",
    quote:  "Every soul you encounter is a mirror, reflecting what you need to see.",
    author: "Dolores Cannon",
    image:  "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=80",
  },
];

export default function Grimoire() {
  return (
    <section id="grimoire" style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 72 }}>
        <div style={{
          fontFamily: "var(--serif)", fontSize: 10, letterSpacing: ".5em",
          textTransform: "uppercase", color: "var(--gold)", opacity: .6, marginBottom: 20,
        }}>
          ✦ &nbsp; The Grimoire &nbsp; ✦
        </div>
        <h2 style={{
          fontFamily: "var(--display)", fontSize: "clamp(26px,3.5vw,44px)",
          fontWeight: 400, color: "var(--parch)", letterSpacing: ".06em", marginBottom: 16,
        }}>
          What Lives in the Garden
        </h2>
        <div className="rule" style={{ marginBottom: 20 }} />
        <p style={{
          fontFamily: "var(--body)", fontSize: 17, fontWeight: 300,
          fontStyle: "italic", color: "var(--muted)", maxWidth: 500, margin: "0 auto",
          lineHeight: 1.85,
        }}>
          Four sacred features. Each one a doorway.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {GRIMOIRE_ENTRIES.map((e, i) => (
          <div key={i} style={{
            display:    "grid",
            gridTemplateColumns: i % 2 === 0 ? "1fr 380px" : "380px 1fr",
            border:     "1px solid rgba(201,168,76,0.1)",
            overflow:   "hidden",
            transition: "border-color .3s",
            minHeight:  240,
          }}
            onMouseEnter={el => el.currentTarget.style.borderColor = "rgba(201,168,76,0.28)"}
            onMouseLeave={el => el.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"}
          >
            {/* Text block — order changes on alternating rows */}
            <div style={{
              padding:  "44px 48px",
              order:    i % 2 === 0 ? 0 : 1,
              display:  "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                <span style={{
                  fontFamily: "var(--serif)", fontSize: 28,
                  color:      "var(--gold)", opacity: .5,
                  animation:  `candleFlicker ${5 + i}s ease-in-out infinite`,
                }}>
                  {e.glyph}
                </span>
                <h3 style={{
                  fontFamily: "var(--serif)", fontSize: 18,
                  color:      "var(--parch)", letterSpacing: ".2em",
                  textTransform: "uppercase",
                }}>
                  {e.title}
                </h3>
              </div>
              <p style={{
                fontFamily: "var(--body)", fontSize: 16, fontWeight: 300,
                color:      "var(--muted)", lineHeight: 1.85,
                fontStyle:  "italic", marginBottom: 24,
              }}>
                {e.body}
              </p>
              {/* Inline quote */}
              <div style={{
                padding:    "14px 20px",
                borderLeft: "2px solid rgba(201,168,76,0.35)",
                background: "rgba(201,168,76,0.03)",
              }}>
                <p style={{
                  fontFamily: "var(--body)", fontSize: 14,
                  fontStyle:  "italic", fontWeight: 300,
                  color:      "var(--gold)", opacity: .8,
                  lineHeight: 1.7, marginBottom: 6,
                }}>
                  "{e.quote}"
                </p>
                <span style={{
                  fontFamily: "var(--serif)", fontSize: 10,
                  letterSpacing: ".25em", textTransform: "uppercase",
                  color:      "var(--muted)",
                }}>
                  — {e.author}
                </span>
              </div>
            </div>

            {/* Image block */}
            <div style={{
              order:    i % 2 === 0 ? 1 : 0,
              overflow: "hidden",
              position: "relative",
            }}>
              <img src={e.image} alt={e.title} style={{
                width:      "100%",
                height:     "100%",
                objectFit:  "cover",
                display:    "block",
                filter:     "sepia(.4) brightness(.55) saturate(.6)",
                transition: "transform .9s ease, filter .5s ease",
              }}
                onMouseEnter={el => {
                  el.target.style.transform = "scale(1.04)";
                  el.target.style.filter    = "sepia(.2) brightness(.7) saturate(.8)";
                }}
                onMouseLeave={el => {
                  el.target.style.transform = "scale(1)";
                  el.target.style.filter    = "sepia(.4) brightness(.55) saturate(.6)";
                }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: i % 2 === 0
                  ? "linear-gradient(to right, rgba(13,10,26,0.3), transparent)"
                  : "linear-gradient(to left, rgba(13,10,26,0.3), transparent)",
              }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
