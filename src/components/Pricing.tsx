"use client";

import { motion } from "framer-motion";
import { pricingTiers } from "@/data/constants";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1440px] mx-auto bg-surface-lowest"
    >
      <div className="mb-12 md:mb-16 text-center">
        <span className="font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium text-primary-container block mb-4">
          INVESTMENT
        </span>
        <h2 className="font-[var(--font-display)] text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface">
          Transparent Pricing
        </h2>
        <p className="text-on-surface-variant font-[var(--font-body)] text-base leading-6 mt-4 max-w-xl mx-auto">
          Choose a plan that fits your production needs. All plans include
          professional-grade output and dedicated support from our Delhi studio.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {pricingTiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            className={`relative flex flex-col p-6 md:p-8 border transition-colors duration-400 ${
              tier.highlighted
                ? "border-primary-container bg-surface-container"
                : "border-white/10 bg-surface-low hover:border-primary-container/30"
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: i * 0.12,
              duration: 0.5,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            {tier.highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-container text-black text-xs font-bold px-4 py-1 font-[var(--font-mono)] tracking-[0.1em]">
                MOST POPULAR
              </span>
            )}

            <h3 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-2">
              {tier.name}
            </h3>
            <p className="text-on-surface-variant text-sm mb-6">
              {tier.description}
            </p>

            <div className="mb-6">
              <span className="font-[var(--font-display)] text-4xl md:text-5xl font-extrabold text-on-surface">
                {tier.price}
              </span>
              <span className="text-on-surface-variant text-sm ml-2">
                {tier.period}
              </span>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {tier.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-on-surface-variant text-sm"
                >
                  <span className="material-symbols-outlined text-primary-container text-[18px] mt-0.5">
                    check
                  </span>
                  {feat}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`block w-full text-center font-bold py-3 text-sm border-2 transition-colors duration-400 ${
                tier.highlighted
                  ? "bg-primary-container text-black border-transparent hover:border-black"
                  : "bg-transparent text-on-surface border-white/20 hover:border-primary-container"
              }`}
            >
              {tier.cta}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
