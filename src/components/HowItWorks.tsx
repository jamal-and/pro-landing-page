"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Set Your Goal",
    description:
      "Choose your daily protein target based on your body weight and fitness objectives.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Log Your Meals",
    description:
      "Snap a photo, scan a barcode, or search manually. Our AI does the heavy lifting.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Track Progress",
    description:
      "Watch your streaks grow, hit your targets, and see detailed weekly and monthly stats.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative bg-light-bg py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em] text-text-dark">
            Simple. Powerful.{" "}
            <span className="text-brand">Yours.</span>
          </h2>
          <p className="mt-4 text-lg text-text-dark-secondary max-w-xl mx-auto">
            Three steps to transform your protein tracking habits.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid md:grid-cols-3 gap-8 md:gap-6">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[16.67%] right-[16.67%] h-[1px]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full origin-left"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #399EB7 0px, #399EB7 6px, transparent 6px, transparent 14px)",
              }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + 0.15 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative text-center"
            >
              {/* Number circle */}
              <div className="relative mx-auto mb-8">
                <div className="flex items-center justify-center w-[104px] h-[104px] rounded-full bg-brand/[0.06] mx-auto">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-brand/[0.1]">
                    <span className="text-3xl font-bold text-brand tracking-tight">
                      {step.number}
                    </span>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-text-dark mb-3 tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="text-[15px] text-text-dark-secondary leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
