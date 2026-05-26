'use client'

import { motion } from "framer-motion";

import {
  HiOutlineArrowUpRight,
  HiOutlineBriefcase,
  HiOutlineClock,
} from "react-icons/hi2";

export default function CareersOpeningsSection() {
  const openings = [
    {
      role: "Content Writer",
      type: "Full Time",
      dept: "Creative Department",
    },

    {
      role: "Social Media Manager",
      type: "Full Time",
      dept: "Marketing Department",
    },

    {
      role: "Social Media Management Intern",
      type: "Internship",
      dept: "Marketing Department",
    },

    {
      role: "Graphics Design & Video Editing",
      type: "Full Time",
      dept: "Creative Department",
    },

    {
      role: "Graphics Design & Video Editing Intern",
      type: "Internship",
      dept: "Creative Department",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-20">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-14 items-end">

          {/* Left */}
          <div>

            <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
              Careers
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
              Current
              <br />

              <span className="text-orange-500">
                opportunities.
              </span>
            </h2>
          </div>

          {/* Right */}
          <p className="max-w-2xl text-[15px] lg:text-base leading-8 text-black/50">
            We’re always looking for creative thinkers,
            ambitious problem-solvers, and talented individuals
            ready to build exceptional digital experiences.
          </p>
        </div>

        {/* OPENINGS */}
        <div className="mt-20 border-t border-black/10">

          {openings.map((job, i) => (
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
                lg:grid-cols-[1fr_auto]
                gap-8
                py-8
                border-b
                border-black/10
              "
            >

              {/* LEFT */}
              <div className="flex items-start gap-5">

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
                    shrink-0
                    transition-all
                    duration-300
                    group-hover:bg-orange-500
                    group-hover:border-orange-500
                    group-hover:text-white
                  "
                >
                  <HiOutlineBriefcase />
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
                    {job.role}
                  </h3>

                  {/* Meta */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">

                    <div
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-black/10
                        bg-white
                        px-4
                        py-2
                      "
                    >

                      <HiOutlineClock className="text-orange-500 text-[16px]" />

                      <span className="text-[13px] font-medium text-black/65">
                        {job.type}
                      </span>
                    </div>

                    <div
                      className="
                        rounded-full
                        border
                        border-black/10
                        bg-[#f8f6f2]
                        px-4
                        py-2
                        text-[13px]
                        font-medium
                        text-black/55
                      "
                    >
                      {job.dept}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex items-center">

                <button
                  className="
                    group/button
                    inline-flex
                    items-center
                    gap-4
                    rounded-full
                    border
                    border-black/10
                    bg-white
                    hover:bg-orange-500
                    hover:border-orange-500
                    px-5
                    py-3
                    transition-all
                    duration-300
                  "
                >

                  <span
                    className="
                      text-[14px]
                      font-semibold
                      text-black
                      transition-colors
                      duration-300
                      group-hover/button:text-white
                    "
                  >
                    Apply Now
                  </span>

                  <div
                    className="
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-full
                      bg-black
                      text-white
                      transition-all
                      duration-300
                      group-hover/button:bg-white/10
                      group-hover/button:rotate-45
                    "
                  >
                    <HiOutlineArrowUpRight className="text-[18px]" />
                  </div>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16">

          <div
            className="
              rounded-[30px]
              border
              border-black/8
              bg-white
              p-7 lg:p-10
            "
          >

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">

              <div>

                <div className="text-[11px] font-bold tracking-[0.28em] uppercase text-orange-500">
                  Don’t See Your Role?
                </div>

                <h3 className="mt-5 text-black text-3xl lg:text-5xl font-black leading-[0.95]">
                  We’re always open
                  <br />

                  to exceptional talent.
                </h3>

                <p className="mt-6 max-w-2xl text-[15px] leading-8 text-black/50">
                  If you believe you’d be a great fit for MarkAura,
                  send us your portfolio and introduce yourself.
                </p>
              </div>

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
                  w-fit
                "
              >

                <span className="text-sm font-semibold">
                  Send Your Portfolio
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
          </div>
        </div>
      </div>
    </section>
  );
}