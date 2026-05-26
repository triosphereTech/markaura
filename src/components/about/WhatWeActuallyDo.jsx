'use client'

import {
  HiOutlineArrowUpRight,
  HiOutlineSparkles,
} from "react-icons/hi2";

export default function WhatMakesUsDifferent() {
  const points = [
    {
      number: "01",
      title: "We think like growth partners.",
      desc: "We don't operate like a traditional agency. Every decision is tied directly to business outcomes and long-term scalability.",
    },
    {
      number: "02",
      title: "Creative meets performance.",
      desc: "Our systems combine storytelling, design, psychology, and analytics to create campaigns that actually convert.",
    },
    {
      number: "03",
      title: "Built for modern brands.",
      desc: "From startups to premium businesses, we help brands build strong digital authority in saturated markets.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed] py-24 lg:py-32">

      {/* Background Glow */}
      <div className="absolute top-[10%] right-[-120px] w-[320px] h-[320px] rounded-full bg-orange-500/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="max-w-3xl">

          <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
            What Makes Us Different
          </span>

          <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
            Most agencies
            <br />

            chase trends.
            <br />

            We build{" "}
            <span className="text-orange-500">
              momentum.
            </span>
          </h2>
        </div>

        {/* Layout */}
        <div className="mt-20 grid grid-cols-1 xl:grid-cols-[0.8fr_1.2fr] gap-10 items-start">

          {/* Left Sticky Card */}
          <div className="xl:sticky xl:top-28">

            <div
              className="
                relative
                overflow-hidden
                rounded-[32px]
                bg-[#111]
                p-8
                lg:p-10
                border
                border-white/10
              "
            >

              {/* Glow */}
              <div className="absolute top-[-40px] right-[-40px] w-36 h-36 rounded-full bg-orange-500/20 blur-3xl" />

              {/* Icon */}
              <div
                className="
                  relative
                  z-10
                  w-16
                  h-16
                  rounded-2xl
                  bg-orange-500
                  flex
                  items-center
                  justify-center
                  text-white
                  text-[30px]
                "
              >
                <HiOutlineSparkles />
              </div>

              {/* Text */}
              <h3 className="relative z-10 mt-10 text-white text-3xl lg:text-4xl font-black leading-[1.15]">
                Growth isn’t
                <br />

                luck.
              </h3>

              <p className="relative z-10 mt-6 text-white/50 text-[15px] leading-8">
                It's a combination of positioning, execution,
                consistency, and understanding how people behave online.
              </p>

              {/* Divider */}
              <div className="relative z-10 mt-10 w-14 h-[2px] rounded-full bg-orange-500" />

              {/* Bottom */}
              <div className="relative z-10 mt-10 flex items-center justify-between">

                <div>
                  <div className="text-orange-500 text-4xl font-black">
                    140+
                  </div>

                  <div className="mt-2 text-[11px] uppercase tracking-[0.18em] text-white/35">
                    Brands Scaled
                  </div>
                </div>

                <div
                  className="
                    w-12
                    h-12
                    rounded-full
                    border
                    border-white/10
                    flex
                    items-center
                    justify-center
                    text-white
                    text-xl
                  "
                >
                  ↗
                </div>
              </div>
            </div>
          </div>

          {/* Right Timeline */}
          <div className="flex flex-col gap-5">

            {points.map((item, i) => (
              <div
                key={i}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-black/5
                  bg-white/80
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:bg-white
                  hover:border-orange-500/20
                  hover:-translate-y-1
                "
              >

                {/* Glow */}
                <div className="absolute top-[-40px] right-[-40px] w-28 h-28 rounded-full bg-orange-500/10 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8 p-8 lg:p-10">

                  {/* Number */}
                  <div
                    className="
                      shrink-0
                      w-20
                      h-20
                      rounded-full
                      border
                      border-black/10
                      flex
                      items-center
                      justify-center
                      text-black
                      text-xl
                      font-black
                      transition-all
                      duration-300
                      group-hover:bg-orange-500
                      group-hover:border-orange-500
                      group-hover:text-white
                    "
                  >
                    {item.number}
                  </div>

                  {/* Content */}
                  <div className="flex-1">

                    <h3 className="text-2xl lg:text-[30px] leading-[1.2] font-black text-black max-w-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-5 text-[15px] leading-8 text-black/50 max-w-2xl">
                      {item.desc}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div
                    className="
                      hidden
                      lg:flex
                      items-center
                      justify-center
                      w-12
                      h-12
                      rounded-full
                      border
                      border-black/10
                      text-black/30
                      text-[20px]
                      transition-all
                      duration-300
                      group-hover:bg-orange-500
                      group-hover:border-orange-500
                      group-hover:text-white
                      group-hover:rotate-45
                    "
                  >
                    <HiOutlineArrowUpRight />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}