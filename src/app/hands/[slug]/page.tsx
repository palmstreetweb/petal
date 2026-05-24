import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { content } from "@/lib/content";
import { business } from "@/lib/business";

export function generateStaticParams() {
  return content.hands.people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const person = content.hands.people.find((p) => p.slug === slug);
  if (!person) return { title: business.name };
  return {
    title: `${person.name} — ${business.name}`,
    description: person.cameo,
  };
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const person = content.hands.people.find((p) => p.slug === slug);
  if (!person) notFound();

  const idx = content.hands.people.findIndex((p) => p.slug === slug);
  const next = content.hands.people[(idx + 1) % content.hands.people.length];

  return (
    <>
      <Nav />
      <main className="flex-grow pt-[120px] sm:pt-[140px]">
        <article className="px-5 sm:px-8 pb-24">
          <div className="max-w-[1100px] mx-auto">
            <Link
              href="/#hands"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] hover:text-[var(--accent-deep)] transition-colors mb-12 hand-underline"
            >
              ← Back to the studio
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] lg:sticky lg:top-32">
                  <div className="absolute inset-0 blob-1 overflow-hidden">
                    <Image
                      src={person.image.src}
                      alt={person.image.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 right-4 bg-[var(--bg)] px-5 py-3 rounded-full shadow-md flex items-center gap-3 border border-[var(--rule)]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[var(--accent)]" aria-hidden>
                      <ellipse cx="12" cy="6" rx="3" ry="5" />
                      <ellipse cx="6" cy="13" rx="5" ry="3" />
                      <ellipse cx="18" cy="13" rx="5" ry="3" />
                      <ellipse cx="12" cy="18" rx="3" ry="4" />
                    </svg>
                    <span className="text-xs uppercase tracking-[0.18em] text-[var(--ink)]">{person.role.split(" ")[0]}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-6">
                  <span className="h-px w-10 bg-[var(--accent)]" />
                  No. {String(idx + 1).padStart(2, "0")} of {content.hands.people.length}
                </div>
                <h1
                  className="font-serif text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.02em] text-[var(--ink)] mb-3"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  <span className="italic text-[var(--accent-deep)]">{person.name}</span>
                </h1>
                <div className="text-sm text-[var(--ink-muted)] uppercase tracking-[0.22em] mb-10">
                  {person.role}
                </div>

                <div className="space-y-7 text-[var(--ink-muted)] text-lg leading-[1.75] max-w-[60ch]">
                  {person.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-14 bg-[var(--bg-soft)] rounded-[28px] p-8 border border-[var(--rule)]">
                  <h2 className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-5">
                    Three current favorites
                  </h2>
                  <ul className="space-y-4">
                    {person.favorites.map((f, i) => (
                      <li key={i} className="flex items-baseline gap-4">
                        <span className="text-[var(--accent)] text-xs mt-1">✿</span>
                        <span className="font-serif italic text-xl text-[var(--ink)] leading-relaxed" style={{ fontFamily: "var(--font-display), serif" }}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-14 pt-10 border-t border-[var(--rule)]">
                  <div className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-3">
                    Next pair of hands
                  </div>
                  <Link
                    href={`/hands/${next.slug}`}
                    className="group inline-flex items-baseline gap-4 text-[var(--ink)] hover:text-[var(--accent-deep)] transition-colors"
                  >
                    <span className="font-serif text-3xl sm:text-4xl italic" style={{ fontFamily: "var(--font-display), serif" }}>
                      {next.name}
                    </span>
                    <span className="text-[var(--accent-deep)] transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
