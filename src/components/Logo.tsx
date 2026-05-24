import { business } from "@/lib/business";

type Props = { className?: string };

// Tier 3 — wordmark + bespoke single-petal mark.
// Hand-drawn SVG petal, theme-colored via currentColor.
export default function Logo({ className = "" }: Props) {
  return (
    <span
      aria-label={business.name}
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      style={{ fontFamily: "var(--font-display), Georgia, serif" }}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        aria-hidden
        className="text-[var(--accent)] -mb-0.5"
        fill="currentColor"
      >
        {/* A single tilted petal */}
        <path
          d="M12 1.5c-3.4 2.6-6 6.4-6 10.6 0 4.1 2.7 7.4 6 8.4 3.3-1 6-4.3 6-8.4 0-4.2-2.6-8-6-10.6z"
        />
        <circle cx="12" cy="13.5" r="1.6" fill="var(--bg)" />
      </svg>
      <span className="text-[1.05em] tracking-[-0.005em] leading-none italic font-medium">
        Petal
      </span>
    </span>
  );
}
