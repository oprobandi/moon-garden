import { getLunarPhase } from "../constants";

const COLS = [
  {
    heading: "The Sanctuary",
    links:   ["Planting Guide", "The Silver Collection", "Nocturnal Pollinators", "Moon Calendar"],
  },
  {
    heading: "The Grimoire",
    links:   ["Elemental Moods", "Lunar Teachings", "Mystic Library", "Weekly Transmission"],
  },
  {
    heading: "Community",
    links:   ["Garden Stories", "Monthly Bloom", "Discord Circle", "Newsletter"],
  },
  {
    heading: "Company",
    links:   ["About", "Blog", "Press", "Contact"],
  },
];

const PLANETARY_SYMBOLS = ["☉", "☽", "♂", "☿", "♃", "♀", "♄"];

export default function Footer() {
  const moon = getLunarPhase();

  return (
    <footer style={{
      borderTop:  "1px solid rgba(201,168,76,0.08)",
      background: "#06040f",
      padding:    "80px 48px 40px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Top row */}
        <div style={{
          display:  "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
          gap:      48,
          marginBottom: 72,
        }}>
          {/* Brand */}
          <div>
            <div style={{
              display:    "flex", alignItems: "center",
              gap:        12, marginBottom: 20,
            }}>
              <div style={{
                width: 40, height: 40,
                border: "1px solid rgba(201,168,76,0.25)",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 20,
                animation: "candleFlicker 5s ease-in-out infinite",
              }}>
                {moon.symbol}
              </div>
              <div>
                <div style={{
                  fontFamily:    "var(--display)", fontSize: 16,
                  letterSpacing: ".2em", color: "var(--parch)",
                }}>
                  Moon Garden
                </div>
                <div style={{
                  fontFamily: "var(--body)", fontSize: 10,
                  fontStyle:  "italic", color: "var(--gold)",
                  opacity:    .6, letterSpacing: ".1em",
                }}>
                  Grow Your Inner World
                </div>
              </div>
            </div>

            <p style={{
              fontFamily:  "var(--body)", fontSize: 14,
              fontStyle:   "italic", fontWeight: 300,
              color:       "var(--muted)", lineHeight: 1.85,
              maxWidth:    260, marginBottom: 24,
            }}>
              "For the moon never beams without bringing me dreams
              of the beautiful Annabel Lee."
            </p>

            {/* Planetary glyphs as social placeholders */}
            <div style={{ display: "flex", gap: 8 }}>
              {PLANETARY_SYMBOLS.slice(0,4).map((glyph, i) => (
                <div key={i} style={{
                  width:  36, height: 36,
                  border: "1px solid rgba(201,168,76,0.1)",
                  display:"flex", alignItems:"center",
                  justifyContent:"center",
                  fontFamily: "var(--serif)", fontSize: 14,
                  color:  "var(--muted)",
                  cursor: "pointer",
                  transition: "all .2s",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)";
                    e.currentTarget.style.color       = "var(--gold)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)";
                    e.currentTarget.style.color       = "var(--muted)";
                  }}
                >
                  {glyph}
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(col => (
            <div key={col.heading}>
              <div style={{
                fontFamily:    "var(--serif)", fontSize: 9,
                letterSpacing: ".4em", textTransform: "uppercase",
                color:         "var(--gold)", opacity: .6,
                marginBottom:  20,
              }}>
                {col.heading}
              </div>
              {col.links.map(link => (
                <a key={link} href="#" style={{
                  display:    "block",
                  fontFamily: "var(--body)", fontSize: 14,
                  fontStyle:  "italic", fontWeight: 300,
                  color:      "var(--muted)", marginBottom: 12,
                  textDecoration: "none", transition: "color .2s",
                  letterSpacing: ".04em",
                }}
                  onMouseEnter={e => e.target.style.color = "var(--gold)"}
                  onMouseLeave={e => e.target.style.color = "var(--muted)"}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(201,168,76,0.06)",
          paddingTop: 28,
          display:   "flex",
          justifyContent: "space-between",
          alignItems:"center",
          flexWrap:  "wrap",
          gap:        12,
        }}>
          <div style={{
            fontFamily: "var(--serif)", fontSize: 9,
            color:      "rgba(201,168,76,0.2)",
            letterSpacing: ".3em", textTransform: "uppercase",
          }}>
            Est. MMXXIV &nbsp; ◈ &nbsp; Beneath the Stars &nbsp; ◈ &nbsp; v1.0.0
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {["☉","☽","✦","☾","⊕"].map((g, i) => (
              <span key={i} style={{
                fontFamily: "var(--serif)", fontSize: 12,
                color:      "rgba(201,168,76,0.15)",
              }}>
                {g}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy", "Terms", "Cookies"].map(l => (
              <a key={l} href="#" style={{
                fontFamily:    "var(--serif)", fontSize: 9,
                color:         "rgba(201,168,76,0.2)",
                letterSpacing: ".2em", textTransform: "uppercase",
                textDecoration:"none", transition: "color .2s",
              }}
                onMouseEnter={e => e.target.style.color = "rgba(201,168,76,0.5)"}
                onMouseLeave={e => e.target.style.color = "rgba(201,168,76,0.2)"}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
