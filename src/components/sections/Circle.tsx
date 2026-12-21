"use client";

import { CREATORS } from "@/data/creators";
import dynamic from "next/dynamic";

const MetallicPaint = dynamic(() => import("@/components/ui/MetallicPaint"), { ssr: false });

const NICHE_COLORS: Record<string, string> = {
  "Fitness": "#f97316",
  "Magic · TEDx speaker": "#a855f7",
  "Self-improvement": "#10b981",
  "Lifestyle": "#06b6d4",
  "Doctor · Life & money": "#3b82f6",
  "Fitness · Entrepreneur": "#f97316",
  "Astrology · Numerology": "#eab308",
  "Health · Oncosurgeon": "#ec4899",
  "Relatable comedy": "#f59e0b",
  "Business · Mindset": "#14b8a6",
  "Music · DJ": "#8b5cf6",
  "AI & tech visuals": "#6366f1",
};

function getInitials(handle: string) {
  return handle.replace(/[^a-zA-Z]/g, "").slice(0, 2).toUpperCase();
}

export default function Circle() {
  return (
    <section id="circle" style={{ background: "#0d0d0d", padding: "96px 0 80px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Top row: label + 9M+ with MetallicPaint */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "12px" }}>
          <span style={{ color: "#d4af37", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase" }}>
            Who you'll be around
          </span>
          <div style={{ textAlign: "right" }}>
            <div style={{ width: "clamp(160px, 22vw, 260px)", height: "clamp(80px, 11vw, 130px)", marginLeft: "auto" }}>
              <MetallicPaint
                text="9M+"
                color="#d4af37"
                density={2}
                softness={0.1}
                dispersion={0.15}
                distortion={0.07}
                edgeBend={0.6}
                angle={70}
                scale={0.72}
                speed={0.8}
                mouseTilt={0.5}
                intro
                fontFamily="system-ui, sans-serif"
                fontWeight={700}
              />
            </div>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", fontWeight: 300, marginTop: "4px", textAlign: "center" }}>combined followers</p>
          </div>
        </div>

        {/* Heading — smaller, thinner */}
        <h2 style={{
          color: "#ffffff",
          fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)",
          fontWeight: 300,
          letterSpacing: "-0.01em",
          lineHeight: 1.15,
          marginBottom: "32px",
        }}>
          Every niche has a seat at the table.
        </h2>

        {/* Niche chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "52px" }}>
          {["Fitness", "Magic", "Astrology", "Medicine", "Lifestyle", "Self-growth", "Comedy", "Music", "Business", "AI & tech"].map((n) => (
            <span key={n} style={{
              padding: "5px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.65)",
              fontSize: "0.78rem",
              fontWeight: 300,
              background: "transparent",
            }}>
              {n}
            </span>
          ))}
        </div>

        {/* Creator grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "36px 20px",
        }}>
          {CREATORS.map((c) => {
            const color = NICHE_COLORS[c.niche] || "#d4af37";
            return (
              <div key={c.handle} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                {/* Ring + Avatar */}
                <div style={{ position: "relative", width: "96px", height: "96px" }}>
                  <div style={{
                    position: "absolute", inset: "-3px",
                    borderRadius: "50%",
                    border: "2.5px solid #d4af37",
                    boxShadow: "0 0 12px rgba(212,175,55,0.2)",
                  }} />
                  <div style={{
                    width: "96px", height: "96px", borderRadius: "50%",
                    background: `radial-gradient(135deg, ${color}33 0%, ${color}11 100%)`,
                    border: `1px solid ${color}22`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    overflow: "hidden",
                  }}>
                    <span style={{ color: color, fontSize: "1.3rem", fontWeight: 300 }}>
                      {getInitials(c.handle)}
                    </span>
                  </div>
                </div>

                {/* Handle */}
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.78rem", fontWeight: 300, textAlign: "center" }}>
                  @{c.handle}
                </p>

                {/* Followers — bold */}
                <p style={{ color: "#ffffff", fontSize: "1.15rem", fontWeight: 600, textAlign: "center", marginTop: "-4px" }}>
                  {c.followers}
                </p>

                {/* Niche tag */}
                <span style={{
                  padding: "3px 10px",
                  borderRadius: "999px",
                  background: `${color}18`,
                  border: `1px solid ${color}44`,
                  color: color,
                  fontSize: "0.62rem",
                  fontWeight: 500,
                  textAlign: "center",
                  lineHeight: 1.4,
                }}>
                  {c.niche}
                </span>
              </div>
            );
          })}
        </div>

        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.15)", fontSize: "0.68rem", marginTop: "44px", fontStyle: "italic" }}>
          Photos coming soon · placeholders shown until consent received
        </p>
      </div>
    </section>
  );
}
