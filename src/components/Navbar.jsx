'use client'

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Logo from "../../public/images/MarkAura.png";
import Link from "next/link";
import {  motion } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Services",
      path: "/services",
    },
    {
      name: "Careers",
      path: "/careers",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav
        className="
          fixed
          top-4
          left-1/2
          -translate-x-1/2
          z-[1000]
          w-[calc(100%-24px)]
          lg:w-[calc(100%-48px)]
          max-w-7xl
        "
      >
        <div
          className={`
            flex
            items-center
            justify-between
            rounded-full
            border
            px-4
            lg:px-6
            py-3
            backdrop-blur-2xl
            transition-all
            duration-300
            ${
              scrolled
                ? "bg-black/85 border-white/10 shadow-2xl shadow-black/40"
                : "bg-black/60 border-white/10"
            }
          `}
        >

          {/* LOGO */}
          <a
            href="/"
            className="flex items-center shrink-0"
          >
            <Image
              src={Logo}
              alt="MarkAura Logo"
              width={130}
              height={60}
              className="w-[120px] lg:w-[135px] h-auto object-contain"
            />
          </a>

          {/* DESKTOP LINKS */}
          {/* DESKTOP LINKS */}
<div
  className="
    hidden
    lg:flex
    items-center
    rounded-full
    border
    border-white/5
    bg-white/[0.03]
    p-1.5
    relative
  "
>

  {links.map((link, i) => {
    const active = pathname === link.path;

    return (
      <Link
        key={i}
        href={link.path}
        className="
          relative
          z-10
          px-5
          py-3
          rounded-full
          text-[15px]
          font-semibold
          tracking-[0.01em]
          transition-colors
          duration-300
        "
      >

        {/* Sliding Pill */}
        {active && (
          <motion.div
            layoutId="navbar-pill"
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 30,
            }}
            className="
              absolute
              inset-0
              rounded-full
              bg-orange-500
            "
          />
        )}

        <span
          className={`
            relative
            z-10
            transition-colors
            duration-300
            ${
              active
                ? "text-white"
                : "text-white/70 hover:text-white"
            }
          `}
        >
          {link.name}
        </span>
      </Link>
    );
  })}
</div>

          {/* RIGHT */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">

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
                hover:scale-[1.03]
                shadow-xl
                shadow-orange-500/20
              "
            >
              Book a Strategy Call
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(true)}
            className="
              lg:hidden
              flex
              items-center
              justify-center
              w-11
              h-11
              rounded-full
              border
              border-white/10
              bg-white/5
              text-white
            "
          >
            <div className="flex flex-col gap-[5px]">
              <span className="w-5 h-[2px] bg-white rounded-full" />
              <span className="w-5 h-[2px] bg-white rounded-full" />
            </div>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed
          inset-0
          z-[2000]
          lg:hidden
          transition-all
          duration-500
          ease-out
          ${
            menuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      >

        {/* BACKDROP */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`
            absolute
            inset-0
            bg-black/70
            backdrop-blur-xl
            transition-all
            duration-500
            ${
              menuOpen
                ? "opacity-100"
                : "opacity-0"
            }
          `}
        />

        {/* PANEL */}
        <div
          className={`
            absolute
            inset-0
            bg-[#0a0a0a]
            transition-all
            duration-500
            ease-out
            ${
              menuOpen
                ? "translate-y-0"
                : "-translate-y-full"
            }
          `}
        >

          {/* GLOW */}
          <div className="absolute top-[-120px] right-[-120px] w-[350px] h-[350px] rounded-full bg-orange-500/20 blur-3xl" />

          {/* HEADER */}
          <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-white/10">

            <Image
              src={Logo}
              alt="MarkAura Logo"
              width={130}
              height={60}
              className="w-[120px] h-auto"
            />

            <button
              onClick={() => setMenuOpen(false)}
              className="
                flex
                items-center
                justify-center
                w-12
                h-12
                rounded-full
                border
                border-white/10
                bg-white/5
                text-white
                text-3xl
                leading-none
              "
            >
              ×
            </button>
          </div>

          {/* LINKS */}
          <div className="relative z-10 flex flex-col justify-center h-[calc(100vh-100px)] px-8">

            <div className="flex flex-col">

              {links.map((link, i) => {
                const active = pathname === link.path;

                return (
                  <a
                    key={i}
                    href={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`
                      group
                      flex
                      items-center
                      justify-between
                      py-6
                      border-b
                      border-white/5
                      transition-all
                      duration-300
                      ${
                        active
                          ? "text-orange-500"
                          : "text-white"
                      }
                    `}
                  >

                    <div className="flex items-center gap-5">

                      <span className="text-white/20 text-sm font-medium">
                        0{i + 1}
                      </span>

                      <span className="text-3xl font-black tracking-tight">
                        {link.name}
                      </span>
                    </div>

                    <span
                      className={`
                        text-2xl
                        transition-all
                        duration-300
                        ${
                          active
                            ? "text-orange-500"
                            : "text-white/20 group-hover:text-orange-500 group-hover:translate-x-1"
                        }
                      `}
                    >
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-12">

              <button
                className="
                  w-full
                  bg-orange-500
                  hover:bg-orange-400
                  text-white
                  text-sm
                  font-semibold
                  py-4
                  rounded-full
                  transition-all
                  duration-300
                  shadow-xl
                  shadow-orange-500/20
                "
              >
                Book a Strategy Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}