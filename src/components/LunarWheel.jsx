import { getLunarPhase } from "../constants";

const PHASES = [
  { name: "New Moon",        symbol: "🌑", glyph: "⊕",  energy: "Intention",  desc: "Plant the seed of your deepest wish. The void holds all potential." },
  { name: "Waxing Crescent", symbol: "🌒", glyph: "☽",  energy: "Gathering",  desc: "Water your intention with action. Let the light grow with your effort." },
  { name: "First Quarter",   symbol: "🌓", glyph: "◑",  energy: "Decision",   desc: "Face the resistance. Every great garden meets its first storm here." },
  { name: "Waxing Gibbous",  symbol: "🌔", glyph: "◕",  energy: "Refinement", desc: "The flower knows its shape. Refine, adjust, and trust the unfolding." },
  { name: "Full Moon",       symbol: "🌕", glyph: "○",  energy: "Peak Power", desc: "Stand in your fullness. This is the night of harvest and revelation." },
  { name: "Waning Gibbous",  symbol: "🌖", glyph: "◔",  energy: "Gratitude",  desc: "Give thanks for all that bloomed — even the weeds taught you something." },
  { name: "Last Quarter",    symbol: "🌗", glyph: "◐",  energy: "Release",    desc: "Let go of what did not serve. The dying flower feeds next season's soil." },
  { name: "Waning Crescent", symbol: "🌘", glyph: "☾",  energy: "Surrender",  desc: "Rest in the dark before the next beginning. Surrender is not weakness." },
];

export default function LunarWheel() {
  const current = getLunarPhase();

  return (
    <section id="lunar" style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <div style={{
          fontFamily: "var(--serif)", fontSize: 10, letterSpacing: ".5em",
          textTransform: "uppercase", color: "var(--gold)", opacity: .6, marginBottom: 20,
        }}>
          ◈ &nbsp; The 28-Day Cycle &nbsp; ◈
        </div>
        <h2 style={{
          fontFamily: "var(--display)", fontSize: "clamp(26px,3.5vw,44px)",
          fontWeight: 400, color: "var(--parch)", letterSpacing: ".06em", marginBottom: 16,
        }}>
          Lunar Alignment
        </h2>
        <div className="rule" style={{ marginBottom: 20 }} />
        <p style={{
          fontFamily: "var(--body)", fontSize: 17, fontWeight: 300,
          fontStyle: "italic", color: "var(--muted)", maxWidth: 520, margin: "0 auto",
          lineHeight: 1.85,
        }}>
          "The moon is the first step of the ladder of wisdom.
          To know the moon is to begin to know oneself."
          <span style={{ display: "block", marginTop: 8, fontSize: 13, color: "var(--gold)", opacity: .7 }}>
            — Helena Petrovna Blavatsky
          </span>
        </p>
      </div>

      {/* Tonight's phase — featured */}
      <div style={{
        padding:    "32px 40px",
        border:     "1px solid rgba(201,168,76,0.25)",
        background: "rgba(201,168,76,0.04)",
        marginBottom: 32,
        display:    "flex",
        alignItems: "center",
        gap:        32,
      }}>
        <div style={{
          fontSize: 64,
          animation: "candleFlicker 5s ease-in-out infinite",
          filter:   "drop-shadow(0 0 20px rgba(201,168,76,0.4))",
          flexShrink: 0,
        }}>
          {current.symbol}
        </div>
        <div>
          <div style={{
            fontFamily: "var(--serif)", fontSize: 10, letterSpacing: ".4em",
            textTransform: "uppercase", color: "var(--gold)", marginBottom: 8,
          }}>
            Tonight's Phase
          </div>
          <div style={{
            fontFamily: "var(--display)", fontSize: 26,
            color: "var(--parch)", letterSpacing: ".1em", marginBottom: 6,
          }}>
            {current.name}
          </div>
          <div style={{
            fontFamily: "var(--body)", fontSize: 15, fontStyle: "italic",
            color: "var(--silver)", fontWeight: 300,
          }}>
            {PHASES.find(p => p.name === current.name)?.desc}
          </div>
        </div>
        <div style={{
          marginLeft: "auto", textAlign: "center", flexShrink: 0,
        }}>
          <div style={{
            fontFamily: "var(--serif)", fontSize: 11,
            color: "var(--gold)", letterSpacing: ".2em",
            textTransform: "uppercase", opacity: .7, marginBottom: 6,
          }}>
            Energy
          </div>
          <div style={{
            fontFamily: "var(--display)", fontSize: 18,
            color: "var(--parch)", letterSpacing: ".1em",
          }}>
            {current.energy}
          </div>
          <div style={{
            fontFamily: "var(--body)", fontSize: 12,
            color: "var(--muted)", marginTop: 4,
          }}>
            {current.pct}% illuminated
          </div>
        </div>
      </div>

      {/* All 8 phases grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
        {PHASES.map((p, i) => {
          const isActive = p.name === current.name;
          return (
            <div key={i} style={{
              padding:    "24px 20px",
              border:     `1px solid ${isActive ? "rgba(201,168,76,0.35)" : "rgba(201,168,76,0.08)"}`,
              background: isActive ? "rgba(201,168,76,0.06)" : "transparent",
              transition: "all .3s",
            }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)";
                  e.currentTarget.style.background  = "rgba(201,168,76,0.03)";
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = "rgba(201,168,76,0.08)";
                  e.currentTarget.style.background  = "transparent";
                }
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{p.symbol}</div>
              <div style={{
                fontFamily: "var(--serif)", fontSize: 11,
                color:      isActive ? "var(--gold)" : "var(--parch)",
                letterSpacing: ".15em", textTransform: "uppercase",
                marginBottom: 4,
              }}>
                {p.name}
              </div>
              <div style={{
                fontFamily: "var(--body)", fontSize: 11,
                color:      "var(--gold)", fontStyle: "italic",
                opacity:    isActive ? 1 : .5, marginBottom: 8,
              }}>
                {p.energy}
              </div>
              <div style={{
                fontFamily: "var(--body)", fontSize: 12, fontWeight: 300,
                color:      "var(--muted)", lineHeight: 1.7, fontStyle: "italic",
              }}>
                {p.desc}
              </div>
              {isActive && (
                <div style={{
                  marginTop:     10,
                  fontFamily:    "var(--serif)", fontSize: 9,
                  letterSpacing: ".3em", textTransform: "uppercase",
                  color:         "var(--gold)",
                }}>
                  ✦ Tonight
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
