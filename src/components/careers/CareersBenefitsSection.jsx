'use client'

import { motion } from "framer-motion";

import {
  HiOutlineSparkles,
  HiOutlineRocketLaunch,
  HiOutlineUsers,
  HiOutlineBolt,
  HiOutlineHeart,
  HiOutlineArrowUpRight,
} from "react-icons/hi2";

export default function CareersBenefitsSection() {
  const benefits = [
    {
      title: "Creative Freedom",
      desc:
        "Pitch your ideas, take ownership, and see them come alive through meaningful creative execution.",
      icon: <HiOutlineSparkles />,
    },

    {
      title: "Growth-Driven Culture",
      desc:
        "Every project becomes an opportunity to learn faster, think deeper, and push your skills further.",
      icon: <HiOutlineRocketLaunch />,
    },

    {
      title: "People Over Positions",
      desc:
        "Talent, passion, creativity, and results matter far more than traditional job titles.",
      icon: <HiOutlineUsers />,
    },

    {
      title: "Meaningful Work",
      desc:
        "Everything you create directly impacts brands, businesses, and real-world growth outcomes.",
      icon: <HiOutlineBolt />,
    },

    {
      title: "Supportive Team",
      desc:
        "Collaboration, respect, encouragement, and creative energy define how we work together.",
      icon: <HiOutlineHeart />,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-20">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 items-end">

          {/* Left */}
          <div>

            <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
              Why Join MarkAura
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
              Why you’ll
              <br />

              love{" "}
              <span className="text-orange-500">
                working here.
              </span>
            </h2>
          </div>

          {/* Right */}
          <p className="max-w-2xl text-[15px] lg:text-base leading-8 text-black/50">
            We believe the best work happens when people
            are free to think boldly, act decisively,
            and create fearlessly.
          </p>
        </div>

        {/* MAIN */}
        <div className="mt-20 grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-8">

          {/* LEFT */}
          <div className="border-t border-black/10">

            {benefits.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                }}
                viewport={{ once: true }}
                className="
                  group
                  grid
                  grid-cols-1
                  md:grid-cols-[90px_1fr_60px]
                  gap-8
                  py-9
                  border-b
                  border-black/10
                "
              >

                {/* Icon */}
                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    border
                    border-black/10
                    bg-white
                    flex
                    items-center
                    justify-center
                    text-orange-500
                    text-[24px]
                    transition-all
                    duration-300
                    group-hover:bg-orange-500
                    group-hover:border-orange-500
                    group-hover:text-white
                  "
                >
                  {item.icon}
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
                      w-11
                      h-11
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

            {/* Grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:42px_42px]" />

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-between h-full p-8 lg:p-10">

              {/* Top */}
              <div>

                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-xl">

                  <div className="w-2 h-2 rounded-full bg-orange-500" />

                  <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/45">
                    MarkAura Culture
                  </span>
                </div>

                <h3 className="mt-10 text-white text-4xl lg:text-5xl font-black leading-[0.95]">
                  No politics.
                  <br />

                  No limits.
                  <br />

                  Just great work.
                </h3>

                <p className="mt-8 max-w-md text-[15px] leading-8 text-white/45">
                  No unnecessary rules.
                  No corporate noise.
                  Just a shared obsession with creativity,
                  performance, and building meaningful work.
                </p>
              </div>

              {/* Bottom */}
              <div>

                <div className="text-orange-500 text-5xl lg:text-7xl font-black leading-none">
                  100%
                </div>

                <div className="mt-4 text-white text-lg font-semibold">
                  Creative Ownership
                </div>

                <div className="mt-2 text-white/35 text-[14px] leading-7 max-w-sm">
                  Your ideas matter here.
                  Every contribution shapes the future of the brand.
                </div>

                <div className="mt-8 flex items-center gap-3">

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