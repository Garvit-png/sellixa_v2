"use client";

import { useState } from "react";
import { CALENDAR, CALENDAR_CONTENT } from "@/data/calendar";
import Noise from "@/components/ui/Noise";


export default function Calendar() {
  const [activeTab, setActiveTab] = useState(0);
  const week = CALENDAR[activeTab];

  return (
    <section id="calendar" style={{ background: "#0a0a0a", padding: "96px 0 80px", position: "relative" }}>
      <Noise opacity={0.5} size={1} fps={24} blendMode="screen" contrast={1.4} colored={false} flicker={0.08} />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <h2 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 100, letterSpacing: "0.06em" }}>
            {CALENDAR_CONTENT.headline}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", fontWeight: 300, marginTop: "14px" }}>
            {CALENDAR_CONTENT.subheadline}
          </p>
        </div>

        {/* Week tabs */}
        <div style={{
          display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "center",
          marginBottom: "36px",
        }}>
          {CALENDAR.map((w, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              style={{
                padding: "8px 18px",
                borderRadius: "8px",
                border: activeTab === i ? "1px solid rgba(212,175,55,0.6)" : "1px solid rgba(255,255,255,0.08)",
                background: activeTab === i ? "rgba(212,175,55,0.08)" : "transparent",
                color: activeTab === i ? "#d4af37" : "rgba(255,255,255,0.4)",
                fontSize: "0.72rem", fontWeight: activeTab === i ? 500 : 300,
                letterSpacing: "0.08em", cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {w.title}
            </button>
          ))}
        </div>

        {/* Day cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {week.days.map((day, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "80px 60px 1fr auto",
                gap: "16px",
                alignItems: "center",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "12px",
                padding: "16px 20px",
              }}
            >
              {/* Date */}
              <span style={{ color: "#ffffff", fontSize: "0.85rem", fontWeight: 400 }}>{day.date}</span>
              {/* Day */}
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.78rem", fontWeight: 300 }}>{day.day}</span>
              {/* Activities */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {day.activities.map((a, j) => (
                  <span key={j} style={{
                    padding: "3px 10px", borderRadius: "999px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.65)", fontSize: "0.76rem", fontWeight: 300,
                  }}>{a}</span>
                ))}
              </div>
              {/* Guest */}
              {day.guest && (
                <span style={{
                  padding: "3px 12px", borderRadius: "999px", whiteSpace: "nowrap",
                  background: "rgba(212,175,55,0.08)",
                  border: "1px solid rgba(212,175,55,0.25)",
                  color: "rgba(212,175,55,0.8)", fontSize: "0.68rem",
                }}>
                  🎙 {day.guest}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
