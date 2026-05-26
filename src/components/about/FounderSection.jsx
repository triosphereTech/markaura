'use client'

import Image from "next/image";
import { motion } from "framer-motion";
import {
  HiOutlineArrowUpRight,
  HiOutlineStar,
} from "react-icons/hi2";

export default function FounderSection() {
  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        {/* Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >

            {/* Main Image */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[36px]
                aspect-[0.88]
                bg-[#111]
              "
            >

              {/* Replace this image */}
              <image
                src={"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1600&auto=format&fit=crop"}
                alt="Founder"
                fill
                className="object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Floating Label */}
              <div
                className="
                  absolute
                  left-6
                  bottom-6
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/40
                  backdrop-blur-xl
                  px-5
                  py-4
                "
              >

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white">
                    <HiOutlineStar className="text-[18px]" />
                  </div>

                  <div>

                    <div className="text-white text-sm font-semibold">
                      Markaura Vision
                    </div>

                    <div className="text-white/45 text-xs">
                      Creativity × Performance
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Small Floating Card */}
            <div
              className="
                hidden
                lg:block
                absolute
                -right-8
                top-10
                rounded-[28px]
                border
                border-black/5
                bg-white
                px-7
                py-6
                shadow-xl
                shadow-black/[0.05]
              "
            >

              <div className="text-4xl font-black text-orange-500">
                94%
              </div>

              <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-black/35">
                Client Retention
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
            }}
            viewport={{ once: true }}
          >

            {/* Label */}
            <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2">

              <div className="w-2 h-2 rounded-full bg-orange-500" />

              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-black/45">
                Founder Perspective
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-8 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl max-w-2xl">
              Brands don’t
              <br />

              grow because
              <br />

              they post more.
            </h2>

            {/* Quote */}
            <div className="mt-10 pl-6 border-l-2 border-orange-500">

              <p className="text-black/75 text-[18px] lg:text-[22px] leading-[1.8] max-w-2xl">
                They grow because they understand positioning,
                perception, psychology, and how attention works
                in the modern digital world.
              </p>
            </div>

            {/* Paragraph */}
            <p className="mt-10 text-[15px] leading-8 text-black/50 max-w-2xl">
              Markaura was built to bridge the gap between aesthetics
              and performance — combining strategy, storytelling,
              design, and execution into one unified growth system.
            </p>

            {/* Bottom */}
            <div className="mt-12 flex flex-wrap items-center gap-8">

              {/* CTA */}
              <button
                className="
                  group
                  inline-flex
                  items-center
                  gap-4
                  bg-black
                  hover:bg-orange-500
                  text-white
                  px-6
                  py-4
                  rounded-full
                  transition-all
                  duration-300
                "
              >

                <span className="text-sm font-semibold">
                  Meet The Team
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
                    group-hover:rotate-45
                  "
                >
                  <HiOutlineArrowUpRight className="text-[18px]" />
                </div>
              </button>

              {/* Small Meta */}
              <div>

                <div className="text-black text-sm font-semibold">
                  Strategy-led execution
                </div>

                <div className="mt-1 text-black/40 text-[13px]">
                  Built for modern ambitious brands
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}