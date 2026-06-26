import Link from "next/link";

const posts = [
  { slug: "the-find", date: "Jun 14, 2025", tag: "Acquisition", tagColor: "#4A5E3A", title: "Found Her: A 1965 Skyline Nomad", excerpt: "No paperwork, no VIN, a king-sized bed where the kitchen used to be. I handed over cash and drove home with sixty years of someone else's history.", readTime: "4 min" },
  { slug: "dmv-odyssey", date: "Jun 20, 2025", tag: "Paperwork", tagColor: "#D4820A", title: "Five Trips. Five Answers. The DMV Odyssey.", excerpt: "What it actually takes to register a pre-1973 trailer in New York State when there's no title, no VIN, and no patience left.", readTime: "7 min" },
  { slug: "axle-day", date: "Jul 3, 2025", tag: "Mechanical", tagColor: "#C0472B", title: "New Axle Day", excerpt: "The inspector shook his head. Sixty-year-old drums, non-standard size, no parts anywhere. Time to go modern with a Dexter 3500lb.", readTime: "5 min" },
  { slug: "solar-planning", date: "Jul 10, 2025", tag: "Electrical", tagColor: "#4A5E3A", title: "Planning the Solar Setup: 200W and LiFePO4", excerpt: "Fans, lights, phone charging. That's the goal. Here's the full system I'm building and why I made each call.", readTime: "6 min" },
];

export default function Journal() {
  return (
    <div style={{ backgroundColor: "#1A1410", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "5rem 2rem" }}>

        {/* Header */}
        <div style={{ borderBottom: "1px solid rgba(200,180,154,0.15)", paddingBottom: "3rem", marginBottom: "4rem" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#D4820A", letterSpacing: "0.2em" }} className="uppercase mb-4">Build Journal</p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 10vw, 120px)", color: "#F2EAD8", lineHeight: 0.9, letterSpacing: "0.02em" }}>
            Every Wrench<br /><span style={{ color: "#D4820A" }}>Documented.</span>
          </h1>
        </div>

        {/* Post list */}
        <div>
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/journal/${post.slug}`}
              style={{ display: "block", borderBottom: "1px solid rgba(200,180,154,0.1)", padding: "2.5rem 0" }}
              className="group">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-3 mb-4">
                    <span style={{ backgroundColor: post.tagColor, color: "#F2EAD8", fontFamily: "'Space Mono', monospace", fontSize: "9px", letterSpacing: "0.15em", padding: "3px 8px" }} className="uppercase">{post.tag}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(200,180,154,0.4)" }}>{post.date}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(200,180,154,0.3)" }}>· {post.readTime}</span>
                  </div>
                  <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(20px, 3vw, 30px)", color: "#F2EAD8", lineHeight: 1.2, maxWidth: "600px" }}
                    className="mb-3 group-hover:text-amber-300">
                    {post.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "#C8B49A", lineHeight: 1.75, maxWidth: "560px" }}>{post.excerpt}</p>
                </div>
                <div className="flex-shrink-0">
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#D4820A", letterSpacing: "0.1em", border: "1px solid rgba(212,130,10,0.4)", padding: "10px 20px" }}
                    className="uppercase opacity-0 group-hover:opacity-100 inline-block">
                    Read →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
