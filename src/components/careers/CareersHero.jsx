'use client'

import { motion } from "framer-motion";
import {
  HiOutlineArrowDown,
  HiOutlineSparkles,
  HiOutlineUsers,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";

export default function CareersHero() {
  return (
    <section className="relative overflow-hidden bg-[#080808]">

      {/* Glow */}
      <div className="absolute top-[-180px] left-[-100px] w-[320px] h-[320px] rounded-full bg-orange-500/20 blur-3xl" />

      <div className="absolute bottom-[-220px] right-[-120px] w-[420px] h-[420px] rounded-full bg-orange-500/10 blur-3xl" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:14px_14px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 pt-36 lg:pt-44 pb-24">

        {/* TOP */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl"
        >

          {/* Label */}
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-xl">

            <div className="w-2 h-2 rounded-full bg-orange-500" />

            <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-white/45">
              Careers At Markaura
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-10 text-white font-black leading-[0.9] text-5xl md:text-6xl lg:text-7xl xl:text-[88px] max-w-6xl">
            Join a team
            <br />

            building{" "}
            <span className="text-orange-500">
              modern brands.
            </span>
          </h1>

          {/* Description */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-end">

            <p className="max-w-2xl text-[15px] lg:text-lg leading-8 lg:leading-9 text-white/45">
              We’re building a creative growth studio focused on
              strategy, storytelling, performance, and design.
              If you’re obsessed with creativity, execution,
              and digital culture — we’d love to hear from you.
            </p>

            {/* CTA */}
            <button
              className="
                group
                inline-flex
                items-center
                gap-4
                bg-orange-500
                hover:bg-orange-400
                text-white
                px-6
                py-4
                rounded-full
                transition-all
                duration-300
                shadow-xl
                shadow-orange-500/20
                w-fit
              "
            >

              <span className="text-sm font-semibold">
                Explore Open Roles
              </span>

              <div
                className="
                  w-9
                  h-9
                  rounded-full
                  bg-white/10
                  flex
                  items-center
                  justify-center
                  transition-transform
                  duration-300
                  group-hover:translate-y-1
                "
              >
                <HiOutlineArrowDown className="text-[18px]" />
              </div>
            </button>
          </div>
        </motion.div>

        {/* Bottom Strip */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.12,
          }}
          className="
            mt-20
            border-t
            border-white/10
            pt-8
            grid
            grid-cols-1
            md:grid-cols-3
            gap-6
          "
        >

          {/* Culture */}
          <div className="flex items-start gap-4">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-orange-500/10
                border
                border-orange-500/10
                flex
                items-center
                justify-center
                text-orange-500
                text-[22px]
                shrink-0
              "
            >
              <HiOutlineUsers />
            </div>

            <div>

              <div className="text-white text-sm font-semibold">
                Creative Culture
              </div>

              <div className="mt-1 text-white/35 text-[14px] leading-7">
                Collaborative, ambitious, and strategy-driven environment.
              </div>
            </div>
          </div>

          {/* Growth */}
          <div className="flex items-start gap-4">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-orange-500/10
                border
                border-orange-500/10
                flex
                items-center
                justify-center
                text-orange-500
                text-[22px]
                shrink-0
              "
            >
              <HiOutlineRocketLaunch />
            </div>

            <div>

              <div className="text-white text-sm font-semibold">
                Fast Growth
              </div>

              <div className="mt-1 text-white/35 text-[14px] leading-7">
                Work on exciting brands, campaigns, and digital experiences.
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="flex items-start gap-4">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-orange-500/10
                border
                border-orange-500/10
                flex
                items-center
                justify-center
                text-orange-500
                text-[22px]
                shrink-0
              "
            >
              <HiOutlineSparkles />
            </div>

            <div>

              <div className="text-white text-sm font-semibold">
                Build The Future
              </div>

              <div className="mt-1 text-white/35 text-[14px] leading-7">
                Help shape brands that stand out in the modern digital world.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}