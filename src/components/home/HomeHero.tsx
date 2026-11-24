"use client";

import { motion } from "framer-motion";

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[640px] h-[100svh] items-center justify-center overflow-hidden bg-brand-black text-brand-cream">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      >
        <source src="/videos/hero-web.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-brand-black/30" />

      <motion.h1
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="px-6 text-center font-display text-[clamp(44px,10.5vw,150px)] font-black uppercase leading-[0.86] tracking-[-0.01em]"
      >
        Purveyors of
        <br />
        the good stuff
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-[12vh] right-6 flex flex-col items-start gap-3 md:right-[14%]"
      >
        <p className="max-w-[210px] font-mono text-[11px] leading-[1.35] md:text-[13px]">
          We are purveyors of
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;Succulent Spirits for those
          <br />
          seeking The Good Stuff.
        </p>
        <span aria-hidden className="logo-mask ml-8 block h-[30px] w-[30px] md:h-[40px] md:w-[40px]" />
      </motion.div>
    </section>
  );
}
