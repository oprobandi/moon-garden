import { TICKER_QUOTES } from "../constants";

export default function Ticker() {
  const repeated = [...TICKER_QUOTES, ...TICKER_QUOTES, ...TICKER_QUOTES];

  return (
    <div style={{
      position:   "fixed",
      top:        72,
      left: 0, right: 0,
      zIndex:     199,
      height:     32,
      overflow:   "hidden",
      background: "rgba(6,4,15,0.95)",
      borderBottom: "1px solid rgba(201,168,76,0.1)",
      display:    "flex",
      alignItems: "center",
    }}>
      {/* Left vignette */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 80,
        background: "linear-gradient(to right, rgba(6,4,15,1), transparent)",
        zIndex: 1, pointerEvents: "none",
      }} />
      {/* Right vignette */}
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: 80,
        background: "linear-gradient(to left, rgba(6,4,15,1), transparent)",
        zIndex: 1, pointerEvents: "none",
      }} />

      <div style={{
        display:    "flex",
        whiteSpace: "nowrap",
        animation:  "ticker 55s linear infinite",
        gap:        0,
      }}>
        {repeated.map((q, i) => (
          <span key={i} style={{
            fontFamily:    "var(--body)",
            fontSize:      12,
            fontStyle:     "italic",
            color:         "var(--gold)",
            opacity:       .65,
            letterSpacing: ".12em",
            paddingRight:  80,
          }}>
            {q}
          </span>
        ))}
      </div>
    </div>
  );
}
