"use client";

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
    <section id="pitch" style={{ background: "#0a0a0a", padding: "120px 0 96px" }}>
      <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>

        {/* Cards — minimal, editorial */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "0",
        }}>
          {OUTCOMES.map((o, i) => (
            <div
              key={o.title}
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.08)" : "none",
                padding: "44px 36px",
                position: "relative",
                transition: "background 0.25s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(212,175,55,0.025)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
            >
              {/* Index number */}
              <span style={{
                display: "block",
                color: "rgba(212,175,55,0.55)",
                fontSize: "0.62rem",
                fontWeight: 500,
                letterSpacing: "0.24em",
                marginBottom: "20px",
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Title */}
              <h3 style={{
                color: "#ffffff",
                fontSize: "1.15rem",
                fontWeight: 300,
                letterSpacing: "0.02em",
                marginBottom: "12px",
              }}>
                {o.title}
              </h3>

              {/* Desc */}
              <p style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "0.88rem",
                fontWeight: 300,
                lineHeight: 1.7,
              }}>
                {o.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Brand deal line */}
        <div style={{ marginTop: "56px", textAlign: "center" }}>
          <p style={{
            color: "rgba(255,255,255,0.35)",
            fontSize: "0.88rem",
            fontWeight: 300,
            letterSpacing: "0.02em",
          }}>
            Every Sprint ends with a <span style={{ color: "rgba(212,175,55,0.85)" }}>brand deal pipeline</span> for top performers.
          </p>
        </div>
      </div>
    </section>
  );
}
