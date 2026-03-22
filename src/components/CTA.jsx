export default function CTA({ onSignUp }) {
  return (
    <section style={{ padding: "0 48px 100px" }}>
      <div style={{
        maxWidth:   1100,
        margin:     "0 auto",
        position:   "relative",
        overflow:   "hidden",
        border:     "1px solid rgba(201,168,76,0.15)",
      }}>
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=60"
          alt="Moonlit landscape"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
            opacity: .18,
            filter:  "sepia(.5) brightness(.6)",
          }}
        />
        {/* Overlay */}
        <div style={{
          position:  "absolute", inset: 0,
          background:"linear-gradient(135deg, rgba(6,4,15,0.96) 40%, rgba(40,20,80,0.7) 100%)",
        }} />

        {/* Ornamental corners */}
        {["top:20px;left:20px", "top:20px;right:20px", "bottom:20px;left:20px", "bottom:20px;right:20px"].map((pos, i) => (
          <div key={i} style={{
            position: "absolute",
            ...Object.fromEntries(pos.split(";").map(p => p.split(":"))),
            width: 30, height: 30,
            borderTop:    i < 2 ? "1px solid rgba(201,168,76,0.2)" : "none",
            borderBottom: i >= 2 ? "1px solid rgba(201,168,76,0.2)" : "none",
            borderLeft:   i % 2 === 0 ? "1px solid rgba(201,168,76,0.2)" : "none",
            borderRight:  i % 2 === 1 ? "1px solid rgba(201,168,76,0.2)" : "none",
            pointerEvents:"none",
          }} />
        ))}

        <div style={{ position: "relative", padding: "88px 80px", maxWidth: 680 }}>
          <div style={{
            fontFamily: "var(--serif)", fontSize: 9,
            letterSpacing: ".5em", textTransform: "uppercase",
            color: "var(--gold)", opacity: .7, marginBottom: 24,
          }}>
            ◈ &nbsp; The Night Awaits &nbsp; ◈
          </div>

          <h2 style={{
            fontFamily:    "var(--display)",
            fontSize:      "clamp(36px, 5vw, 68px)",
            fontWeight:    400,
            color:         "var(--parch)",
            letterSpacing: ".04em",
            lineHeight:    1.0,
            marginBottom:  24,
          }}>
            Your Garden<br/>Is Waiting.
          </h2>

          {/* Quote */}
          <blockquote style={{
            fontFamily: "var(--body)", fontSize: 18,
            fontStyle:  "italic", fontWeight: 300,
            color:      "var(--gold)", opacity: .75,
            borderLeft: "2px solid rgba(201,168,76,0.3)",
            paddingLeft: 20, marginBottom: 32,
            lineHeight: 1.75,
          }}>
            "The graveyard is the richest place on earth — it holds all the dreams
            that were never fulfilled, all the potential that was never developed."
            <span style={{
              display: "block", marginTop: 8, fontSize: 12,
              letterSpacing: ".25em", textTransform: "uppercase",
              color: "rgba(201,168,76,0.5)",
            }}>
              — Myles Munroe
            </span>
          </blockquote>

          <p style={{
            fontFamily: "var(--body)", fontSize: 17, fontWeight: 300,
            fontStyle:  "italic", color: "var(--muted)", lineHeight: 1.85,
            marginBottom: 48, maxWidth: 480,
          }}>
            Free forever. No credit card. Plant every night and watch your
            emotional landscape bloom across the lunar calendar.
          </p>

          <button
            onClick={onSignUp}
            style={{
              background:  "rgba(201,168,76,0.1)",
              border:      "1px solid var(--gold)",
              color:       "var(--gold)",
              padding:     "18px 56px",
              fontFamily:  "var(--serif)",
              fontSize:    11,
              letterSpacing: ".4em",
              textTransform: "uppercase",
              cursor:      "pointer",
              transition:  "all .35s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background  = "rgba(201,168,76,0.2)";
              e.currentTarget.style.boxShadow   = "0 0 40px rgba(201,168,76,0.2)";
              e.currentTarget.style.transform   = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background  = "rgba(201,168,76,0.1)";
              e.currentTarget.style.boxShadow   = "none";
              e.currentTarget.style.transform   = "translateY(0)";
            }}
          >
            ✦ &nbsp; Begin Tonight &nbsp; ✦
          </button>

          <div style={{
            marginTop:  28, display: "flex", gap: 32, flexWrap: "wrap",
            opacity:    .35,
          }}>
            {["Free Forever", "No Credit Card", "Plant Nightly", "Lunar Aligned"].map(tag => (
              <span key={tag} style={{
                fontFamily: "var(--serif)", fontSize: 9,
                letterSpacing: ".3em", textTransform: "uppercase",
                color: "var(--gold)",
              }}>
                ◈ {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
