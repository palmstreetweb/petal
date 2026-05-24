"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Season() {
  const prefersReducedMotion = useReducedMotion();
  const { season } = content;

  return (
    <section
      id="season"
      className="relative px-5 sm:px-8 py-28 sm:py-36 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: heading + image */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
          <div className="flex items-center gap-3 text-[var(--ink-muted)] text-xs uppercase tracking-[0.28em] mb-6">
            <span className="h-px w-10 bg-[var(--accent)]" />
            {season.kicker}
          </div>
          <h2
            className="font-serif text-[clamp(2.5rem,6vw,5.6rem)] leading-[0.96] tracking-[-0.02em] text-[var(--ink)] mb-3"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            <span className="italic">{season.heading.split(",")[0]},</span>
            <span className="block text-[var(--accent-deep)]">{season.heading.split(",")[1]?.trim()}</span>
          </h2>
          <p className="text-[var(--ink-muted)] leading-relaxed max-w-[40ch] mb-8">
            {season.note}
          </p>
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1 }}
            className="relative aspect-square w-full max-w-[420px]"
          >
            <div className="absolute inset-0 blob-2 overflow-hidden">
              <Image
                src={season.image.src}
                alt={season.image.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-3 right-3 bg-[var(--bg)] rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] border border-[var(--rule)]">
              {season.month} cutting
            </div>
          </motion.div>
        </div>

        {/* Right: bloom list */}
        <div className="lg:col-span-7">
          <ol className="space-y-1">
            {season.blooms.map((b, i) => (
              <motion.li
                key={b.name}
                initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid grid-cols-12 gap-4 items-start py-6 sm:py-8 border-b border-[var(--rule)] hover:bg-[var(--bg-soft)] -mx-3 px-3 rounded-2xl transition-colors"
              >
                <span className="col-span-2 sm:col-span-1 pt-2">
                  <span
                    className="block w-8 h-8 rounded-full border border-[var(--rule)]"
                    style={{ background: b.hex }}
                    aria-label={`Color: ${b.name}`}
                  />
                </span>
                <div className="col-span-10 sm:col-span-5">
                  <h3
                    className="font-serif text-xl sm:text-2xl text-[var(--ink)] leading-snug"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {b.name}
                  </h3>
                  <div className="text-xs italic text-[var(--ink-faint)] mt-1">
                    {b.latin}
                  </div>
                </div>
                <p className="col-span-12 sm:col-span-6 text-[var(--ink-muted)] text-sm leading-relaxed">
                  {b.note}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
