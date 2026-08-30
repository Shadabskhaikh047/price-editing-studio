"use client";

import { motion } from "framer-motion";
import { features } from "@/data/constants";

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1440px] mx-auto bg-surface-low border-y border-white/5 relative overflow-hidden">
      {/* Decorative bottom line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-container/50 to-transparent" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start md:items-center">
        {/* Left copy */}
        <motion.div
          className="col-span-1 md:col-span-4"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2 className="font-[var(--font-display)] text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface mb-6 leading-tight">
            Why Brands Trust Our Edits.
          </h2>
          <p className="text-on-surface-variant font-[var(--font-body)] text-base leading-6 mb-8">
            We don&apos;t just cut clips together; we sculpt narrative flow,
            ensuring every frame serves a purpose and hooks your audience.
          </p>
          <div className="h-0.5 w-12 bg-primary-container" />
        </motion.div>

        {/* Feature grid */}
        <div className="col-span-1 md:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="flex gap-4 items-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.5,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <div className="w-12 h-12 shrink-0 bg-surface border border-white/10 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined">
                    {feature.icon}
                  </span>
                </div>
                <div>
                  <h4 className="font-[var(--font-display)] text-lg md:text-xl font-bold text-on-surface mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-on-surface-variant font-[var(--font-body)] text-sm leading-5">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
