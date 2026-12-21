"use client";

import dynamic from "next/dynamic";

const NeonLogo = dynamic(() => import("@/components/ui/NeonLogo"), { ssr: false });

const OUTCOMES = [
  { icon: "💸", title: "Get paid for brand deals", desc: "Real money from real brands. Top creators get connected to live partnerships." },
  { icon: "📲", title: "Build a creator habit", desc: "Ship content every day for 45 days. Consistency is the skill nobody teaches." },
  { icon: "🎙️", title: "Learn from pros", desc: "6 masterclasses with industry creators who've built audiences from zero." },
  { icon: "🏆", title: "Win ranks & loot", desc: "Heist-themed leaderboard refreshes weekly. Compete, earn merch, flex it." },
  { icon: "🤝", title: "Join a creator circle", desc: "50 Rishihood creators, one cohort, lifelong community and collabs." },
  { icon: "📜", title: "Walk away with a certificate", desc: "Physical + digital certificate. Proof that you shipped for 45 straight days." },
];

export default function Pitch() {
  return (
    <section id="pitch" style={{ background: "#0a0a0a", padding: "96px 0 80px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h2 style={{
            color: "#ffffff",
            fontSize: "clamp(2.2rem, 6vw, 5rem)",
            fontWeight: 100,
            letterSpacing: "0.04em",
            lineHeight: 1.1,
          }}>
            Everyone scrolls.
            <br />
            {/* "A few get " plain, "paid." with NeonLogo overlay */}
            <span style={{ color: "#d4af37", display: "inline-flex", alignItems: "center", gap: "0.18em", flexWrap: "wrap", justifyContent: "center" }}>
              A few get{" "}
              {/* Neon "paid." — container sized to match text height */}
              <span style={{ position: "relative", display: "inline-block" }}>
                {/* Invisible text to hold layout space */}
                <span style={{ visibility: "hidden", fontWeight: 100, letterSpacing: "0.04em" }}>
                  paid.
                </span>
                {/* NeonLogo overlaid exactly on top */}
                <span style={{
                  position: "absolute",
                  inset: "-20% -8%",
                  pointerEvents: "auto",
                }}>
                  <NeonLogo
                    text="paid."
                    colors={["#ffffff", "#eab308", "#d4af37", "#b8860b", "#c59421", "#d4af37", "#000000", "#000000"]}
                    baseColor="#d4af37"
                    heat={0.6}
                    radius={1.4}
                    softness={0.3}
                    swell={0.15}
                    idle="drift"
                    speed={1.5}
                    igniteOnClick
                    interactive
                    intro
                    scale={0.75}
                    fontWeight={100}
                    opacity={1}
                    style={{ width: "100%", height: "100%" }}
                  />
                </span>
              </span>
            </span>
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)",
            fontWeight: 300,
            marginTop: "20px",
            letterSpacing: "0.04em",
          }}>
            45 days to go from casual scroller to working creator.
          </p>
        </div>

        {/* Outcome cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
        }}>
          {OUTCOMES.map((o) => (
            <div
              key={o.title}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "32px 28px",
                transition: "border-color 0.2s, background 0.2s, transform 0.2s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(212,175,55,0.35)";
                el.style.background = "rgba(212,175,55,0.04)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255,255,255,0.08)";
                el.style.background = "rgba(255,255,255,0.03)";
                el.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "16px" }}>{o.icon}</div>
              <h3 style={{ color: "#ffffff", fontSize: "1.05rem", fontWeight: 500, marginBottom: "10px", letterSpacing: "0.02em" }}>
                {o.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", fontWeight: 300, lineHeight: 1.65 }}>
                {o.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Brand deal callout */}
        <div style={{
          marginTop: "40px",
          border: "1px solid rgba(212,175,55,0.3)",
          borderRadius: "16px",
          padding: "32px 36px",
          background: "rgba(212,175,55,0.04)",
          display: "flex",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}>
          <span style={{ fontSize: "2rem" }}>🎯</span>
          <div>
            <p style={{ color: "#d4af37", fontSize: "1rem", fontWeight: 500, letterSpacing: "0.04em" }}>
              Top creators get real brand deals.
            </p>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", fontWeight: 300, marginTop: "6px" }}>
              Sellixa connects high-performing Sprint creators directly with brands looking for authentic voices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
  { icon: "💸", title: "Get paid for brand deals", desc: "Real money from real brands. Top creators get connected to live partnerships." },
  { icon: "📲", title: "Build a creator habit", desc: "Ship content every day for 45 days. Consistency is the skill nobody teaches." },
  { icon: "🎙️", title: "Learn from pros", desc: "6 masterclasses with industry creators who've built audiences from zero." },
  { icon: "🏆", title: "Win ranks & loot", desc: "Heist-themed leaderboard refreshes weekly. Compete, earn merch, flex it." },
  { icon: "🤝", title: "Join a creator circle", desc: "50 Rishihood creators, one cohort, lifelong community and collabs." },
  { icon: "📜", title: "Walk away with a certificate", desc: "Physical + digital certificate. Proof that you shipped for 45 straight days." },
];

export default function Pitch() {
  return (
    <section id="pitch" style={{ background: "#0a0a0a", padding: "96px 0 80px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h2 style={{
            color: "#ffffff",
            fontSize: "clamp(2.2rem, 6vw, 5rem)",
            fontWeight: 100,
            letterSpacing: "0.04em",
            lineHeight: 1.1,
          }}>
            Everyone scrolls.
            <br />
            <span style={{ color: "#d4af37" }}>A few get paid.</span>
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)",
            fontWeight: 300,
            marginTop: "20px",
            letterSpacing: "0.04em",
          }}>
            45 days to go from casual scroller to working creator.
          </p>
        </div>

        {/* Outcome cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
        }}>
          {OUTCOMES.map((o) => (
            <div
              key={o.title}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "32px 28px",
                transition: "border-color 0.2s, background 0.2s, transform 0.2s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(212,175,55,0.35)";
                el.style.background = "rgba(212,175,55,0.04)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255,255,255,0.08)";
                el.style.background = "rgba(255,255,255,0.03)";
                el.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "16px" }}>{o.icon}</div>
              <h3 style={{ color: "#ffffff", fontSize: "1.05rem", fontWeight: 500, marginBottom: "10px", letterSpacing: "0.02em" }}>
                {o.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", fontWeight: 300, lineHeight: 1.65 }}>
                {o.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Brand deal callout */}
        <div style={{
          marginTop: "40px",
          border: "1px solid rgba(212,175,55,0.3)",
          borderRadius: "16px",
          padding: "32px 36px",
          background: "rgba(212,175,55,0.04)",
          display: "flex",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}>
          <span style={{ fontSize: "2rem" }}>🎯</span>
          <div>
            <p style={{ color: "#d4af37", fontSize: "1rem", fontWeight: 500, letterSpacing: "0.04em" }}>
              Top creators get real brand deals.
            </p>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", fontWeight: 300, marginTop: "6px" }}>
              Sellixa connects high-performing Sprint creators directly with brands looking for authentic voices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
