"use client";

import { useEffect, useRef } from "react";
import "./MagicBento.css";

// Spotlight follows cursor within card
function useSpotlight() {
  return {
    onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty("--y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    },
  };
}

const SPARK_BARS = [30, 45, 38, 60, 52, 78, 68, 92];

function SparkBars() {
  const peak = Math.max(...SPARK_BARS);
  return (
    <div className="mb-bars">
      {SPARK_BARS.map((h, i) => (
        <div
          key={i}
          className="mb-bar"
          data-peak={h === peak ? "" : undefined}
          style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }}
        />
      ))}
    </div>
  );
}

function BrandFlow() {
  return (
    <div className="mb-flow">
      <div className="mb-flow-row" data-live>
        <span className="mb-flow-dot" />
        <span className="mb-flow-text">You ship daily → ranks climb</span>
      </div>
      <div className="mb-flow-row" data-live>
        <span className="mb-flow-dot" />
        <span className="mb-flow-text">Top 10 get media kit built</span>
      </div>
      <div className="mb-flow-row" data-live>
        <span className="mb-flow-dot" />
        <span className="mb-flow-text">Sellixa pitches you to brands</span>
      </div>
    </div>
  );
}

type CardVisual = "bars" | "flow" | "badge" | "stat" | null;

interface BentoItem {
  icon: string;
  title: string;
  desc: string;
  colSpan?: number;
  rowSpan?: number;
  visual?: CardVisual;
  statValue?: string;
  statLabel?: string;
}

const ITEMS: BentoItem[] = [
  {
    icon: "💸",
    title: "Get paid for brand deals",
    desc: "Real money from real brands. Sellixa connects top Sprint creators directly with live partnerships.",
    colSpan: 2,
    rowSpan: 2,
    visual: "flow",
  },
  {
    icon: "📲",
    title: "Build a daily creator habit",
    desc: "Consistency is the skill nobody teaches. You'll ship 45 days straight.",
    visual: "stat",
    statValue: "45",
    statLabel: "days of shipping",
  },
  {
    icon: "📈",
    title: "Watch your growth curve",
    desc: "Daily analytics reviews. See what works, double down.",
    visual: "bars",
  },
  {
    icon: "🎙️",
    title: "Learn from working creators",
    desc: "6 live masterclasses with creators who've built real audiences from zero.",
    visual: "stat",
    statValue: "6",
    statLabel: "live masterclasses",
  },
  {
    icon: "🏆",
    title: "Win ranks and loot",
    desc: "Heist-themed leaderboard refreshes weekly. Compete, earn merch, flex it.",
    visual: "stat",
    statValue: "4",
    statLabel: "rank tiers",
  },
  {
    icon: "🤝",
    title: "Join a creator circle",
    desc: "50 Rishihood creators, one cohort, lifelong community and collabs.",
    visual: "stat",
    statValue: "50",
    statLabel: "creators, one cohort",
  },
  {
    icon: "📜",
    title: "Walk away certified",
    desc: "Physical + digital certificate. Proof you shipped for 45 straight days.",
    colSpan: 2,
    visual: "badge",
  },
];

export default function Pitch() {
  const gridRef = useRef<HTMLDivElement>(null);
  const spot = useSpotlight();

  // Staggered entrance via IntersectionObserver
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cells = Array.from(grid.querySelectorAll<HTMLElement>(".mb-cell"));
    cells.forEach((cell, i) => cell.style.setProperty("--d", `${i * 90}ms`));

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        cells.forEach((cell) => cell.setAttribute("data-in", ""));
        io.disconnect();
      },
      { threshold: 0.2 }
    );
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  return (
    <section id="pitch" style={{ background: "#0a0a0a", padding: "110px 0 90px" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading — the payoff line lives in the reveal section, here it's the supporting frame */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <p style={{
            color: "rgba(212,175,55,0.7)",
            fontSize: "0.65rem",
            fontWeight: 500,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: "18px",
          }}>
            The Pitch
          </p>
          <h2 style={{
            color: "#ffffff",
            fontSize: "clamp(1.7rem, 4vw, 3.2rem)",
            fontWeight: 100,
            letterSpacing: "0.02em",
            lineHeight: 1.15,
          }}>
            Six outcomes, one Sprint.
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
            fontWeight: 300,
            marginTop: "16px",
            letterSpacing: "0.03em",
          }}>
            45 days to go from casual scroller to working creator.
          </p>
        </div>

        {/* Bento grid */}
        <div ref={gridRef} className="mb-grid" style={{ gridAutoRows: "minmax(190px, auto)" }}>
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="mb-cell"
              style={{
                gridColumn: `span ${item.colSpan ?? 1}`,
                gridRow: `span ${item.rowSpan ?? 1}`,
              }}
            >
              <div className="mb-card" {...spot} tabIndex={0}>
                <div className="mb-arc" aria-hidden="true" />
                <div className="mb-content">
                  <div className="mb-icon" aria-hidden="true">{item.icon}</div>
                  <div className="mb-text">
                    <h3 className="mb-title">{item.title}</h3>
                    <p className="mb-desc">{item.desc}</p>

                    {item.visual === "stat" && (
                      <div className="mb-stat">
                        <span className="mb-stat-value">{item.statValue}</span>
                        <span className="mb-stat-label">{item.statLabel}</span>
                      </div>
                    )}
                    {item.visual === "bars" && <SparkBars />}
                    {item.visual === "flow" && <BrandFlow />}
                    {item.visual === "badge" && (
                      <span className="mb-badge">✓ Verified completion</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
