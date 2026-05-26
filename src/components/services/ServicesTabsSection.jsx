'use client'

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  HiOutlineMegaphone,
  HiOutlineCursorArrowRays,
  HiOutlineMagnifyingGlass,
  HiOutlineComputerDesktop,
  HiOutlinePhoto,
  HiOutlineShoppingBag,
  HiOutlineArrowUpRight,
  HiOutlineCheck,
} from "react-icons/hi2";

export default function ServicesTabsSection() {
  const [active, setActive] = useState(0);

  const services = [
    {
      title: "Social Media Marketing",
      icon: <HiOutlineMegaphone />,
      desc:
        "Transform your social platforms into engagement powerhouses through strategy-led content, community building, and conversion-focused campaigns.",

      details:
        "We help brands create a memorable social presence across Instagram, Facebook, and LinkedIn through audience-focused storytelling, platform-native content systems, and performance-backed creative execution.",

      points: [
        "Instagram Growth Strategy",
        "Facebook Content Systems",
        "LinkedIn Branding",
        "Community Engagement",
        "Content Calendars",
        "Short-form Creative",
      ],

      stat: "12M+ Organic Reach Generated",
    },

    {
      title: "Paid Advertising",
      icon: <HiOutlineCursorArrowRays />,
      desc:
        "Performance campaigns engineered to maximize ROI and accelerate customer acquisition.",

      details:
        "From Meta Ads to Google Search campaigns, we create hyper-targeted paid systems that speak directly to your ideal customers while minimizing wasted ad spend.",

      points: [
        "Meta Ads",
        "Google Ads",
        "LinkedIn Campaigns",
        "Retargeting Funnels",
        "Conversion Optimization",
        "Audience Segmentation",
      ],

      stat: "3.8× Average ROAS",
    },

    {
      title: "SEO & GMB Optimization",
      icon: <HiOutlineMagnifyingGlass />,
      desc:
        "SEO systems designed to dominate visibility and attract high-intent traffic.",

      details:
        "We optimize your digital presence through technical SEO, keyword strategy, and Google My Business optimization so your brand gets discovered where people are already searching.",

      points: [
        "Technical SEO",
        "Keyword Research",
        "On-page Optimization",
        "Local SEO",
        "Google My Business",
        "Search Visibility",
      ],

      stat: "Top Rankings Across Industries",
    },

    {
      title: "Website & UI/UX Design",
      icon: <HiOutlineComputerDesktop />,
      desc:
        "Conversion-focused digital experiences built for modern brands.",

      details:
        "Your website should do more than look good. We build fast, responsive, and strategically designed experiences that guide users toward trust and conversion.",

      points: [
        "Custom Website Design",
        "Landing Pages",
        "UI/UX Systems",
        "Mobile Responsive",
        "Conversion Optimization",
        "Modern Interactions",
      ],

      stat: "High-converting Digital Experiences",
    },

    {
      title: "Content & Graphic Design",
      icon: <HiOutlinePhoto />,
      desc:
        "Creative systems crafted to capture attention and elevate perception.",

      details:
        "From social creatives to campaign visuals, we create branded content systems designed to communicate value instantly and strengthen digital presence.",

      points: [
        "Social Media Creatives",
        "Campaign Visuals",
        "Brand Assets",
        "Visual Storytelling",
        "Motion Graphics",
        "Content Strategy",
      ],

      stat: "Creative Built For Attention",
    },

    {
      title: "eCommerce Solutions",
      icon: <HiOutlineShoppingBag />,
      desc:
        "End-to-end eCommerce systems designed for scalable online growth.",

      details:
        "We build conversion-focused online stores with optimized product pages, seamless checkout flows, and integrated growth systems that improve retention and revenue.",

      points: [
        "Store Development",
        "Product Optimization",
        "Checkout Experience",
        "eCommerce Strategy",
        "Growth Funnels",
        "Retention Systems",
      ],

      stat: "Built For Scalable Commerce",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-0 py-20">

        {/* Heading */}
        <div className="max-w-3xl">

          <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
            Core Expertise
          </span>

          <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl">
            Services engineered
            <br />

            for{" "}
            <span className="text-orange-500">
              scalable growth.
            </span>
          </h2>
        </div>

        {/* MAIN */}
        <div className="mt-16 border-t border-black/10">

          {/* MOBILE TABS */}
          <div className="lg:hidden overflow-x-auto border-b border-black/10 scrollbar-hide">

            <div className="flex min-w-max">

              {services.map((service, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`
                    relative
                    min-w-[170px]
                    px-5
                    py-5
                    border-r
                    border-black/10
                    text-left
                    transition-all
                    duration-300
                    ${
                      active === i
                        ? "bg-[#111]"
                        : "bg-transparent"
                    }
                  `}
                >

                  {/* Top Line */}
                  <div
                    className={`
                      absolute
                      top-0
                      left-0
                      h-[2px]
                      transition-all
                      duration-300
                      ${
                        active === i
                          ? "w-full bg-orange-500"
                          : "w-0"
                      }
                    `}
                  />

                  {/* Icon */}
                  <div
                    className={`
                      text-[24px]
                      transition-colors
                      duration-300
                      ${
                        active === i
                          ? "text-orange-500"
                          : "text-black/40"
                      }
                    `}
                  >
                    {service.icon}
                  </div>

                  {/* Title */}
                  <div
                    className={`
                      mt-4
                      text-[14px]
                      leading-5
                      font-semibold
                      transition-colors
                      duration-300
                      ${
                        active === i
                          ? "text-white"
                          : "text-black"
                      }
                    `}
                  >
                    {service.title}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* DESKTOP TABS */}
          <div
            className="
              hidden
              lg:grid
              lg:grid-cols-6
              border-b
              border-black/10
            "
          >

            {services.map((service, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`
                  group
                  relative
                  px-5
                  py-7
                  border-r
                  border-black/10
                  last:border-r-0
                  transition-all
                  duration-300
                  text-left
                  min-h-[180px]
                  ${
                    active === i
                      ? "bg-[#111]"
                      : "hover:bg-black/[0.02]"
                  }
                `}
              >

                {/* Active Line */}
                <div
                  className={`
                    absolute
                    top-0
                    left-0
                    h-[2px]
                    transition-all
                    duration-300
                    ${
                      active === i
                        ? "w-full bg-orange-500"
                        : "w-0"
                    }
                  `}
                />

                {/* Icon */}
                <div
                  className={`
                    text-[28px]
                    transition-colors
                    duration-300
                    ${
                      active === i
                        ? "text-orange-500"
                        : "text-black/40 group-hover:text-black"
                    }
                  `}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <div
                  className={`
                    mt-5
                    text-[15px]
                    leading-6
                    font-semibold
                    transition-colors
                    duration-300
                    ${
                      active === i
                        ? "text-white"
                        : "text-black"
                    }
                  `}
                >
                  {service.title}
                </div>
              </button>
            ))}
          </div>

          {/* CONTENT */}
          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="
                grid
                grid-cols-1
                xl:grid-cols-[1.1fr_0.9fr]
                border-b
                border-black/10
              "
            >

              {/* LEFT */}
              <div className="py-12 lg:py-16 xl:pr-16">

                {/* Top */}
                <div className="flex items-start justify-between gap-8">

                  <div>

                    <div className="text-[11px] uppercase tracking-[0.3em] text-orange-500 font-bold">
                      Service Focus
                    </div>

                    <h3 className="mt-5 text-black text-3xl md:text-4xl lg:text-6xl font-black leading-[0.95] max-w-3xl">
                      {services[active].title}
                    </h3>
                  </div>

                  <div
                    className="
                      hidden
                      lg:flex
                      w-14
                      h-14
                      rounded-full
                      border
                      border-black/10
                      items-center
                      justify-center
                      text-black/30
                      shrink-0
                    "
                  >
                    <HiOutlineArrowUpRight className="text-[22px]" />
                  </div>
                </div>

                {/* Description */}
                <p className="mt-8 max-w-3xl text-[15px] lg:text-base leading-8 text-black/55">
                  {services[active].desc}
                </p>

                {/* More Details */}
                <p className="mt-6 max-w-3xl text-[15px] leading-8 text-black/45">
                  {services[active].details}
                </p>

                {/* CTA */}
                <div className="mt-10">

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
                      Contact For {services[active].title}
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

                {/* Features */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">

                  {services[active].points.map((point, i) => (
                    <div
                      key={i}
                      className="
                        flex
                        items-center
                        gap-4
                        border-b
                        border-black/8
                        pb-4
                      "
                    >

                      <div
                        className="
                          w-7
                          h-7
                          rounded-full
                          bg-orange-500/10
                          flex
                          items-center
                          justify-center
                          text-orange-500
                          shrink-0
                        "
                      >
                        <HiOutlineCheck className="text-[14px]" />
                      </div>

                      <span className="text-black text-[15px] font-medium">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div
                className="
                  relative
                  overflow-hidden
                  border-t
                  xl:border-t-0
                  xl:border-l
                  border-black/10
                  bg-[#111]
                  min-h-[320px]
                "
              >

                {/* Glow */}
                <div className="absolute top-[-60px] right-[-60px] w-52 h-52 rounded-full bg-orange-500/20 blur-3xl" />

                {/* Grid */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:42px_42px]" />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-between h-full p-8 lg:p-10">

                  <div>

                    <div className="text-[11px] uppercase tracking-[0.3em] text-orange-500 font-bold">
                      Markaura Approach
                    </div>

                    <div className="mt-10 text-white/10 text-[60px] lg:text-[90px] font-black leading-none">
                      0{active + 1}
                    </div>

                    <h4 className="mt-5 text-white text-3xl lg:text-5xl font-black leading-[1]">
                      Strategic
                      <br />

                      digital growth.
                    </h4>

                    <p className="mt-8 max-w-md text-[15px] leading-8 text-white/45">
                      Every service is built around clarity,
                      positioning, execution, and measurable
                      business outcomes.
                    </p>
                  </div>

                  <div className="mt-12">

                    <div className="text-3xl lg:text-5xl font-black text-orange-500 leading-tight">
                      {services[active].stat}
                    </div>

                    <div className="mt-5 flex items-center gap-3">

                      <div className="w-12 h-[2px] rounded-full bg-orange-500" />

                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}