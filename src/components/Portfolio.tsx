"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Portfolio() {
  const prefersReducedMotion = useReducedMotion();
  const { portfolio } = content;

  return (
    <section
      id="portfolio"
      className="relative px-5 sm:px-8 py-28 sm:py-36 bg-[var(--bg-warm)] overflow-hidden"
    >
      <div className="warm-grain" />
      <div className="relative max-w-[1320px] mx-auto">
        <div className="flex items-center gap-3 text-[var(--ink-muted)] text-xs uppercase tracking-[0.28em] mb-6">
          <span className="h-px w-10 bg-[var(--accent)]" />
          {portfolio.kicker}
        </div>
        <h2
          className="font-serif text-[clamp(2rem,5vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)] max-w-[20ch] mb-16"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          {portfolio.heading.split(" ").map((w, i, arr) => (
            <span key={i} className={i >= arr.length - 2 ? "italic text-[var(--accent-deep)]" : ""}>
              {w}{i < arr.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-20 gap-x-10">
          {portfolio.stories.map((s, i) => (
            <motion.li
              key={s.slug}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{
                duration: 0.8,
                delay: (i % 2) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`${i % 2 === 1 ? "md:mt-24" : ""} group`}
            >
              <div className="relative aspect-[4/5] mb-7 overflow-hidden">
                <div className={`absolute inset-0 ${i % 3 === 0 ? "blob-1" : i % 3 === 1 ? "blob-2" : "blob-3"} overflow-hidden`}>
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                </div>
              </div>
              {/* Palette */}
              <div className="flex items-center gap-1.5 mb-5">
                {s.palette.map((c, idx) => (
                  <span
                    key={idx}
                    className="w-4 h-4 rounded-full border border-[var(--ink)]/15"
                    style={{ background: c }}
                  />
                ))}
                <span className="ml-2 text-[10px] uppercase tracking-[0.25em] text-[var(--ink-faint)]">
                  Palette · {s.season}
                </span>
              </div>
              <h3
                className="font-serif text-2xl sm:text-3xl text-[var(--ink)] leading-tight mb-1"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                <span className="italic">{s.client}</span>
              </h3>
              <div className="text-sm text-[var(--accent-deep)] mb-1">{s.occasion}</div>
              <div className="text-xs uppercase tracking-[0.22em] text-[var(--ink-faint)] mb-4">
                {s.setting}
              </div>
              <p className="text-[var(--ink-muted)] leading-relaxed max-w-[50ch]">{s.body}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
