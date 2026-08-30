"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { portfolioProjects } from "@/data/constants";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1440px] mx-auto"
    >
      {/* Header */}
      <div className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <span className="font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium text-primary-container block mb-4">
            SELECTED WORKS
          </span>
          <h2 className="font-[var(--font-display)] text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface">
            The Director&apos;s Cut
          </h2>
        </div>
        <a
          href="#"
          className="hidden md:inline-flex items-center gap-2 text-on-surface hover:text-primary-container transition-colors duration-400 font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium"
        >
          VIEW ALL PROJECTS
          <span className="material-symbols-outlined text-[16px]">
            arrow_forward
          </span>
        </a>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[200px] md:auto-rows-[250px]">
        {portfolioProjects.map((project, i) => (
          <motion.div
            key={project.title}
            className={`relative overflow-hidden group border border-white/10 video-card-inner ${project.gridClass}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: i * 0.12,
              duration: 0.6,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 md:p-6">
              <span className="font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium text-primary-container mb-2 bg-black/50 inline-block px-2 py-1 w-max backdrop-blur-md">
                {project.category}
              </span>
              <h3
                className={`font-[var(--font-display)] font-bold text-white ${project.titleSize}`}
              >
                {project.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile CTA */}
      <div className="mt-8 text-center md:hidden">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-primary-container font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium border border-primary-container px-6 py-3 hover:bg-primary-container hover:text-black transition-colors duration-400"
        >
          VIEW ALL PROJECTS
        </a>
      </div>
    </section>
  );
}
