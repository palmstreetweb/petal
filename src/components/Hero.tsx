"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { content } from "@/lib/content";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const blob1Y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const { hero } = content;

  return (
    <section
      ref={ref}
      id="top"
      className="relative pt-[120px] pb-20 px-5 sm:px-8 min-h-[100svh] flex flex-col overflow-hidden"
    >
      {/* Background blobs */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: blob1Y }}
        aria-hidden
        className="absolute top-[15%] -left-[10%] w-[34rem] h-[34rem] bg-[var(--accent-soft)] blob-1 opacity-60 blur-xl float-slow"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: blob2Y }}
        aria-hidden
        className="absolute bottom-[5%] -right-[5%] w-[28rem] h-[28rem] bg-[var(--bg-warm)] blob-2 opacity-90 blur-md float-soft"
      />
      <div className="warm-grain" />

      <div className="relative max-w-[1320px] mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Text */}
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 text-[var(--ink-muted)] text-xs sm:text-sm uppercase tracking-[0.28em] mb-6"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-[var(--accent)]" aria-hidden>
              <circle cx="12" cy="12" r="3" />
              <ellipse cx="12" cy="5" rx="3" ry="4" />
              <ellipse cx="12" cy="19" rx="3" ry="4" />
              <ellipse cx="5" cy="12" rx="4" ry="3" />
              <ellipse cx="19" cy="12" rx="4" ry="3" />
            </svg>
            <span>{hero.kicker}</span>
          </motion.div>

          <h1
            className="font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.02em] text-[var(--ink)] mb-8"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            {hero.headline.split(" ").map((w, i) => (
              <motion.span
                key={`${w}-${i}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30, filter: "blur(8px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 + i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block mr-[0.18em]"
                style={{
                  fontStyle: i === 0 || i === hero.headline.split(" ").length - 1 ? "italic" : "normal",
                  color: i === hero.headline.split(" ").length - 1 ? "var(--accent-deep)" : "var(--ink)",
                  fontWeight: 400,
                }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-[var(--ink-muted)] text-lg leading-relaxed max-w-[44ch] mb-10"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center justify-center gap-3 bg-[var(--ink)] text-[var(--bg)] px-7 py-4 rounded-full text-sm font-medium hover:bg-[var(--accent-deep)] transition-colors"
            >
              {hero.primaryCta.name}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={hero.secondaryCta.href}
              className="group inline-flex items-center justify-center gap-3 bg-transparent text-[var(--ink)] border border-[var(--ink)]/20 px-7 py-4 rounded-full text-sm font-medium hover:border-[var(--ink)] transition-colors"
            >
              {hero.secondaryCta.name}
            </a>
          </motion.div>
        </div>

        {/* Image — organic blob crop */}
        <div className="lg:col-span-5 relative">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imgY }}
            className="relative aspect-[4/5] w-full max-w-[420px] mx-auto"
          >
            <div className="absolute inset-0 blob-3 overflow-hidden">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>
            {/* Floating petal accents */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1.0 }}
              className="absolute -top-4 -right-4 w-20 h-20 bg-[var(--accent)] blob-2 float-soft"
            />
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1.2 }}
              className="absolute -bottom-8 -left-6 w-28 h-28 bg-[var(--leaf)] blob-1 float-slow opacity-90"
            />
          </motion.div>
          {/* Scratch note */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="hidden sm:block absolute -bottom-10 right-2 max-w-[200px] text-right"
          >
            <p className="font-serif italic text-[var(--ink-muted)] text-base leading-snug" style={{ fontFamily: "var(--font-display), serif" }}>
              &ldquo;ranunculus &amp; sweet pea — cut May 18, dawn.&rdquo;
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
