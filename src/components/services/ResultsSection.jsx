'use client'

import { motion } from "framer-motion";
import {
  HiOutlineArrowUpRight,
  HiOutlineStar,
} from "react-icons/hi2";

export default function ResultsSection() {
  const results = [
    {
      number: "280%",
      label: "Increase In Leads",
      company: "Luxury Real Estate Brand",
    },

    {
      number: "5.2×",
      label: "Return On Ad Spend",
      company: "Fashion eCommerce Store",
    },

    {
      number: "12M+",
      label: "Organic Reach Generated",
      company: "Personal Brand Campaign",
    },

    {
      number: "94%",
      label: "Client Retention Rate",
      company: "Long-term Partnerships",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-0 py-20">

        {/* TOP */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

          <div className="max-w-3xl">

            <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
              Proven Results
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
              Performance backed
              <br />

              by{" "}
              <span className="text-orange-500">
                real growth.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-8 text-black/50">
            We focus on measurable business impact —
            not vanity metrics. Every campaign is built
            to generate momentum that compounds over time.
          </p>
        </div>

        {/* MAIN RESULTS */}
        <div className="mt-20 border-t border-black/10">

          {results.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 35 }}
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
                lg:grid-cols-[180px_1fr_220px]
                gap-8
                items-center
                py-10
                border-b
                border-black/10
              "
            >

              {/* Left Number */}
              <div className="text-orange-500 text-5xl lg:text-6xl font-black leading-none">
                {item.number}
              </div>

              {/* Middle */}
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
                  {item.label}
                </h3>

                <p className="mt-4 text-[15px] leading-7 text-black/45">
                  {item.company}
                </p>
              </div>

              {/* Right */}
              <div className="flex items-center justify-between lg:justify-end gap-5">

                <div className="flex items-center gap-2">

                  <HiOutlineStar className="text-orange-500 text-[18px]" />
                  <HiOutlineStar className="text-orange-500 text-[18px]" />
                  <HiOutlineStar className="text-orange-500 text-[18px]" />
                  <HiOutlineStar className="text-orange-500 text-[18px]" />
                  <HiOutlineStar className="text-orange-500 text-[18px]" />
                </div>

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

        {/* Bottom Statement */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-center">

          <div>

            <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2">

              <div className="w-2 h-2 rounded-full bg-orange-500" />

              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-black/45">
                Long-Term Partnerships
              </span>
            </div>

            <p className="mt-7 max-w-3xl text-black/70 text-xl lg:text-3xl leading-[1.6] font-medium">
              We don't chase short-term spikes.
              <br />

              We build digital systems that create{" "}
              <span className="text-orange-500 font-bold">
                sustainable business growth.
              </span>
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
              Start Your Growth Journey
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
    </section>
  );
}