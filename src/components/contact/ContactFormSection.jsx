'use client'

import { motion } from "framer-motion";
import {
  HiOutlineArrowUpRight,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineUser,
  HiOutlineChatBubbleBottomCenterText,
} from "react-icons/hi2";

export default function ContactFormSection() {
  const services = [
    "Branding",
    "Graphic Designing & Video Editing",
    "Website Development",
    "Social Media Marketing",
    "Performance Marketing",
    "E-Commerce Solutions",
    "All type of SEO",
    "Paid Ads",
    "Other",
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f2ed]">

      {/* Divider */}
      <div className="w-full h-px bg-black/5" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-20">

        <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.6fr] gap-6 items-start">

  {/* LEFT - FORM */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: true }}
    className="
      relative
      overflow-hidden
      rounded-[32px]
      border
      border-black/8
      bg-white
    "
  >

    {/* Glow */}
    <div className="absolute top-[-80px] right-[-80px] w-56 h-56 rounded-full bg-orange-500/10 blur-3xl" />

    <div className="relative z-10 p-6 lg:p-8">

      {/* TOP */}
      <div>

        <span className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-orange-500">
          Start A Project
        </span>

        <h2 className="mt-4 text-black text-3xl lg:text-4xl font-black leading-[0.95]">
          Let’s discuss your vision.
        </h2>

        <p className="mt-4 max-w-2xl text-[14px] leading-7 text-black/50">
          Tell us about your goals and we’ll create
          a strategy tailored to your brand.
        </p>
      </div>

      {/* FORM */}
      <form className="mt-8 space-y-6">

        {/* NAME + PHONE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* NAME */}
          <div>

            <label className="text-[12px] font-semibold text-black/60">
              Full Name
            </label>

            <div
              className="
                mt-2
                flex
                items-center
                gap-3
                h-12
                rounded-2xl
                border
                border-black/10
                bg-[#f8f6f2]
                px-4
              "
            >

              <HiOutlineUser className="text-black/35 text-[18px]" />

              <input
                type="text"
                placeholder="Enter your name"
                className="
                  w-full
                  bg-transparent
                  outline-none
                  text-[14px]
                  text-black
                  placeholder:text-black/30
                "
              />
            </div>
          </div>

          {/* PHONE */}
          <div>

            <label className="text-[12px] font-semibold text-black/60">
              Phone Number
            </label>

            <div
              className="
                mt-2
                flex
                items-center
                gap-3
                h-12
                rounded-2xl
                border
                border-black/10
                bg-[#f8f6f2]
                px-4
              "
            >

              <HiOutlinePhone className="text-black/35 text-[18px]" />

              <input
                type="text"
                placeholder="Enter phone number"
                className="
                  w-full
                  bg-transparent
                  outline-none
                  text-[14px]
                  text-black
                  placeholder:text-black/30
                "
              />
            </div>
          </div>
        </div>

        {/* SERVICES */}
        <div>

          <label className="text-[12px] font-semibold text-black/60">
            How Can We Help?
          </label>

          <div className="mt-3 flex flex-wrap gap-3">

            {services.map((service, i) => (
              <label
                key={i}
                className="
                  group
                  relative
                  cursor-pointer
                "
              >

                <input
                  type="checkbox"
                  className="peer hidden"
                />

                <div
                  className="
                    rounded-full
                    border
                    border-black/10
                    bg-[#f8f6f2]
                    px-4
                    py-2.5
                    text-[13px]
                    font-medium
                    text-black/70
                    transition-all
                    duration-300
                    peer-checked:bg-orange-500
                    peer-checked:border-orange-500
                    peer-checked:text-white
                    hover:border-orange-500/40
                  "
                >
                  {service}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* EMAIL */}
        <div>

          <label className="text-[12px] font-semibold text-black/60">
            Email Address
          </label>

          <div
            className="
              mt-2
              flex
              items-center
              gap-3
              h-12
              rounded-2xl
              border
              border-black/10
              bg-[#f8f6f2]
              px-4
            "
          >

            <HiOutlineEnvelope className="text-black/35 text-[18px]" />

            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full
                bg-transparent
                outline-none
                text-[14px]
                text-black
                placeholder:text-black/30
              "
            />
          </div>
        </div>

        {/* MESSAGE */}
        <div>

          <label className="text-[12px] font-semibold text-black/60">
            Project Details
          </label>

          <div
            className="
              mt-2
              flex
              gap-3
              rounded-[24px]
              border
              border-black/10
              bg-[#f8f6f2]
              px-4
              py-4
            "
          >

            <HiOutlineChatBubbleBottomCenterText className="text-black/35 text-[18px] mt-1 shrink-0" />

            <textarea
              rows={4}
              placeholder="Tell us about your project..."
              className="
                w-full
                resize-none
                bg-transparent
                outline-none
                text-[14px]
                leading-7
                text-black
                placeholder:text-black/30
              "
            />
          </div>
        </div>

        {/* BUTTON */}
        <div className="pt-1">

          <button
            type="submit"
            className="
              group
              inline-flex
              items-center
              gap-4
              rounded-full
              bg-black
              hover:bg-orange-500
              px-6
              py-3.5
              text-white
              transition-all
              duration-300
            "
          >

            <span className="text-[14px] font-semibold">
              Send Inquiry
            </span>

            <div
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                bg-white/10
                transition-transform
                duration-300
                group-hover:rotate-45
              "
            >
              <HiOutlineArrowUpRight className="text-[18px]" />
            </div>
          </button>
        </div>
      </form>
    </div>
  </motion.div>

  {/* RIGHT - MAP */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.7,
      delay: 0.08,
    }}
    viewport={{ once: true }}
    className="
      relative
      overflow-hidden
      rounded-[32px]
      border
      border-black/8
      bg-[#111]
      min-h-[620px]
      sticky
      top-24
    "
  >

    {/* MAP */}
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.357697318853!2d72.53021079999999!3d23.0286893!2m3!1f0!3f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85c8ec0c2a87%3A0xa92813efd10eeb9c!2sRegus%20-%20Ahmedabad%2C%20Ratnakar%209%20Square!5e1!3m2!1sen!2sin!4v1779350779831!5m2!1sen!2sin"
      className="absolute inset-0 w-full h-full"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />

    {/* Overlay */}
    <div className="absolute inset-0 bg-black/20" />

    {/* FLOATING CARD */}
    <div
      className="
        absolute
        left-4
        right-4
        bottom-4
        rounded-[24px]
        border
        border-white/10
        bg-black/70
        backdrop-blur-xl
        p-5
      "
    >

      <div className="text-[10px] font-bold tracking-[0.28em] uppercase text-orange-500">
        Markaura Office
      </div>

      <h3 className="mt-4 text-white text-2xl font-black leading-[1]">
        Ahmedabad,
        <br />

        Gujarat
      </h3>

      <p className="mt-4 text-[13px] leading-6 text-white/45">
        Regus - Ahmedabad,
        Ratnakar 9 Square.
      </p>

      <div className="mt-6 flex items-center gap-3">

        <div className="w-10 h-[2px] rounded-full bg-orange-500" />

        <div className="w-2 h-2 rounded-full bg-orange-500" />
      </div>
    </div>
  </motion.div>
</div>
      </div>
    </section>
  );
}