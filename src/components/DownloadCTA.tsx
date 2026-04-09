"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function DownloadCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="download"
      className="relative bg-dark-bg py-24 md:py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg-alt via-dark-bg to-dark-bg" />

      {/* Decorative orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-brand/[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-brand/[0.06] blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8" ref={ref}>
        <div className="relative rounded-[32px] bg-gradient-to-br from-dark-card via-dark-bg-alt to-dark-card p-10 md:p-16 overflow-hidden">
          {/* Inner glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-transparent via-brand/30 to-transparent" />

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-center md:text-left"
            >
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em] text-white leading-tight">
                Start Tracking Today.
                <br />
                <span className="gradient-text">It&apos;s Free.</span>
              </h2>
              <p className="mt-5 text-lg text-text-secondary leading-relaxed">
                Join thousands of people who transformed their nutrition habits
                with Protein Tracker Pro.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="#"
                  className="group flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 text-[15px] font-semibold text-dark-bg hover:bg-white/90 transition-all duration-300 shadow-xl shadow-white/[0.05]"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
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
                  href="#"
                  className="group flex items-center justify-center gap-3 rounded-2xl bg-white/[0.08] px-7 py-4 text-[15px] font-semibold text-white hover:bg-white/[0.14] transition-all duration-300 border border-white/[0.08]"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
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
              </div>
            </motion.div>

            {/* Right - Phone mockup */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex justify-center"
            >
              {/* Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-brand/[0.12] blur-[80px] animate-pulse-glow" />

              <div className="iphone-mockup relative z-10">
                <div className="iphone-mockup-notch" />
                <div className="iphone-mockup-screen">
                  <Image
                    src="/pt3.png"
                    alt="Protein Tracker Pro - Statistics screen showing weekly protein intake charts and meal distribution"
                    fill
                    className="object-cover object-top"
                    sizes="280px"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
