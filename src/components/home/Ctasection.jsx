'use client'

const ORANGE = "#ff7a00";

export default function CTASection() {
  return (
    <section style={{ background: "#080808", padding: "140px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,122,0,0.12) 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <span style={{ color: ORANGE, fontSize: 11, fontWeight: 800, letterSpacing: 3 }}>READY TO GROW?</span>
        <h2 style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 900, color: "#fff", margin: "16px 0 24px", lineHeight: 1.05, fontFamily: "'Arial Black', sans-serif", letterSpacing: -2 }}>
          Let's build something<br /><span style={{ color: ORANGE, textShadow: `0 0 60px rgba(255,122,0,0.4)` }}>extraordinary.</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 18, maxWidth: 480, margin: "0 auto 48px" }}>
          One call. Your growth strategy. Zero fluff.
        </p>
        <button style={{ background: ORANGE, color: "#fff", border: "none", borderRadius: 50, padding: "20px 44px", fontSize: 17, fontWeight: 800, cursor: "pointer", transition: "all 0.25s", boxShadow: `0 0 60px rgba(255,122,0,0.35)`, letterSpacing: 0.3 }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = `0 0 80px rgba(255,122,0,0.55)`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = `0 0 60px rgba(255,122,0,0.35)`; }}>
          Book a Free Strategy Call →
        </button>
      </div>
    </section>
  );
}