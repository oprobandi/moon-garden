import { useEffect, useState } from "react";

export default function Toast({ message, onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 2800);
    const t2 = setTimeout(() => onDone?.(), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div style={{
      position:    "fixed",
      bottom:      36,
      left:        "50%",
      zIndex:      9999,
      background:  "rgba(13,10,26,0.96)",
      border:      "1px solid rgba(201,168,76,0.3)",
      backdropFilter: "blur(20px)",
      padding:     "14px 28px",
      display:     "flex",
      alignItems:  "center",
      gap:         12,
      minWidth:    260,
      borderRadius: 2,
      boxShadow:   "0 8px 40px rgba(0,0,0,0.7), 0 0 0 1px rgba(201,168,76,0.08)",
      animation:   leaving
        ? "toastOut .5s ease forwards"
        : "toastIn .4s ease both",
    }}>
      <span style={{ fontSize: 18 }}>🌙</span>
      <span style={{
        fontFamily: "var(--body)", fontSize: 15,
        color: "#c4bdd6", letterSpacing: ".06em",
        fontStyle: "italic",
      }}>
        {message}
      </span>
      {/* Progress bar */}
      <div style={{
        position: "absolute", bottom: 0, left: 0,
        height: 1,
        background: "linear-gradient(to right, var(--gold), transparent)",
        animation: "toastBar 2.8s linear forwards",
      }} />
      <style>{`
        @keyframes toastBar { from { width: 100%; } to { width: 0%; } }
      `}</style>
    </div>
  );
}
