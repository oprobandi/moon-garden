import { useMemo } from "react";
import { getLunarPhase } from "../constants";

export default function Hero({ onBegin, onEnter }) {
  const moon = useMemo(() => getLunarPhase(), []);

  return (
    <section style={{
      minHeight:   "100vh",
      display:     "flex",
      alignItems:  "center",
      paddingTop:  120,
      position:    "relative",
      overflow:    "hidden",
    }}>
      {/* Full bleed hero image */}
      <div style={{
        position:   "absolute",
        inset:      0,
        zIndex:     0,
      }}>
        <img
          src="https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1800&q=60"
          alt="Cosmic nebula"
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: .18 }}
        />
        {/* Deep vignette */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at center, transparent 20%, var(--void) 80%)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, transparent 40%, var(--void) 100%)",
        }} />
      </div>

      {/* Decorative corner glyphs */}
      {["top:80px;left:48px", "top:80px;right:48px", "bottom:60px;left:48px", "bottom:60px;right:48px"].map((pos, i) => (
        <div key={i} style={{
          position: "absolute",
          ...Object.fromEntries(pos.split(";").map(p => p.split(":"))),
          zIndex: 1,
          fontFamily: "var(--serif)",
          fontSize: 11,
          color: "rgba(201,168,76,0.2)",
          letterSpacing: ".5em",
          animation: `candleFlicker ${6 + i}s ${i * 1.5}s ease-in-out infinite`,
        }}>
          {["✦ ✦ ✦", "✦ ✦ ✦", "◈ ◈ ◈", "◈ ◈ ◈"][i]}
        </div>
      ))}

      {/* Center content */}
      <div style={{
        maxWidth:  900,
        margin:    "0 auto",
        padding:   "0 48px",
        textAlign: "center",
        position:  "relative",
        zIndex:    1,
      }}>
        {/* Lunar phase badge */}
        <div className="fade-up" style={{
          display:        "inline-flex",
          alignItems:     "center",
          gap:            12,
          padding:        "8px 24px",
          border:         "1px solid rgba(201,168,76,0.25)",
          background:     "rgba(201,168,76,0.04)",
          marginBottom:   48,
          fontFamily:     "var(--serif)",
          fontSize:       10,
          letterSpacing:  ".4em",
          textTransform:  "uppercase",
          color:          "var(--gold)",
        }}>
          <span style={{ fontSize: 16 }}>{moon.symbol}</span>
          {moon.name} &nbsp;·&nbsp; {moon.energy}
          <span style={{ fontSize: 16 }}>{moon.symbol}</span>
        </div>

        {/* Main headline */}
        <h1 className="fade-up-1" style={{
          fontFamily:  "var(--display)",
          fontSize:    "clamp(44px, 7vw, 92px)",
          fontWeight:  400,
          lineHeight:  1.05,
          letterSpacing: ".04em",
          marginBottom: 12,
          color:       "var(--parch)",
        }}>
          Moon Garden
        </h1>

        {/* Tagline */}
        <p className="fade-up-2" style={{
          fontFamily:  "var(--body)",
          fontSize:    "clamp(20px, 2.5vw, 30px)",
          fontStyle:   "italic",
          fontWeight:  300,
          color:       "var(--gold)",
          letterSpacing: ".1em",
          marginBottom: 32,
        }}>
          Grow Your Inner World
        </p>

        {/* Thin ornamental divider */}
        <div className="fade-up-2" style={{
          display:        "flex",
          alignItems:     "center",
          justifyContent: "center",
          gap:            16,
          marginBottom:   40,
        }}>
          <div style={{ width: 60, height: 1, background: "linear-gradient(to right, transparent, rgba(201,168,76,0.4))" }} />
          <span style={{ color: "rgba(201,168,76,0.5)", fontSize: 14 }}>✦</span>
          <div style={{ width: 60, height: 1, background: "linear-gradient(to left, transparent, rgba(201,168,76,0.4))" }} />
        </div>

        <p className="fade-up-3" style={{
          fontFamily:  "var(--body)",
          fontSize:    18,
          fontWeight:  300,
          color:       "var(--silver)",
          opacity:     .75,
          lineHeight:  1.9,
          maxWidth:    560,
          margin:      "0 auto 52px",
          letterSpacing: ".03em",
        }}>
          Each feeling is a seed. Each night is a ritual. Plant your emotions beneath
          the lunar cycle and watch your inner world bloom across the months.
        </p>

        {/* CTAs */}
        <div className="fade-up-4" style={{
          display: "flex", gap: 16,
          justifyContent: "center", flexWrap: "wrap",
        }}>
          <button onClick={onBegin} style={{
            background:  "rgba(201,168,76,0.1)",
            border:      "1px solid var(--gold)",
            color:       "var(--gold)",
            padding:     "16px 48px",
            fontFamily:  "var(--serif)",
            fontSize:    11,
            letterSpacing: ".35em",
            textTransform: "uppercase",
            transition:  "all .3s",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(201,168,76,0.18)";
              e.currentTarget.style.boxShadow  = "0 0 30px rgba(201,168,76,0.15)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(201,168,76,0.1)";
              e.currentTarget.style.boxShadow  = "none";
            }}
          >
            Plant Your First Feeling
          </button>

          <button onClick={onEnter} style={{
            background:  "transparent",
            border:      "1px solid rgba(196,189,214,0.2)",
            color:       "rgba(196,189,214,0.6)",
            padding:     "16px 40px",
            fontFamily:  "var(--serif)",
            fontSize:    11,
            letterSpacing: ".3em",
            textTransform: "uppercase",
            transition:  "all .3s",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(196,189,214,0.45)";
              e.currentTarget.style.color       = "var(--silver)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(196,189,214,0.2)";
              e.currentTarget.style.color       = "rgba(196,189,214,0.6)";
            }}
          >
            Enter the Garden
          </button>
        </div>

        {/* Scroll pulse */}
        <div style={{ marginTop: 72, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 1, height: 50,
            background: "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)",
            animation:  "pulse 2.5s ease-in-out infinite",
          }} />
          <span style={{
            fontFamily:    "var(--serif)",
            fontSize:      9,
            letterSpacing: ".4em",
            textTransform: "uppercase",
            color:         "rgba(201,168,76,0.3)",
          }}>
            Descend
          </span>
        </div>
      </div>

      {/* Floating hero image — moonlit forest */}
      <div style={{
        position:   "absolute",
        right:      "2%",
        top:        "50%",
        transform:  "translateY(-50%)",
        width:      360,
        zIndex:     1,
        opacity:    .45,
        display:    "none",   /* hidden on small; shown via CSS on xl */
      }}>
        <img
          src="https://images.unsplash.com/photo-1511497584788-8767fe771d21?auto=format&fit=crop&w=900&q=80"
          alt="Moonlit forest"
          style={{
            width:        "100%",
            borderRadius: 2,
            filter:       "sepia(.3) brightness(.7) saturate(.6)",
            border:       "1px solid rgba(201,168,76,0.1)",
          }}
        />
      </div>
    </section>
  );
}
