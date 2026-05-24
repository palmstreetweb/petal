"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Hands() {
  const prefersReducedMotion = useReducedMotion();
  const { hands } = content;

  return (
    <section
      id="hands"
      className="relative px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[var(--ink-muted)] text-xs uppercase tracking-[0.28em] mb-6">
              <span className="h-px w-10 bg-[var(--accent)]" />
              {hands.kicker}
            </div>
            <h2
              className="font-serif text-[clamp(2rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)] max-w-[22ch]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {hands.heading.split(" ").map((w, i, arr) => (
                <span key={i} className={i === arr.length - 2 || i === arr.length - 1 ? "italic text-[var(--accent-deep)]" : ""}>
                  {w}{i < arr.length - 1 ? " " : ""}
                </span>
              ))}
            </h2>
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {hands.people.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={`/hands/${p.slug}`}
                className="group block"
                aria-label={`Read about ${p.name}`}
              >
                <div className="relative aspect-[4/5] mb-5 overflow-hidden">
                  <div className={`absolute inset-0 ${i % 4 === 0 ? "blob-1" : i % 4 === 1 ? "blob-2" : i % 4 === 2 ? "blob-3" : "blob-1"} overflow-hidden`}>
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
                <h3
                  className="font-serif text-2xl text-[var(--ink)] leading-tight mb-1"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  <span className="italic">{p.name}</span>
                </h3>
                <div className="text-xs uppercase tracking-[0.22em] text-[var(--accent-deep)] mb-3">
                  {p.role}
                </div>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-4">{p.cameo}</p>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[var(--ink)] hand-underline group-hover:text-[var(--accent-deep)]">
                  Read more →
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
