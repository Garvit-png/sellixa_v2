"use client";

import { useEffect, useRef, useState } from "react";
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

// Parse followers string to number for bar width
function parseFollowers(f: string): number {
  const s = f.replace(/,/g, "").toUpperCase();
  if (s.endsWith("M")) return parseFloat(s) * 1_000_000;
  if (s.endsWith("K")) return parseFloat(s) * 1_000;
  return parseFloat(s) || 0;
}

function AnimatedBar({ value, max, color, delay }: { value: number; max: number; color: string; delay: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth((value / max) * 100), delay);
        obs.disconnect();
      }
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, max, delay]);

  return (
    <div ref={ref} style={{ width: "100%", height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: "999px", overflow: "hidden" }}>
      <div style={{
        height: "100%",
        width: `${width}%`,
        background: `linear-gradient(90deg, ${color}99, ${color})`,
        borderRadius: "999px",
        transition: "width 1.1s cubic-bezier(0.16,1,0.3,1)",
        boxShadow: `0 0 6px ${color}66`,
      }} />
    </div>
  );
}

export default function Circle() {
  const [gridVisible, setGridVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setGridVisible(true); obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const maxFollowers = Math.max(...CREATORS.map(c => parseFollowers(c.followers)));

  return (
    <section id="circle" style={{ background: "#0d0d0d", padding: "96px 0 80px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Centre block: 9M+ + "combined followers" side by side */}
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "clamp(12px, 2vw, 24px)", justifyContent: "center" }}>
            <div style={{ width: "clamp(200px, 30vw, 320px)", height: "clamp(90px, 13vw, 160px)" }}>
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

          {/* combined followers — right side, big white */}
          <p style={{
            color: "#ffffff",
            fontSize: "clamp(1rem, 2.5vw, 1.8rem)",
            fontWeight: 200,
            letterSpacing: "0.01em",
            lineHeight: 1.3,
            textAlign: "left",
          }}>
            combined<br />followers
          </p>
        </div>

        {/* Heading */}
        <h2 style={{
          color: "#ffffff",
          fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)",
          fontWeight: 300,
          letterSpacing: "-0.01em",
          lineHeight: 1.15,
          marginBottom: "32px",
          textAlign: "center",
        }}>
          Every niche has a seat at the table.
        </h2>

        {/* Niche chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "60px", justifyContent: "center" }}>
          {["Fitness", "Magic", "Astrology", "Medicine", "Lifestyle", "Self-growth", "Comedy", "Music", "Business", "AI & tech"].map((n) => (
            <span key={n} style={{
              padding: "5px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.65)",
              fontSize: "0.78rem",
              fontWeight: 300,
            }}>
              {n}
            </span>
          ))}
        </div>

        {/* Creator grid with staggered fade-in */}
        <div
          ref={gridRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: "40px 20px",
          }}
        >
          {CREATORS.map((c, idx) => {
            const color = NICHE_COLORS[c.niche] || "#d4af37";
            const followers = parseFollowers(c.followers);
            return (
              <div
                key={c.handle}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  opacity: gridVisible ? 1 : 0,
                  transform: gridVisible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.55s ease ${idx * 55}ms, transform 0.55s ease ${idx * 55}ms`,
                }}
              >
                {/* Ring + Avatar */}
                <div style={{ position: "relative", width: "88px", height: "88px" }}>
                  <div style={{
                    position: "absolute", inset: "-3px",
                    borderRadius: "50%",
                    border: "2px solid #d4af37",
                    boxShadow: "0 0 10px rgba(212,175,55,0.25)",
                  }} />
                  <div style={{
                    width: "88px", height: "88px", borderRadius: "50%",
                    background: `radial-gradient(135deg, ${color}33 0%, ${color}11 100%)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{ color: color, fontSize: "1.2rem", fontWeight: 300 }}>
                      {getInitials(c.handle)}
                    </span>
                  </div>
                </div>

                {/* Handle */}
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.7rem", fontWeight: 300, textAlign: "center" }}>
                  @{c.handle}
                </p>

                {/* Followers */}
                <p style={{ color: "#ffffff", fontSize: "1.1rem", fontWeight: 600, textAlign: "center", marginTop: "-2px" }}>
                  {c.followers}
                </p>

                {/* Animated bar */}
                <AnimatedBar value={followers} max={maxFollowers} color={color} delay={idx * 55 + 300} />

                {/* Niche tag */}
                <span style={{
                  padding: "3px 10px",
                  borderRadius: "999px",
                  background: `${color}18`,
                  border: `1px solid ${color}44`,
                  color: color,
                  fontSize: "0.6rem",
                  fontWeight: 500,
                  textAlign: "center",
                  lineHeight: 1.4,
                  marginTop: "2px",
                }}>
                  {c.niche}
                </span>
              </div>
            );
          })}
        </div>

        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.12)", fontSize: "0.65rem", marginTop: "48px", fontStyle: "italic" }}>
          Photos coming soon · placeholders shown until consent received
        </p>
      </div>
    </section>
  );
}
