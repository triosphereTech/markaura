'use client'

import { motion } from "framer-motion";
import {
  HiOutlineArrowUpRight,
  HiOutlinePlay,
} from "react-icons/hi2";

export default function ProcessSection() {
  const process = [
    {
      number: "01",
      title: "Research & Positioning",
      desc:
        "We deeply understand your brand, audience, competitors, and market positioning before building any strategy.",
    },

    {
      number: "02",
      title: "Strategy Development",
      desc:
        "Every campaign, funnel, and creative direction is mapped around measurable growth objectives.",
    },

    {
      number: "03",
      title: "Creative Execution",
      desc:
        "We craft high-performing content, visuals, and experiences designed for attention and conversion.",
    },

    {
      number: "04",
      title: "Optimization & Scaling",
      desc:
        "Continuous testing, iteration, and performance analysis ensure long-term scalable results.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-0 py-20">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-14 items-end">

          {/* Left */}
          <div>

            <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
              Our Process
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
              How we turn
              <br />

              ideas into{" "}
              <span className="text-orange-500">
                momentum.
              </span>
            </h2>
          </div>

          {/* Right */}
          <p className="max-w-2xl text-[15px] lg:text-base leading-8 text-black/50">
            Great marketing is never random. Every successful brand
            is built through systems, positioning, consistency,
            and intentional execution across every touchpoint.
          </p>
        </div>

        {/* MAIN */}
        <div className="mt-20 grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-10">

          {/* LEFT PROCESS */}
          <div className="border-t border-black/10">

            {process.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                }}
                viewport={{ once: true }}
                className="
                  group
                  grid
                  grid-cols-1
                  md:grid-cols-[120px_1fr_60px]
                  gap-8
                  py-10
                  border-b
                  border-black/10
                "
              >

                {/* Number */}
                <div className="text-orange-500 text-lg font-black tracking-[0.2em]">
                  {item.number}
                </div>

                {/* Content */}
                <div>

                  <h3
                    className="
                      text-2xl
                      lg:text-4xl
                      font-black
                      leading-[1]
                      text-black
                      transition-colors
                      duration-300
                      group-hover:text-orange-500
                    "
                  >
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-2xl text-[15px] leading-8 text-black/50">
                    {item.desc}
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex justify-end">

                  <div
                    className="
                      w-12
                      h-12
                      rounded-full
                      border
                      border-black/10
                      flex
                      items-center
                      justify-center
                      text-black/30
                      transition-all
                      duration-300
                      group-hover:bg-orange-500
                      group-hover:border-orange-500
                      group-hover:text-white
                      group-hover:rotate-45
                    "
                  >
                    <HiOutlineArrowUpRight className="text-[18px]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="
              relative
              overflow-hidden
              rounded-[34px]
              bg-[#111]
              min-h-[520px]
              border
              border-white/10
            "
          >

            {/* Glow */}
            <div className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full bg-orange-500/20 blur-3xl" />

            {/* Pattern */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-between h-full p-8 lg:p-10">

              {/* Top */}
              <div>

                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-xl">

                  <div className="w-2 h-2 rounded-full bg-orange-500" />

                  <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/45">
                    Markaura Workflow
                  </span>
                </div>

                <h3 className="mt-10 text-white text-4xl lg:text-5xl font-black leading-[0.95]">
                  Strategy first.
                  <br />

                  Execution second.
                </h3>

                <p className="mt-8 max-w-md text-[15px] leading-8 text-white/45">
                  We focus on building sustainable growth systems
                  instead of temporary marketing spikes.
                </p>
              </div>

              {/* Bottom */}
              <div>

                {/* Video Button */}
                <button
                  className="
                    group
                    flex
                    items-center
                    gap-5
                  "
                >

                  <div
                    className="
                      w-16
                      h-16
                      rounded-full
                      bg-orange-500
                      flex
                      items-center
                      justify-center
                      text-white
                      text-[24px]
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  >
                    <HiOutlinePlay />
                  </div>

                  <div>

                    <div className="text-white text-sm font-semibold">
                      See Our Approach
                    </div>

                    <div className="mt-1 text-white/35 text-[13px]">
                      Creative • Performance • Strategy
                    </div>
                  </div>
                </button>

                {/* Bottom Line */}
                <div className="mt-10 flex items-center gap-3">

                  <div className="w-12 h-[2px] rounded-full bg-orange-500" />

                  <div className="w-2 h-2 rounded-full bg-orange-500" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}