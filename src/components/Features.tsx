"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
    emoji: "🤖",
    title: "AI Food Analyzer",
    description:
      "Simply take a photo of your meal — our AI identifies the food and logs the protein automatically.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    emoji: "⏰",
    title: "Meal Reminders",
    description:
      "Never miss a meal. Set smart reminders that keep you on track toward your daily protein goal.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    emoji: "🍳",
    title: "High-Protein Recipes",
    description:
      "Discover delicious recipes packed with protein, tailored to your fitness goals.",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="relative bg-dark-bg py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em] text-white">
            Everything You Need
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
            Three powerful features that make protein tracking effortless.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.15 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-3xl bg-dark-card p-8 md:p-10 hover:bg-dark-card-hover transition-all duration-500 hover:-translate-y-1"
            >
              {/* Icon glow */}
              <div className="absolute top-8 left-8 w-12 h-12 rounded-full bg-brand/[0.15] blur-xl group-hover:bg-brand/[0.25] transition-all duration-500" />

              {/* Icon container */}
              <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-brand/[0.08] text-brand mb-6 group-hover:bg-brand/[0.15] transition-all duration-500">
                <span className="text-2xl">{feature.emoji}</span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-3 tracking-[-0.01em]">
                {feature.title}
              </h3>
              <p className="text-[15px] text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
