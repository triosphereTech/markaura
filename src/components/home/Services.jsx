'use client'

import { useState } from "react";

const ORANGE = "#ff7a00";

export default function Services() {
  const services = [
    {
      icon: "◈",
      title: "Brand Strategy",
      desc: "We craft identities that resonate—positioning, voice, visual systems—built to outlast trends and command attention.",
      tag: "IDENTITY",
    },
    {
      icon: "◎",
      title: "Performance Marketing",
      desc: "ROI-first campaigns across paid channels. We turn ad spend into compounding revenue engines.",
      tag: "GROWTH",
    },
    {
      icon: "△",
      title: "SEO & Content",
      desc: "Organic authority built through precision—technical SEO, editorial strategy, and content that ranks and converts.",
      tag: "AUTHORITY",
    },
    {
      icon: "⬡",
      title: "Creative Production",
      desc: "Motion, copy, design, video. Scroll-stopping creative assets engineered for the platforms where your audience lives.",
      tag: "CREATIVE",
    },
  ];

  const [hovered, setHovered] = useState(null);

  return (
    <section className="bg-[#f5f2ed] px-6 lg:px-10 py-24 lg:py-32">
      <div className="max-w-[1500px] mx-auto">

        {/* Heading */}
        <div className="mb-20">

          <span className="text-[12px] font-extrabold tracking-[4px] text-[#ff7a00] uppercase">
            Our Services
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] font-black tracking-[-4px] text-black font-['Arial_Black',sans-serif] max-w-[1250px]">
            Everything you need
            <br />

            to{" "}
            <span className="text-[#ff7a00]">
              dominate
            </span>{" "}
            your market.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 overflow-hidden rounded-[26px] border border-black/[0.04] bg-white">

          {services.map((s, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`
                relative min-h-[440px]
                px-12 py-16
                border-r border-black/[0.04]
                transition-all duration-500
                ease-[cubic-bezier(0.16,1,0.3,1)]
                cursor-pointer
                ${hovered === i ? "bg-[#111]" : "bg-white"}
                ${i === services.length - 1 ? "border-r-0" : ""}
              `}
            >

              {/* Icon */}
              <div
                className="text-[42px] mb-12 transition-colors duration-300"
                style={{
                  color: hovered === i ? ORANGE : "#6d6d6d",
                }}
              >
                {s.icon}
              </div>

              {/* Tag */}
              <div
                className="text-[12px] tracking-[5px] uppercase font-bold mb-5 transition-colors duration-300"
                style={{
                  color:
                    hovered === i
                      ? ORANGE
                      : "rgba(0,0,0,0.28)",
                }}
              >
                {s.tag}
              </div>

              {/* Title */}
              <h3
                className="text-[28px] leading-[1.15] font-black tracking-[-1.5px] mb-7 transition-colors duration-300"
                style={{
                  color:
                    hovered === i
                      ? "#fff"
                      : "#111",
                }}
              >
                {s.title}
              </h3>

              {/* Description */}
              <p
                className="text-[18px] leading-[1.8] transition-colors duration-300 max-w-[290px]"
                style={{
                  color:
                    hovered === i
                      ? "rgba(255,255,255,0.6)"
                      : "rgba(0,0,0,0.48)",
                }}
              >
                {s.desc}
              </p>

              {/* Arrow */}
              <div
                className={`
                  absolute bottom-10 right-10
                  transition-all duration-300
                  ${
                    hovered === i
                      ? "opacity-100 translate-x-0 translate-y-0"
                      : "opacity-0 translate-x-3 translate-y-3"
                  }
                `}
              >
                <span className="text-[#ff7a00] text-[26px]">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}