"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-28 pb-16 md:pb-[120px] px-5 md:px-6 max-w-[1440px] mx-auto relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full">
        {/* Copy */}
        <motion.div
          className="col-span-1 md:col-span-6 z-10 space-y-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <h1 className="font-[var(--font-display)] text-[48px] leading-[52px] tracking-[-0.02em] md:text-[80px] md:leading-[90px] md:tracking-[-0.04em] font-extrabold text-on-surface">
            We Turn Raw Footage Into Powerful Stories
          </h1>
          <p className="font-[var(--font-body)] text-lg leading-7 text-on-surface-variant max-w-lg">
            Delhi-based professional video editing for creators and brands.
            Cinematic quality, precise rhythm, and high-impact visuals.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#portfolio"
              className="bg-primary-container text-black font-bold px-8 py-4 border-2 border-transparent hover:border-black hover:bg-primary-fixed transition-colors duration-400 text-sm md:text-base"
            >
              View Our Work
            </a>
            <a
              href="#contact"
              className="bg-transparent text-on-surface font-bold px-8 py-4 border-2 border-white/20 hover:border-primary-container transition-colors duration-400 text-sm md:text-base"
            >
              Book a Consultation
            </a>
          </div>
        </motion.div>

        {/* Showreel */}
        <motion.div
          className="col-span-1 md:col-span-6 relative z-0 mt-8 md:mt-0"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="aspect-video bg-surface-low border border-white/10 relative overflow-hidden group">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA45lQuiLqMZ5JQGgNdvkzjT5ilztM7g1KeOUiueZqPUaJVoY2Ek8MexPhchsueULgLBJhsjcKmEITtb9UQXdGoMz1useTQMeG_wQeWeNxt6_jMCFJZ38dbbV9ExzBwZtZtW0OvLl0rNRWcJATKaYuKBvu_Ym7R40arDgqIlrQSjl7AhuQ6IZojyK65WZCe3Rr-QjsagzPFhWkx6jnOqJYdi4u_5yvM-3TBuMwX8UoomS5lboAXDh9h"
              alt="Professional video editing timeline on curved monitors in a dark studio with vibrant colour-graded footage and electric orange interface overlay"
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity duration-400">
              <span className="material-symbols-outlined text-[64px] text-primary-container drop-shadow-[0_0_15px_rgba(255,95,31,0.5)]">
                play_circle
              </span>
            </div>
          </div>

          {/* Decorative glow */}
          <div className="absolute -z-10 top-1/2 right-0 w-[500px] h-[500px] bg-primary-container/5 blur-[120px] rounded-full translate-x-1/4 -translate-y-1/2 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
