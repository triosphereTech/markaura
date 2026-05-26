'use client'

import { motion } from "framer-motion";
import {
  HiOutlineArrowLongRight,
  HiOutlinePlay,
} from "react-icons/hi2";

export default function StudioSection() {
  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        {/* Top */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

          <div className="max-w-3xl">

            <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
              Inside Markaura
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
              Built like a
              <br />

              creative{" "}
              <span className="text-orange-500">
                growth studio.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-8 text-black/50">
            We operate at the intersection of strategy,
            storytelling, design, and performance —
            creating systems that help brands scale with clarity.
          </p>
        </div>

        {/* Main Layout */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch">

          {/* LEFT VISUAL */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="
              relative
              overflow-hidden
              rounded-[36px]
              min-h-[520px]
              bg-[#111]
              border
              border-white/10
            "
          >

            {/* Glow */}
            <div className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full bg-orange-500/20 blur-3xl" />

            {/* Grid Texture */}
            <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-between h-full p-8 lg:p-10">

              {/* Top */}
              <div className="flex items-center justify-between">

                <div className="text-[11px] tracking-[0.35em] font-bold uppercase text-orange-500">
                  Markaura Studio
                </div>

                <button
                  className="
                    w-14
                    h-14
                    rounded-full
                    bg-white/10
                    border
                    border-white/10
                    text-white
                    flex
                    items-center
                    justify-center
                    text-[22px]
                    backdrop-blur-xl
                    hover:bg-orange-500
                    hover:border-orange-500
                    transition-all
                    duration-300
                  "
                >
                  <HiOutlinePlay />
                </button>
              </div>

              {/* Middle */}
              <div>

                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-xl">

  <div className="w-2 h-2 rounded-full bg-orange-500" />

  <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/50">
    Creative Growth Studio
  </span>
</div>

                <h3 className="mt-6 text-white text-3xl lg:text-5xl font-black leading-[1] max-w-xl">
                  Strategy,
                  <br />

                  creativity,
                  <br />

                  and execution
                  <br />

                  under one roof.
                </h3>
              </div>

              {/* Bottom */}
              <div className="flex items-end justify-between gap-8">

                <p className="max-w-md text-[15px] leading-8 text-white/45">
                  Our workflow combines performance marketing,
                  content systems, creative direction,
                  and conversion strategy into one seamless process.
                </p>

                <div className="hidden lg:flex items-center gap-3 text-white">

                  <span className="text-sm uppercase tracking-[0.2em] text-white/40">
                    Explore
                  </span>

                  <HiOutlineArrowLongRight className="text-[24px]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT STACK */}
          <div className="flex flex-col gap-6">

            {/* Top Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.08,
              }}
              viewport={{ once: true }}
              className="
                relative
                overflow-hidden
                rounded-[32px]
                bg-white
                border
                border-black/5
                p-8
                lg:p-9
                flex-1
              "
            >

              <div className="absolute top-[-40px] right-[-40px] w-32 h-32 rounded-full bg-orange-500/10 blur-3xl" />

              <div className="relative z-10">

                <div className="text-[11px] font-bold tracking-[0.3em] uppercase text-orange-500">
                  Process
                </div>

                <h3 className="mt-8 text-black text-3xl lg:text-4xl font-black leading-[1.05]">
                  Every detail
                  <br />

                  has intention.
                </h3>

                <p className="mt-6 text-[15px] leading-8 text-black/50">
                  From positioning to creative execution,
                  every touchpoint is designed to strengthen
                  perception and drive growth.
                </p>
              </div>
            </motion.div>

            {/* Bottom Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.16,
              }}
              viewport={{ once: true }}
              className="
                relative
                overflow-hidden
                rounded-[32px]
                bg-orange-500
                p-8
                lg:p-9
                min-h-[220px]
              "
            >

              <div className="absolute bottom-[-50px] right-[-50px] w-40 h-40 rounded-full bg-white/10 blur-3xl" />

              <div className="relative z-10 h-full flex flex-col justify-between">

                <div className="text-[11px] font-bold tracking-[0.3em] uppercase text-white/70">
                  Philosophy
                </div>

                <div>

                  <h3 className="text-white text-3xl lg:text-4xl font-black leading-[1.05] max-w-md">
                    Visibility fades.
                    <br />

                    Brand aura lasts.
                  </h3>

                  <div className="mt-8 flex items-center gap-3">

                    <div className="w-10 h-[2px] rounded-full bg-white" />

                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}