"use client";

import { SITE } from "@/data/site";
import Noise from "@/components/ui/Noise";

export default function FooterCta() {
  const handleApply = () => {
    if (!SITE.applyUrl && process.env.NODE_ENV === "development")
      console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
    if (SITE.applyUrl) window.open(SITE.applyUrl, "_blank");
  };

  return (
    <footer style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      {/* CTA block */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "96px 24px 72px", textAlign: "center" }}>
        <h2 style={{
          color: "#ffffff",
          fontSize: "clamp(2rem, 6vw, 5rem)",
          fontWeight: 100,
          letterSpacing: "0.04em",
          lineHeight: 1.1,
          marginBottom: "32px",
        }}>
          Your feed is the heist.
          <br />
          <span style={{ color: "#d4af37" }}>Are you in?</span>
        </h2>

        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.9rem", fontWeight: 300, marginBottom: "36px", lineHeight: 1.7 }}>
          Applications close <strong style={{ color: "rgba(255,255,255,0.65)" }}>10 Jan 2027, 11:59 PM IST</strong>.
          <br />50 spots. ₹1,499. No followers needed.
        </p>

        <button
          onClick={handleApply}
          style={{
            padding: "16px 56px",
            background: "#d4af37", color: "#0a0a0a",
            fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase",
            borderRadius: "12px", border: "none", cursor: "pointer",
            boxShadow: "0 0 40px rgba(212,175,55,0.4)",
            transition: "background 0.15s, box-shadow 0.15s, transform 0.15s",
          }}
          onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#f4cf57"; el.style.boxShadow = "0 0 60px rgba(212,175,55,0.65)"; el.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#d4af37"; el.style.boxShadow = "0 0 40px rgba(212,175,55,0.4)"; el.style.transform = "scale(1)"; }}
        >
          Apply Now →
        </button>
      </div>

      {/* Footer credits */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "24px",
        display: "flex", justifyContent: "center", alignItems: "center",
        gap: "8px", flexWrap: "wrap",
      }}>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.72rem", fontWeight: 300 }}>
          Built by Sellixa
        </span>
        <span style={{ color: "rgba(255,255,255,0.1)" }}>·</span>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.72rem", fontWeight: 300 }}>
          Hosted at Rishihood University
        </span>
        <span style={{ color: "rgba(255,255,255,0.1)" }}>·</span>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.72rem", fontWeight: 300 }}>
          © 2027
        </span>
      </div>
    </footer>
  );
}
