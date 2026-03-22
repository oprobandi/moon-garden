import { TESTIMONIALS } from "../constants";

export default function Testimonials() {
  return (
    <section id="testimonials" style={{
      padding:      "100px 48px",
      background:   "rgba(13,10,26,0.7)",
      borderTop:    "1px solid rgba(201,168,76,0.08)",
      borderBottom: "1px solid rgba(201,168,76,0.08)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{
            fontFamily: "var(--serif)", fontSize: 10,
            letterSpacing: ".5em", textTransform: "uppercase",
            color: "var(--gold)", opacity: .6, marginBottom: 20,
          }}>
            ✦ &nbsp; Those Who Have Planted &nbsp; ✦
          </div>
          <h2 style={{
            fontFamily: "var(--display)", fontSize: "clamp(26px, 3.5vw, 44px)",
            fontWeight: 400, color: "var(--parch)", letterSpacing: ".06em",
          }}>
            Gardens Already Blooming
          </h2>
          <div className="rule" style={{ marginTop: 20 }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              padding:    "36px 32px",
              border:     "1px solid rgba(201,168,76,0.1)",
              background: "rgba(6,4,15,0.6)",
              backdropFilter: "blur(12px)",
              position:   "relative",
              transition: "border-color .3s",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"}
            >
              {/* Ornamental top border glow */}
              <div style={{
                position: "absolute", top: 0, left: "20%", right: "20%",
                height: 1,
                background: "linear-gradient(to right, transparent, rgba(201,168,76,0.4), transparent)",
              }} />

              {/* Quote mark */}
              <div style={{
                fontFamily: "var(--display)", fontSize: 48,
                color:      "rgba(201,168,76,0.12)",
                lineHeight: 1, marginBottom: 12,
                userSelect: "none",
              }}>
                "
              </div>

              <p style={{
                fontFamily:  "var(--body)",
                fontSize:    17, fontStyle: "italic",
                fontWeight:  300, color: "var(--silver)",
                lineHeight:  1.8, marginBottom: 28,
                letterSpacing: ".02em",
              }}>
                {t.quote}
              </p>

              {/* Divider */}
              <div style={{
                width: 40, height: 1,
                background: "rgba(201,168,76,0.25)",
                marginBottom: 20,
              }} />

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 42, height: 42,
                  border:      "1px solid rgba(201,168,76,0.2)",
                  display:     "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 20,
                  background:  "rgba(201,168,76,0.05)",
                }}>
                  {t.flower}
                </div>
                <div>
                  <div style={{
                    fontFamily:    "var(--serif)", fontSize: 13,
                    color:         "var(--parch)", letterSpacing: ".12em",
                  }}>
                    {t.name}
                  </div>
                  <div style={{
                    fontFamily: "var(--body)", fontSize: 11,
                    color:      "var(--muted)", fontStyle: "italic",
                    marginTop:  2,
                  }}>
                    {t.role}
                  </div>
                  <div style={{
                    fontFamily:    "var(--serif)", fontSize: 9,
                    color:         "var(--gold)", opacity: .6,
                    letterSpacing: ".2em", textTransform: "uppercase",
                    marginTop:     4,
                  }}>
                    Planted under {t.moon}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
