"use client";

import { useState } from "react";
import { JOIN_STEPS, JOIN_CONTENT } from "@/data/steps";
import { FAQ, FAQ_CONTENT } from "@/data/faq";
import { SITE } from "@/data/site";
import Noise from "@/components/ui/Noise";


export default function HowToJoin() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const handleApply = () => {
    if (!SITE.applyUrl && process.env.NODE_ENV === "development")
      console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
    if (SITE.applyUrl) window.open(SITE.applyUrl, "_blank");
  };

  return (
    <section id="join" style={{ background: "#0a0a0a", padding: "96px 0 80px", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h2 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 100, letterSpacing: "0.06em" }}>
            {JOIN_CONTENT.headline}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", fontWeight: 300, marginTop: "14px" }}>
            {JOIN_CONTENT.subheadline}
          </p>
        </div>

        {/* Steps */}
        <div style={{ position: "relative", marginBottom: "72px" }}>
          <div style={{
            position: "absolute", left: "19px", top: "8px", bottom: "8px",
            width: "1px", background: "linear-gradient(to bottom, transparent, rgba(212,175,55,0.25) 10%, rgba(212,175,55,0.25) 90%, transparent)",
          }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {JOIN_STEPS.map((step) => (
              <div key={step.stepNumber} style={{ display: "flex", gap: "28px", alignItems: "flex-start" }}>
                <div style={{ flexShrink: 0, width: "40px", display: "flex", justifyContent: "center" }}>
                  <div style={{
                    width: "38px", height: "38px", borderRadius: "50%",
                    background: "rgba(212,175,55,0.08)",
                    border: "1px solid rgba(212,175,55,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#d4af37", fontSize: "0.75rem", fontWeight: 600,
                  }}>
                    {step.stepNumber}
                  </div>
                </div>
                <div style={{ paddingTop: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                    <span style={{ fontSize: "1.2rem" }}>{step.icon}</span>
                    <h3 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 400 }}>{step.title}</h3>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", fontWeight: 300, lineHeight: 1.65 }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Apply box + Captain callout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px", marginBottom: "72px" }}>
          {/* Apply box */}
          <div style={{
            border: "1px solid rgba(212,175,55,0.4)",
            borderRadius: "16px",
            padding: "32px 28px",
            background: "rgba(212,175,55,0.04)",
          }}>
            <h3 style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: 300, marginBottom: "16px" }}>
              {JOIN_CONTENT.applyBox.title}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" }}>
              {JOIN_CONTENT.applyBox.details.map((d) => (
                <div key={d} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#d4af37", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.88rem", fontWeight: 300 }}>{d}</span>
                </div>
              ))}
            </div>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", marginBottom: "20px" }}>{JOIN_CONTENT.applyBox.note}</p>
            <button
              onClick={handleApply}
              style={{
                width: "100%", padding: "13px", background: "#d4af37", color: "#0a0a0a",
                fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase",
                borderRadius: "10px", border: "none", cursor: "pointer",
                boxShadow: "0 0 24px rgba(212,175,55,0.35)",
                transition: "background 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#f4cf57"; el.style.boxShadow = "0 0 36px rgba(212,175,55,0.6)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#d4af37"; el.style.boxShadow = "0 0 24px rgba(212,175,55,0.35)"; }}
            >
              Apply Now →
            </button>
          </div>

          {/* Captain callout */}
          <div style={{
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            padding: "32px 28px",
            background: "rgba(255,255,255,0.02)",
            display: "flex", flexDirection: "column", justifyContent: "center",
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "14px" }}>🎖️</div>
            <h3 style={{ color: "#ffffff", fontSize: "1.1rem", fontWeight: 300, marginBottom: "12px" }}>
              {JOIN_CONTENT.captainCallout.title}
            </h3>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", fontWeight: 300, lineHeight: 1.7 }}>
              {JOIN_CONTENT.captainCallout.description}
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <h3 style={{ color: "#ffffff", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 100, letterSpacing: "0.06em" }}>
              {FAQ_CONTENT.headline}
            </h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {FAQ.map((item, i) => (
              <div
                key={i}
                style={{
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: openIdx === i ? "rgba(212,175,55,0.03)" : "transparent",
                  transition: "background 0.2s",
                }}
              >
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  style={{
                    width: "100%", padding: "18px 22px",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    background: "transparent", border: "none", cursor: "pointer",
                    textAlign: "left", gap: "16px",
                  }}
                >
                  <span style={{ color: "#ffffff", fontSize: "0.9rem", fontWeight: 300 }}>{item.question}</span>
                  <span style={{
                    color: "#d4af37", fontSize: "1.2rem", flexShrink: 0,
                    transform: openIdx === i ? "rotate(45deg)" : "rotate(0)",
                    transition: "transform 0.25s",
                    display: "inline-block",
                  }}>+</span>
                </button>
                {openIdx === i && (
                  <div style={{ padding: "0 22px 18px" }}>
                    <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", fontWeight: 300, lineHeight: 1.75 }}>
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
