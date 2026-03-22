import { RITUAL_STEPS } from "../constants";

export default function Ritual() {
  return (
    <section id="flora" style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 72 }}>
        <div style={{
          fontFamily: "var(--serif)", fontSize: 10,
          letterSpacing: ".5em", textTransform: "uppercase",
          color: "var(--gold)", opacity: .6, marginBottom: 20,
        }}>
          ✦ &nbsp; The Rite of Planting &nbsp; ✦
        </div>
        <h2 style={{
          fontFamily: "var(--display)", fontSize: "clamp(28px, 4vw, 52px)",
          fontWeight: 400, color: "var(--parch)",
          letterSpacing: ".06em", marginBottom: 20,
        }}>
          Three Sacred Steps
        </h2>
        <div className="rule" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
        {RITUAL_STEPS.map((step, i) => (
          <div key={i} style={{
            position:   "relative",
            overflow:   "hidden",
            border:     "1px solid rgba(201,168,76,0.1)",
            transition: "border-color .3s",
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"}
          >
            {/* Image */}
            <div style={{ height: 220, overflow: "hidden", position: "relative" }}>
              <img src={step.image} alt={step.title} style={{
                width: "100%", height: "100%", objectFit: "cover",
                filter: "sepia(.5) brightness(.55) saturate(.7)",
                transition: "transform .8s ease",
              }}
                onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.target.style.transform = "scale(1)"}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, transparent 40%, rgba(13,10,26,0.95) 100%)",
              }} />
              {/* Roman numeral */}
              <div style={{
                position:  "absolute", top: 16, left: 20,
                fontFamily:"var(--display)",
                fontSize:  28, color: "rgba(201,168,76,0.5)",
                letterSpacing: ".1em",
              }}>
                {step.n}
              </div>
            </div>

            <div style={{ padding: "28px 28px 36px" }}>
              <div style={{ width: 32, height: 1, background: "var(--gold)", opacity: .4, marginBottom: 16 }} />
              <h3 style={{
                fontFamily: "var(--serif)", fontSize: 18,
                color: "var(--parch)", letterSpacing: ".15em",
                textTransform: "uppercase", marginBottom: 14,
              }}>
                {step.title}
              </h3>
              <p style={{
                fontFamily: "var(--body)", fontSize: 15,
                color: "var(--muted)", lineHeight: 1.85,
                fontWeight: 300, fontStyle: "italic",
              }}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
