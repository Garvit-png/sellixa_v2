"use client";

import { CREATORS } from "@/data/creators";
import Noise from "@/components/ui/Noise";


const NICHES = ["Tech", "Finance", "Fashion", "Fitness", "Food", "Travel", "Beauty", "Comedy", "Education", "Business", "Lifestyle", "Music"];

// Placeholder gradient colours per niche
const NICHE_COLORS: Record<string, string> = {
  Tech: "#3b82f6", Finance: "#10b981", Fashion: "#ec4899", Fitness: "#f97316",
  Food: "#ef4444", Travel: "#06b6d4", Beauty: "#a855f7", Comedy: "#eab308",
  Education: "#6366f1", Business: "#14b8a6", Lifestyle: "#f43f5e", Music: "#8b5cf6",
};

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

export default function Circle() {
  // Show all 12 as placeholders since none have consent yet
  const display = CREATORS;

  return (
    <section id="circle" style={{ background: "#0d0d0d", padding: "96px 0 80px", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          <h2 style={{
            color: "#ffffff",
            fontSize: "clamp(2rem, 5vw, 4rem)",
            fontWeight: 100,
            letterSpacing: "0.06em",
          }}>
            The Sellixa Circle
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", fontWeight: 300, marginTop: "12px", letterSpacing: "0.1em" }}>
            9M+ combined reach · 10 niches · 12 creators
          </p>
        </div>

        {/* Niche chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginBottom: "52px" }}>
          {NICHES.map((n) => (
            <span key={n} style={{
              padding: "4px 14px",
              borderRadius: "999px",
              border: `1px solid ${NICHE_COLORS[n]}44`,
              color: NICHE_COLORS[n],
              fontSize: "0.65rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: `${NICHE_COLORS[n]}0d`,
            }}>
              {n}
            </span>
          ))}
        </div>

        {/* Creator grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: "28px 20px",
        }}>
          {display.map((c) => {
            const color = NICHE_COLORS[c.niche] || "#d4af37";
            return (
              <div key={c.handle} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                {/* Ring + Avatar */}
                <div style={{ position: "relative", width: "96px", height: "96px" }}>
                  {/* Gold ring */}
                  <div style={{
                    position: "absolute", inset: "-3px",
                    borderRadius: "50%",
                    border: "2px solid rgba(212,175,55,0.5)",
                    boxShadow: "0 0 14px rgba(212,175,55,0.15)",
                  }} />
                  {/* Avatar placeholder */}
                  <div style={{
                    width: "96px", height: "96px", borderRadius: "50%",
                    background: `radial-gradient(135deg, ${color}33 0%, ${color}11 100%)`,
                    border: `1px solid ${color}33`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{ color: color, fontSize: "1.4rem", fontWeight: 300 }}>
                      {getInitials(c.name)}
                    </span>
                  </div>
                  {/* Niche badge */}
                  <div style={{
                    position: "absolute", bottom: "-6px", left: "50%",
                    transform: "translateX(-50%)",
                    background: "#0d0d0d",
                    border: `1px solid ${color}55`,
                    borderRadius: "999px",
                    padding: "2px 8px",
                    whiteSpace: "nowrap",
                  }}>
                    <span style={{ color: color, fontSize: "0.52rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      {c.niche}
                    </span>
                  </div>
                </div>

                {/* Name + handle */}
                <div style={{ textAlign: "center", marginTop: "8px" }}>
                  <p style={{ color: "#ffffff", fontSize: "0.82rem", fontWeight: 400 }}>{c.name}</p>
                  <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.72rem", fontWeight: 300 }}>@{c.handle}</p>
                  <p style={{ color: "rgba(212,175,55,0.5)", fontSize: "0.65rem", marginTop: "2px" }}>{c.followers}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: "0.7rem", marginTop: "40px", fontStyle: "italic" }}>
          Creator photos pending consent — placeholders shown
        </p>
      </div>
    </section>
  );
}
