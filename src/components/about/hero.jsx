'use client'

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#080808] pt-32 pb-20 lg:pt-40 lg:pb-24">

      {/* Soft Glow */}
      <div className="absolute top-[-120px] left-[-100px] w-[280px] h-[280px] rounded-full bg-orange-500/15 blur-3xl" />

      <div className="absolute bottom-[-160px] right-[-120px] w-[340px] h-[340px] rounded-full bg-orange-500/10 blur-3xl" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:14px_14px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Label */}
        <div className="mb-8">

          <span className="text-[11px] font-extrabold tracking-[0.35em] uppercase text-orange-500">
            About Markaura
          </span>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-14 items-center">

          {/* LEFT */}
          <div>

            {/* Heading */}
            <h1 className="max-w-4xl text-white font-black leading-[0.95] text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              We build brands
              <br />

              that create
              <span className="text-orange-500">
                {" "}digital aura.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-[15px] lg:text-base leading-8 text-white/45">
              Markaura is a modern growth-focused agency helping
              brands scale through strategy, storytelling,
              performance marketing, and conversion-driven creative systems.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <button
                className="
                  bg-orange-500
                  hover:bg-orange-400
                  text-white
                  text-sm
                  font-semibold
                  px-6
                  py-3.5
                  rounded-full
                  transition-all
                  duration-300
                  shadow-lg
                  shadow-orange-500/20
                "
              >
                Book a Strategy Call
              </button>

              <button
                className="
                  border
                  border-white/10
                  bg-white/[0.04]
                  hover:bg-white/[0.07]
                  text-white
                  text-sm
                  font-medium
                  px-6
                  py-3.5
                  rounded-full
                  transition-all
                  duration-300
                "
              >
                View Our Work
              </button>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">

            <div
              className="
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                p-7
                lg:p-8
              "
            >

              {/* Glow */}
              <div className="absolute top-[-40px] right-[-40px] w-36 h-36 rounded-full bg-orange-500/15 blur-3xl" />

              {/* Quote */}
              <div className="relative z-10">

                <div className="text-orange-500 text-4xl leading-none">
                  “
                </div>

                <p className="mt-4 text-white text-[20px] lg:text-[24px] leading-[1.6] font-semibold">
                  Strategy without execution is noise.
                </p>

                <p className="mt-3 text-white/45 text-[15px] leading-8">
                  We combine creativity, data, psychology,
                  and performance to create scalable growth systems.
                </p>
              </div>

              {/* Divider */}
              <div className="relative z-10 mt-8 pt-8 border-t border-white/10">

                {/* Stats */}
                <div className="grid grid-cols-2 gap-6">

                  <div>

                    <div className="text-3xl lg:text-4xl font-black text-orange-500">
                      140+
                    </div>

                    <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/35">
                      Brands Scaled
                    </div>
                  </div>

                  <div>

                    <div className="text-3xl lg:text-4xl font-black text-orange-500">
                      3.8×
                    </div>

                    <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/35">
                      Avg. ROAS
                    </div>
                  </div>

                  <div>

                    <div className="text-3xl lg:text-4xl font-black text-orange-500">
                      $28M
                    </div>

                    <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/35">
                      Ad Spend
                    </div>
                  </div>

                  <div>

                    <div className="text-3xl lg:text-4xl font-black text-orange-500">
                      94%
                    </div>

                    <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/35">
                      Retention
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Mini Badge */}
            <div
              className="
                hidden lg:flex
                absolute
                -bottom-5
                -left-5
                items-center
                gap-4
                rounded-2xl
                border
                border-white/10
                bg-black/70
                backdrop-blur-xl
                px-5
                py-4
              "
            >

              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white text-lg">
                ↗
              </div>

              <div>

                <div className="text-white text-sm font-semibold">
                  Growth Focused
                </div>

                <div className="text-white/35 text-xs">
                  Strategy + Performance
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}