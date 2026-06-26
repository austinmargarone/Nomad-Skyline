import Link from "next/link";

const posts: Record<string, { date: string; tag: string; tagColor: string; title: string; readTime: string; content: string[] }> = {
  "the-find": {
    date: "June 14, 2025", tag: "Acquisition", tagColor: "#4A5E3A",
    title: "Found Her: A 1965 Skyline Nomad", readTime: "4 min read",
    content: [
      "She was sitting in a yard off a gravel road, nose-down in the weeds, aluminum skin oxidized to a flat chalky silver. No paperwork. No VIN plate. A king-sized bed crammed into the space where the kitchen and dinette used to be.",
      "I'd been casually looking for a vintage trailer project for months — something I could build out my own way, something with bones. The Skyline Nomad wasn't on my radar specifically, but when the listing hit Facebook Marketplace I drove out the same afternoon.",
      "The frame looked straight. The roof hadn't caved. The aluminum skin was oxidized but uncracked. Whoever gutted the interior had done it cleanly — no half-demolished cabinetry, no dangling wires. Just a hollow shell with a surprisingly solid floor.",
      "I handed over cash, got a handwritten bill of sale, and hitched it up. Drove home at 35 mph with the hazards on, trying to figure out what I'd just gotten myself into.",
      "Turns out: quite a bit. But also something genuinely worth doing.",
    ],
  },
  "dmv-odyssey": {
    date: "June 20, 2025", tag: "Paperwork", tagColor: "#D4820A",
    title: "Five Trips. Five Answers. The DMV Odyssey.", readTime: "7 min read",
    content: [
      "Five trips to the DMV over three weeks. Five different clerks. Five different answers about what I needed. Here's what it actually takes — stripped of the confusion — to register a pre-1973 trailer in New York State with no title and no VIN.",
      "The good news first: New York does not issue titles for trailers made in 1972 or earlier. The transferable registration IS your proof of ownership. You don't need a title because titles for vehicles this old don't exist in the NYS system.",
      "What you do need: an MV-82 (registration application), an MV-51B (Statement of Ownership for non-titled vehicles), a bill of sale, a photo or tracing of the serial number if one exists, your ID, and payment. That's the complete list.",
      "The complication on my end was that the MV-51B asks for the name and address of the person the seller acquired it from. My seller had no idea — the trailer had changed hands informally over decades. The answer is to write 'Unknown' and explain that this is a pre-1973 trailer never required to be titled in NYS.",
      "The serial number, stamped on a small plate near the tongue, turned out to be critical. It gave DMV something to work with. If yours is missing, expect them to send you to the police for a VIN verification.",
      "Trip five is the one that worked. I asked for the supervisor on duty, had every document in order, and explained the situation clearly. Twenty minutes later I had a registration in hand.",
    ],
  },
  "axle-day": {
    date: "July 3, 2025", tag: "Mechanical", tagColor: "#C0472B",
    title: "New Axle Day", readTime: "5 min read",
    content: [
      "The inspector at the trailer shop took about 45 seconds to deliver the verdict: the brakes were shot, the drums were a non-standard 60-year-old size, and finding replacement parts would be 'a project in itself.'",
      "We talked through the options. Hunting down NOS brake parts for a 1965 axle versus swapping to a modern Dexter 3500lb axle with standard electric brakes and E-Z Lube hubs. The math wasn't complicated — go modern once, never chase vintage parts again.",
      "The trailer already had new tires on it when I bought it, which added a wrinkle: would the bolt pattern match a standard Dexter hub? It did. 6 on 5.5 — one of Dexter's standard patterns. The tires stayed.",
      "The axle swap itself took a few hours. New Dexter beam, new electric brake assemblies, new hubs and drums. Clean work by people who've done it dozens of times.",
      "Inspection sticker went on the same day. After five DMV trips and an axle replacement, the 1965 Nomad Skyline is officially registered, inspected, and road legal.",
    ],
  },
  "solar-planning": {
    date: "July 10, 2025", tag: "Electrical", tagColor: "#4A5E3A",
    title: "Planning the Solar Setup: 200W and LiFePO4", readTime: "6 min read",
    content: [
      "The build goal is simple: weekend trips to longer off-grid stays, with the ability to run fans, charge phones and laptops, and keep the lights on. No air conditioning, no microwave — the basics done right.",
      "That use case doesn't need a massive system. After working through the math, I landed on a 200 watt panel setup paired with a 100ah LiFePO4 battery. That combination gives 2-3 days of comfortable use without sun.",
      "Key decision: running fans and lights on 12V directly off the battery instead of going through an inverter. A 12V fan draws a fraction of what an AC fan would pull through an inverter. LED strip lighting wired directly to 12V. The inverter — a small 300-500W unit — stays reserved for laptop charging and anything that genuinely needs 110V.",
      "The charge controller will be a 30A MPPT unit. The LiFePO4 battery is one of the 100ah units now available for around $220-280.",
      "Total parts budget for the full system: $500-700. Every component and the wiring process will get documented when it goes in.",
    ],
  },
};

export default function JournalPost({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];
  if (!post) return (
    <div style={{ backgroundColor: "#1A1410", minHeight: "100vh", padding: "5rem 2rem" }}>
      <p style={{ color: "#C8B49A" }}>Post not found.</p>
    </div>
  );

  return (
    <div style={{ backgroundColor: "#1A1410", minHeight: "100vh" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "5rem 2rem" }}>
        <Link href="/journal"
          style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#C8B49A", letterSpacing: "0.1em" }}
          className="uppercase hover:text-amber-400 block mb-12">
          ← Journal
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <span style={{ backgroundColor: post.tagColor, color: "#F2EAD8", fontFamily: "'Space Mono', monospace", fontSize: "9px", letterSpacing: "0.15em", padding: "3px 8px" }} className="uppercase">{post.tag}</span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "rgba(200,180,154,0.5)" }}>{post.date}</span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "rgba(200,180,154,0.35)" }}>· {post.readTime}</span>
        </div>

        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 6vw, 56px)", color: "#F2EAD8", lineHeight: 1.1, marginBottom: "3rem" }}>
          {post.title}
        </h1>

        {/* Pull quote — first paragraph */}
        <div style={{ borderLeft: "3px solid #D4820A", paddingLeft: "1.5rem", marginBottom: "2.5rem" }}>
          <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", fontStyle: "italic", color: "#C8B49A", lineHeight: 1.75 }}>
            {post.content[0]}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {post.content.slice(1).map((para, i) => (
            <p key={i} style={{ fontSize: "16px", lineHeight: 1.9, color: "#C8B49A" }}>{para}</p>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(200,180,154,0.15)", marginTop: "4rem", paddingTop: "2rem" }}>
          <Link href="/journal"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#C8B49A", letterSpacing: "0.1em" }}
            className="uppercase hover:text-amber-400">
            ← All Posts
          </Link>
        </div>
      </div>
    </div>
  );
}
