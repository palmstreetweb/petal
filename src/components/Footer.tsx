import { business } from "@/lib/business";
import { content } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  const slug = business.name.toLowerCase().replace(/\s+/g, "-");
  return (
    <footer className="relative px-5 sm:px-8 pt-24 pb-10 bg-[var(--bg)] overflow-hidden border-t border-[var(--rule)]">
      <div className="max-w-[1320px] mx-auto">
        {/* Big script wordmark */}
        <div className="mb-14 select-none overflow-hidden">
          <div
            className="text-[clamp(5rem,22vw,20rem)] leading-[0.85] tracking-[-0.04em] text-[var(--accent-deep)] italic font-serif"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            {business.name.toLowerCase()}.
          </div>
        </div>

        {/* Hours strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-14 items-start">
          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-3 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              Hours
            </div>
            <p className="font-serif text-2xl italic text-[var(--ink)]" style={{ fontFamily: "var(--font-display), serif" }}>
              By appointment.
            </p>
          </div>
          <ul className="md:col-span-8 space-y-2 text-[var(--ink-muted)] text-sm">
            {business.hours.map((h) => (
              <li key={h} className="flex items-baseline gap-3">
                <span className="text-[var(--accent)] mt-1 text-xs flex-shrink-0">✿</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-5 text-[var(--ink-muted)] text-sm leading-relaxed max-w-[34ch]">
              {business.tagline}
            </p>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[var(--ink-muted)] mb-4">
              Studio
            </h4>
            <address className="not-italic text-sm text-[var(--ink)] leading-relaxed space-y-1">
              <div>{business.address}</div>
              <div>
                <a href={`tel:${business.phone}`} className="hover:text-[var(--accent-deep)] transition-colors hand-underline">
                  {business.phone}
                </a>
              </div>
              <div>
                <a href={`mailto:${business.email}`} className="hover:text-[var(--accent-deep)] transition-colors hand-underline">
                  {business.email}
                </a>
              </div>
            </address>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[var(--ink-muted)] mb-4">
              Wander
            </h4>
            <ul className="space-y-2">
              {content.nav.links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-sm text-[var(--ink)] hover:text-[var(--accent-deep)] transition-colors hand-underline">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[var(--ink-muted)] mb-4">
              Follow
            </h4>
            <ul className="space-y-2">
              {business.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--ink)] hover:text-[var(--accent-deep)] transition-colors hand-underline"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--rule)] pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <p>{content.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {content.footer.links.map((l) => (
              <a key={l.name} href={l.href} className="hover:text-[var(--accent-deep)] transition-colors">
                {l.name}
              </a>
            ))}
            <a
              href={`https://palmstreetweb.design?utm_source=${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-deep)] transition-colors"
            >
              Website by Palm Street Web ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
