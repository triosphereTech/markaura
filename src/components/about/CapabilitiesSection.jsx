'use client'

import { motion } from "framer-motion";
import {
  HiOutlineArrowUpRight,
  HiOutlineChartBar,
  HiOutlineSparkles,
  HiOutlineMegaphone,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";

export default function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Performance Marketing",
      desc: "Paid systems engineered for scalable acquisition and measurable business growth.",
      icon: <HiOutlineChartBar />,
    },
    {
      title: "Brand Positioning",
      desc: "Strategic messaging and perception systems that make brands unforgettable.",
      icon: <HiOutlineSparkles />,
    },
    {
      title: "Creative Direction",
      desc: "Story-driven creative designed for attention, retention, and conversion.",
      icon: <HiOutlineMegaphone />,
    },
    {
      title: "Digital Ecosystems",
      desc: "Websites, funnels, and digital journeys optimized for long-term authority.",
      icon: <HiOutlineGlobeAlt />,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        {/* Header */}
        <div className="max-w-3xl">

          <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
            Capabilities
          </span>

          <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
            What we help
            <br />

            brands{" "}
            <span className="text-orange-500">
              become.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-[15px] leading-8 text-black/50">
            We combine strategy, creativity, storytelling,
            and performance to build brands that create
            long-term digital authority.
          </p>
        </div>

        {/* Editorial Layout */}
        <div className="mt-24 flex flex-col">

          {capabilities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
              }}
              viewport={{ once: true }}
              className="
                group
                relative
                border-t
                border-black/8
              "
            >

              <div
                className="
                  grid
                  grid-cols-1
                  lg:grid-cols-[120px_120px_1fr_80px]
                  gap-8
                  items-start
                  py-10
                  lg:py-14
                  transition-all
                  duration-300
                "
              >

                {/* Number */}
                <div className="text-[11px] font-bold tracking-[0.3em] text-black/25">
                  0{i + 1}
                </div>

                {/* Icon */}
                <div
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-white
                    border
                    border-black/5
                    flex
                    items-center
                    justify-center
                    text-orange-500
                    text-[30px]
                    transition-all
                    duration-300
                    group-hover:bg-orange-500
                    group-hover:text-white
                    group-hover:border-orange-500
                  "
                >
                  {item.icon}
                </div>

                {/* Content */}
                <div>

                  <h3
                    className="
                      text-3xl
                      lg:text-5xl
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

                  <p className="mt-6 max-w-2xl text-[15px] lg:text-base leading-8 text-black/50">
                    {item.desc}
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden lg:flex justify-end">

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
              </div>

              {/* Hover Line */}
              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  h-px
                  w-0
                  bg-orange-500
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}