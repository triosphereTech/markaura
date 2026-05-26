'use client'

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  HiOutlinePlus,
  HiOutlineMinus,
} from "react-icons/hi2";

export default function FAQSection() {
  const [active, setActive] = useState(0);

  const faqs = [
    {
      q: "What types of businesses does Markaura work with?",
      a: "We work with modern brands across industries including real estate, fashion, healthcare, personal brands, eCommerce, hospitality, and service-based businesses looking to strengthen their digital presence and growth systems.",
    },

    {
      q: "Do you provide only marketing services or complete branding solutions?",
      a: "Markaura combines branding, creative direction, performance marketing, websites, SEO, and digital strategy into one connected ecosystem designed for long-term scalable growth.",
    },

    {
      q: "How long does it take to start a project?",
      a: "Most projects begin within a few days after the discovery call and strategy discussion. Timelines depend on the scope, requirements, and deliverables involved.",
    },

    {
      q: "Do you offer custom marketing strategies?",
      a: "Yes. Every strategy is tailored specifically for the brand, audience, industry, and business goals instead of using generic campaign structures.",
    },

    {
      q: "Can Markaura handle both creative and paid advertising?",
      a: "Absolutely. We combine high-performing creatives with data-driven advertising systems to ensure both aesthetics and performance work together seamlessly.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-20">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">

          {/* LEFT */}
          <div className="lg:sticky lg:top-28">

            <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
              Frequently Asked Questions
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
              Everything you
              <br />

              might{" "}
              <span className="text-orange-500">
                want to know.
              </span>
            </h2>

            <p className="mt-8 max-w-md text-[15px] leading-8 text-black/50">
              Here are answers to the most common questions
              about working with Markaura, our process,
              timelines, and services.
            </p>
          </div>

          {/* RIGHT */}
          <div className="border-t border-black/10">

            {faqs.map((item, i) => {
              const isOpen = active === i;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.05,
                  }}
                  viewport={{ once: true }}
                  className="
                    border-b
                    border-black/10
                  "
                >

                  {/* Question */}
                  <button
                    onClick={() =>
                      setActive(isOpen ? null : i)
                    }
                    className="
                      group
                      w-full
                      flex
                      items-start
                      justify-between
                      gap-6
                      py-7
                      text-left
                    "
                  >

                    <div>

                      <div className="text-[11px] font-bold tracking-[0.28em] uppercase text-black/25">
                        0{i + 1}
                      </div>

                      <h3
                        className="
                          mt-4
                          text-black
                          text-xl
                          lg:text-2xl
                          font-black
                          leading-[1.3]
                          transition-colors
                          duration-300
                          group-hover:text-orange-500
                        "
                      >
                        {item.q}
                      </h3>
                    </div>

                    {/* Icon */}
                    <div
                      className={`
                        shrink-0
                        w-11
                        h-11
                        rounded-full
                        border
                        flex
                        items-center
                        justify-center
                        transition-all
                        duration-300
                        ${
                          isOpen
                            ? "bg-orange-500 border-orange-500 text-white"
                            : "border-black/10 text-black/40"
                        }
                      `}
                    >
                      {isOpen ? (
                        <HiOutlineMinus className="text-[18px]" />
                      ) : (
                        <HiOutlinePlus className="text-[18px]" />
                      )}
                    </div>
                  </button>

                  {/* Answer */}
                  <AnimatePresence initial={false}>

                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.35,
                        }}
                        className="overflow-hidden"
                      >

                        <div className="pb-8 pr-2 lg:pr-14">

                          <p className="max-w-3xl text-[15px] lg:text-base leading-8 text-black/50">
                            {item.a}
                          </p>

                          {/* Bottom Accent */}
                          <div className="mt-7 flex items-center gap-3">

                            <div className="w-10 h-[2px] rounded-full bg-orange-500" />

                            <div className="w-2 h-2 rounded-full bg-orange-500" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}