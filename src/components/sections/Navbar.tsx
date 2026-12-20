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
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleApply = () => {
    if (!SITE.applyUrl) {
      if (process.env.NODE_ENV === "development") {
        console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
      }
      return;
    }
    window.open(SITE.applyUrl, "_blank");
  };

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(10,10,10,0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212,175,55,0.12)" : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-6">

          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col items-start leading-none shrink-0"
          >
            <span
              className="text-white uppercase"
              style={{ fontWeight: 100, fontSize: "1.15rem", letterSpacing: "0.22em" }}
            >
              SELLIXA
            </span>
            <span
              className="text-[#d4af37]"
              style={{ fontWeight: 300, fontSize: "0.55rem", letterSpacing: "0.3em" }}
            >
              CREATOR SPRINT 2027
            </span>
          </button>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-3 py-2 text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors duration-150 rounded-md hover:bg-white/5"
                style={{ fontWeight: 300, letterSpacing: "0.12em" }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Apply button */}
            <button
              onClick={handleApply}
              className="px-5 py-2 text-xs uppercase tracking-widest font-semibold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "#d4af37",
                color: "#0a0a0a",
                letterSpacing: "0.12em",
                boxShadow: "0 0 20px rgba(212,175,55,0.25)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 32px rgba(212,175,55,0.55)";
                (e.currentTarget as HTMLButtonElement).style.background = "#f4cf57";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(212,175,55,0.25)";
                (e.currentTarget as HTMLButtonElement).style.background = "#d4af37";
              }}
            >
              Apply Now
            </button>

            {/* Hamburger — mobile only */}
            <button
              className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] rounded-md hover:bg-white/5 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <span
                className="block h-px bg-white transition-all duration-300 origin-center"
                style={{
                  width: "20px",
                  transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block h-px bg-white transition-all duration-300"
                style={{
                  width: "20px",
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-px bg-white transition-all duration-300 origin-center"
                style={{
                  width: "20px",
                  transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 lg:hidden transition-all duration-300"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#0a0a0a]/95 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        />

        {/* Links */}
        <nav className="absolute top-20 left-0 right-0 flex flex-col items-center gap-1 px-6">
          {NAV_LINKS.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="w-full text-center py-4 text-sm uppercase tracking-widest text-white/60 hover:text-white border-b border-white/5 transition-all duration-200"
              style={{
                fontWeight: 300,
                letterSpacing: "0.18em",
                transitionDelay: menuOpen ? `${i * 40}ms` : "0ms",
                transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
              }}
            >
              {link.label}
            </button>
          ))}

          <button
            onClick={handleApply}
            className="mt-6 w-full py-4 text-sm uppercase tracking-widest font-semibold rounded-xl transition-all duration-200 active:scale-95"
            style={{
              background: "#d4af37",
              color: "#0a0a0a",
              letterSpacing: "0.15em",
            }}
          >
            Apply Now →
          </button>
        </nav>
      </div>
    </>
  );
}
