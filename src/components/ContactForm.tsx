"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

interface FormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Enter a valid email address";
    }
    if (!form.message.trim()) errs.message = "Please describe your project";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // TODO: Replace with actual API route — e.g. POST /api/contact
    // await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
    setSubmitted(true);
  };

  const inputBase =
    "w-full bg-[#121212] text-on-surface font-[var(--font-body)] text-base py-3 px-0 border-0 border-b border-white/20 focus:border-primary-container placeholder:text-on-surface-variant/50 outline-none transition-colors duration-300";

  if (submitted) {
    return (
      <section
        id="contact"
        className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1440px] mx-auto"
      >
        <motion.div
          className="max-w-2xl mx-auto text-center space-y-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="material-symbols-outlined text-[64px] text-primary-container">
            check_circle
          </span>
          <h2 className="font-[var(--font-display)] text-3xl font-bold text-on-surface">
            Message Sent!
          </h2>
          <p className="text-on-surface-variant">
            Thank you for reaching out. We&apos;ll get back to you within 24
            hours.
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1440px] mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        {/* Info */}
        <motion.div
          className="col-span-1 md:col-span-5"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-[var(--font-mono)] text-xs tracking-[0.1em] font-medium text-primary-container block mb-4">
            GET IN TOUCH
          </span>
          <h2 className="font-[var(--font-display)] text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface mb-6">
            Start Your Project
          </h2>
          <p className="text-on-surface-variant font-[var(--font-body)] text-base leading-7 mb-8">
            Ready to transform your footage into cinematic gold? Drop us a
            message and our team in Delhi will craft the perfect editing
            solution for you.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-on-surface-variant text-sm">
              <span className="material-symbols-outlined text-primary-container text-[20px]">
                mail
              </span>
              hello@princeeditingstudio.in
            </div>
            <div className="flex items-center gap-3 text-on-surface-variant text-sm">
              <span className="material-symbols-outlined text-primary-container text-[20px]">
                location_on
              </span>
              Connaught Place, New Delhi, India
            </div>
            <div className="flex items-center gap-3 text-on-surface-variant text-sm">
              <span className="material-symbols-outlined text-primary-container text-[20px]">
                phone
              </span>
              +91 98765 43210
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          className="col-span-1 md:col-span-7 space-y-8"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputBase}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "err-name" : undefined}
            />
            {errors.name && (
              <p id="err-name" className="text-error text-xs mt-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Your email
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputBase}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "err-email" : undefined}
            />
            {errors.email && (
              <p id="err-email" className="text-error text-xs mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-type" className="sr-only">
              Project type
            </label>
            <select
              id="contact-type"
              value={form.projectType}
              onChange={(e) =>
                setForm({ ...form, projectType: e.target.value })
              }
              className={`${inputBase} appearance-none cursor-pointer`}
            >
              <option value="">Select Project Type</option>
              <option value="reels">Reels & Shorts</option>
              <option value="youtube">YouTube Video</option>
              <option value="corporate">Corporate Film</option>
              <option value="wedding">Wedding Editing</option>
              <option value="color-grading">Color Grading</option>
              <option value="motion-graphics">Motion Graphics</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Project details
            </label>
            <textarea
              id="contact-message"
              placeholder="Tell us about your project..."
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${inputBase} resize-none`}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "err-msg" : undefined}
            />
            {errors.message && (
              <p id="err-msg" className="text-error text-xs mt-1">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-primary-container text-black font-bold px-10 py-4 text-sm border-2 border-transparent hover:border-black transition-colors duration-400 w-full md:w-auto"
          >
            SEND MESSAGE
          </button>
        </motion.form>
      </div>
    </section>
  );
}
