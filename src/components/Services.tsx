"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Services() {
  const prefersReducedMotion = useReducedMotion();
  const { services } = content;

  return (
    <section
      id="services"
      className="relative px-5 sm:px-8 py-28 sm:py-36 bg-[var(--bg-soft)] overflow-hidden"
    >
      {/* Decorative blob */}
      <div aria-hidden className="absolute top-0 right-[-10%] w-[24rem] h-[24rem] bg-[var(--accent-soft)] blob-2 opacity-50 blur-2xl float-soft pointer-events-none" />
      <div className="warm-grain" />

      <div className="relative max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[var(--ink-muted)] text-xs uppercase tracking-[0.28em] mb-6">
              <span className="h-px w-10 bg-[var(--accent)]" />
              {services.kicker}
            </div>
            <h2
              className="font-serif text-[clamp(2rem,5vw,4.4rem)] leading-[1.04] tracking-[-0.02em] text-[var(--ink)] max-w-[18ch]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {services.heading.split(" ").map((w, i, arr) => (
                <span key={i} className={i === arr.length - 1 ? "italic text-[var(--accent-deep)]" : ""}>
                  {w}{i < arr.length - 1 ? " " : ""}
                </span>
              ))}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[var(--ink-muted)] text-lg leading-relaxed max-w-[42ch]">
              {services.intro}
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.items.map((it, i) => (
            <motion.li
              key={it.slug}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative bg-[var(--bg)] rounded-[28px] p-8 sm:p-9 border border-[var(--rule)] hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col"
            >
              {/* Tiny corner glyph */}
              <span className="absolute top-7 right-7 w-9 h-9 rounded-full bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-deep)] text-sm font-medium">
                0{i + 1}
              </span>
              <h3
                className="font-serif text-2xl sm:text-3xl text-[var(--ink)] leading-tight mb-4 max-w-[12ch]"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {it.title.split(" ").map((w, idx, arr) => (
                  <span key={idx} className={idx === arr.length - 1 ? "italic" : ""}>
                    {w}{idx < arr.length - 1 ? " " : ""}
                  </span>
                ))}
              </h3>
              <p className="text-[var(--ink-muted)] text-sm leading-relaxed mb-6 flex-1">
                {it.blurb}
              </p>
              <ul className="space-y-2 mb-6">
                {it.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-sm text-[var(--ink)]">
                    <span className="text-[var(--accent)] mt-1.5 text-xs">✿</span>
                    {inc}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6 border-t border-[var(--rule)] flex items-baseline justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
                    Investment
                  </div>
                  <div
                    className="font-serif italic text-xl text-[var(--accent-deep)]"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {it.starting}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
                    Lead
                  </div>
                  <div className="text-xs text-[var(--ink)] mt-0.5">{it.lead}</div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
