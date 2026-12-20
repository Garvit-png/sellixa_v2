"use client";

import { useState, useEffect } from "react";
import { SITE } from "@/data/site";

const LEFT_LINKS = [
  { label: "About",       href: "#pitch" },
  { label: "Creators",    href: "#circle" },
  { label: "Journey",     href: "#journey" },
];

const RIGHT_LINKS = [
  { label: "Experiences", href: "#experiences" },
  { label: "Calendar",    href: "#calendar" },
  { label: "Rewards",     href: "#rewards" },
  { label: "Join",        href: "#join" },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Trigger entrance animation after mount
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleApply = () => {
    if (!SITE.applyUrl && process.env.NODE_ENV === "development") {
      console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
      return;
    }
    if (SITE.applyUrl) window.open(SITE.applyUrl, "_blank");
  };

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      {/* ── NAVBAR ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "rgba(10,10,10,0.75)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(212,175,55,0.18)",
        }}
      >
        <div
          className="max-w-7xl mx-auto px-5 md:px-10"
          style={{ height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}
        >

          {/* ── LEFT LINKS (slide in from centre-left) ── */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {LEFT_LINKS.map((link, i) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-3 py-2 rounded-md transition-all duration-200 hover:bg-white/8"
                style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.7rem",
                  fontWeight: 400,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateX(0)" : "translateX(60px)",
                  transition: `opacity 0.5s ease ${0.08 * (LEFT_LINKS.length - i)}s, transform 0.5s ease ${0.08 * (LEFT_LINKS.length - i)}s, color 0.15s, background 0.15s`,
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)")}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* ── LOGO (always visible, no animation) ── */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col items-center leading-none shrink-0 mx-auto lg:mx-0"
            style={{ textAlign: "center" }}
          >
            <span
              style={{
                color: "#ffffff",
                fontWeight: 100,
                fontSize: "1.1rem",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              SELLIXA
            </span>
            <span
              style={{
                color: "#d4af37",
                fontWeight: 300,
                fontSize: "0.48rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                marginTop: "3px",
                lineHeight: 1,
              }}
            >
              CREATOR SPRINT 2027
            </span>
          </button>

          {/* ── RIGHT LINKS + APPLY (slide in from centre-right) ── */}
          <div className="hidden lg:flex items-center gap-0.5">
            {RIGHT_LINKS.map((link, i) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-3 py-2 rounded-md transition-all duration-200"
                style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.7rem",
                  fontWeight: 400,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateX(0)" : "translateX(-60px)",
                  transition: `opacity 0.5s ease ${0.08 * i}s, transform 0.5s ease ${0.08 * i}s, color 0.15s`,
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)")}
              >
                {link.label}
              </button>
            ))}

            {/* Apply button — slides in last */}
            <button
              onClick={handleApply}
              style={{
                marginLeft: "8px",
                padding: "7px 18px",
                background: "#d4af37",
                color: "#0a0a0a",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateX(0)" : "translateX(-60px)",
                transition: `opacity 0.5s ease 0.42s, transform 0.5s ease 0.42s, background 0.15s, box-shadow 0.15s`,
                boxShadow: "0 0 18px rgba(212,175,55,0.3)",
              }}
              onMouseEnter={(e) => {
                const b = e.currentTarget as HTMLElement;
                b.style.background = "#f4cf57";
                b.style.boxShadow = "0 0 30px rgba(212,175,55,0.6)";
                b.style.transform = "translateX(0) scale(1.05)";
              }}
              onMouseLeave={(e) => {
                const b = e.currentTarget as HTMLElement;
                b.style.background = "#d4af37";
                b.style.boxShadow = "0 0 18px rgba(212,175,55,0.3)";
                b.style.transform = "translateX(0) scale(1)";
              }}
            >
              Apply Now
            </button>
          </div>

          {/* ── MOBILE: Apply + Hamburger ── */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={handleApply}
              style={{
                padding: "6px 14px",
                background: "#d4af37",
                color: "#0a0a0a",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                borderRadius: "7px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Apply
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              style={{ width: "36px", height: "36px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px", background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "20px",
                    height: "1px",
                    background: "#ffffff",
                    transformOrigin: "center",
                    transition: "transform 0.3s ease, opacity 0.3s ease",
                    transform:
                      i === 0 && menuOpen ? "translateY(6px) rotate(45deg)"
                      : i === 2 && menuOpen ? "translateY(-6px) rotate(-45deg)"
                      : "none",
                    opacity: i === 1 && menuOpen ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE MENU ── */}
      <div
        className="fixed inset-0 z-40 lg:hidden"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(10,10,10,0.97)", backdropFilter: "blur(24px)" }}
          onClick={() => setMenuOpen(false)}
        />
        <nav
          className="absolute left-0 right-0 flex flex-col items-center px-8"
          style={{ top: "80px", gap: 0 }}
        >
          {ALL_LINKS.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              style={{
                width: "100%",
                textAlign: "center",
                padding: "16px 0",
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.75rem",
                fontWeight: 300,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                background: "transparent",
                border: "none",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                cursor: "pointer",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(-10px)",
                transition: `opacity 0.35s ease ${i * 45}ms, transform 0.35s ease ${i * 45}ms`,
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={handleApply}
            style={{
              marginTop: "28px",
              width: "100%",
              padding: "16px",
              background: "#d4af37",
              color: "#0a0a0a",
              fontSize: "0.8rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(-10px)",
              transition: `opacity 0.35s ease ${ALL_LINKS.length * 45}ms, transform 0.35s ease ${ALL_LINKS.length * 45}ms`,
            }}
          >
            Apply Now →
          </button>
        </nav>
      </div>
    </>
  );
}
