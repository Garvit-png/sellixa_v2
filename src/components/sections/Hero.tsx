"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Heatwave = dynamic(() => import("@/components/ui/Heatwave"), { ssr: false });

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Heatwave background */}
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
            "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(10,10,10,0.72) 0%, rgba(10,10,10,0.25) 65%, transparent 100%)",
        }}
      />

      {/* Text — slides up from bottom */}
      <div
        className="relative z-20 flex flex-col items-center text-center select-none"
        style={{ marginTop: "-8vh" }}
      >
        {/* SELLIXA — slides up first */}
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

        {/* Creator Sprint 2027 — slides up slightly after */}
        <p
          style={{
            fontWeight: 300,
            letterSpacing: "0.35em",
            fontSize: "clamp(0.75rem, 2vw, 1.2rem)",
            color: "#d4af37",
            textTransform: "uppercase",
            marginTop: "clamp(8px, 1.5vw, 20px)",
            textShadow: "0 0 24px rgba(0,0,0,1), 0 2px 16px rgba(0,0,0,1)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.8s ease 0.32s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.32s",
          }}
        >
          Creator Sprint&nbsp;2027
        </p>
      </div>
    </section>
  );
}
