import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 5vw, 48px)", color: "#F2EAD8", lineHeight: 1.1, marginBottom: "1.5rem", marginTop: "3rem" }}>{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#F2EAD8", lineHeight: 1.2, marginBottom: "1rem", marginTop: "2.5rem" }}>{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", color: "#D4820A", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem", marginTop: "2rem" }}>{children}</h3>
    ),
    p: ({ children }) => (
      <p style={{ fontSize: "16px", lineHeight: 1.9, color: "#C8B49A", marginBottom: "1.5rem" }}>{children}</p>
    ),
    strong: ({ children }) => (
      <strong style={{ color: "#F2EAD8", fontWeight: 600 }}>{children}</strong>
    ),
    em: ({ children }) => (
      <em style={{ color: "#D4820A", fontStyle: "italic" }}>{children}</em>
    ),
    blockquote: ({ children }) => (
      <blockquote style={{ borderLeft: "3px solid #D4820A", paddingLeft: "1.5rem", margin: "2rem 0" }}>{children}</blockquote>
    ),
    ul: ({ children }) => (
      <ul style={{ color: "#C8B49A", paddingLeft: "1.5rem", marginBottom: "1.5rem", lineHeight: 2 }}>{children}</ul>
    ),
    ol: ({ children }) => (
      <ol style={{ color: "#C8B49A", paddingLeft: "1.5rem", marginBottom: "1.5rem", lineHeight: 2 }}>{children}</ol>
    ),
    li: ({ children }) => (
      <li style={{ marginBottom: "0.25rem" }}>{children}</li>
    ),
    hr: () => (
      <hr style={{ border: "none", borderTop: "1px solid rgba(200,180,154,0.15)", margin: "3rem 0" }} />
    ),
    code: ({ children }) => (
      <code style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", backgroundColor: "rgba(212,130,10,0.1)", color: "#D4820A", padding: "2px 6px", borderRadius: "2px" }}>{children}</code>
    ),
    img: ({ src, alt }) => (
      <span style={{ display: "block", margin: "2.5rem 0" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt || ""} style={{ width: "100%", height: "auto", display: "block" }} />
        {alt && <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "rgba(200,180,154,0.4)", letterSpacing: "0.08em", display: "block", marginTop: "0.75rem", textAlign: "center" }}>{alt}</span>}
      </span>
    ),
    ...components,
  };
}
