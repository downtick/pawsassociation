import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ListingCard from "@/components/ListingCard";
import { searchListings, getCitiesWithListings, getCategoryCountsInState } from "@/lib/listings";
import { DIRECTORY, getCategory, stateFromSlug, withArticle } from "@/lib/directory";
import { SITE } from "@/lib/siteConfig";

// /directory/[category]/[state] — programmatic SEO page. Only linked from
// pages when the state actually has members (thin pages hurt), but the route
// itself still renders a useful empty state if visited directly.

function resolveCategory(slug: string) {
  if (slug === "all") return { slug: undefined, name: "Animal attractions", noun: "attractions", singular: "animal attraction" };
  const cat = getCategory(slug);
  return cat ? { slug: cat.slug, name: cat.name, noun: cat.name.toLowerCase(), singular: cat.singular } : null;
}

const tc = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateMetadata({ params }: { params: Promise<{ category: string; state: string }> }): Promise<Metadata> {
  const { category, state } = await params;
  const cat = resolveCategory(category);
  const st = stateFromSlug(state);
  if (!cat || !st) return {};
  const n = (await getCitiesWithListings(st.abbr, cat.slug).catch(() => [])).length;
  return {
    title: `${cat.name} in ${st.name}: Find ${withArticle(tc(cat.singular))} Near You`,
    alternates: { canonical: `/directory/${category.toLowerCase()}/${state.toLowerCase()}` },
    description: `Find ${withArticle(cat.singular)} near you in ${st.name}${n > 0 ? `, listed by city across ${n} ${n === 1 ? "city" : "cities"}` : ""}. Book for birthday parties, schools, fairs, and events. Free to search, and you can send a booking request right from each listing.`,
  };
}

export default async function StatePage({ params }: { params: Promise<{ category: string; state: string }> }) {
  const { category, state } = await params;
  const cat = resolveCategory(category);
  const st = stateFromSlug(state);
  if (!cat || !st) notFound();

  const [results, cities, catCounts] = await Promise.all([
    searchListings({ categorySlug: cat.slug, stateAbbr: st.abbr }),
    getCitiesWithListings(st.abbr, cat.slug),
    getCategoryCountsInState(st.abbr),
  ]);

  // Real totals (results is capped at 60 cards) and page-specific intro text
  // built from this state's own data, so state pages don't read as one
  // template with the names swapped.
  const total = cities.reduce((n, c) => n + c.count, 0) || results.length;
  // Only name "most are near X" when the top cities actually stand out
  // (a 1-1-1 tie would just list the alphabetically first cities).
  const topCities = [...cities].sort((a, b) => b.count - a.count).slice(0, 3).filter((c) => c.count > 1);
  const others = DIRECTORY.categories
    .filter((c) => c.slug !== cat.slug && (catCounts.get(c.slug) ?? 0) > 0)
    .map((c) => ({ slug: c.slug, name: c.name, count: catCounts.get(c.slug) ?? 0 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const listOf = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

  return (
    <section className="section">
      <div className="wrap">
        <nav className="text-xs" style={{ color: "var(--ink-3)" }} aria-label="Breadcrumb">
          <Link href="/directory" style={{ color: "var(--blue)" }}>Directory</Link>
          {" / "}
          <Link href={`/directory/${category}`} style={{ color: "var(--blue)" }}>{cat.name}</Link>
          {" / "}{st.name}
        </nav>
        <h1 className="mt-3 text-3xl">{cat.name} in {st.name}</h1>
        <p className="lede mt-3">
          {total > 0
            ? `${total.toLocaleString("en-US")} ${total === 1 ? "business" : "businesses"} listed in ${st.name}${cities.length > 1 ? ` across ${cities.length} cities` : ""}.`
            : `No ${cat.noun} are listed in ${st.name} yet.`}
        </p>
        {total > 0 && (
          <p className="mt-3 max-w-3xl text-[15px]" style={{ color: "var(--ink-2)" }}>
            {topCities.length > 0 &&
              `Most ${cat.noun} listed in ${st.name} are based in or near ${listOf(topCities.map((c) => c.city))}. `}
            Many travel to birthday parties, schools, churches, fairs and company events, so check each
            listing&apos;s service area. Before you book, ask for the operator&apos;s rates, what the animals
            need on site (shade, water, a level spot to set up), and a certificate of insurance if your venue
            requires one.
          </p>
        )}
        {others.length > 0 && (
          <p className="mt-3 max-w-3xl text-sm" style={{ color: "var(--ink-3)" }}>
            Also in {st.name}:{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                {i > 0 && " · "}
                <Link href={`/directory/${o.slug}/${state}`} style={{ color: "var(--blue)" }}>
                  {o.name} ({o.count})
                </Link>
              </span>
            ))}
          </p>
        )}

        {cities.length > 1 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/directory/${category}/${state}/${c.slug}`}
                  className="inline-block rounded-full border px-3.5 py-1.5 text-sm font-medium"
                  style={{ borderColor: "var(--rule)", color: "var(--ink-2)" }}
                >
                  {c.city} ({c.count})
                </Link>
              </li>
            ))}
          </ul>
        )}

        {results.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        ) : (
          <div className="panel mx-auto mt-8 max-w-lg text-center">
            <p className="text-sm" style={{ color: "var(--ink-2)" }}>
              Operate in {st.name}? <Link href="/join" className="font-semibold" style={{ color: "var(--blue)" }}>Join {SITE.name}</Link> and
              be the first listed here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
