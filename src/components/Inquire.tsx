"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import { business } from "@/lib/business";
import OccasionSelector from "./OccasionSelector";
import DateField from "./DateField";

const OCCASIONS = [
  "A slow wedding",
  "A long-table dinner",
  "A monthly standing letter",
  "An editorial commission",
  "Something else entirely",
];

export default function Inquire() {
  const prefersReducedMotion = useReducedMotion();
  const { inquire } = content;

  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("");
  const [story, setStory] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Tell us your name.";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) next.email = "We need an email to write back.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <section
      id="inquire"
      className="relative px-5 sm:px-8 py-28 sm:py-36 bg-[var(--accent-soft)] overflow-hidden"
    >
      {/* Floral SVG corner */}
      <div aria-hidden className="absolute -top-16 -right-16 w-72 h-72 opacity-50 float-slow text-[var(--accent)]">
        <svg viewBox="0 0 200 200" fill="currentColor">
          <circle cx="100" cy="100" r="30" />
          <ellipse cx="100" cy="50" rx="22" ry="38" />
          <ellipse cx="100" cy="150" rx="22" ry="38" />
          <ellipse cx="50" cy="100" rx="38" ry="22" />
          <ellipse cx="150" cy="100" rx="38" ry="22" />
        </svg>
      </div>

      <div className="relative max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 text-[var(--ink)] text-xs uppercase tracking-[0.28em] mb-6">
            <span className="h-px w-10 bg-[var(--accent-deep)]" />
            {inquire.kicker}
          </div>
          <h2
            className="font-serif text-[clamp(2rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)] mb-6"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            <span className="italic">{inquire.heading}</span>
          </h2>
          <p className="text-[var(--ink-muted)] leading-relaxed max-w-[44ch]">{inquire.body}</p>

          <div className="mt-10 pt-10 border-t border-[var(--ink)]/10 space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="text-xs uppercase tracking-[0.22em] text-[var(--ink-faint)] w-20">Studio</span>
              <span className="text-[var(--ink)]">{business.address}</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-xs uppercase tracking-[0.22em] text-[var(--ink-faint)] w-20">Email</span>
              <a href={`mailto:${business.email}`} className="text-[var(--ink)] hover:text-[var(--accent-deep)] transition-colors hand-underline">
                {business.email}
              </a>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-xs uppercase tracking-[0.22em] text-[var(--ink-faint)] w-20">Phone</span>
              <a href={`tel:${business.phone}`} className="text-[var(--ink)] hover:text-[var(--accent-deep)] transition-colors hand-underline">
                {business.phone}
              </a>
            </div>
          </div>

          <p className="mt-10 text-sm italic text-[var(--ink-muted)] leading-relaxed max-w-[44ch] border-t border-[var(--ink)]/10 pt-6">
            {inquire.smallprint}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-[var(--bg)] rounded-[36px] p-8 sm:p-10 shadow-md border border-[var(--rule)]">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="py-12 text-center"
                >
                  <motion.div
                    initial={prefersReducedMotion ? { scale: 1 } : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto w-20 h-20 bg-[var(--accent-soft)] blob-2 flex items-center justify-center mb-6"
                  >
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" className="text-[var(--accent-deep)]" aria-hidden>
                      <circle cx="12" cy="12" r="4" />
                      <ellipse cx="12" cy="5" rx="3" ry="5" />
                      <ellipse cx="12" cy="19" rx="3" ry="5" />
                      <ellipse cx="5" cy="12" rx="5" ry="3" />
                      <ellipse cx="19" cy="12" rx="5" ry="3" />
                    </svg>
                  </motion.div>
                  <h3
                    className="font-serif text-3xl text-[var(--ink)] mb-4 italic"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    Letter received.
                  </h3>
                  <p className="text-[var(--ink-muted)] max-w-[38ch] mx-auto leading-relaxed">
                    A reply for <span className="text-[var(--accent-deep)]">{occasion.toLowerCase()}</span> is on its way to {email}. The studio responds in the order letters arrive — usually within a week.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setRoom("");
                      setStory("");
                      setDate("");
                    }}
                    className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--ink)] hand-underline"
                  >
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-6"
                >
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="name"
                      className="block text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Olivia & Adam"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-err" : undefined}
                      className="w-full px-5 py-4 bg-[var(--bg)] border border-[var(--ink)]/15 rounded-full text-[var(--ink)] font-serif italic text-lg focus:border-[var(--accent)] focus:[box-shadow:0_0_0_3px_var(--accent-soft)] hover:border-[var(--accent)] transition-shadow"
                      style={{ fontFamily: "var(--font-display), serif" }}
                    />
                    {errors.name && (
                      <p id="name-err" className="mt-2 text-xs text-[var(--accent-deep)] italic">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-2"
                    >
                      Email to write back to
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@email.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-err" : undefined}
                      className="w-full px-5 py-4 bg-[var(--bg)] border border-[var(--ink)]/15 rounded-full text-[var(--ink)] font-serif italic text-lg focus:border-[var(--accent)] focus:[box-shadow:0_0_0_3px_var(--accent-soft)] hover:border-[var(--accent)] transition-shadow"
                      style={{ fontFamily: "var(--font-display), serif" }}
                    />
                    {errors.email && (
                      <p id="email-err" className="mt-2 text-xs text-[var(--accent-deep)] italic">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <OccasionSelector
                    id="occasion"
                    label="The occasion"
                    value={occasion}
                    onChange={setOccasion}
                    options={OCCASIONS}
                  />

                  <DateField id="date" label="A date or season" value={date} onChange={setDate} />

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="room"
                      className="block text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-2"
                    >
                      Where will the flowers live
                    </label>
                    <input
                      id="room"
                      type="text"
                      value={room}
                      onChange={(e) => setRoom(e.target.value)}
                      placeholder="A back garden, a long-table restaurant, a windowsill…"
                      className="w-full px-5 py-4 bg-[var(--bg)] border border-[var(--ink)]/15 rounded-full text-[var(--ink)] font-serif italic text-lg focus:border-[var(--accent)] focus:[box-shadow:0_0_0_3px_var(--accent-soft)] hover:border-[var(--accent)] transition-shadow"
                      style={{ fontFamily: "var(--font-display), serif" }}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="story"
                      className="block text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-2"
                    >
                      Tell us about the room, the season, the people.
                    </label>
                    <textarea
                      id="story"
                      value={story}
                      onChange={(e) => setStory(e.target.value)}
                      rows={5}
                      placeholder="The room I keep picturing is…"
                      className="w-full px-5 py-4 bg-[var(--bg)] border border-[var(--ink)]/15 rounded-[28px] text-[var(--ink)] text-base leading-relaxed focus:border-[var(--accent)] focus:[box-shadow:0_0_0_3px_var(--accent-soft)] hover:border-[var(--accent)] transition-shadow resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-3 bg-[var(--ink)] text-[var(--bg)] px-7 py-4 rounded-full text-sm font-medium hover:bg-[var(--accent-deep)] transition-colors"
                  >
                    Send the letter
                    <span aria-hidden>→</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
