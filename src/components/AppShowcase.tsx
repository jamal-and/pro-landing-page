"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const screens = [
  {
    src: "/pt1.png",
    alt: "Protein Tracker Pro - Recipes screen showing breakfast, lunch and dinner recipe categories with food photos",
  },
  {
    src: "/pt.png",
    alt: "Protein Tracker Pro - Home dashboard with protein tracking ring showing daily progress",
  },
  {
    src: "/pt2.png",
    alt: "Protein Tracker Pro - Favorites screen showing saved meals with protein amounts",
  },
];

export default function AppShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-dark-bg-alt py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-brand/[0.04] blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em] text-white leading-tight">
              See It <span className="gradient-text">In Action</span>
            </h2>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed max-w-md">
              A beautifully designed experience that makes protein tracking feel
              effortless. From logging meals with a single photo to discovering
              high-protein recipes — every screen is crafted for simplicity.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              {[
                "AI-powered food recognition",
                "Beautiful recipe discovery",
                "One-tap meal logging",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + 0.1 * i,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/[0.15]">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-brand"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-[15px] text-text-secondary">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Phone mockups */}
          <div className="relative flex justify-center items-end gap-4 md:gap-6">
            {screens.map((screen, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 + i * 20 }}
                animate={inView ? { opacity: 1, y: i === 1 ? 0 : 30 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + 0.15 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative ${
                  i === 1 ? "z-20 scale-100" : "z-10 scale-[0.85] opacity-80"
                }`}
              >
                <div
                  className={`iphone-mockup ${
                    i === 1 ? "" : "iphone-mockup-sm"
                  }`}
                >
                  <div className="iphone-mockup-notch" />
                  <div className="iphone-mockup-screen">
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 200px, 280px"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
