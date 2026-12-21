"use client";

import { ACCELERATOR, ACCELERATOR_NOTE } from "@/data/accelerator";
import { SITE } from "@/data/site";
import Noise from "@/components/ui/Noise";


export default function Accelerator() {
  return (
    <section id="accelerator" style={{ background: "#0a0a0a", padding: "96px 0 80px", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px", textAlign: "center" }}>

        <p style={{ color: "rgba(212,175,55,0.6)", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.26em", textTransform: "uppercase", marginBottom: "20px" }}>
          What comes next
        </p>

        <h2 style={{ color: "#ffffff", fontSize: "clamp(1.8rem, 5vw, 3.8rem)", fontWeight: 100, letterSpacing: "0.04em", lineHeight: 1.15, marginBottom: "24px" }}>
          {ACCELERATOR.headline}
        </h2>

        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.95rem", fontWeight: 300, lineHeight: 1.75, maxWidth: "640px", margin: "0 auto 48px" }}>
          {ACCELERATOR.subheadline}
        </p>

        {/* Duration + focus */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          border: "1px solid rgba(212,175,55,0.2)", borderRadius: "999px",
          padding: "7px 20px", marginBottom: "48px",
        }}>
          <span style={{ color: "rgba(212,175,55,0.7)", fontSize: "0.72rem", fontWeight: 400, letterSpacing: "0.1em" }}>
            📅 {ACCELERATOR.duration}
          </span>
        </div>

        {/* Focus areas */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginBottom: "52px" }}>
          {ACCELERATOR.focus.map((f) => (
            <span key={f} style={{
              padding: "7px 16px", borderRadius: "10px",
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.55)", fontSize: "0.8rem", fontWeight: 300,
            }}>{f}</span>
          ))}
        </div>

        {/* Scholarships */}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap", marginBottom: "52px" }}>
          {ACCELERATOR.scholarships.map((s) => (
            <div key={s.type} style={{
              background: "rgba(212,175,55,0.05)",
              border: "1px solid rgba(212,175,55,0.2)",
              borderRadius: "14px",
              padding: "24px 28px",
              minWidth: "200px",
            }}>
              <p style={{ color: "#d4af37", fontSize: "2rem", fontWeight: 100, marginBottom: "8px" }}>{s.amount}</p>
              <p style={{ color: "#ffffff", fontSize: "0.88rem", fontWeight: 400, marginBottom: "6px" }}>{s.type}</p>
              <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.78rem", fontWeight: 300 }}>{s.criteria}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "14px",
          padding: "28px 32px",
          background: "rgba(255,255,255,0.02)",
        }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", fontWeight: 300, lineHeight: 1.7 }}>
            {SITE.acceleratorOpen ? ACCELERATOR_NOTE.afterOpen : ACCELERATOR_NOTE.beforeOpen}
          </p>
          {SITE.acceleratorOpen && (
            <button style={{
              marginTop: "20px", padding: "12px 36px",
              background: "#d4af37", color: "#0a0a0a",
              fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase",
              borderRadius: "10px", border: "none", cursor: "pointer",
            }}>
              Apply for Accelerator →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
