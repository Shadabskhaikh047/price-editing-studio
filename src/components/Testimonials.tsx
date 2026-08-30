"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/constants";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1440px] mx-auto"
    >
      <div className="mb-12 md:mb-16">
        <span className="font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium text-primary-container block mb-4">
          CLIENT VOICES
        </span>
        <h2 className="font-[var(--font-display)] text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface">
          What They Say
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.blockquote
            key={t.author}
            className="glass-panel p-6 md:p-8 flex flex-col justify-between hover:border-primary-container/30 transition-colors duration-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: i * 0.15,
              duration: 0.5,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            {/* Quote mark */}
            <span className="text-primary-container text-5xl font-bold leading-none mb-4 select-none">
              &ldquo;
            </span>
            <p className="text-on-surface-variant font-[var(--font-body)] text-base leading-7 mb-6 flex-1">
              {t.quote}
            </p>
            <footer className="border-t border-white/10 pt-4">
              <cite className="not-italic">
                <span className="block text-on-surface font-bold text-sm">
                  {t.author}
                </span>
                <span className="block text-on-surface-variant text-xs mt-1">
                  {t.role}
                </span>
              </cite>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
