"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Letter() {
  const prefersReducedMotion = useReducedMotion();
  const { letter } = content;

  return (
    <section
      id="letter"
      className="relative px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Image with organic mask */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[5/6] w-full max-w-[440px]"
          >
            <div className="absolute inset-0 blob-1 overflow-hidden">
              <Image
                src={letter.image.src}
                alt={letter.image.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
              />
            </div>
            {/* Sticker label */}
            <div className="absolute -bottom-6 left-6 bg-[var(--bg)] px-5 py-4 rounded-full shadow-md flex items-center gap-3 border border-[var(--rule)]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[var(--accent)]" aria-hidden>
                <ellipse cx="12" cy="6" rx="3" ry="5" />
                <ellipse cx="6" cy="13" rx="5" ry="3" />
                <ellipse cx="18" cy="13" rx="5" ry="3" />
                <ellipse cx="12" cy="18" rx="3" ry="4" />
              </svg>
              <div className="text-xs uppercase tracking-[0.18em] text-[var(--ink)]">
                Hand-grown, Dogpatch SF
              </div>
            </div>
          </motion.div>
        </div>

        {/* Letter body */}
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 text-[var(--ink-muted)] text-xs uppercase tracking-[0.28em] mb-6"
          >
            <span className="h-px w-10 bg-[var(--accent)]" />
            {letter.kicker}
          </motion.div>
          <h2
            className="font-serif text-[clamp(2rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.02em] text-[var(--ink)] mb-10 max-w-[18ch]"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            {letter.heading.split(" ").map((w, i, arr) => (
              <span key={i} className={i === arr.length - 2 || i === arr.length - 1 ? "italic text-[var(--accent-deep)]" : ""}>
                {w}{i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <div className="space-y-6 text-[var(--ink-muted)] text-lg leading-[1.75] max-w-[58ch]">
            {letter.body.map((p, i) => (
              <motion.p
                key={i}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col gap-1"
          >
            <p className="font-serif italic text-[var(--ink)] text-lg" style={{ fontFamily: "var(--font-display), serif" }}>
              {letter.signoff}
            </p>
            <p
              className="font-serif italic text-[var(--accent-deep)] text-3xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {letter.signature}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
