'use client'

export default function WhyUs() {
  const stats = [
    { n: "3.8×", l: "Average ROAS" },
    { n: "140+", l: "Brands Scaled" },
    { n: "$28M", l: "Ad Spend Managed" },
    { n: "94%", l: "Client Retention" },
  ];

  return (
    <section className="bg-[#0d0d0d] px-6 py-24 overflow-hidden lg:px-10 lg:py-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-2 gap-20 xl:gap-28 items-center">

        {/* Left */}
        <div>

          <span className="text-xs font-extrabold tracking-[0.3em] uppercase text-orange-500">
            Why Markaura
          </span>

          <h2 className="mt-6 text-white font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl max-w-xl">
            Strategy meets
            <br />

            <span className="text-orange-500">
              obsessive
            </span>

            <br />
            execution.
          </h2>

          <p className="mt-8 max-w-md text-base leading-8 text-white/45">
            We don't chase vanity metrics. Every decision is rooted
            in data, every creative choice is backed by strategy,
            and every campaign is engineered to compound over time.
          </p>

          {/* Optional line */}
          <div className="mt-10 w-24 h-[2px] bg-orange-500 rounded-full" />
        </div>

        {/* Right */}
        <div className="grid grid-cols-2 gap-4">

          {stats.map((s, i) => (
            <div
              key={i}
              className={`
                relative
                overflow-hidden
                rounded-3xl
                border
                p-8 lg:p-10
                min-h-[220px]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-orange-500/20
                ${
                  i % 2 === 0
                    ? "bg-orange-500/5 border-orange-500/10"
                    : "bg-white/[0.03] border-white/10"
                }
              `}
            >

              {/* Glow */}
              <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-orange-500/10 blur-3xl" />

              {/* Number */}
              <div className="relative z-10 text-5xl lg:text-6xl font-black leading-none text-orange-500">
                {s.n}
              </div>

              {/* Label */}
              <div className="relative z-10 mt-5 text-sm tracking-[0.15em] uppercase text-white/40 leading-6">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}