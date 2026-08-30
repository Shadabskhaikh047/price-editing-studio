"use client";

import { motion } from "framer-motion";
import { services } from "@/data/constants";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1440px] mx-auto bg-surface-lowest"
    >
      <div className="mb-12 md:mb-16">
        <span className="font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium text-primary-container block mb-4">
          OUR EXPERTISE
        </span>
        <h2 className="font-[var(--font-display)] text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface">
          Cinematic Services
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            className="glass-panel p-6 md:p-8 group hover:border-primary-container/50 transition-colors duration-400 relative overflow-hidden"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={i}
          >
            {/* Animated left accent bar */}
            <div className="absolute top-0 left-0 w-1 h-0 bg-primary-container group-hover:h-full transition-all duration-400" />

            <span className="material-symbols-outlined text-[40px] text-primary-container mb-6 block">
              {service.icon}
            </span>
            <h3 className="font-[var(--font-display)] text-xl md:text-2xl font-bold text-on-surface mb-3">
              {service.title}
            </h3>
            <p className="text-on-surface-variant font-[var(--font-body)] text-base leading-6">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
