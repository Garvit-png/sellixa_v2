"use client";

import ScrollStack, { ScrollStackItem } from "@/components/ui/ScrollStack";

const OUTCOMES = [
  { title: "Brand deals", desc: "Top creators get connected to real, paid brand partnerships by the end of the Sprint." },
  { title: "Daily habit", desc: "Ship content every day for 45 days. Consistency is the skill nobody teaches." },
  { title: "Masterclasses", desc: "Six sessions with creators who have built audiences from zero." },
  { title: "Ranks & loot", desc: "Weekly leaderboard. Compete, earn merch, and get featured." },
  { title: "Creator circle", desc: "Fifty Rishihood creators, one cohort. Community and collabs that outlast the Sprint." },
  { title: "Certificate", desc: "Physical and digital proof that you shipped for 45 straight days." },
];

export default function Pitch() {
  return (
    <section id="pitch" style={{ background: "#0a0a0a", padding: "40px 0 96px" }}>
      {/* Stacked outcome cards */}
      <ScrollStack
        useWindowScroll
        stackPosition="18%"
        itemDistance={80}
        itemStackDistance={28}
        itemScale={0.06}
        baseScale={0.82}
        dimAmount={0.35}
        blurAmount={1.5}
        tiltAmount={3}
        rotationAmount={0}
        holdDistance={260}
      >
        {OUTCOMES.map((o, i) => (
          <ScrollStackItem key={o.title}>
            {/* Card content */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
            }}>
              {/* Top row: index + tag */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{
                  color: "rgba(212,175,55,0.55)",
                  fontSize: "0.65rem",
                  fontWeight: 500,
                  letterSpacing: "0.24em",
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{
                  color: "rgba(255,255,255,0.2)",
                  fontSize: "0.6rem",
                  fontWeight: 400,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}>
                  Outcome
                </span>
              </div>

              {/* Middle: title */}
              <h3 style={{
                color: "#ffffff",
                fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
                fontWeight: 200,
                letterSpacing: "0.02em",
                lineHeight: 1.15,
              }}>
                {o.title}
              </h3>

              {/* Bottom: description */}
              <div>
                <div style={{
                  width: "36px",
                  height: "1px",
                  background: "rgba(212,175,55,0.5)",
                  marginBottom: "14px",
                }} />
                <p style={{
                  color: "rgba(255,255,255,0.42)",
                  fontSize: "0.9rem",
                  fontWeight: 300,
                  lineHeight: 1.7,
                  maxWidth: "440px",
                }}>
                  {o.desc}
                </p>
              </div>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>

      {/* Brand deal line */}
      <div style={{ maxWidth: "1080px", margin: "72px auto 0", padding: "0 24px", textAlign: "center" }}>
        <p style={{
          color: "rgba(255,255,255,0.35)",
          fontSize: "0.88rem",
          fontWeight: 300,
          letterSpacing: "0.02em",
        }}>
          Every Sprint ends with a <span style={{ color: "rgba(212,175,55,0.85)" }}>brand deal pipeline</span> for top performers.
        </p>
      </div>
    </section>
  );
}
