'use client'

import {
  HiOutlineChartBar,
  HiOutlineSparkles,
  HiOutlineCog6Tooth,
  HiOutlineArrowUpRight,
} from "react-icons/hi2";

export default function AgencyPhilosophy() {
  const pillars = [
    {
      number: "01",
      title: "Performance First",
      desc: "Every campaign is engineered around measurable business growth, not vanity metrics.",
      icon: <HiOutlineChartBar />,
      iconBg: "bg-orange-500/10",
      iconColor: "text-orange-500",
    },
    {
      number: "02",
      title: "Creative Precision",
      desc: "We blend strategy, storytelling, and design to create memorable brand experiences.",
      icon: <HiOutlineSparkles />,
      iconBg: "bg-[#111]",
      iconColor: "text-white",
    },
    {
      number: "03",
      title: "Systems Thinking",
      desc: "From acquisition to retention, we build scalable digital ecosystems that compound over time.",
      icon: <HiOutlineCog6Tooth />,
      iconBg: "bg-orange-500",
      iconColor: "text-white",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed] py-24 lg:py-32">

      {/* Glow */}
      <div className="absolute top-0 right-[-120px] w-[320px] h-[320px] rounded-full bg-orange-500/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-24 items-start">

          {/* LEFT */}
          <div>

            <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
              Our Philosophy
            </span>

            <h2 className="mt-6 text-black font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl max-w-xl">
              Built for brands
              <br />

              that want more
              <br />

              than{" "}
              <span className="text-orange-500">
                visibility.
              </span>
            </h2>
          </div>

          {/* RIGHT */}
          <div>

            <p className="text-black/55 text-[15px] lg:text-base leading-8 max-w-2xl">
              Markaura exists to help ambitious brands scale with clarity,
              positioning, and performance. We believe modern growth is not
              about louder marketing — it’s about building a strong digital
              presence backed by strategy, psychology, and execution.
            </p>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap gap-10">

              <div>

                <div className="text-4xl lg:text-5xl font-black text-orange-500">
                  140+
                </div>

                <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-black/35">
                  Brands Scaled
                </div>
              </div>

              <div>

                <div className="text-4xl lg:text-5xl font-black text-orange-500">
                  $28M
                </div>

                <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-black/35">
                  Ad Spend Managed
                </div>
              </div>

              <div>

                <div className="text-4xl lg:text-5xl font-black text-orange-500">
                  94%
                </div>

                <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-black/35">
                  Retention Rate
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARDS */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-5">

          {pillars.map((item, i) => (
            <div
              key={i}
              className="
                group
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-black/5
                bg-white/70
                backdrop-blur-xl
                p-8
                lg:p-9
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-orange-500/20
                hover:bg-white
              "
            >

              {/* Glow */}
              <div className="absolute top-[-50px] right-[-50px] w-32 h-32 rounded-full bg-orange-500/10 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Top */}
              <div className="relative z-10 flex items-start justify-between">

                {/* Number */}
                <div className="text-[13px] font-black tracking-[0.25em] text-orange-500">
                  {item.number}
                </div>

                {/* Arrow */}
                <div
                  className="
                    w-11
                    h-11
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

              {/* Icon */}
              <div
                className={`
                  relative
                  z-10
                  mt-10
                  w-16
                  h-16
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  ${item.iconBg}
                `}
              >
                <div className={`${item.iconColor} text-[30px]`}>
                  {item.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="relative z-10 mt-8 text-2xl lg:text-[28px] font-black leading-[1.15] text-black">
                {item.title}
              </h3>

              {/* Description */}
              <p className="relative z-10 mt-5 text-[15px] leading-8 text-black/50">
                {item.desc}
              </p>

              {/* Bottom Accent */}
              <div className="relative z-10 mt-10 flex items-center gap-3">

                <div className="w-12 h-[2px] rounded-full bg-orange-500" />

                <div className="w-2 h-2 rounded-full bg-orange-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}