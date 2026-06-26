const photos = [
  { label: "As Found", date: "Jun 2025", category: "Before", desc: "The day I picked her up — oxidized skin, no paperwork, full of potential.", bg: "#2A1F15" },
  { label: "Serial Plate", date: "Jun 2025", category: "Documentation", desc: "The only identifying mark on the trailer. Critical for DMV registration.", bg: "#1E2A18" },
  { label: "Frame Inspection", date: "Jun 2025", category: "Before", desc: "Checking the tongue and main rails. Solid steel throughout.", bg: "#2A1A0E" },
  { label: "Interior Shell", date: "Jun 2025", category: "Before", desc: "Previous owner gutted it clean. You can see exactly what you're working with.", bg: "#1A1E2A" },
  { label: "Old Axle", date: "Jul 2025", category: "Mechanical", desc: "60-year-old drums. Non-standard size. Had to go.", bg: "#2A2018" },
  { label: "New Dexter Axle", date: "Jul 2025", category: "Mechanical", desc: "Modern 3500lb Dexter with electric brakes. Future-proof.", bg: "#1E2420" },
  { label: "Inspection Sticker", date: "Jul 2025", category: "Milestone", desc: "The sticker that made it all worth it.", bg: "#201A2A" },
  { label: "Hitched Up", date: "Jul 2025", category: "Milestone", desc: "First legal tow.", bg: "#2A1A1A" },
];

const categoryColors: Record<string, string> = {
  Before: "#4A5E3A",
  Documentation: "#D4820A",
  Mechanical: "#C0472B",
  Milestone: "#C8B49A",
};

export default function Gallery() {
  return (
    <div style={{ backgroundColor: "#1A1410", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "5rem 2rem" }}>

        <div style={{ borderBottom: "1px solid rgba(200,180,154,0.15)", paddingBottom: "3rem", marginBottom: "4rem" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#D4820A", letterSpacing: "0.2em" }} className="uppercase mb-4">Photo Gallery</p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 10vw, 120px)", color: "#F2EAD8", lineHeight: 0.9, letterSpacing: "0.02em" }}>
            A Visual<br /><span style={{ color: "#D4820A" }}>Record.</span>
          </h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "2px" }}>
          {photos.map((photo, i) => (
            <div key={i} style={{ backgroundColor: photo.bg, aspectRatio: "4/3", position: "relative", cursor: "pointer", overflow: "hidden" }}
              className="group">
              <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(212,130,10,0)", transition: "background-color 250ms" }}
                className="group-hover:bg-amber-950 group-hover:bg-opacity-30" />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.25rem", background: "linear-gradient(transparent, rgba(26,20,16,0.9))" }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ backgroundColor: categoryColors[photo.category], color: "#F2EAD8", fontFamily: "'Space Mono', monospace", fontSize: "8px", letterSpacing: "0.12em", padding: "2px 6px" }} className="uppercase">{photo.category}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "rgba(200,180,154,0.5)" }}>{photo.date}</span>
                </div>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "15px", color: "#F2EAD8" }}>{photo.label}</p>
                <p style={{ fontSize: "12px", color: "#C8B49A", lineHeight: 1.5, marginTop: "4px" }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity">{photo.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(200,180,154,0.1)", marginTop: "4rem", paddingTop: "3rem", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", fontStyle: "italic", color: "rgba(200,180,154,0.5)" }}>
            More photos added as the build progresses.
          </p>
        </div>
      </div>
    </div>
  );
}
