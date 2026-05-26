'use client'

const ORANGE = "#ff7a00";

export default function Footer() {
  const links = {
    Company: ["About Us", "Case Studies", "Blog", "Careers"],
    Services: ["Brand Strategy", "Performance Marketing", "SEO & Content", "Creative Production"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
  };
  return (
    <footer style={{ background: "#060606", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "80px 24px 40px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 60 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${ORANGE}, #c45000)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: "#fff" }}>M</div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 14, letterSpacing: 2 }}>MARKAURA</div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, lineHeight: 1.8, maxWidth: 260 }}>Performance marketing agency helping ambitious brands reach their next level of growth.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              {["𝕏", "in", "ig"].map((s, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.4)", fontSize: 13, textDecoration: "none", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = ORANGE; e.currentTarget.style.color = ORANGE; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}>{s}</a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, fontWeight: 700, letterSpacing: 2.5, marginBottom: 20 }}>{cat.toUpperCase()}</div>
              {items.map(item => (
                <a key={item} href="#" style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: 14, textDecoration: "none", marginBottom: 12, transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#fff"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}>{item}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 13 }}>© 2025 Markaura. All rights reserved.</span>
          <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 13 }}>hello@markaura.com</span>
        </div>
      </div>
    </footer>
  );
} 