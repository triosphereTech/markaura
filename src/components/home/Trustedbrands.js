"use client";

const brands = ["STRIPE", "NOTION", "FIGMA", "LINEAR", "VERCEL", "LOOM", "FRAMER", "WEBFLOW", "ZAPIER", "AIRTABLE", "INTERCOM", "HUBSPOT"];

export default function TrustedBrands() {
  return (
    <section className="bg-[#0a0a0a] border-t border-white/[0.06] py-[60px] overflow-hidden">
      <p className="text-center text-white/30 text-[12px] tracking-[2.5px] mb-10 font-semibold">
        TRUSTED BY FORWARD-THINKING BRANDS
      </p>
      <div className="flex gap-16 w-max" style={{ animation: "marquee 22s linear infinite" }}>
        {[...brands, ...brands].map((b, i) => (
          <span
            key={i}
            className="text-white/[0.18] text-[13px] font-extrabold tracking-[3px] whitespace-nowrap transition-colors duration-300 hover:text-white/60 cursor-default"
          >
            {b}
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  );
}