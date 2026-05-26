'use client'

import { useState } from "react";

export default function OurProcess() {
  const [active, setActive] = useState(0);

  const steps = [
    {
      n: "01",
      title: "Discover",
      desc: "We deeply analyze your brand, audience, positioning, and competitors before making a single move.",
    },
    {
      n: "02",
      title: "Strategize",
      desc: "A tailored performance roadmap engineered around measurable business objectives.",
    },
    {
      n: "03",
      title: "Create",
      desc: "Scroll-stopping creative systems designed to capture attention and drive action.",
    },
    {
      n: "04",
      title: "Launch",
      desc: "Precision campaign deployment across every high-performing acquisition channel.",
    },
    {
      n: "05",
      title: "Scale",
      desc: "Continuous optimization, iteration, and scaling based on real-time performance data.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed] px-6 py-24 lg:px-10 lg:py-32">

      {/* Background Glow */}
      <div className="absolute top-[-200px] right-[-120px] w-[500px] h-[500px] rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-24">

          <div>
            <span className="text-xs font-extrabold tracking-[0.3em] uppercase text-orange-500">
              Our Process
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.92] text-4xl md:text-5xl lg:text-6xl max-w-3xl">
              The system behind
              <br />

              scalable{" "}
              <span className="text-orange-500">
                growth.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-black/50">
            A refined end-to-end process engineered to transform
            ambitious brands into category leaders.
          </p>
        </div>

        {/* Process Layout */}
        <div className="flex flex-col gap-6">

          {steps.map((step, i) => (
            <div
              key={i}
              onMouseEnter={() => setActive(i)}
              className={`
                group
                relative
                overflow-hidden
                rounded-[32px]
                border
                transition-all
                duration-500
                cursor-pointer
                ${
                  active === i
                    ? "bg-[#111] border-orange-500/20"
                    : "bg-white border-black/5"
                }
              `}
            >

              {/* Hover Glow */}
              <div
                className={`
                  absolute
                  top-0
                  right-0
                  w-64
                  h-64
                  rounded-full
                  blur-3xl
                  transition-opacity
                  duration-500
                  ${
                    active === i
                      ? "opacity-100 bg-orange-500/20"
                      : "opacity-0"
                  }
                `}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[180px_1fr_120px] items-center gap-10 px-8 py-10 lg:px-12 lg:py-12">

                {/* Number */}
                <div className="flex items-center gap-5">

                  <div
                    className={`
                      flex
                      items-center
                      justify-center
                      w-20
                      h-20
                      rounded-full
                      text-xl
                      font-black
                      transition-all
                      duration-300
                      ${
                        active === i
                          ? "bg-orange-500 text-white shadow-[0_0_40px_rgba(249,115,22,0.35)]"
                          : "bg-black text-white"
                      }
                    `}
                  >
                    {step.n}
                  </div>

                  {/* Vertical Line */}
                  <div
                    className={`
                      hidden
                      lg:block
                      h-px
                      w-10
                      transition-colors
                      duration-300
                      ${
                        active === i
                          ? "bg-orange-500"
                          : "bg-black/10"
                      }
                    `}
                  />
                </div>

                {/* Content */}
                <div>

                  <h3
                    className={`
                      text-3xl
                      lg:text-4xl
                      font-black
                      leading-tight
                      transition-colors
                      duration-300
                      ${
                        active === i
                          ? "text-white"
                          : "text-black"
                      }
                    `}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`
                      mt-5
                      max-w-2xl
                      text-[15px]
                      lg:text-base
                      leading-8
                      transition-colors
                      duration-300
                      ${
                        active === i
                          ? "text-white/55"
                          : "text-black/50"
                      }
                    `}
                  >
                    {step.desc}
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden lg:flex justify-end">

                  <div
                    className={`
                      flex
                      items-center
                      justify-center
                      w-16
                      h-16
                      rounded-full
                      border
                      text-2xl
                      transition-all
                      duration-300
                      ${
                        active === i
                          ? "border-orange-500 bg-orange-500 text-white rotate-45"
                          : "border-black/10 text-black/30"
                      }
                    `}
                  >
                    ↗
                  </div>
                </div>
              </div>

              {/* Bottom Progress Line */}
              <div
                className={`
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  transition-all
                  duration-500
                  ${
                    active === i
                      ? "w-full bg-orange-500"
                      : "w-0"
                  }
                `}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}