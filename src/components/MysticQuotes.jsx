import { useState, useEffect } from "react";
import { MYSTIC_QUOTES } from "../constants";

export default function MysticQuotes() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActive(a => (a + 1) % MYSTIC_QUOTES.length);
        setFading(false);
      }, 600);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const q = MYSTIC_QUOTES[active];

  return (
    <section style={{
      padding:    "100px 48px",
      background: "rgba(13,10,26,0.7)",
      borderTop:  "1px solid rgba(201,168,76,0.08)",
      borderBottom: "1px solid rgba(201,168,76,0.08)",
      position:   "relative",
      overflow:   "hidden",
    }}>
      {/* Background sigil ring */}
      <div style={{
        position:     "absolute",
        top:          "50%",
        left:         "50%",
        transform:    "translate(-50%, -50%)",
        width:        600,
        height:       600,
        border:       "1px solid rgba(201,168,76,0.04)",
        borderRadius: "50%",
        pointerEvents:"none",
      }} />
      <div style={{
        position:     "absolute",
        top:          "50%",
        left:         "50%",
        transform:    "translate(-50%, -50%)",
        width:        400,
        height:       400,
        border:       "1px solid rgba(201,168,76,0.06)",
        borderRadius: "50%",
        pointerEvents:"none",
      }} />

      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <div style={{
          fontFamily:    "var(--serif)",
          fontSize:      10,
          letterSpacing: ".5em",
          textTransform: "uppercase",
          color:         "var(--gold)",
          opacity:       .6,
          marginBottom:  40,
        }}>
          ✦ &nbsp; Words of the Ancients &nbsp; ✦
        </div>

        {/* Quote */}
        <div style={{
          opacity:    fading ? 0 : 1,
          transform:  fading ? "translateY(8px)" : "translateY(0)",
          transition: "opacity .6s ease, transform .6s ease",
          minHeight:  160,
          display:    "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}>
          <p style={{
            fontFamily:  "var(--body)",
            fontSize:    "clamp(20px, 2.5vw, 28px)",
            fontStyle:   "italic",
            fontWeight:  300,
            color:       "var(--parch)",
            lineHeight:  1.75,
            marginBottom: 32,
            letterSpacing: ".03em",
          }}>
            "{q.text}"
          </p>
          <div style={{
            display:        "flex",
            alignItems:     "center",
            justifyContent: "center",
            gap:            16,
          }}>
            <div style={{ width: 30, height: 1, background: "rgba(201,168,76,0.3)" }} />
            <div>
              <div style={{
                fontFamily:    "var(--serif)",
                fontSize:      12,
                letterSpacing: ".25em",
                textTransform: "uppercase",
                color:         "var(--gold)",
              }}>
                {q.author}
              </div>
              <div style={{
                fontFamily:  "var(--body)",
                fontSize:    12,
                fontStyle:   "italic",
                color:       "var(--muted)",
                marginTop:   3,
              }}>
                {q.source}
              </div>
            </div>
            <div style={{ width: 30, height: 1, background: "rgba(201,168,76,0.3)" }} />
          </div>
        </div>

        {/* Dot indicators */}
        <div style={{
          display:        "flex",
          justifyContent: "center",
          gap:            8,
          marginTop:      40,
        }}>
          {MYSTIC_QUOTES.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width:      i === active ? 24 : 6,
              height:     4,
              background: i === active ? "var(--gold)" : "rgba(201,168,76,0.2)",
              border:     "none",
              cursor:     "pointer",
              transition: "all .4s ease",
              padding:    0,
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}
