'use client'

import { useState, useEffect, useRef } from "react";

const ORANGE = "#ff7a00";

// ─── PARTICLES ───────────────────────────────────────────────────────────────
function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.75,
      r: Math.random() * 1.2 + 0.2,
      a: Math.random(),
      speed: Math.random() * 0.004 + 0.001,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((s) => {
        s.phase += s.speed;

        const alpha =
          s.a * (0.4 + 0.6 * Math.abs(Math.sin(s.phase)));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

// ─── PLANET ARC ──────────────────────────────────────────────────────────────
function PlanetArc() {
  const [glow, setGlow] = useState(0);

  useEffect(() => {
    let frame;
    let start;

    const animate = (ts) => {
      if (!start) start = ts;

      setGlow(Math.sin((ts - start) / 2200) * 0.5 + 0.5);

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  const blur1 = 60 + glow * 30;
  const blur2 = 90 + glow * 40;
  const opacity = 0.7 + glow * 0.3;

  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] max-w-[1400px] aspect-[2/1] pointer-events-none overflow-visible">

      {/* Outer atmospheric glow */}
      <div
        className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-[80%] h-[60%] rounded-t-full"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, rgba(255,100,0,${
            0.15 * opacity
          }), transparent 70%)`,
          filter: `blur(${blur2}px)`,
        }}
      />

      {/* Main arc surface */}
      <div
        className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[100%] h-[60%] rounded-t-full overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 50% 90%, #b84400 0%, #7a2a00 30%, #3d1500 60%, #1a0800 100%)",
        }}
      >

        {/* Surface highlight */}
        <div
          className="absolute top-0 left-[10%] right-[10%] h-[3px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #ff9a3c, #fff9e6, #ff9a3c, transparent)",
            filter: `blur(${2 + glow}px)`,
            opacity: 0.9 + glow * 0.1,
          }}
        />

        <div
          className="absolute top-0 left-[5%] right-[5%] h-[40px]"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, rgba(255,160,50,${
              0.6 + glow * 0.2
            }), transparent)`,
            filter: "blur(8px)",
          }}
        />
      </div>

      {/* Glow halo */}
      <div
        className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 w-[90%] h-[20%]"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, rgba(255,120,0,${
            0.4 * opacity
          }), transparent 60%)`,
          filter: `blur(${blur1}px)`,
        }}
      />

      {/* Corona ring */}
      <div
        className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[90%] h-[5px] rounded-t-full"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${ORANGE} 30%, rgba(255,200,80,0.9) 50%, ${ORANGE} 70%, transparent 100%)`,
          filter: `blur(${3 + glow * 2}px)`,
          opacity,
        }}
      />
    </div>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#080808] flex items-center justify-center overflow-hidden pb-20">

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
        }}
      />

      <Particles />

      {/* Content */}
      <div
        className={`relative z-10 text-center max-w-[820px] px-6 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >

        {/* Badge */}
        <div className="inline-block bg-[rgba(255,122,0,0.12)] border border-[rgba(255,122,0,0.25)] rounded-full px-4 py-[6px] mb-8 text-[12px] text-[#ff7a00] tracking-[1.5px] font-semibold">
          PERFORMANCE MARKETING AGENCY
        </div>

        {/* Heading */}
        <h1 className="text-[clamp(44px,7vw,55px)] font-black leading-[1.05] text-white mb-6 tracking-[-2px] font-['Arial_Black','Impact',sans-serif]">
          Marketing that drives
          <br />

          <span
            className="text-[#ff7a00]"
            style={{
              textShadow: "0 0 60px rgba(255,122,0,0.5)",
            }}
          >
            growth
          </span>{" "}
          and real results
        </h1>

        {/* Description */}
        <p className="text-white/60 text-[clamp(16px,2vw,20px)] leading-[1.7] max-w-[560px] mx-auto mb-11 font-normal">
          A performance marketing agency helping brands scale
          <br />
          with strategy, creativity, and data-driven execution.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">

          {/* Primary */}
          <button
            className="bg-[#ff7a00] text-white border-none rounded-full px-8 py-4 text-[15px] font-bold cursor-pointer transition-all duration-300 hover:scale-[1.04]"
            style={{
              boxShadow: "0 0 40px rgba(255,122,0,0.4)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 0 60px rgba(255,122,0,0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow =
                "0 0 40px rgba(255,122,0,0.4)";
            }}
          >
            Book a Strategy Call
          </button>

          {/* Secondary */}
          <button
            className="bg-white/[0.06] text-white border border-white/20 rounded-full px-8 py-4 text-[15px] font-semibold cursor-pointer transition-all duration-300 backdrop-blur-md flex items-center gap-[10px] hover:bg-white/[0.1] hover:scale-[1.03]"
          >
            <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-[10px]">
              ▶
            </span>

            Watch Our Story
          </button>
        </div>
      </div>

      <PlanetArc />
    </section>
  );
}