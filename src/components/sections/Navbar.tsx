"use client";

import { useState, useEffect } from "react";
import { SITE } from "@/data/site";

const NAV_LINKS = [
  { label: "About",       href: "#pitch" },
  { label: "Creators",    href: "#circle" },
  { label: "Journey",     href: "#journey" },
  { label: "Experiences", href: "#experiences" },
  { label: "Calendar",    href: "#calendar" },
  { label: "Rewards",     href: "#rewards" },
  { label: "Join",        href: "#join" },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 120);
    return () => clearTimeout(t);
  }, []);

  const handleApply = () => {
    if (!SITE.applyUrl) {
      if (process.env.NODE_ENV === "development")
        console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
      return;
    }
    window.open(SITE.applyUrl, "_blank");
  };

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "rgba(10,10,10,0.80)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(212,175,55,0.15)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* ── LOGO — left, placeholder diamond mark ── */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              flexShrink: 0,
            }}
          >
            {/* Diamond placeholder logo */}
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <polygon
                points="14,2 26,14 14,26 2,14"
                stroke="#d4af37"
                strokeWidth="1.5"
                fill="none"
              />
              <polygon
                points="14,7 21,14 14,21 7,14"
                fill="#d4af37"
                opacity="0.35"
              />
              <circle cx="14" cy="14" r="2" fill="#d4af37" />
            </svg>

            <span
              style={{
                color: "#ffffff",
                fontWeight: 200,
                fontSize: "0.95rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              Sellixa
            </span>
          </button>

          {/* ── NAV LINKS — right side, slide in from right ── */}
          <nav
            className="hidden lg:flex items-center"
            style={{ gap: "2px" }}
          >
            {NAV_LINKS.map((link, i) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  padding: "7px 11px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "0.68rem",
                  fontWeight: 400,
                  letterSpacing: "0.13em",
                  textTransform: "uppercase",
                  borderRadius: "6px",
                  // slide from right → settle
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateX(0)" : `translateX(${40 + i * 10}px)`,
                  transition: `opacity 0.45s ease ${i * 55}ms, transform 0.45s ease ${i * 55}ms, color 0.15s, background 0.15s`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "#ffffff";
                  el.style.background = "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "rgba(255,255,255,0.55)";
                  el.style.background = "transparent";
                }}
              >
                {link.label}
              </button>
            ))}

            {/* Apply button — last, slides in after links */}
            <button
              onClick={handleApply}
              style={{
                marginLeft: "10px",
                padding: "7px 20px",
                background: "#d4af37",
                color: "#0a0a0a",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.13em",
                textTransform: "uppercase",
                borderRadius: "7px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 0 16px rgba(212,175,55,0.28)",
                // slides in last
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateX(0)" : "translateX(60px)",
                transition: `opacity 0.45s ease ${NAV_LINKS.length * 55 + 60}ms, transform 0.45s ease ${NAV_LINKS.length * 55 + 60}ms, background 0.15s, box-shadow 0.15s`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#f4cf57";
                el.style.boxShadow = "0 0 28px rgba(212,175,55,0.55)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#d4af37";
                el.style.boxShadow = "0 0 16px rgba(212,175,55,0.28)";
              }}
            >
              Apply Now
            </button>
          </nav>

          {/* ── MOBILE: Apply + Hamburger ── */}
          <div className="flex lg:hidden items-center" style={{ gap: "12px" }}>
            <button
              onClick={handleApply}
              style={{
                padding: "6px 14px",
                background: "#d4af37",
                color: "#0a0a0a",
                fontSize: "0.63rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                borderRadius: "6px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Apply
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              style={{
                width: "34px",
                height: "34px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "18px",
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
          style={{
            position: "absolute",
            top: "72px",
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "0 32px",
          }}
        >
          {NAV_LINKS.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              style={{
                width: "100%",
                textAlign: "center",
                padding: "15px 0",
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.72rem",
                fontWeight: 300,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                background: "transparent",
                border: "none",
                borderBottomWidth: "1px",
                borderBottomStyle: "solid",
                borderBottomColor: "rgba(255,255,255,0.05)",
                cursor: "pointer",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
                transition: `opacity 0.3s ease ${i * 40}ms, transform 0.3s ease ${i * 40}ms`,
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={handleApply}
            style={{
              marginTop: "24px",
              width: "100%",
              padding: "15px",
              background: "#d4af37",
              color: "#0a0a0a",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
              transition: `opacity 0.3s ease ${NAV_LINKS.length * 40}ms, transform 0.3s ease ${NAV_LINKS.length * 40}ms`,
            }}
          >
            Apply Now →
          </button>
        </nav>
      </div>
    </>
  );
}
