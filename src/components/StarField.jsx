import { useMemo } from "react";

export default function StarField() {
  const stars = useMemo(() =>
    [...Array(120)].map((_, i) => ({
      id:      i,
      w:       Math.random() * 2.2 + 0.3,
      top:     Math.random() * 100,
      left:    Math.random() * 100,
      delay:   Math.random() * 10,
      dur:     Math.random() * 5 + 3,
      opacity: Math.random() * 0.55 + 0.05,
    })), []
  );

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 0,
      pointerEvents: "none", overflow: "hidden",
    }}>
      {stars.map(s => (
        <div key={s.id} style={{
          position:    "absolute",
          borderRadius:"50%",
          background:  s.opacity > 0.4 ? "#f0e8c8" : "#ffffff",
          width:  s.w,
          height: s.w,
          top:  `${s.top}%`,
          left: `${s.left}%`,
          "--twink-op": s.opacity,
          animation:   `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
}
