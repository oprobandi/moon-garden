import { GALLERY } from "../constants";

export default function Gallery() {
  return (
    <section style={{
      padding:    "0 48px 100px",
      maxWidth:   1400,
      margin:     "0 auto",
    }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{
          fontFamily: "var(--serif)", fontSize: 10,
          letterSpacing: ".5em", textTransform: "uppercase",
          color: "var(--gold)", opacity: .6, marginBottom: 16,
        }}>
          ◈ &nbsp; Visions &nbsp; ◈
        </div>
      </div>

      <div style={{
        display:  "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap:      8,
      }}>
        {GALLERY.map((img, i) => (
          <div key={i} style={{
            gridColumn: `span ${img.span}`,
            height:     img.h,
            position:   "relative",
            overflow:   "hidden",
            border:     "1px solid rgba(201,168,76,0.05)",
          }}>
            <img src={img.src} alt={img.alt} style={{
              width:      "100%",
              height:     "100%",
              objectFit:  "cover",
              display:    "block",
              filter:     "sepia(.3) brightness(.75) saturate(.7)",
              transition: "transform .9s ease, filter .5s ease",
            }}
              onMouseEnter={e => {
                e.target.style.transform = "scale(1.05)";
                e.target.style.filter    = "sepia(.1) brightness(.9) saturate(1)";
              }}
              onMouseLeave={e => {
                e.target.style.transform = "scale(1)";
                e.target.style.filter    = "sepia(.3) brightness(.75) saturate(.7)";
              }}
            />
            {/* Caption on hover */}
            <div style={{
              position:  "absolute",
              bottom:    0, left: 0, right: 0,
              padding:   "40px 20px 20px",
              background:"linear-gradient(to top, rgba(6,4,15,0.85), transparent)",
              opacity:   0,
              transition:"opacity .4s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "1"}
              onMouseLeave={e => e.currentTarget.style.opacity = "0"}
            >
              <span style={{
                fontFamily:    "var(--body)",
                fontSize:      12,
                fontStyle:     "italic",
                color:         "var(--gold)",
                letterSpacing: ".1em",
              }}>
                {img.caption}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
