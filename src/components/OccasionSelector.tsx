"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  label: string;
  id: string;
};

export default function OccasionSelector({ value, onChange, options, label, id }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [focusIdx, setFocusIdx] = useState(Math.max(0, options.indexOf(value)));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusIdx((i) => (i + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusIdx((i) => (i - 1 + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(options[focusIdx]);
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div ref={ref} className="relative">
      <label
        htmlFor={id}
        className="block text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-2"
      >
        {label}
      </label>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="w-full text-left px-5 py-4 bg-[var(--bg)] border border-[var(--ink)]/15 rounded-full text-[var(--ink)] font-serif text-lg italic flex items-center justify-between transition-shadow focus:[box-shadow:0_0_0_3px_var(--accent-soft)] hover:border-[var(--accent)]"
        style={{ fontFamily: "var(--font-display), serif" }}
      >
        <span>{value}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-[var(--accent-deep)] text-sm"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            tabIndex={-1}
            aria-label={label}
            aria-activedescendant={`${id}-opt-${focusIdx}`}
            onKeyDown={handleListKey}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            ref={(el) => {
              if (el && open) el.focus();
            }}
            className="absolute z-30 left-0 right-0 mt-2 bg-[var(--bg)] border border-[var(--rule)] shadow-xl rounded-3xl py-3 max-h-72 overflow-auto"
          >
            {options.map((opt, i) => {
              const selected = opt === value;
              const focused = i === focusIdx;
              return (
                <li
                  key={opt}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setFocusIdx(i)}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`px-6 py-3 cursor-pointer flex items-center justify-between text-sm transition-colors mx-2 rounded-full ${
                    focused
                      ? "bg-[var(--accent-soft)] text-[var(--accent-deep)]"
                      : "text-[var(--ink)]"
                  }`}
                >
                  <span
                    className="font-serif italic text-lg"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {opt}
                  </span>
                  {selected && <span className="text-[var(--accent-deep)] text-xs">✿</span>}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
