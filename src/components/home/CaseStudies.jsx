'use client'

import { useState } from "react";

export default function CaseStudies() {
  const [hovered, setHovered] = useState(null);

  const caseStudies = [
    {
      category: "PERFORMANCE",
      title: "Scaled a skincare brand to 8.2x ROAS",
      result: "+312%",
      metric: "Revenue Growth",
      desc: "Through performance creatives, funnel optimization, and precision retargeting, we transformed paid traffic into a scalable acquisition engine.",
      year: "2026",
    },
    {
      category: "SEO",
      title: "From invisible to 1M organic impressions",
      result: "1M+",
      metric: "Organic Reach",
      desc: "Technical SEO restructuring and editorial authority campaigns helped the brand dominate high-intent search queries organically.",
      year: "2026",
    },
    {
      category: "BRANDING",
      title: "Luxury rebrand that doubled conversions",
      result: "+118%",
      metric: "Conversion Rate",
      desc: "A complete identity overhaul with premium positioning, elevated visuals, and conversion-focused storytelling.",
      year: "2025",
    },
  ];

  return (
    <section className="bg-black px-6 py-24 overflow-hidden lg:px-10 lg:py-32">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col gap-10 mb-20 xl:flex-row xl:items-end xl:justify-between">

          <div>
            <span className="text-xs font-extrabold tracking-[0.3em] uppercase text-orange-500">
              Case Studies
            </span>

            <h2 className="mt-6 max-w-4xl text-white font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              Proof that
              <br />

              strategy creates{" "}
              <span className="text-orange-500">
                dominance.
              </span>
            </h2>
          </div>

         <p className="max-w-md text-base leading-8 text-white/40">
            Every campaign, every strategy, and every creative asset
            is engineered to create measurable business growth.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {caseStudies.map((item, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`
                relative
                overflow-hidden
                rounded-3xl
                border
                p-10
                lg:p-12
                min-h-[520px]
                cursor-pointer
                transition
                duration-500
                ease-out
                bg-zinc-900
                ${
                  hovered === i
                    ? "border-orange-500/30 -translate-y-2"
                    : "border-white/10"
                }
              `}
            >

              {/* Glow */}
              <div
                className={`
                  absolute
                  -top-16
                  -right-16
                  w-56
                  h-56
                  rounded-full
                  blur-3xl
                  bg-orange-500/20
                  transition-opacity
                  duration-500
                  ${
                    hovered === i
                      ? "opacity-100"
                      : "opacity-40"
                  }
                `}
              />

              {/* Top */}
              <div className="relative z-10 flex items-start justify-between mb-16">

                <div>
                  <div className="mb-5 text-[11px] font-bold tracking-[0.3em] uppercase text-orange-500">
                    {item.category}
                  </div>

                 <h3 className="max-w-sm text-2xl lg:text-3xl font-black leading-tight text-white">
                    {item.title}
                  </h3>
                </div>

                <div
                  className={`
                    flex items-center justify-center
                    w-14 h-14
                    rounded-full
                    border
                    text-xl
                    transition
                    duration-300
                    ${
                      hovered === i
                        ? "bg-orange-500 border-orange-500 text-white rotate-45"
                        : "border-white/10 text-white/40"
                    }
                  `}
                >
                  ↗
                </div>
              </div>

              {/* Metric */}
              <div className="relative z-10 mb-14">

               <div className="text-5xl lg:text-6xl font-black leading-none text-white">
                  {item.result}
                </div>

                <div className="mt-3 text-sm tracking-[0.2em] uppercase text-white/40">
                  {item.metric}
                </div>
              </div>

              {/* Bottom */}
              <div className="relative z-10">

              <p className="max-w-md mb-10 text-base leading-8 text-white/50">
                  {item.desc}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-white/10">

                  <span className="text-sm tracking-[0.2em] uppercase text-white/30">
                    Case Study
                  </span>

                  <span className="text-sm font-medium text-white">
                    {item.year}
                  </span>
                </div>
              </div>

              {/* Noise */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:14px_14px]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}