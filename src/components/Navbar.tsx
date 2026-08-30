"use client";

import { useState, useEffect, useCallback } from "react";
import { navLinks } from "@/data/constants";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 flex items-center justify-between px-5 md:px-6 py-4 border-b transition-all duration-500 ${
        scrolled
          ? "bg-surface-lowest/80 backdrop-blur-xl border-on-surface/10 shadow-lg"
          : "bg-surface/10 backdrop-blur-xl border-on-surface/5"
      }`}
    >
      {/* Logo */}
      <a
        href="#"
        className="font-[var(--font-display)] text-xl md:text-2xl font-extrabold tracking-tighter text-on-surface"
      >
        PRINCE EDITING STUDIO
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-8 font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-on-surface/70 hover:text-primary transition-colors duration-400"
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Desktop CTA */}
      <a
        href="#contact"
        className="hidden md:block bg-primary-container text-black font-bold px-6 py-3 text-sm border-2 border-transparent hover:border-black transition-colors duration-400"
      >
        START PROJECT
      </a>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen((o) => !o)}
        className="md:hidden text-on-surface p-1"
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        <span className="material-symbols-outlined text-[28px]">
          {mobileOpen ? "close" : "menu"}
        </span>
      </button>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 top-[65px] bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMobile}
            className="font-[var(--font-mono)] text-lg tracking-[0.1em] font-medium text-on-surface/70 hover:text-primary transition-colors duration-300"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={closeMobile}
          className="bg-primary-container text-black font-bold px-8 py-4 text-sm border-2 border-transparent hover:border-black transition-colors duration-400 mt-4"
        >
          START PROJECT
        </a>
      </div>
    </nav>
  );
}
