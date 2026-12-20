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

      {/* Overlay — dark center where text sits, waves visible at edges/bottom */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 38%, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.3) 60%, transparent 100%)"
        }}
      />

      {/* Text */}
      <div className="relative z-20 flex flex-col items-center text-center select-none -mt-[20vh]">
        <h1
          className="text-[clamp(5rem,18vw,16rem)] leading-none uppercase"
          style={{
            fontWeight: 100,
            letterSpacing: "0.18em",
            color: "#ffffff",
            textShadow: "0 0 80px rgba(0,0,0,0.9), 0 2px 40px rgba(0,0,0,0.95)",
          }}
        >
          SELLIXA
        </h1>
        <p
          className="uppercase mt-4"
          style={{
            fontWeight: 300,
            letterSpacing: "0.35em",
            fontSize: "clamp(0.8rem, 2vw, 1.25rem)",
            color: "#d4af37",
            textShadow: "0 0 30px rgba(0,0,0,1), 0 2px 20px rgba(0,0,0,1)",
          }}
        >
          Creator Sprint&nbsp;2027
        </p>
      </div>
    </section>
  );
}
