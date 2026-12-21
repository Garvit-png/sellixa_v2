"use client";

import { EXPERIENCES, EXPERIENCES_CONTENT } from "@/data/experiences";
import { WAR_ROOM_LABS, WAR_ROOM_CONTENT } from "@/data/warRoomLabs";
import Noise from "@/components/ui/Noise";


export default function Experiences() {
  return (
    <section id="experiences" style={{ background: "#0d0d0d", padding: "96px 0 80px", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h2 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 100, letterSpacing: "0.06em" }}>
            {EXPERIENCES_CONTENT.headline}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", fontWeight: 300, marginTop: "14px", maxWidth: "520px", margin: "14px auto 0", lineHeight: 1.7 }}>
            {EXPERIENCES_CONTENT.subheadline}
          </p>
        </div>

        {/* Experience cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px", marginBottom: "72px" }}>
          {EXPERIENCES.map((e) => (
            <div
              key={e.id}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "14px",
                padding: "28px 24px",
                transition: "border-color 0.2s, transform 0.2s",
              }}
              onMouseEnter={(el) => {
                (el.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.3)";
                (el.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(el) => {
                (el.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (el.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "1.8rem", marginBottom: "14px" }}>{e.icon}</div>
              <h3 style={{ color: "#ffffff", fontSize: "0.95rem", fontWeight: 500, marginBottom: "8px" }}>{e.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.84rem", fontWeight: 300, lineHeight: 1.65 }}>{e.description}</p>
            </div>
          ))}
        </div>

        {/* War Room Labs */}
        <div>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h3 style={{ color: "#ffffff", fontSize: "clamp(1.4rem, 3vw, 2.2rem)", fontWeight: 100, letterSpacing: "0.06em" }}>
              {WAR_ROOM_CONTENT.headline}
            </h3>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.85rem", fontWeight: 300, marginTop: "10px" }}>
              {WAR_ROOM_CONTENT.subheadline}
            </p>
          </div>

          {/* Scrollable table */}
          <div style={{ overflowX: "auto", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.07)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "480px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  {["Lab", "Focus", "Day"].map((h) => (
                    <th key={h} style={{
                      padding: "14px 20px", textAlign: "left",
                      color: "rgba(212,175,55,0.7)", fontSize: "0.62rem",
                      fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WAR_ROOM_LABS.map((lab, i) => (
                  <tr
                    key={i}
                    style={{ borderBottom: i < WAR_ROOM_LABS.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(212,175,55,0.03)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                  >
                    <td style={{ padding: "13px 20px", color: "#ffffff", fontSize: "0.85rem", fontWeight: 300 }}>{lab.name}</td>
                    <td style={{ padding: "13px 20px" }}>
                      <span style={{
                        padding: "2px 10px", borderRadius: "999px",
                        background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)",
                        color: "rgba(212,175,55,0.8)", fontSize: "0.65rem", fontWeight: 400,
                      }}>{lab.focus}</span>
                    </td>
                    <td style={{ padding: "13px 20px", color: "rgba(255,255,255,0.35)", fontSize: "0.82rem", fontWeight: 300 }}>{lab.day}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
