"use client";

import dynamic from "next/dynamic";
import { SITE, KEY_STATS } from "@/data/site";

// Load Heatwave only on client (WebGL needs browser)
const Heatwave = dynamic(() => import("@/components/ui/Heatwave"), { ssr: false });

export default function Hero() {
  const handleApply = () => {
    if (!SITE.applyUrl) {
      console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
      return;
    }
    window.open(SITE.applyUrl, "_blank");
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* ── Heatwave background ── */}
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

      {/* ── Dark overlay so text pops ── */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/80 pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 md:px-8 flex flex-col items-center text-center gap-6 md:gap-8">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs md:text-sm font-semibold tracking-widest uppercase px-4 py-2 rounded-full backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
          Rishihood University · 45-Day Creator Bootcamp
        </div>

        {/* Main heading — massive */}
        <h1 className="text-[clamp(3.5rem,12vw,10rem)] font-black leading-[0.9] tracking-tighter text-white">
          SELLIXA
        </h1>
        <h2 className="text-[clamp(1.4rem,4.5vw,4rem)] font-black leading-tight tracking-tight text-[#d4af37] -mt-4 md:-mt-6">
          Creator Sprint 2027
        </h2>

        {/* Tagline */}
        <p className="text-[clamp(1rem,2.5vw,1.5rem)] text-white/70 font-light max-w-2xl leading-relaxed">
          Everyone scrolls.{" "}
          <span className="text-white font-semibold">A few get paid.</span>
          <br className="hidden md:block" />
          45 days to build your creator career. Applications close{" "}
          <span className="text-[#d4af37] font-semibold">10 Jan 2027</span>.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center mt-2">
          <button
            onClick={handleApply}
            className="group relative px-10 py-4 bg-[#d4af37] hover:bg-[#f4cf57] text-[#0a0a0a] font-black text-lg rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] active:scale-95 min-w-[200px]"
          >
            Apply Now →
          </button>
          <div className="text-white/50 text-sm">
            ₹{SITE.feeINR} · No followers needed · Phone OK
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-3xl mt-4">
          {KEY_STATS.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl px-4 py-5 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/5 transition-all duration-300"
            >
              <span className="text-3xl md:text-4xl font-black text-[#d4af37] leading-none">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm text-white/50 mt-1 font-medium tracking-wide uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-6 flex flex-col items-center gap-2 text-white/30 text-xs animate-bounce">
          <span>scroll to explore</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
