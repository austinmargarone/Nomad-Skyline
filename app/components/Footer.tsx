import Link from "next/link";

const links = [
  ["Journal", "/journal"],
  ["Gallery", "/gallery"],
  ["Videos", "/videos"],
  ["Story", "/about"],
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#111009", borderTop: "1px solid rgba(200,180,154,0.1)", marginTop: "4rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem 1.5rem 2.5rem" }}>

        {/* Top row */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginBottom: "2.5rem" }}>
          <div>
            <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", color: "#F2EAD8", letterSpacing: "0.05em", lineHeight: 1 }}>
              Nomad Skyline
            </p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#D4820A", letterSpacing: "0.2em", marginTop: "0.4rem" }} className="uppercase">
              1965 · Restoration Journal
            </p>
          </div>

          {/* Nav links in footer */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem 1.5rem" }}>
            {links.map(([label, href]) => (
              <Link key={href} href={href}
                style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(200,180,154,0.5)", letterSpacing: "0.12em" }}
                className="uppercase hover:text-amber-400 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(200,180,154,0.08)", paddingTop: "1.5rem" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "rgba(200,180,154,0.3)", letterSpacing: "0.1em" }}>
            Built with love and a fair amount of rust.
          </p>
        </div>
      </div>
    </footer>
  );
}
