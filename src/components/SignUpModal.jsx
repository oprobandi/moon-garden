import { useState } from "react";
import { PERKS, getLunarPhase } from "../constants";
import { X, Check, Mail, User } from "lucide-react";

export default function SignUpModal({ onClose, onSuccess }) {
  const [step,    setStep]    = useState(1);
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [loading, setLoading] = useState(false);
  const moon = getLunarPhase();
  const ok   = name.trim().length > 1 && email.includes("@");

  const submit = () => {
    if (!ok || loading) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1700);
  };

  const inputStyle = {
    width:      "100%",
    background: "rgba(6,4,15,0.8)",
    border:     "1px solid rgba(201,168,76,0.15)",
    color:      "var(--parch)",
    padding:    "14px 16px 14px 44px",
    fontSize:   15,
    fontFamily: "var(--body)",
    fontStyle:  "italic",
    fontWeight: 300,
    boxSizing:  "border-box",
    transition: "border-color .2s",
    letterSpacing: ".04em",
  };

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position:    "fixed", inset: 0,
        background:  "rgba(6,4,15,0.9)",
        zIndex:      1000,
        display:     "flex", alignItems: "center", justifyContent: "center",
        padding:     20,
        backdropFilter: "blur(16px)",
        animation:   "fadeIn .3s ease both",
      }}
    >
      <div style={{
        background:  "#0d0a1a",
        border:      "1px solid rgba(201,168,76,0.25)",
        maxWidth:    step === 1 ? 840 : 480,
        width:       "100%",
        position:    "relative",
        boxShadow:   "0 0 100px rgba(0,0,0,0.8), 0 0 40px rgba(201,168,76,0.06)",
        animation:   "zoomIn .35s ease both",
        display:     step === 1 ? "grid" : "block",
        gridTemplateColumns: "1fr 1fr",
      }}>
        {/* Ornamental top border */}
        <div style={{
          position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
          background: "linear-gradient(to right, transparent, rgba(201,168,76,0.5), transparent)",
        }} />

        {/* Close */}
        <button onClick={onClose} style={{
          position:   "absolute", top: 16, right: 18,
          background: "none", border: "none",
          color:      "var(--muted)", cursor: "pointer",
          transition: "color .2s", zIndex: 2,
          display:    "flex",
        }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
        >
          <X size={20} />
        </button>

        {step === 1 && (<>
          {/* Left — cosmic perks panel */}
          <div style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=800&q=80)",
            backgroundSize:  "cover",
            backgroundPosition: "center",
            position:        "relative",
            overflow:        "hidden",
            padding:         "52px 40px",
          }}>
            <div style={{
              position:  "absolute", inset: 0,
              background:"rgba(6,4,15,0.82)",
              backdropFilter: "blur(3px)",
            }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{
                fontFamily: "var(--serif)", fontSize: 9,
                letterSpacing: ".5em", textTransform: "uppercase",
                color: "var(--gold)", opacity: .7, marginBottom: 20,
              }}>
                ✦ &nbsp; Your Garden Awaits &nbsp; ✦
              </div>
              <h3 style={{
                fontFamily: "var(--display)", fontSize: 24,
                fontWeight: 400, color: "var(--parch)",
                letterSpacing: ".06em", marginBottom: 8, lineHeight: 1.2,
              }}>
                Grow Something<br/>Beautiful.
              </h3>
              <p style={{
                fontFamily: "var(--body)", fontSize: 14, fontWeight: 300,
                fontStyle:  "italic", color: "var(--muted)", lineHeight: 1.8,
                marginBottom: 32,
              }}>
                Free forever. No card. Plant every night.
              </p>

              {PERKS.map((p, i) => (
                <div key={i} style={{
                  display:    "flex", alignItems: "flex-start",
                  gap:        12, marginBottom: 14,
                }}>
                  <div style={{
                    width:  20, height: 20, flexShrink: 0,
                    border: "1px solid rgba(201,168,76,0.3)",
                    background: "rgba(201,168,76,0.05)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginTop: 1,
                  }}>
                    <Check size={11} color="var(--gold)" />
                  </div>
                  <span style={{
                    fontFamily: "var(--body)", fontSize: 14,
                    fontStyle:  "italic", fontWeight: 300,
                    color:      "var(--silver)", lineHeight: 1.5,
                  }}>
                    {p}
                  </span>
                </div>
              ))}

              {/* Stat */}
              <div style={{
                marginTop:  32, padding: "18px 20px",
                border:     "1px solid rgba(201,168,76,0.15)",
                background: "rgba(201,168,76,0.04)",
              }}>
                <div style={{
                  fontFamily: "var(--display)", fontSize: 30,
                  color:      "var(--gold)", letterSpacing: ".05em",
                }}>
                  47,291
                </div>
                <div style={{
                  fontFamily: "var(--body)", fontSize: 12,
                  fontStyle:  "italic", color: "var(--muted)", marginTop: 4,
                }}>
                  gardens blooming beneath the {moon.name}
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div style={{ padding: "52px 44px" }}>
            <div style={{
              fontFamily: "var(--serif)", fontSize: 9,
              letterSpacing: ".5em", textTransform: "uppercase",
              color: "var(--gold)", opacity: .7, marginBottom: 16,
            }}>
              ◈ &nbsp; Open Your Garden &nbsp; ◈
            </div>
            <h2 style={{
              fontFamily: "var(--display)", fontSize: 22,
              fontWeight: 400, color: "var(--parch)",
              letterSpacing: ".06em", marginBottom: 8, lineHeight: 1.2,
            }}>
              Begin Your<br/>Nocturnal Journey
            </h2>
            <p style={{
              fontFamily: "var(--body)", fontSize: 14,
              fontStyle:  "italic", fontWeight: 300,
              color:      "var(--muted)", marginBottom: 32, lineHeight: 1.7,
            }}>
              "Assume the feeling of your wish fulfilled."
              <span style={{ display: "block", fontSize: 12, marginTop: 4, color: "var(--gold)", opacity: .6 }}>
                — Neville Goddard
              </span>
            </p>

            {/* Name */}
            <div style={{ position: "relative", marginBottom: 12 }}>
              <User size={14} style={{
                position:  "absolute", left: 16, top: "50%",
                transform: "translateY(-50%)",
                color:     "var(--muted2)", pointerEvents: "none",
              }} />
              <input
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "rgba(201,168,76,0.45)"}
                onBlur={e  => e.target.style.borderColor = "rgba(201,168,76,0.15)"}
              />
            </div>

            {/* Email */}
            <div style={{ position: "relative", marginBottom: 28 }}>
              <Mail size={14} style={{
                position:  "absolute", left: 16, top: "50%",
                transform: "translateY(-50%)",
                color:     "var(--muted2)", pointerEvents: "none",
              }} />
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && submit()}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "rgba(201,168,76,0.45)"}
                onBlur={e  => e.target.style.borderColor = "rgba(201,168,76,0.15)"}
              />
            </div>

            <button
              onClick={submit}
              disabled={!ok || loading}
              style={{
                width:      "100%",
                background: ok && !loading ? "rgba(201,168,76,0.1)" : "rgba(90,80,112,0.1)",
                border:     `1px solid ${ok && !loading ? "rgba(201,168,76,0.45)" : "rgba(90,80,112,0.2)"}`,
                color:      ok && !loading ? "var(--gold)" : "var(--muted)",
                padding:    "16px",
                fontFamily: "var(--serif)",
                fontSize:   10,
                letterSpacing: ".4em",
                textTransform: "uppercase",
                cursor:     ok && !loading ? "pointer" : "not-allowed",
                transition: "all .25s",
              }}
              onMouseEnter={e => { if (ok && !loading) e.currentTarget.style.background = "rgba(201,168,76,0.18)"; }}
              onMouseLeave={e => { if (ok && !loading) e.currentTarget.style.background = "rgba(201,168,76,0.1)"; }}
            >
              {loading ? "Sowing your seeds..." : "✦  Enter the Garden  ✦"}
            </button>

            <p style={{
              textAlign:  "center", fontFamily: "var(--body)",
              fontSize:   11, fontStyle: "italic",
              color:      "var(--muted2)", marginTop: 16,
              letterSpacing: ".08em",
            }}>
              No card. No noise. Only moonlight.
            </p>
          </div>
        </>)}

        {/* Step 2 — success */}
        {step === 2 && (
          <div style={{ padding: "64px 52px", textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 20, animation: "candleFlicker 4s ease-in-out infinite" }}>
              🌙
            </div>
            <div style={{
              fontFamily: "var(--serif)", fontSize: 9,
              letterSpacing: ".5em", textTransform: "uppercase",
              color: "var(--gold)", opacity: .7, marginBottom: 16,
            }}>
              ✦ &nbsp; Garden Created &nbsp; ✦
            </div>
            <h2 style={{
              fontFamily: "var(--display)", fontSize: 32,
              fontWeight: 400, color: "var(--parch)",
              letterSpacing: ".08em", marginBottom: 16,
            }}>
              Welcome, {name}.
            </h2>
            <p style={{
              fontFamily: "var(--body)", fontSize: 17, fontStyle: "italic",
              fontWeight: 300, color: "var(--silver)", lineHeight: 1.85, marginBottom: 12,
            }}>
              Your garden has been planted beneath the{" "}
              <span style={{ color: "var(--gold)" }}>{moon.name}</span>.
            </p>
            <p style={{
              fontFamily: "var(--body)", fontSize: 14, fontStyle: "italic",
              color: "var(--muted)", marginBottom: 36,
            }}>
              A welcome letter is on its way to{" "}
              <span style={{ color: "var(--parch)", textDecoration: "underline" }}>{email}</span>.
            </p>

            <blockquote style={{
              fontFamily: "var(--body)", fontSize: 15, fontStyle: "italic",
              fontWeight: 300, color: "var(--gold)", opacity: .7,
              padding:    "16px 24px",
              border:     "1px solid rgba(201,168,76,0.15)",
              background: "rgba(201,168,76,0.04)",
              marginBottom: 36, lineHeight: 1.7,
            }}>
              "The potential of the average person is like a huge ocean unsailed,
              a new continent unexplored."
              <span style={{ display: "block", marginTop: 8, fontSize: 12, letterSpacing: ".2em" }}>
                — Myles Munroe
              </span>
            </blockquote>

            <button
              onClick={() => { onSuccess?.(); onClose(); }}
              style={{
                background:  "rgba(201,168,76,0.08)",
                border:      "1px solid rgba(201,168,76,0.35)",
                color:       "var(--gold)",
                padding:     "14px 48px",
                fontFamily:  "var(--serif)",
                fontSize:    10,
                letterSpacing: ".4em",
                textTransform: "uppercase",
                cursor:      "pointer",
                transition:  "all .25s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.16)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(201,168,76,0.08)"}
            >
              Enter My Garden →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
