import { useState, useEffect } from "react";
import { getLunarPhase } from "../constants";

export default function Nav({ onEnter }) {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const moon = getLunarPhase();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const linkStyle = {
    fontFamily: "var(--serif)",
    fontSize: 10,
    letterSpacing: ".3em",
    textTransform: "uppercase",
    color: "#5a5070",
    textDecoration: "none",
    transition: "color .25s",
  };

  return (
    <nav style={{
      position:   "fixed",
      top: 0, left: 0, right: 0,
      zIndex:     200,
      height:     72,
      padding:    "0 48px",
      display:    "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background:     scrolled ? "rgba(6,4,15,0.94)" : "transparent",
      borderBottom:   scrolled ? "1px solid rgba(201,168,76,0.1)" : "1px solid transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      transition: "all .4s",
    }}>
      {/* Logo */}
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
        <div style={{
          width: 36, height: 36,
          border: "1px solid rgba(201,168,76,0.3)",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
          animation: "candleFlicker 6s ease-in-out infinite",
        }}>
          {moon.symbol}
        </div>
        <div>
          <div style={{
            fontFamily: "var(--display)",
            fontSize: 15,
            letterSpacing: ".25em",
            color: "var(--parch)",
            lineHeight: 1,
          }}>
            Moon Garden
          </div>
          <div style={{
            fontFamily: "var(--body)",
            fontSize: 10,
            color: "var(--gold)",
            letterSpacing: ".3em",
            opacity: .7,
            fontStyle: "italic",
          }}>
            {moon.name} · {moon.energy}
          </div>
        </div>
      </a>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {[
          { label: "The Flora",     href: "#flora"      },
          { label: "Lunar Cycles",  href: "#lunar"      },
          { label: "The Grimoire",  href: "#grimoire"   },
          { label: "Testimonials",  href: "#testimonials" },
        ].map(l => (
          <a key={l.label} href={l.href} style={linkStyle}
            onMouseEnter={e => e.target.style.color = "var(--gold)"}
            onMouseLeave={e => e.target.style.color = "#5a5070"}
          >
            {l.label}
          </a>
        ))}

        <button
          onClick={onEnter}
          style={{
            background:  "transparent",
            border:      "1px solid rgba(201,168,76,0.35)",
            color:       "var(--gold)",
            padding:     "9px 24px",
            fontFamily:  "var(--serif)",
            fontSize:    10,
            letterSpacing: ".3em",
            textTransform: "uppercase",
            transition:  "all .25s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(201,168,76,0.08)";
            e.currentTarget.style.borderColor = "var(--gold)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)";
          }}
        >
          Enter the Garden
        </button>
      </div>
    </nav>
  );
}
