"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 * i,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-dark-bg pt-[72px]"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand/[0.06] blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand/[0.08] blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand/[0.04] blur-[150px] animate-float-slow" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 rounded-full bg-brand/[0.08] px-4 py-2 mb-8 border border-brand/[0.15]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand" />
              </span>
              <span className="text-[13px] font-medium text-brand">
                Now available on iOS & Android
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white"
            >
              Protein Tracking.
              <br />
              <span className="gradient-text">Perfected.</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              The smartest way to hit your daily protein goals — powered by AI,
              designed for real life.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#download"
                className="group flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 text-[15px] font-semibold text-dark-bg hover:bg-white/90 transition-all duration-300 shadow-xl shadow-white/[0.05]"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] font-normal opacity-70 leading-none">
                    Download on the
                  </div>
                  <div className="text-[15px] font-semibold leading-tight">
                    App Store
                  </div>
                </div>
              </a>
              <a
                href="#download"
                className="group flex items-center justify-center gap-3 rounded-2xl bg-white/[0.08] px-7 py-4 text-[15px] font-semibold text-white hover:bg-white/[0.14] transition-all duration-300 border border-white/[0.08]"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734c0-.382.218-.72.537-.92h.072zM14.852 13.06l2.97 2.97-8.662 4.98 5.692-7.95zm3.916-1.06l1.672.96c.564.324.564 1.12 0 1.444l-1.92 1.104-3.168-3.168 3.416-3.416zM9.16 2.99l8.662 4.98-2.97 2.97L9.16 2.99z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] font-normal opacity-50 leading-none">
                    Get it on
                  </div>
                  <div className="text-[15px] font-semibold leading-tight">
                    Google Play
                  </div>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Right - iPhone Mockup */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center lg:justify-end"
          >
            {/* Glow behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand/[0.12] blur-[80px] animate-pulse-glow" />

            <div className="iphone-mockup iphone-mockup-lg relative z-10">
              <div className="iphone-mockup-notch" />
              <div className="iphone-mockup-screen">
                <Image
                  src="/pt.png"
                  alt="Protein Tracker Pro - Dashboard showing daily protein tracking with 113g consumed of 140g goal"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 280px, 320px"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent pointer-events-none" />
    </section>
  );
}
