"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/data/site";

export default function PaperPlane() {
  const planeRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const scrollY = useRef(0);
  const tiltY = useRef(0);
  const posY = useRef(120);
  const velY = useRef(0);
  const rafRef = useRef<number>(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Show after user scrolls past hero
    const onScroll = () => {
      scrollY.current = window.scrollY;
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Physics loop — plane bobs and tilts based on scroll speed
  useEffect(() => {
    const loop = () => {
      const el = planeRef.current;
      if (!el) { rafRef.current = requestAnimationFrame(loop); return; }

      const scrollDelta = scrollY.current - lastScrollY.current;
      lastScrollY.current = scrollY.current;

      // Scroll speed drives vertical velocity
      velY.current += scrollDelta * 0.18;
      // Gravity / spring back toward centre
      velY.current += (120 - posY.current) * 0.04;
      // Damping
      velY.current *= 0.82;
      posY.current += velY.current;
      posY.current = Math.max(60, Math.min(240, posY.current));

      // Tilt: nose down when scrolling down, level out when stopped
      tiltY.current += (scrollDelta * 1.4 - tiltY.current) * 0.18;
      tiltY.current = Math.max(-28, Math.min(28, tiltY.current));

      // Gentle side wobble
      const wobble = Math.sin(Date.now() / 900) * 2.5;

      el.style.transform = `translateY(${posY.current}px) rotate(${tiltY.current + wobble}deg)`;
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleApply = () => {
    if (!SITE.applyUrl && process.env.NODE_ENV === "development")
      console.warn("[Dev] NEXT_PUBLIC_APPLY_URL is not set");
    if (SITE.applyUrl) window.open(SITE.applyUrl, "_blank");
  };

  return (
    <div
      style={{
        position: "fixed",
        right: "28px",
        top: 0,
        zIndex: 60,
        pointerEvents: visible ? "auto" : "none",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.6s ease",
        willChange: "opacity",
      }}
    >
      <div ref={planeRef} style={{ willChange: "transform" }}>
        <button
          onClick={handleApply}
          title="Apply Now"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
          }}
        >
          {/* Paper plane SVG */}
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            style={{ filter: "drop-shadow(0 0 10px rgba(212,175,55,0.6))" }}
          >
            {/* Main body */}
            <path
              d="M4 32 L60 8 L44 56 L30 38 Z"
              fill="#d4af37"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="0.8"
            />
            {/* Fold crease */}
            <path
              d="M30 38 L60 8"
              stroke="rgba(0,0,0,0.25)"
              strokeWidth="1"
            />
            {/* Bottom flap */}
            <path
              d="M30 38 L44 56 L36 42 Z"
              fill="rgba(0,0,0,0.18)"
            />
            {/* Wing sheen */}
            <path
              d="M4 32 L60 8 L38 28 Z"
              fill="rgba(255,255,255,0.12)"
            />
          </svg>

          {/* "Apply Now" label */}
          <span
            style={{
              color: "#d4af37",
              fontSize: "0.52rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textShadow: "0 0 12px rgba(212,175,55,0.6), 0 0 4px rgba(0,0,0,1)",
              whiteSpace: "nowrap",
            }}
          >
            Apply Now
          </span>
        </button>
      </div>
    </div>
  );
}
