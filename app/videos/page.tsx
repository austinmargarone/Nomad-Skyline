const videos = [
  { title: "Day 1: Picking Up the Nomad", date: "Jun 14, 2025", duration: "8:42", desc: "Driving out to see a trailer with no paperwork. Walking through what I found and why I bought it anyway.", tag: "Acquisition", tagColor: "#4A5E3A" },
  { title: "DMV Trip #5: What Finally Worked", date: "Jun 26, 2025", duration: "6:15", desc: "After five trips and five different answers, here's the exact document setup that got us registered.", tag: "Paperwork", tagColor: "#D4820A" },
  { title: "Axle Swap — Full Walkthrough", date: "Jul 3, 2025", duration: "11:20", desc: "Old axle out, new Dexter in. Full walkthrough of the swap plus inspection day.", tag: "Mechanical", tagColor: "#C0472B" },
];

export default function Videos() {
  return (
    <div style={{ backgroundColor: "#1A1410", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "5rem 2rem" }}>

        <div style={{ borderBottom: "1px solid rgba(200,180,154,0.15)", paddingBottom: "3rem", marginBottom: "4rem" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#D4820A", letterSpacing: "0.2em" }} className="uppercase mb-4">Video Journal</p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 10vw, 120px)", color: "#F2EAD8", lineHeight: 0.9, letterSpacing: "0.02em" }}>
            Watch the<br /><span style={{ color: "#D4820A" }}>Build.</span>
          </h1>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {videos.map((video, i) => (
            <div key={i} style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(200,180,154,0.08)", padding: "2rem" }}
              className="group hover:border-amber-700 cursor-pointer transition-all">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Thumbnail */}
                <div style={{ backgroundColor: "#111009", width: "100%", maxWidth: "280px", aspectRatio: "16/9", position: "relative", flexShrink: 0 }}
                  className="flex items-center justify-center">
                  <div style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "#D4820A", display: "flex", alignItems: "center", justifyContent: "center" }}
                    className="group-hover:scale-110 transition-transform">
                    <div style={{ width: 0, height: 0, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderLeft: "16px solid #1A1410", marginLeft: 3 }} />
                  </div>
                  <span style={{ position: "absolute", bottom: 8, right: 8, fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#C8B49A", backgroundColor: "rgba(26,20,16,0.8)", padding: "2px 6px" }}>
                    {video.duration}
                  </span>
                </div>

                {/* Info */}
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-3 mb-4">
                    <span style={{ backgroundColor: video.tagColor, color: "#F2EAD8", fontFamily: "'Space Mono', monospace", fontSize: "9px", letterSpacing: "0.15em", padding: "3px 8px" }} className="uppercase">{video.tag}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(200,180,154,0.4)" }}>{video.date}</span>
                  </div>
                  <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(20px, 3vw, 28px)", color: "#F2EAD8", lineHeight: 1.2 }} className="mb-3 group-hover:text-amber-300">
                    {video.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "#C8B49A", lineHeight: 1.75 }}>{video.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
