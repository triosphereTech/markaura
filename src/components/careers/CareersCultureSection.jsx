'use client'

import Image from "next/image";
import { motion } from "framer-motion";

import {
  HiOutlineArrowUpRight,
  HiOutlineSparkles,
} from "react-icons/hi2";

export default function CareersCultureSection() {
  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-20">

        <div className="grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-center">

          {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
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
                rounded-[34px]
                aspect-[0.9]
                bg-[#111]
              "
            >

              <image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
                alt="MarkAura Team"
                fill
                className="object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Floating Card */}
              <div
                className="
                  absolute
                  left-5
                  right-5
                  bottom-5
                  rounded-[28px]
                  border
                  border-white/10
                  bg-black/55
                  backdrop-blur-xl
                  p-5 lg:p-6
                "
              >

                <div className="flex items-start justify-between gap-6">

                  <div>

                    <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-orange-500">
                      MarkAura Culture
                    </div>

                    <h3 className="mt-4 text-white text-2xl lg:text-3xl font-black leading-[1]">
                      Creativity
                      <br />

                      meets ambition.
                    </h3>
                  </div>

                  <div
                    className="
                      w-11
                      h-11
                      rounded-full
                      bg-orange-500
                      flex
                      items-center
                      justify-center
                      text-white
                      shrink-0
                    "
                  >
                    <HiOutlineSparkles className="text-[20px]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CONTENT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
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
                Why Join MarkAura
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-8 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
              Create.
              <br />

              Collaborate.
              <br />

              <span className="text-orange-500">
                Leave a legacy.
              </span>
            </h2>

            {/* Description */}
            <div className="mt-10 space-y-6">

              <p className="text-[15px] lg:text-base leading-8 text-black/60">
                At MarkAura, we don’t just hire employees —
                we welcome visionaries, innovators,
                and dreamers who want to shape the future
                of digital experiences.
              </p>

              <p className="text-[15px] lg:text-base leading-8 text-black/50">
                Here, creativity isn’t a department,
                it’s our culture. We believe the best work
                happens when talented people collaborate,
                experiment fearlessly, and push ideas beyond
                conventional boundaries.
              </p>
            </div>

            {/* Bottom Features */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div
                className="
                  rounded-[24px]
                  border
                  border-black/8
                  bg-white
                  p-5
                "
              >

                <div className="text-orange-500 text-3xl font-black">
                  Creative
                </div>

                <p className="mt-3 text-[14px] leading-7 text-black/50">
                  Work on modern brands,
                  campaigns, and digital experiences.
                </p>
              </div>

              <div
                className="
                  rounded-[24px]
                  border
                  border-black/8
                  bg-white
                  p-5
                "
              >

                <div className="text-orange-500 text-3xl font-black">
                  Growth
                </div>

                <p className="mt-3 text-[14px] leading-7 text-black/50">
                  Learn, evolve, and grow with a fast-moving creative team.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12">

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
                  Explore Opportunities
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}