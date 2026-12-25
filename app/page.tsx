import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import DirectorySearch from "@/components/DirectorySearch";
import ListingCard from "@/components/ListingCard";
import Reveal from "@/components/Reveal";
import HeroPaws from "@/components/HeroPaws";
import { getFeaturedListings } from "@/lib/listings";
import { DIRECTORY, FEATURED_CATEGORIES } from "@/lib/directory";
import { SITE } from "@/lib/siteConfig";

export const metadata: Metadata = { alternates: { canonical: "/" } };
import { HERO_PHOTOS, CATEGORY_PHOTOS } from "@/lib/photos";
import { PUBLIC_ARTICLES } from "@/content/articles";

// Homepage — "Arena" template of the membership-website skill: the directory
// IS the product, so the hero is the search bar. Trust band uses process
// facts only (never invented counts, testimonials, or fake "live activity").
// Photos (option B, Wikimedia Commons): hero snapshot stack + category
// card images; credits in lib/photos.ts → /photo-credits.
// Motion: .rise stagger on load, <Reveal> on scroll, hero paws + blobs,
// attraction-type marquee — all off under reduce-motion.
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function HomePage() {
  const featured = await getFeaturedListings(6);
  // Doubled so the marquee loops seamlessly (track slides by -50%).
  const marqueeTypes = [...DIRECTORY.categories, ...DIRECTORY.categories];
  const guides = PUBLIC_ARTICLES.filter((a) => a.category === "Hiring Guides" || a.category === "Safety").slice(0, 3);

  return (
    <>
      {/* ── Search hero ── */}
      <section
        className="hero-stage hero-dots px-6 pb-24 pt-16 sm:pb-32 sm:pt-24"
        style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 52%, #1D4ED8 100%)" }}
      >
        <HeroPaws />
        <div className="mx-auto grid max-w-6xl items-center gap-12 text-center lg:grid-cols-[1.15fr_.85fr] lg:text-left">
        <div>
          <p
            className="rise inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ ...d(0), color: "#FDBA74", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)" }}
          >
            <span className="pulse-dot" /> Petting zoos · Pony rides · Beer burros · Goat yoga
          </p>
          <h1 className="rise mt-5 text-4xl text-white sm:text-[3.4rem] sm:leading-[1.08]" style={d(90)}>
            Find animal attractions for your <span className="hero-mark">next event</span>
          </h1>
          <p className="rise mx-auto mt-5 max-w-xl text-[17px] leading-relaxed lg:mx-0" style={{ ...d(180), color: "#DBEAFE" }}>
            The national directory of petting zoos, pony rides, and other animal
            attractions. Search by type, state, and city, then send a booking
            request right from the listing.
          </p>
          <div className="rise hero-search mx-auto mt-8 max-w-xl lg:mx-0" style={d(270)}>
            <DirectorySearch />
          </div>
          <ul className="rise hero-assure mt-6" style={d(360)}>
            <li><Icon name="check" /> Free to search</li>
            <li><Icon name="check" /> No account needed</li>
            <li><Icon name="check" /> {DIRECTORY.categories.length} attraction types</li>
          </ul>
        </div>
        {/* Snapshot stack: three tilted photos. Decorative alongside the
            headline, so alt text stays short. Credits: /photo-credits */}
        <div className="rise photo-stack mx-auto w-full max-w-md" style={d(420)}>
          {HERO_PHOTOS.map((p, i) => (
            <Image key={p.src} src={p.src} alt={p.alt} width={640} height={480}
              sizes="(min-width: 1024px) 280px, 60vw" preload={i === 0} className={`snap snap-${i + 1}`} />
          ))}
        </div>
        </div>
      </section>

      {/* ── Trust band: process facts, not invented numbers. Cards overlap
          the hero's bottom edge. ── */}
      <section className="trust-band">
        <div className="wrap grid grid-cols-1 gap-4 sm:grid-cols-3">
          {([
            { t: "Free to search", s: "Browse every listing at no cost. No account needed.", i: "search" },
            { t: "Request availability", s: "Send your date and event details right from a listing.", i: "doc" },
            { t: "Nationwide", s: "Search by attraction type, state, and city.", i: "paw" },
          ] as const).map((x, i) => (
            <Reveal key={x.t} delay={i * 110} className="trust-card">
              <span className="hp-ic"><Icon name={x.i} /></span>
              <div>
                <p className="display text-base" style={{ color: "var(--ink)" }}>{x.t}</p>
                <p className="mt-0.5 text-sm" style={{ color: "var(--ink-3)" }}>{x.s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Every attraction type, scrolling ── */}
      <section aria-label="Attraction types in the directory" style={{ borderBottom: "1px solid var(--rule)" }}>
        <div className="marquee py-4">
          <div className="marquee-track">
            {marqueeTypes.map((c, i) => (
              <Link
                key={`${c.slug}-${i}`}
                href={`/directory/${c.slug}`}
                aria-hidden={i >= DIRECTORY.categories.length ? true : undefined}
                tabIndex={i >= DIRECTORY.categories.length ? -1 : undefined}
                className="whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold !no-underline transition-colors hover:bg-[var(--blue-wash)]"
                style={{ border: "1px solid var(--rule)", color: "var(--ink-2)" }}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Browse by attraction</p>
            <h2 className="mt-2 text-2xl sm:text-3xl">What are you planning?</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_CATEGORIES.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 110 + Math.floor(i / 3) * 60}>
                <Link href={`/directory/${c.slug}`} className="card card-hover cat-card flex h-full flex-col overflow-hidden !no-underline">
                  {CATEGORY_PHOTOS[c.slug] && (
                    <div className="cat-photo">
                      <Image src={CATEGORY_PHOTOS[c.slug].src} alt={CATEGORY_PHOTOS[c.slug].alt} width={800} height={600}
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <h3 className="text-lg">{c.name}</h3>
                    <p className="text-sm" style={{ color: "var(--ink-2)" }}>{c.blurb}</p>
                    <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-semibold" style={{ color: "var(--blue)" }}>
                      Browse {c.name.toLowerCase()} <Icon name="right" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 text-center" delay={120}>
            <Link href="/directory" className="text-sm font-semibold" style={{ color: "var(--blue)" }}>
              See all {DIRECTORY.categories.length} attraction types →
            </Link>
            <p className="mt-3 text-xs" style={{ color: "var(--ink-3)" }}>
              Photos from Wikimedia Commons. <Link href="/photo-credits" style={{ color: "var(--ink-3)" }} className="underline">Photo credits</Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── How it works, both audiences ── */}
      <section className="section" style={{ background: "var(--ground-2)" }}>
        <div className="wrap grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal className="how-card">
            <p className="eyebrow">Planning an event?</p>
            <h2 className="mt-2 text-2xl">Find and book in three steps</h2>
            <ol className="how-steps mt-7">
              {[
                ["Search your area", "Filter by attraction type, state, and city."],
                ["Compare listings", "See what each business offers and where it travels."],
                ["Request availability", "Send your date and details from the listing. Free, no account needed."],
              ].map(([h, p], i) => (
                <li key={h}>
                  <span className="how-no">{i + 1}</span>
                  <div>
                    <h3 className="text-base">{h}</h3>
                    <p>{p}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/directory" className="btn btn-ghost mt-7">Browse the directory <Icon name="right" /></Link>
          </Reveal>
          <Reveal delay={150} className="how-card how-card-op">
            <p className="eyebrow">Run an attraction?</p>
            <h2 className="mt-2 text-2xl">Get found by event planners</h2>
            <p className="how-price mt-4">
              <b>$149</b> a year <span>· 7-day money-back guarantee</span>
            </p>
            <ul className="ticks mt-5">
              <li><Icon name="check" /> A public listing planners can find, with booking requests sent to your inbox</li>
              <li><Icon name="check" /> A 20-lesson marketing course and printable business tools</li>
              <li><Icon name="check" /> Partner discounts: rentals, hosting, business tools, and more</li>
              <li><Icon name="check" /> The {SITE.name} member badge for your website and booth</li>
            </ul>
            <div className="herocta mt-7">
              <Link href="/join" className="btn btn-primary">Join PAWS</Link>
              <Link href="/benefits" className="btn btn-ghost">See all benefits</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Featured members ── */}
      {featured.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">The directory</p>
                <h2 className="mt-2 text-2xl sm:text-3xl">Featured members</h2>
              </div>
              <Link href="/directory" className="btn btn-ghost">Browse all members</Link>
            </Reveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((l, i) => (
                <Reveal key={l.id} delay={(i % 3) * 110}>
                  <ListingCard listing={l} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Planning guides (public /learn articles) ── */}
      {guides.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Planning guides</p>
                <h2 className="mt-2 text-2xl sm:text-3xl">Know what to ask before you book</h2>
              </div>
              <Link href="/learn" className="btn btn-ghost">All guides</Link>
            </Reveal>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {guides.map((a, i) => (
                <Reveal key={a.slug} delay={i * 110}>
                  <Link href={`/learn/${a.slug}`} className="card card-hover guide-card flex h-full flex-col gap-2 p-6 !no-underline">
                    <span className="guide-tag">{a.category}</span>
                    <h3 className="text-lg">{a.title}</h3>
                    <p className="text-sm" style={{ color: "var(--ink-2)" }}>{a.summary}</p>
                    <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-semibold" style={{ color: "var(--blue)" }}>
                      Read the guide <Icon name="right" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS: insert here once real quotes with permission exist */}

      {/* ── Join CTA ── */}
      <section className="hero-stage hero-dots px-6 py-16 text-center sm:py-20" style={{ background: "linear-gradient(135deg, #1E3A8A, #2563EB)" }}>
        <HeroPaws />
        <Reveal>
          <h2 className="text-2xl text-white sm:text-3xl">Put your attraction in front of event planners</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px]" style={{ color: "#DBEAFE" }}>
            $149 a year with a 7-day money-back guarantee. Includes your public listing, a
            leads inbox, partner discounts, and the member guide library.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/get-listed" className="btn btn-primary">Claim your listing</Link>
            <Link href="/join" className="btn" style={{ background: "#fff", color: "var(--blue)" }}>
              New here? Become a member
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
