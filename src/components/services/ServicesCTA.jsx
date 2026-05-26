'use client'

import { motion } from "framer-motion";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

export default function ServicesCTA() {
  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-0 py-24">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            relative
            overflow-hidden
            rounded-[40px]
            bg-[#111]
            border
            border-white/10
          "
        >

          {/* Glow */}
          <div className="absolute top-[-100px] right-[-100px] w-72 h-72 rounded-full bg-orange-500/20 blur-3xl" />

          {/* Grid Texture */}
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:42px_42px]" />

          <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-20">

            {/* Label */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-xl">

              <div className="w-2 h-2 rounded-full bg-orange-500" />

              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/45">
                Let’s Build Something Powerful
              </span>
            </div>

            {/* Main */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-end">

              {/* Left */}
              <div>

                <h2 className="text-white font-black leading-[0.92] text-4xl md:text-5xl lg:text-7xl max-w-4xl">
                  Ready to scale
                  <br />

                  your{" "}
                  <span className="text-orange-500">
                    digital presence?
                  </span>
                </h2>

                <p className="mt-8 max-w-2xl text-[15px] lg:text-lg leading-8 lg:leading-9 text-white/45">
                  Whether you're building a premium brand,
                  scaling performance campaigns,
                  or creating a stronger digital identity —
                  Markaura helps ambitious businesses grow strategically.
                </p>
              </div>

              {/* Right */}
              <div className="flex flex-col items-start gap-5">

                <button
                  className="
                    group
                    inline-flex
                    items-center
                    gap-5
                    bg-orange-500
                    hover:bg-orange-400
                    text-white
                    px-7
                    py-5
                    rounded-full
                    transition-all
                    duration-300
                    shadow-xl
                    shadow-orange-500/20
                  "
                >

                  <span className="text-sm font-semibold">
                    Book a Strategy Call
                  </span>

                  <div
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-white/10
                      flex
                      items-center
                      justify-center
                      transition-transform
                      duration-300
                      group-hover:rotate-45
                    "
                  >
                    <HiOutlineArrowUpRight className="text-[20px]" />
                  </div>
                </button>

                <div className="text-white/35 text-sm leading-7 max-w-xs">
                  Strategy • Creative • Performance • Growth
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}