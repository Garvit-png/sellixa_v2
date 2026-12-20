"use client";

import dynamic from "next/dynamic";

const Heatwave = dynamic(() => import("@/components/ui/Heatwave"), { ssr: false });

export default function Hero() {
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

      {/* Subtle top-to-mid darkening so text breathes */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/10 to-[#0a0a0a]/60 pointer-events-none" />

      {/* Text — centered, clean, minimal */}
      <div className="relative z-20 flex flex-col items-center text-center select-none">
        <h1
          className="text-[clamp(5rem,18vw,16rem)] font-thin tracking-[0.15em] text-white leading-none uppercase"
          style={{ fontWeight: 100, letterSpacing: "0.18em" }}
        >
          SELLIXA
        </h1>
        <p
          className="text-[clamp(0.75rem,2vw,1.25rem)] font-light tracking-[0.3em] text-[#d4af37]/80 uppercase mt-3"
          style={{ fontWeight: 300 }}
        >
          Creator Sprint 2027
        </p>
      </div>
    </section>
  );
}
