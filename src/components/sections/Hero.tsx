"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { SITE } from "@/data/site";

const Heatwave = dynamic(() => import("@/components/ui/Heatwave"), { ssr: false });

// Deadline in IST
const DEADLINE = new Date(SITE.applyDeadline);

function getTimeLeft() {
  const now = new Date();
  const diff = DEADLINE.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hrs: 0, min: 0, sec: 0, over: true };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hrs:  Math.floor((diff / (1000 * 60 * 60)) % 24),
    min:  Math.floor((diff / (1000 * 60)) % 60),
    sec:  Math.floor((diff / 1000) % 60),
    over: false,
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState({ days: 0, hrs: 0, min: 0, sec: 0, over: false });

  // Text entrance
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(t);
  }, []);

  // Countdown — only runs on client
  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: time.days, label: "days" },
    { value: time.hrs,  label: "hrs"  },
    { value: time.min,  label: "min"  },
    { value: time.sec,  label: "sec"  },
  ];

  return (
    <section
      id="hero"
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Heatwave */}
      <div className="absolute inset-0 z-0">
        <Heatwave
          colors={["#1a0a2e", "#d4af37", "#b8860b", "#0a0a0a", "#2d1b00", "#d4af37"]}
          source="bottom"
          spacing={1.1}
          spread={1.4}
          heat={1.3}
          speed={0.7}
          fill={0.18}
          haze={0.4}
          shimmer={0.3}
          grain={0.18}
          fade={0}
          opacity={0.85}
          mouseInteraction
          clickWave
          intro
          mouseStrength={1.2}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 72% 65% at 50% 45%, rgba(10,10,10,0.78) 0%, rgba(10,10,10,0.2) 70%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative z-20 flex flex-col items-center text-center select-none"
        style={{ gap: 0 }}
      >
        {/* SELLIXA */}
        <h1
          style={{
            fontWeight: 100,
            letterSpacing: "0.18em",
            color: "#ffffff",
            fontSize: "clamp(5rem, 18vw, 16rem)",
            lineHeight: 1,
            textTransform: "uppercase",
            textShadow: "0 0 80px rgba(0,0,0,0.85), 0 4px 40px rgba(0,0,0,0.9)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}
        >
          SELLIXA
        </h1>

        {/* Creator Sprint 2027 */}
        <p
          style={{
            fontWeight: 300,
            letterSpacing: "0.35em",
            fontSize: "clamp(0.75rem, 2vw, 1.2rem)",
            color: "#d4af37",
            textTransform: "uppercase",
            marginTop: "clamp(8px, 1.5vw, 18px)",
            textShadow: "0 0 24px rgba(0,0,0,1), 0 2px 16px rgba(0,0,0,1)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.8s ease 0.32s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.32s",
            animation: mounted ? "subtitlePulse 2s ease-in-out infinite" : "none",
          }}
        >
          Creator Sprint&nbsp;2027
        </p>

        <style>{`
          @keyframes subtitlePulse {
            0%   { 
              color: #d4af37; 
              text-shadow: 0 0 24px rgba(0,0,0,1), 0 2px 16px rgba(0,0,0,1), 0 0 0px rgba(212,175,55,0);
              opacity: 0.7;
            }
            50%  { 
              color: #ffffff; 
              text-shadow: 
                0 0 10px rgba(255,255,255,1),
                0 0 30px rgba(212,175,55,1),
                0 0 60px rgba(212,175,55,0.9),
                0 0 100px rgba(212,175,55,0.6),
                0 0 160px rgba(212,175,55,0.3);
              opacity: 1;
            }
            100% { 
              color: #d4af37; 
              text-shadow: 0 0 24px rgba(0,0,0,1), 0 2px 16px rgba(0,0,0,1), 0 0 0px rgba(212,175,55,0);
              opacity: 0.7;
            }
          }
        `}</style>

        {/* ── COUNTDOWN ── */}
        <div
          style={{
            marginTop: "clamp(28px, 5vw, 52px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease 0.52s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.52s",
          }}
        >
          {/* Label */}
          {time.over ? (
            <p style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.65rem",
              fontWeight: 300,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
            }}>
              Applications closed
            </p>
          ) : (
            <p style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "0.65rem",
              fontWeight: 400,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              textShadow: "0 0 20px rgba(0,0,0,1)",
            }}>
              Applications close in
            </p>
          )}

          {/* Boxes */}
          {!time.over && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: "clamp(8px,2vw,18px)" }}>
              {units.map(({ value, label }, i) => (
                <div key={label} style={{ display: "flex", alignItems: "flex-end", gap: "clamp(8px,2vw,18px)" }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <div
                      style={{
                        minWidth: "clamp(52px, 8vw, 80px)",
                        padding: "10px 6px 8px",
                        background: "rgba(10,10,10,0.6)",
                        border: "1px solid rgba(212,175,55,0.5)",
                        borderRadius: "10px",
                        backdropFilter: "blur(12px)",
                        textAlign: "center",
                        lineHeight: 1,
                        boxShadow: "0 0 18px rgba(212,175,55,0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 200,
                          fontSize: "clamp(1.8rem, 5vw, 3.2rem)",
                          color: "#ffffff",
                          letterSpacing: "-0.02em",
                          fontVariantNumeric: "tabular-nums",
                          display: "block",
                          textShadow: "0 0 30px rgba(212,175,55,0.4)",
                        }}
                      >
                        {pad(value)}
                      </span>
                    </div>
                    <span
                      style={{
                        color: "rgba(212,175,55,0.9)",
                        fontSize: "0.55rem",
                        fontWeight: 500,
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        textShadow: "0 0 12px rgba(0,0,0,1)",
                      }}
                    >
                      {label}
                    </span>
                  </div>

                  {/* Colon separator — not after last item */}
                  {i < units.length - 1 && (
                    <span
                      style={{
                        color: "rgba(255,255,255,0.9)",
                        fontSize: "clamp(1.4rem, 3.5vw, 2.4rem)",
                        fontWeight: 300,
                        lineHeight: 1,
                        marginBottom: "22px",
                        userSelect: "none",
                        textShadow: "0 0 20px rgba(212,175,55,0.8), 0 0 8px rgba(212,175,55,0.6)",
                      }}
                    >
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── BUTTONS ── */}
        <div
          style={{
            marginTop: "clamp(20px, 3.5vw, 36px)",
            display: "flex",
            alignItems: "center",
            gap: "clamp(10px, 2vw, 16px)",
            flexWrap: "wrap",
            justifyContent: "center",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.78s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.78s",
          }}
        >
          {/* Apply Now */}
          <button
            onClick={() => {
              if (!SITE.applyUrl && process.env.NODE_ENV === "development")
                console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
              if (SITE.applyUrl) window.open(SITE.applyUrl, "_blank");
            }}
            style={{
              padding: "clamp(10px,1.5vw,14px) clamp(28px,4vw,48px)",
              background: "#d4af37",
              color: "#0a0a0a",
              fontSize: "clamp(0.7rem, 1.2vw, 0.85rem)",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 0 28px rgba(212,175,55,0.45)",
              transition: "background 0.15s, box-shadow 0.15s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "#f4cf57";
              el.style.boxShadow = "0 0 44px rgba(212,175,55,0.7)";
              el.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "#d4af37";
              el.style.boxShadow = "0 0 28px rgba(212,175,55,0.45)";
              el.style.transform = "scale(1)";
            }}
          >
            Apply Now →
          </button>

          {/* Read More */}
          <button
            onClick={() => document.querySelector("#pitch")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              padding: "clamp(10px,1.5vw,14px) clamp(28px,4vw,48px)",
              background: "transparent",
              color: "rgba(255,255,255,0.85)",
              fontSize: "clamp(0.7rem, 1.2vw, 0.85rem)",
              fontWeight: 400,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.25)",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
              transition: "border-color 0.15s, color 0.15s, transform 0.15s, background 0.15s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(212,175,55,0.6)";
              el.style.color = "#ffffff";
              el.style.background = "rgba(212,175,55,0.07)";
              el.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(255,255,255,0.25)";
              el.style.color = "rgba(255,255,255,0.85)";
              el.style.background = "transparent";
              el.style.transform = "scale(1)";
            }}
          >
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}
