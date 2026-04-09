"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Fitness Enthusiast",
    rating: 5,
    quote:
      "This app completely changed how I approach nutrition. The AI food scanner is incredibly accurate — just snap a photo and it knows exactly what I'm eating. Hit my protein goals for 30 days straight!",
  },
  {
    name: "James K.",
    role: "Personal Trainer",
    quote:
      "I recommend this to all my clients. It's the simplest protein tracker I've ever used. The recipe section alone is worth the download. Clean design, no clutter.",
    rating: 5,
  },
  {
    name: "Ahmed R.",
    role: "College Athlete",
    quote:
      "Finally an app that doesn't overwhelm me with calories and macros I don't care about. I just want to track protein, and this does it perfectly. The streak feature keeps me motivated!",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-light-bg-alt py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em] text-text-dark">
            Loved by <span className="text-brand">Thousands</span>
          </h2>
          <p className="mt-4 text-lg text-text-dark-secondary max-w-xl mx-auto">
            See what our community has to say about Protein Tracker Pro.
          </p>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.15 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-3xl bg-white p-8 md:p-10 shadow-[0_2px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_50px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <svg
                    key={j}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#399EB7"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-[15px] text-text-dark-secondary leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/[0.08] text-brand font-semibold text-sm">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[14px] font-semibold text-text-dark">
                    {testimonial.name}
                  </div>
                  <div className="text-[12px] text-text-dark-secondary">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
