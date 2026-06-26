export default function About() {
  return (
    <div style={{ backgroundColor: "#1A1410", minHeight: "100vh" }}>

      {/* Hero */}
      <section style={{ padding: "8rem 2rem 5rem", borderBottom: "1px solid rgba(200,180,154,0.15)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#D4820A", letterSpacing: "0.2em" }} className="uppercase mb-6">The Story</p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(64px, 12vw, 160px)", color: "#F2EAD8", lineHeight: 0.88, letterSpacing: "0.02em" }}>
            A Trailer,<br />
            <span style={{ color: "#D4820A" }}>A Project,</span><br />
            A Journal.
          </h1>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "5rem 2rem" }}>
        <div className="grid md:grid-cols-2 gap-16">

          {/* Story */}
          <div>
            <div style={{ borderLeft: "3px solid #D4820A", paddingLeft: "1.5rem", marginBottom: "2.5rem" }}>
              <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", fontStyle: "italic", color: "#C8B49A", lineHeight: 1.75 }}>
                "No paperwork, no VIN, a king-sized bed where the kitchen used to be. I bought her anyway."
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                "Project Nomad Skyline is a restoration journal for a 1965 Skyline Nomad travel trailer. This site documents every step of the build — the paperwork nightmares, the mechanical discoveries, the design decisions, and eventually, the first real trip.",
                "The goal isn't a museum piece. It's a functional, comfortable, off-grid-capable vintage camper that's actually used. Solar power, solid lighting, good sleeping, enough storage to live out of for a week.",
                "Most of the build is done by hand, documented honestly — including the mistakes, the wrong turns, and the five DMV trips it took to get a 60-year-old trailer registered in New York State.",
                "If you found this because you're trying to register a vintage trailer with no title, plan a solar setup for a small camper, or just want to see what it actually costs to bring one of these back — welcome.",
              ].map((p, i) => (
                <p key={i} style={{ fontSize: "15px", lineHeight: 1.9, color: "#C8B49A" }}>{p}</p>
              ))}
            </div>
          </div>

          {/* Specs */}
          <div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#D4820A", letterSpacing: "0.2em" }} className="uppercase mb-6">The Trailer</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
              {[
                ["Make", "Skyline"],
                ["Model", "Nomad"],
                ["Year", "1965"],
                ["Condition at purchase", "Gutted shell"],
                ["Axle", "Dexter 3500lb"],
                ["Brakes", "Electric"],
                ["Power", "200W Solar (planned)"],
                ["Status", "Registered & Inspected"],
              ].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "1rem 0", borderBottom: "1px solid rgba(200,180,154,0.1)" }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(200,180,154,0.45)", letterSpacing: "0.1em" }} className="uppercase">{label}</span>
                  <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "17px", color: "#F2EAD8" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
