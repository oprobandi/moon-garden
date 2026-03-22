export default function OrbBg() {
  const orbs = [
    { w:700, h:700, top:"-15%", left:"25%",  color:"rgba(80,40,120,0.15)", dur:"28s", delay:"0s"   },
    { w:500, h:500, top:"40%",  left:"-8%",  color:"rgba(201,168,76,0.07)", dur:"22s", delay:"8s"   },
    { w:600, h:600, top:"60%",  left:"65%",  color:"rgba(60,40,100,0.12)",  dur:"35s", delay:"15s"  },
    { w:300, h:300, top:"20%",  left:"75%",  color:"rgba(201,168,76,0.05)", dur:"18s", delay:"4s"   },
  ];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 0,
      pointerEvents: "none", overflow: "hidden",
    }}>
      {orbs.map((o, i) => (
        <div key={i} style={{
          position:     "absolute",
          width:  o.w, height: o.h,
          borderRadius: "50%",
          background:   `radial-gradient(circle, ${o.color} 0%, transparent 70%)`,
          top:  o.top, left: o.left,
          filter:    "blur(60px)",
          animation: `floatOrb ${o.dur} ${o.delay} ease-in-out infinite ${i % 2 ? "reverse" : ""}`,
        }} />
      ))}

      {/* Mandala-like decorative rings — CSS only */}
      <div style={{
        position:  "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 800, height: 800,
        border: "1px solid rgba(201,168,76,0.03)",
        borderRadius: "50%",
        animation: "rotateSlowCW 120s linear infinite",
      }} />
      <div style={{
        position:  "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 1200, height: 1200,
        border: "1px solid rgba(201,168,76,0.02)",
        borderRadius: "50%",
        animation: "rotateSlowCCW 180s linear infinite",
      }} />
    </div>
  );
}
