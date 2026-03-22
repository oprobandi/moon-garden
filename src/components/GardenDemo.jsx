import { useState, useCallback, useMemo } from "react";
import { MOODS, getLunarPhase } from "../constants";

// CSS particle burst
function Burst({ x, y, color }) {
  const parts = useMemo(() => [...Array(16)].map((_, i) => {
    const a = (i / 16) * 360;
    const d = 40 + Math.random() * 60;
    return {
      bx: `${Math.cos((a * Math.PI) / 180) * d}px`,
      by: `${Math.sin((a * Math.PI) / 180) * d}px`,
      s:  3 + Math.random() * 5,
    };
  }), []);

  return (
    <div style={{ position: "fixed", left: x, top: y, zIndex: 9990, pointerEvents: "none" }}>
      {parts.map((p, i) => (
        <div key={i} style={{
          position:     "absolute",
          width:        p.s, height: p.s,
          borderRadius: "50%",
          background:   color,
          boxShadow:    `0 0 ${p.s * 2}px ${color}`,
          transform:    "translate(-50%, -50%)",
          "--bx":       p.bx,
          "--by":       p.by,
          animation:    `burstPart ${.8 + Math.random() * .4}s ease-out forwards`,
          animationDelay: `${i * 0.02}s`,
        }} />
      ))}
    </div>
  );
}

export default function GardenDemo({ onSignup, demoRef }) {
  const [phase,     setPhase]     = useState("pick");
  const [mood,      setMood]      = useState(null);
  const [note,      setNote]      = useState("");
  const [garden,    setGarden]    = useState([]);
  const [remaining, setRemaining] = useState(3);
  const [bursts,    setBursts]    = useState([]);
  const lunar = getLunarPhase();

  const triggerBurst = useCallback((color) => {
    const id = Date.now() + Math.random();
    const x  = window.innerWidth  / 2 + (Math.random() - .5) * 300;
    const y  = window.innerHeight / 2 + (Math.random() - .5) * 150;
    setBursts(b => [...b, { id, x, y, color }]);
    setTimeout(() => setBursts(b => b.filter(p => p.id !== id)), 1600);
  }, []);

  const plant = useCallback((skip = false) => {
    const m = MOODS.find(m => m.key === mood);
    triggerBurst(m.color);
    const entry = { ...m, note: skip ? "" : note, ts: Date.now() };
    setGarden(g => [...g, entry]);
    setNote("");
    const newRem = remaining - 1;
    setRemaining(newRem);
    if (newRem <= 0) {
      setTimeout(() => onSignup(), 1000);
    } else {
      setTimeout(() => setPhase("planted"), 400);
    }
  }, [mood, note, remaining, triggerBurst, onSignup]);

  const S = {
    card: {
      background:     "rgba(13,10,26,0.85)",
      border:         "1px solid rgba(201,168,76,0.15)",
      backdropFilter: "blur(24px)",
      boxShadow:      "0 32px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(201,168,76,0.06)",
    },
  };

  return (
    <section ref={demoRef} style={{ padding: "0 48px 120px", maxWidth: 860, margin: "0 auto" }}>
      {bursts.map(b => <Burst key={b.id} x={b.x} y={b.y} color={b.color} />)}

      {/* Section header */}
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <div style={{
          fontFamily: "var(--serif)", fontSize: 10,
          letterSpacing: ".5em", textTransform: "uppercase",
          color: "var(--gold)", opacity: .7, marginBottom: 20,
        }}>
          ◈ &nbsp; No Account Required &nbsp; ◈
        </div>
        <h2 style={{
          fontFamily: "var(--display)", fontSize: "clamp(28px, 4vw, 52px)",
          fontWeight: 400, color: "var(--parch)",
          letterSpacing: ".06em", marginBottom: 16,
        }}>
          Begin the Ritual
        </h2>
        <div className="rule" style={{ marginBottom: 20 }} />
        <p style={{
          fontFamily: "var(--body)", fontSize: 17, fontWeight: 300,
          color: "var(--muted)", lineHeight: 1.85, maxWidth: 480, margin: "0 auto",
          fontStyle: "italic",
        }}>
          Three free plantings tonight. Choose your feeling, speak to the earth,
          and watch your garden take root beneath the {lunar.name}.
        </p>
      </div>

      {/* The garden card */}
      <div style={S.card}>
        {/* Header */}
        <div style={{
          padding:      "18px 32px",
          borderBottom: "1px solid rgba(201,168,76,0.1)",
          display:      "flex",
          justifyContent: "space-between",
          alignItems:   "center",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 18, animation: "candleFlicker 4s ease-in-out infinite" }}>
              {lunar.symbol}
            </span>
            <div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 10, letterSpacing: ".3em", color: "var(--gold)" }}>
                {lunar.name}
              </div>
              <div style={{ fontFamily: "var(--body)", fontSize: 11, color: "var(--muted)", fontStyle: "italic" }}>
                {lunar.energy}
              </div>
            </div>
          </div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 10, letterSpacing: ".2em", color: "var(--muted)" }}>
            {remaining > 0
              ? <span><span style={{ color: "var(--parch)" }}>{3 - remaining}</span> / 3 seeds sown</span>
              : <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Garden sealed — unlock more ↓</span>
            }
          </div>
        </div>

        {/* Garden bed — always visible once planted */}
        {garden.length > 0 && (
          <div style={{
            margin:     "0 32px",
            marginTop:  32,
            padding:    "24px 20px",
            background: "rgba(6,4,15,0.7)",
            border:     "1px solid rgba(201,168,76,0.08)",
          }}>
            <div style={{
              fontFamily: "var(--serif)", fontSize: 9,
              letterSpacing: ".4em", textTransform: "uppercase",
              color: "rgba(201,168,76,0.35)", marginBottom: 20,
            }}>
              ✦ Your Garden ✦
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-end" }}>
              {garden.map((f, i) => (
                <div key={f.ts} title={f.note || f.name} style={{
                  textAlign: "center",
                  animation: "growIn .9s cubic-bezier(.34,1.56,.64,1) both",
                  animationDelay: `${i * 60}ms`,
                }}>
                  <div style={{
                    fontSize:  52, lineHeight: 1,
                    filter:    `drop-shadow(0 0 16px ${f.color})`,
                    animation: `sway ${3.5 + i * .4}s ease-in-out infinite alternate`,
                    transformOrigin: "bottom center",
                  }}>
                    {f.emoji}
                  </div>
                  <div style={{
                    fontFamily: "var(--serif)", fontSize: 8,
                    color: f.color, marginTop: 6,
                    letterSpacing: ".2em", textTransform: "uppercase",
                    opacity: .8,
                  }}>
                    {f.name}
                  </div>
                  <div style={{
                    fontFamily: "var(--body)", fontSize: 10,
                    color: "var(--muted)", fontStyle: "italic",
                  }}>
                    {f.planet}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ padding: "32px" }}>

          {/* ── PHASE: pick ── */}
          {phase === "pick" && (
            <div style={{ animation: "fadeUp .4s ease both" }}>
              <p style={{
                fontFamily: "var(--body)", fontSize: 20,
                fontStyle:  "italic", fontWeight: 300,
                color:      "var(--silver)", marginBottom: 6, lineHeight: 1.4,
              }}>
                How does tonight find you?
              </p>
              <p style={{
                fontFamily: "var(--body)", fontSize: 13,
                color:      "var(--muted)", marginBottom: 28,
                fontStyle:  "italic",
              }}>
                Each mood carries an element, a planet, and a flower.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {MOODS.map(m => (
                  <button key={m.key}
                    onClick={() => { setMood(m.key); setPhase("note"); }}
                    style={{
                      background:  "rgba(6,4,15,0.8)",
                      border:      `1px solid rgba(201,168,76,0.1)`,
                      padding:     "20px 14px",
                      textAlign:   "left",
                      transition:  "all .3s",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = m.color;
                      e.currentTarget.style.background  = `${m.glow.replace(".3)", ".08)")}`;
                      e.currentTarget.style.transform   = "translateY(-3px)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)";
                      e.currentTarget.style.background  = "rgba(6,4,15,0.8)";
                      e.currentTarget.style.transform   = "translateY(0)";
                    }}
                  >
                    <div style={{
                      fontSize: 36, marginBottom: 8,
                      filter:   `drop-shadow(0 0 10px ${m.color})`,
                    }}>
                      {m.emoji}
                    </div>
                    <div style={{
                      fontFamily: "var(--serif)", fontSize: 13,
                      color:      "var(--parch)", letterSpacing: ".1em",
                      marginBottom: 2,
                    }}>
                      {m.name}
                    </div>
                    <div style={{
                      fontFamily: "var(--body)", fontSize: 11,
                      color:      "var(--muted)", fontStyle: "italic",
                      marginBottom: 6,
                    }}>
                      {m.tagline}
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <span style={{
                        fontFamily: "var(--serif)", fontSize: 9,
                        color:      m.color, opacity: .7,
                        letterSpacing: ".15em", textTransform: "uppercase",
                        border:     `1px solid ${m.color}33`,
                        padding:    "2px 6px",
                      }}>
                        {m.element}
                      </span>
                      <span style={{
                        fontFamily: "var(--serif)", fontSize: 9,
                        color:      "var(--muted)", letterSpacing: ".15em",
                        textTransform: "uppercase",
                        border:     "1px solid rgba(90,80,112,0.3)",
                        padding:    "2px 6px",
                      }}>
                        {m.planet}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── PHASE: note ── */}
          {phase === "note" && (() => {
            const m = MOODS.find(x => x.key === mood);
            return (
              <div style={{ animation: "fadeUp .4s ease both" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                  <span style={{ fontSize: 48, filter: `drop-shadow(0 0 16px ${m.color})` }}>
                    {m.emoji}
                  </span>
                  <div>
                    <div style={{
                      fontFamily: "var(--display)", fontSize: 18,
                      color: "var(--parch)", letterSpacing: ".1em",
                    }}>
                      {m.name}
                    </div>
                    <div style={{
                      fontFamily: "var(--body)", fontSize: 12,
                      color: m.color, fontStyle: "italic", marginBottom: 4,
                    }}>
                      {m.affirmation}
                    </div>
                    <button onClick={() => setPhase("pick")} style={{
                      background: "none", border: "none", color: "var(--muted)",
                      fontFamily: "var(--body)", fontSize: 11,
                      fontStyle: "italic", cursor: "pointer", padding: 0,
                      textDecoration: "underline",
                    }}>
                      ← Change feeling
                    </button>
                  </div>
                </div>

                <p style={{
                  fontFamily: "var(--body)", fontSize: 17, fontStyle: "italic",
                  color: "var(--silver)", marginBottom: 16, fontWeight: 300,
                }}>
                  Speak to your garden.{" "}
                  <span style={{ color: "var(--muted)", fontSize: 14 }}>(Optional)</span>
                </p>

                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="What brought this feeling tonight... A single word is enough. The garden hears all."
                  style={{
                    width:      "100%",
                    minHeight:  100,
                    background: "rgba(6,4,15,0.8)",
                    border:     "1px solid rgba(201,168,76,0.15)",
                    color:      "var(--silver)",
                    padding:    "16px 18px",
                    fontSize:   15,
                    fontStyle:  "italic",
                    lineHeight: 1.8,
                    resize:     "none",
                    fontFamily: "var(--body)",
                    transition: "border-color .2s",
                    boxSizing:  "border-box",
                    fontWeight: 300,
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(201,168,76,0.4)"}
                  onBlur={e  => e.target.style.borderColor = "rgba(201,168,76,0.15)"}
                />

                <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                  <button onClick={() => plant()} style={{
                    flex:        2,
                    background:  "rgba(201,168,76,0.08)",
                    border:      "1px solid rgba(201,168,76,0.35)",
                    color:       "var(--gold)",
                    padding:     "14px",
                    fontFamily:  "var(--serif)",
                    fontSize:    10,
                    letterSpacing: ".3em",
                    textTransform: "uppercase",
                    transition:  "all .25s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.16)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(201,168,76,0.08)"}
                  >
                    ✦ Plant My Flower
                  </button>
                  <button onClick={() => plant(true)} style={{
                    flex:      1,
                    background:"transparent",
                    border:    "1px solid rgba(90,80,112,0.3)",
                    color:     "var(--muted)",
                    padding:   "14px",
                    fontFamily:"var(--serif)",
                    fontSize:  10,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    transition:"all .2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = "var(--silver)"; e.currentTarget.style.borderColor = "rgba(90,80,112,0.6)"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)";  e.currentTarget.style.borderColor = "rgba(90,80,112,0.3)"; }}
                  >
                    Proceed →
                  </button>
                </div>
              </div>
            );
          })()}

          {/* ── PHASE: planted ── */}
          {phase === "planted" && (() => {
            const last = garden[garden.length - 1];
            return (
              <div style={{ animation: "fadeUp .4s ease both", textAlign: "center", padding: "20px 0" }}>
                <div style={{
                  fontSize: 64, marginBottom: 16,
                  filter:   `drop-shadow(0 0 24px ${last?.color})`,
                  animation:"growIn .9s cubic-bezier(.34,1.56,.64,1) both",
                }}>
                  {last?.emoji}
                </div>
                <p style={{
                  fontFamily: "var(--display)", fontSize: 20,
                  color:      "var(--parch)", letterSpacing: ".1em", marginBottom: 8,
                }}>
                  Planted.
                </p>
                <p style={{
                  fontFamily: "var(--body)", fontSize: 16, fontStyle: "italic",
                  color:      last?.color, marginBottom: 6,
                }}>
                  "{last?.affirmation}"
                </p>
                <p style={{
                  fontFamily: "var(--body)", fontSize: 13,
                  color:      "var(--muted)", marginBottom: 32,
                }}>
                  {remaining} free planting{remaining !== 1 ? "s" : ""} remaining tonight.
                </p>
                <button onClick={() => { setMood(null); setPhase("pick"); }} style={{
                  background:  "transparent",
                  border:      "1px solid rgba(201,168,76,0.3)",
                  color:       "var(--gold)",
                  padding:     "12px 36px",
                  fontFamily:  "var(--serif)",
                  fontSize:    10,
                  letterSpacing: ".3em",
                  textTransform: "uppercase",
                  cursor:      "pointer",
                  transition:  "all .25s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.08)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  🌙 &nbsp; Plant Again
                </button>
              </div>
            );
          })()}
        </div>
      </div>

      <p style={{
        marginTop:  14, fontFamily: "var(--body)", fontSize: 12,
        fontStyle:  "italic", color: "var(--muted2)",
        textAlign:  "center", letterSpacing: ".05em",
      }}>
        Processed in-session. Nothing is remembered until you choose to be known.
      </p>
    </section>
  );
}
