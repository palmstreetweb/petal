"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const { faq } = content;

  return (
    <section
      id="faq"
      className="relative px-5 sm:px-8 py-28 sm:py-36 bg-[var(--bg-soft)]"
    >
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 text-[var(--ink-muted)] text-xs uppercase tracking-[0.28em] mb-6">
            <span className="h-px w-10 bg-[var(--accent)]" />
            Asked &amp; answered
          </div>
          <h2
            className="font-serif text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.04] tracking-[-0.02em] text-[var(--ink)]"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            <span className="italic">{faq.heading}</span>
          </h2>
        </div>
        <ul className="lg:col-span-8 space-y-3">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li
                key={item.question}
                className="bg-[var(--bg)] rounded-3xl border border-[var(--rule)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="w-full grid grid-cols-12 gap-4 px-7 py-6 text-left items-center group"
                >
                  <span className="col-span-10 sm:col-span-11">
                    <span
                      className="font-serif text-lg sm:text-xl text-[var(--ink)] leading-snug"
                      style={{ fontFamily: "var(--font-display), serif" }}
                    >
                      {item.question}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="col-span-2 sm:col-span-1 justify-self-end text-[var(--accent-deep)] text-2xl leading-none w-9 h-9 rounded-full bg-[var(--accent-soft)] flex items-center justify-center"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={prefersReducedMotion ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-7 pb-7 text-[var(--ink-muted)] leading-relaxed max-w-[60ch]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
