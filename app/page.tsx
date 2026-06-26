import Link from "next/link";

const posts = [
  {
    slug: "the-find",
    tag: "Acquisition",
    tagColor: "#4A5E3A",
    date: "Jun 2025",
    title: "Found Her: A 1965 Skyline Nomad",
    excerpt: "No paperwork, no VIN, a king-sized bed where the kitchen used to be. I handed over cash and drove home with sixty years of someone else's history.",
  },
  {
    slug: "dmv-odyssey",
    tag: "Paperwork",
    tagColor: "#D4820A",
    date: "Jun 2025",
    title: "Five Trips. Five Answers. The DMV Odyssey.",
    excerpt: "What it actually takes to register a pre-1973 trailer in New York State when there's no title, no VIN, and no patience left.",
  },
  {
    slug: "axle-day",
    tag: "Mechanical",
    tagColor: "#C0472B",
    date: "Jul 2025",
    title: "New Axle Day",
    excerpt: "The inspector shook his head. Sixty-year-old drums, non-standard size, no parts in sight. Time to go modern.",
  },
];

export default function Home() {
  return (
    <div style={{ backgroundColor: "#1A1410" }}>

      {/* HERO */}
      <section style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "6rem 1.5rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Ghost background word */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(100px, 38vw, 320px)",
          color: "rgba(255,255,255,0.022)",
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 1,
        }}>
          NOMAD
        </div>

        {/* Amber vertical accent */}
        <div style={{
          position: "absolute",
          top: 0,
          left: "1.5rem",
          width: "1px",
          height: "35%",
          backgroundColor: "#D4820A",
          opacity: 0.5,
        }} />

        <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          <p style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            color: "#D4820A",
            letterSpacing: "0.2em",
            marginBottom: "1.25rem",
          }} className="uppercase">
            1965 Skyline Nomad · Build Journal
          </p>

          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(72px, 20vw, 160px)",
            color: "#F2EAD8",
            lineHeight: 0.88,
            letterSpacing: "0.02em",
            marginBottom: "1.75rem",
          }}>
            Project<br />
            <span style={{ color: "#D4820A" }}>Nomad</span><br />
            Skyline
          </h1>

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(14px, 4vw, 17px)",
            color: "#C8B49A",
            maxWidth: "420px",
            lineHeight: 1.8,
            marginBottom: "2.5rem",
          }}>
            A raw, ongoing account of bringing a gutted 1965 travel trailer back to life —
            the mechanical headaches, the paperwork nightmares, and eventually, the open road.
          </p>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link href="/journal" style={{
              backgroundColor: "#D4820A",
              color: "#1A1410",
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.12em",
              padding: "13px 28px",
              display: "inline-block",
            }} className="uppercase hover:opacity-90">
              Read the Journal
            </Link>
            <Link href="/about" style={{
              border: "1px solid rgba(200,180,154,0.3)",
              color: "#C8B49A",
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.12em",
              padding: "13px 28px",
              display: "inline-block",
            }} className="uppercase hover:border-sand">
              The Story
            </Link>
          </div>
        </div>
      </section>

      {/* JOURNAL SECTION */}
      <section style={{ borderTop: "1px solid rgba(200,180,154,0.15)", padding: "4rem 1.5rem 5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "2.5rem" }}>
            <div>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#D4820A", letterSpacing: "0.2em", marginBottom: "0.5rem" }} className="uppercase">Latest</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 8vw, 72px)", color: "#F2EAD8", letterSpacing: "0.03em", lineHeight: 1 }}>
                Build Journal
              </h2>
            </div>
            <Link href="/journal" style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#C8B49A", letterSpacing: "0.1em" }}
              className="uppercase hover:text-amber-400 hidden md:block">
              All Posts →
            </Link>
          </div>

          {/* Stack on mobile, grid on md+ */}
          <div className="grid md:grid-cols-3 gap-px">
            {posts.map((post, i) => (
              <Link key={post.slug} href={`/journal/${post.slug}`}
                style={{
                  backgroundColor: i === 0 ? "rgba(212,130,10,0.06)" : "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(200,180,154,0.1)",
                  padding: "1.5rem",
                  display: "block",
                }}
                className="group hover:border-amber-700 transition-all">
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
                  <span style={{ backgroundColor: post.tagColor, color: "#F2EAD8", fontFamily: "'Space Mono', monospace", fontSize: "9px", letterSpacing: "0.15em", padding: "3px 8px" }} className="uppercase">{post.tag}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(200,180,154,0.45)" }}>{post.date}</span>
                </div>
                <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(17px, 5vw, 22px)", color: "#F2EAD8", lineHeight: 1.3, marginBottom: "0.75rem" }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: "13px", color: "#C8B49A", lineHeight: 1.75 }}>{post.excerpt}</p>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#D4820A", marginTop: "1.25rem", letterSpacing: "0.08em" }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity">
                  Read →
                </p>
              </Link>
            ))}
          </div>

          {/* Mobile "all posts" link */}
          <div className="md:hidden mt-6 text-center">
            <Link href="/journal" style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#C8B49A", letterSpacing: "0.1em" }}
              className="uppercase hover:text-amber-400">
              All Posts →
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section style={{ padding: "0 1.5rem 5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ borderTop: "1px solid rgba(200,180,154,0.15)", paddingTop: "4rem", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 8vw, 72px)", color: "#F2EAD8", letterSpacing: "0.03em", lineHeight: 1 }}>
              Gallery
            </h2>
            <Link href="/gallery" style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#C8B49A", letterSpacing: "0.1em" }}
              className="uppercase hover:text-amber-400 hidden md:block">
              All Photos →
            </Link>
          </div>

          {/* Mobile: 2-col simple grid. Desktop: editorial asymmetric layout */}
          <div className="grid grid-cols-2 md:hidden gap-px">
            {[
              { label: "As Found", bg: "#2A1F15" },
              { label: "Frame", bg: "#1E2A18" },
              { label: "New Axle", bg: "#1A1E2A" },
              { label: "Inspection", bg: "#2A2018" },
            ].map(({ label, bg }, i) => (
              <div key={i} style={{ backgroundColor: bg, height: "140px", position: "relative" }}
                className="flex items-end p-3">
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "rgba(242,234,216,0.45)", letterSpacing: "0.12em" }} className="uppercase">{label}</span>
              </div>
            ))}
          </div>

          {/* Desktop asymmetric grid */}
          <div className="hidden md:grid gap-px" style={{ gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "220px 220px" }}>
            {[
              { label: "As Found", rowSpan: 2, bg: "#2A1F15" },
              { label: "Frame", bg: "#1E2A18" },
              { label: "Serial Plate", bg: "#2A1A0E" },
              { label: "New Axle", bg: "#1A1E2A" },
              { label: "Inspection", bg: "#2A2018" },
            ].map(({ label, rowSpan, bg }, i) => (
              <div key={i} style={{ backgroundColor: bg, gridRow: rowSpan ? "span 2" : undefined, position: "relative", overflow: "hidden" }}
                className="group cursor-pointer flex items-end p-4">
                <div style={{ position: "absolute", inset: 0 }} className="group-hover:bg-amber-950 group-hover:bg-opacity-20 transition-colors" />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(242,234,216,0.45)", letterSpacing: "0.12em" }} className="uppercase relative z-10">{label}</span>
              </div>
            ))}
          </div>

          <div className="md:hidden mt-5 text-center">
            <Link href="/gallery" style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#C8B49A", letterSpacing: "0.1em" }}
              className="uppercase hover:text-amber-400">
              All Photos →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
