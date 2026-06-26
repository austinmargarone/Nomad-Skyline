"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  ["Journal", "/journal"],
  ["Gallery", "/gallery"],
  ["Videos", "/videos"],
  ["Story", "/about"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav style={{ backgroundColor: "#1A1410", borderBottom: "1px solid rgba(200,180,154,0.12)" }}
        className="sticky top-0 z-50">
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}
          className="flex items-center justify-between h-16">

          <Link href="/" onClick={() => setOpen(false)} className="flex items-baseline gap-3">
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px", color: "#F2EAD8", letterSpacing: "0.05em" }}>
              Nomad Skyline
            </span>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#D4820A", letterSpacing: "0.15em" }}>
              1965
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            {links.map(([label, href]) => (
              <Link key={href} href={href}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#C8B49A", letterSpacing: "0.06em" }}
                className="hover:text-amber-400 uppercase">
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile toggle — clean absolute-positioned X */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="md:hidden"
            style={{
              position: "relative",
              width: "28px",
              height: "18px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              flexShrink: 0,
            }}>
            <span style={{
              position: "absolute",
              left: 0, right: 0,
              height: "1.5px",
              backgroundColor: "#C8B49A",
              top: open ? "50%" : "0px",
              transform: open ? "translateY(-50%) rotate(45deg)" : "none",
              transition: "top 220ms ease, transform 220ms ease",
            }} />
            <span style={{
              position: "absolute",
              left: 0, right: 0,
              height: "1.5px",
              backgroundColor: "#C8B49A",
              top: "50%",
              transform: "translateY(-50%)",
              opacity: open ? 0 : 1,
              transition: "opacity 150ms ease",
            }} />
            <span style={{
              position: "absolute",
              left: 0, right: 0,
              height: "1.5px",
              backgroundColor: "#C8B49A",
              bottom: open ? "50%" : "0px",
              transform: open ? "translateY(50%) rotate(-45deg)" : "none",
              transition: "bottom 220ms ease, transform 220ms ease",
            }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu — full screen overlay */}
      <div style={{
        position: "fixed",
        top: "64px",
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "#1A1410",
        zIndex: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        borderTop: "1px solid rgba(200,180,154,0.1)",
      }}>
        {links.map(([label, href], i) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "52px",
              color: "#F2EAD8",
              letterSpacing: "0.04em",
              padding: "0.5rem 2rem",
              width: "100%",
              textAlign: "center",
              borderBottom: i < links.length - 1 ? "1px solid rgba(200,180,154,0.08)" : "none",
              transition: "color 150ms",
            }}
            className="hover:text-amber-400"
          >
            {label}
          </Link>
        ))}
        <div style={{ marginTop: "3rem" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(200,180,154,0.3)", letterSpacing: "0.2em", textAlign: "center" }}>
            PROJECT NOMAD SKYLINE · 1965
          </p>
        </div>
      </div>
    </>
  );
}
