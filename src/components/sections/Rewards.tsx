"use client";

import { REWARDS, REWARDS_CONTENT } from "@/data/rewards";
import Noise from "@/components/ui/Noise";


export default function Rewards() {
  return (
    <section id="rewards" style={{ background: "#0d0d0d", padding: "96px 0 80px", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h2 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 100, letterSpacing: "0.06em" }}>
            {REWARDS_CONTENT.headline}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", fontWeight: 300, marginTop: "14px" }}>
            {REWARDS_CONTENT.subheadline}
          </p>
        </div>

        {/* Ranks */}
        <div style={{ marginBottom: "60px" }}>
          <h3 style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "24px" }}>
            Ranks (refresh weekly)
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
            {REWARDS.ranks.map((rank, i) => (
              <div key={rank.name} style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid rgba(212,175,55,${0.1 + i * 0.08})`,
                borderRadius: "14px",
                padding: "24px 20px",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "2rem", marginBottom: "10px" }}>{rank.icon}</div>
                <p style={{ color: "#d4af37", fontSize: "0.9rem", fontWeight: 500, letterSpacing: "0.08em", marginBottom: "8px" }}>{rank.name}</p>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem", fontWeight: 300, lineHeight: 1.5 }}>{rank.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Games + Loot side by side */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px", marginBottom: "60px" }}>
          {/* Games */}
          <div>
            <h3 style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "20px" }}>
              Weekly Games
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {REWARDS.games.map((g) => (
                <div key={g.title} style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px",
                  padding: "16px 18px",
                  display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px",
                }}>
                  <div>
                    <p style={{ color: "#ffffff", fontSize: "0.85rem", fontWeight: 400, marginBottom: "4px" }}>{g.title}</p>
                    <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.78rem", fontWeight: 300 }}>{g.description}</p>
                  </div>
                  <span style={{
                    flexShrink: 0, padding: "3px 10px", borderRadius: "999px",
                    background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)",
                    color: "rgba(212,175,55,0.8)", fontSize: "0.62rem", whiteSpace: "nowrap",
                  }}>{g.reward}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Loot */}
          <div>
            <h3 style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "20px" }}>
              Loot You Can Win
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {REWARDS.loot.map((l) => (
                <div key={l.name} style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px",
                  padding: "16px 18px",
                }}>
                  <p style={{ color: "#ffffff", fontSize: "0.85rem", fontWeight: 400, marginBottom: "4px" }}>{l.name}</p>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.78rem", fontWeight: 300, marginBottom: "6px" }}>{l.description}</p>
                  <p style={{ color: "rgba(212,175,55,0.6)", fontSize: "0.7rem" }}>→ {l.earnedBy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certificates */}
        <div>
          <h3 style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "20px" }}>
            Certificates
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
            {REWARDS.certificates.map((cert) => (
              <div key={cert.type} style={{
                background: "rgba(212,175,55,0.03)",
                border: "1px solid rgba(212,175,55,0.15)",
                borderRadius: "12px",
                padding: "20px 18px",
              }}>
                <p style={{ color: "#d4af37", fontSize: "0.88rem", fontWeight: 500, marginBottom: "8px" }}>📜 {cert.type}</p>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem", fontWeight: 300, marginBottom: "8px", lineHeight: 1.5 }}>{cert.criteria}</p>
                <p style={{ color: "rgba(212,175,55,0.5)", fontSize: "0.7rem" }}>{cert.format}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
