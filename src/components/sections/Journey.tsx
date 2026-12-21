"use client";

import { JOURNEY_PHASES, WEEKLY_RHYTHM, JOURNEY_CONTENT } from "@/data/journey";
import Noise from "@/components/ui/Noise";


export default function Journey() {
  return (
    <section id="journey" style={{ background: "#0a0a0a", padding: "96px 0 80px", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <h2 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 100, letterSpacing: "0.06em", lineHeight: 1.1 }}>
            {JOURNEY_CONTENT.headline}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", fontWeight: 300, marginTop: "16px", maxWidth: "560px", margin: "16px auto 0", lineHeight: 1.7 }}>
            {JOURNEY_CONTENT.subheadline}
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", marginBottom: "80px" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: "19px", top: "8px", bottom: "8px",
            width: "1px", background: "linear-gradient(to bottom, transparent, rgba(212,175,55,0.3) 10%, rgba(212,175,55,0.3) 90%, transparent)",
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {JOURNEY_PHASES.map((phase, i) => (
              <div key={phase.title} style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
                {/* Dot */}
                <div style={{ position: "relative", flexShrink: 0, width: "40px", display: "flex", justifyContent: "center" }}>
                  <div style={{
                    width: "12px", height: "12px", borderRadius: "50%",
                    background: "#d4af37",
                    boxShadow: "0 0 12px rgba(212,175,55,0.6)",
                    marginTop: "5px",
                    flexShrink: 0,
                  }} />
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "8px", flexWrap: "wrap" }}>
                    <span style={{ color: "rgba(212,175,55,0.6)", fontSize: "0.65rem", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase" }}>
                      {phase.weekRange}
                    </span>
                    <h3 style={{ color: "#ffffff", fontSize: "1.3rem", fontWeight: 300, letterSpacing: "0.06em" }}>
                      {phase.title}
                    </h3>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.9rem", fontWeight: 300, lineHeight: 1.7, maxWidth: "580px" }}>
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly rhythm */}
        <div>
          <h3 style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.65rem", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "24px", textAlign: "center" }}>
            Weekly Rhythm
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px" }}>
            {WEEKLY_RHYTHM.map((r) => (
              <div key={r.day} style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "12px",
                padding: "18px 16px",
                textAlign: "center",
              }}>
                <p style={{ color: "rgba(212,175,55,0.7)", fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "8px" }}>
                  {r.day}
                </p>
                <p style={{ color: "#ffffff", fontSize: "0.85rem", fontWeight: 400, marginBottom: "6px" }}>
                  {r.activity}
                </p>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.72rem", fontWeight: 300, lineHeight: 1.5 }}>
                  {r.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
