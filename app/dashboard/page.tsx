import Link from "next/link";
import { getCategory } from "@/lib/directory";
import { requireActiveMember } from "@/lib/access";
import { createClient } from "@/lib/supabase/server";
import { getMembershipDisplay, fullName, memberNumberLabel } from "@/lib/membership";
import Icon from "@/components/Icon";
import WelcomeTracker from "@/components/WelcomeTracker";
import type { Listing } from "@/lib/types";
import ChecklistDoneButton from "@/components/ChecklistDoneButton";
import { picksFor } from "@/content/library";
import { getArticleBySlug } from "@/content/articles";

export default async function DashboardHome({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const { welcome } = await searchParams;
  const profile = await requireActiveMember();
  const status = getMembershipDisplay(profile);
  const supabase = await createClient();

  // The member's listing + this month's lead count — the value story.
  const { data: listing } = await supabase
    .from("listings")
    .select("*")
    .eq("profile_id", profile.id)
    .maybeSingle<Listing>();

  let leadsThisMonth = 0;
  if (listing) {
    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const { count } = await supabase
      .from("leads")
      .select("id", { count: "exact", head: true })
      .eq("listing_id", listing.id)
      .gte("created_at", monthStart.toISOString());
    leadsThisMonth = count ?? 0;
  }

  // Business types on the listing, for "Picked for your business".
  let typeSlugs: string[] = [];
  if (listing) {
    const { data: cats } = await supabase
      .from("listings")
      .select("categories!category_id(slug), listing_categories(categories(slug))")
      .eq("id", listing.id)
      .maybeSingle();
    type Cat = { slug: string } | { slug: string }[] | null;
    const slugsOf = (c: Cat) => (Array.isArray(c) ? c.map((x) => x.slug) : c ? [c.slug] : []);
    typeSlugs = [
      ...new Set([
        ...slugsOf((cats?.categories ?? null) as Cat),
        ...(((cats?.listing_categories ?? []) as { categories: Cat }[]).flatMap((lc) => slugsOf(lc.categories))),
      ]),
    ];
  }
  const picks = typeSlugs.length ? picksFor(typeSlugs) : [];
  const typeNames = typeSlugs.map((t) => getCategory(t)?.name).filter(Boolean) as string[];

  // First-week checklist: detected from the listing and download log where
  // we can, ticked by hand (member_events "checklist_done") where we can't.
  const { data: events } = await supabase
    .from("member_events")
    .select("event, detail")
    .eq("member_id", profile.id)
    .in("event", ["download", "checklist_done"]);
  const manualDone = new Set(
    (events ?? []).filter((e) => e.event === "checklist_done").map((e) => (e.detail as { item?: string } | null)?.item)
  );
  const downloaded = (events ?? []).some((e) => e.event === "download");
  const has30 = Boolean(getArticleBySlug("first-30-days-paws-member"));
  const checklist: { key: string; label: string; done: boolean; href?: string; cta?: string; manual?: boolean; note?: string }[] = [
    { key: "listing", label: "Create your directory listing", done: Boolean(listing), href: "/dashboard/profile", cta: "Set up" },
    { key: "bio", label: "Write a short description of your business", done: (listing?.bio?.trim().length ?? 0) >= 40, href: "/dashboard/profile", cta: "Add description" },
    { key: "photos", label: "Add photos or your logo", done: Boolean(listing && ((listing.photo_urls?.length ?? 0) > 0 || listing.logo_url)), href: "/dashboard/profile", cta: "Add photos" },
    { key: "live", label: "Listing approved and live", done: Boolean(listing?.approved), note: listing ? "We review every new listing before it goes live." : undefined },
    { key: "download", label: "Print your first sign or form", done: downloaded, href: "/dashboard/downloads", cta: "Browse downloads" },
    { key: "badge", label: "Add the PAWS member badge to your website or social pages", done: manualDone.has("badge"), href: "/dashboard/badge", cta: "Get badge", manual: true },
    { key: "google-profile", label: "Set up your Google Business Profile (Lesson 1)", done: manualDone.has("google-profile"), href: "/dashboard/articles/google-business-profile-for-mobile-operators", cta: "Read lesson", manual: true },
    ...(has30
      ? [{ key: "first-30-days", label: "Read \u201cYour First 30 Days as a PAWS Member\u201d", done: manualDone.has("first-30-days"), href: "/dashboard/articles/first-30-days-paws-member", cta: "Read", manual: true }]
      : []),
  ];
  const doneCount = checklist.filter((c) => c.done).length;

  const pct =
    status.daysLeft !== null ? Math.max(0, Math.min(100, Math.round((status.daysLeft / 365) * 100))) : 100;

  return (
    <div>
      {welcome === "1" && <WelcomeTracker />}
      <div className="welcome">
        <div>
          <h1 className="display" style={{ fontSize: 25 }}>Welcome back, {fullName(profile)}</h1>
          <p style={{ fontSize: 14 }}>
            {listing
              ? listing.approved
                ? `Your listing is live. ${leadsThisMonth} lead${leadsThisMonth === 1 ? "" : "s"} this month.`
                : "Your listing is awaiting review — it goes live shortly."
              : "Set up your directory listing to start receiving leads."}
          </p>
          {profile.billing_source === "comp" && (
            <div className="viaagent">
              <Icon name="badge" />
              <span>Your membership is provided through a <b>partner program</b></span>
            </div>
          )}
        </div>

        <div className="status">
          <span className={`pill ${status.statusClass}`}>{status.label}</span>
          {status.daysLeft !== null && (
            <div className="meter" role="img" aria-label={`${status.daysLeft} membership days remaining`}>
              <i style={{ width: `${pct}%` }} />
            </div>
          )}
          <span className="fineprint mono">
            {status.daysLeft !== null ? `${status.daysLeft} days remaining · ` : ""}
            {memberNumberLabel(profile.member_number)}
          </span>
        </div>
      </div>

      {!listing && (
        <div className="startcard mb-8">
          <span className="startbadge">Start here</span>
          <h2 className="display mt-3" style={{ fontSize: 20 }}>Create your directory listing</h2>
          <p className="mt-2 text-sm" style={{ color: "var(--ink-2)" }}>
            Your listing is how event planners find you — it&apos;s the member benefit
            that pays for the rest. It takes about five minutes.
          </p>
          <Link href="/dashboard/profile" className="btn btn-primary mt-4 w-fit">
            Set up my listing <span className="nudge">→</span>
          </Link>
        </div>
      )}

      {doneCount < checklist.length ? (
        <div className="card mb-8 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="display" style={{ fontSize: 19 }}>Your first-week checklist</h2>
            <span className="text-sm font-semibold" style={{ color: "var(--ink-3)" }}>{doneCount} of {checklist.length} done</span>
          </div>
          <div className="meter mt-2" role="img" aria-label={`${doneCount} of ${checklist.length} checklist items done`}>
            <i style={{ width: `${Math.round((doneCount / checklist.length) * 100)}%` }} />
          </div>
          <ul className="mt-4 grid gap-2">
            {checklist.map((c) => (
              <li key={c.key} className="flex flex-wrap items-center gap-3 rounded-lg border px-3 py-2" style={{ borderColor: "var(--rule)", background: c.done ? "var(--good-wash)" : undefined }}>
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 flex-none items-center justify-center rounded-full text-xs font-bold"
                  style={c.done ? { background: "var(--good)", color: "#fff" } : { border: "2px solid var(--rule)" }}
                >
                  {c.done ? "✓" : ""}
                </span>
                <span className="flex-1 text-sm" style={{ color: c.done ? "var(--ink-3)" : "var(--ink)", textDecoration: c.done ? "line-through" : undefined }}>
                  {c.label}
                  {!c.done && c.note && <span className="block text-xs" style={{ color: "var(--ink-3)" }}>{c.note}</span>}
                  <span className="sr-only">{c.done ? " (done)" : " (to do)"}</span>
                </span>
                {!c.done && c.href && (
                  <Link href={c.href} className="btn btn-primary !px-3 !py-1 !text-xs">{c.cta}</Link>
                )}
                {!c.done && c.manual && <ChecklistDoneButton item={c.key} />}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mb-6 text-sm font-semibold" style={{ color: "var(--good)" }}>✓ First-week checklist complete. Nice work.</p>
      )}

      {picks.length > 0 && (
        <div className="mb-8">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="display" style={{ fontSize: 19 }}>Picked for your {typeNames.length === 1 ? typeNames[0].toLowerCase() : "business"}</h2>
            <Link href={`/learn?for=${typeSlugs.join(",")}`} className="text-sm font-semibold" style={{ color: "var(--blue)" }}>
              See everything for your business →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((i) => (
              <Link key={`${i.kind}-${i.slug}`} href={i.href} className="card card-hover block p-4 !no-underline">
                <span className="text-xs font-semibold uppercase" style={{ color: "var(--orange-deep, var(--ink-3))", letterSpacing: ".06em" }}>{i.kind}</span>
                <h3 className="mt-1 font-semibold" style={{ color: "var(--ink)", fontSize: 15 }}>{i.title}</h3>
                <p className="mt-1 text-sm" style={{ color: "var(--ink-3)" }}>{i.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="three" style={{ marginTop: 0, marginBottom: 30, gridTemplateColumns: "repeat(2, 1fr)" }}>
        <Link href="/dashboard/leads" className="perk" style={{ textDecoration: "none" }}>
          <div className="perkhead">
            <span className="icbox"><Icon name="user" /></span>
            <div>
              <span className="cat">Leads</span>
              <h4>Your leads inbox</h4>
            </div>
          </div>
          <p>Every &ldquo;request availability&rdquo; from your public listing, in one place.</p>
        </Link>
        <Link href="/dashboard/profile" className="perk" style={{ textDecoration: "none" }}>
          <div className="perkhead">
            <span className="icbox"><Icon name="window" /></span>
            <div>
              <span className="cat">My listing</span>
              <h4>{listing ? "Edit your public listing" : "Create your listing"}</h4>
            </div>
          </div>
          <p>{listing ? "Update services, service area, and contact details." : "Get found by planners, schools, and families."}</p>
        </Link>
        <Link href="/dashboard/perks" className="perk" style={{ textDecoration: "none" }}>
          <div className="perkhead">
            <span className="icbox"><Icon name="tag" /></span>
            <div>
              <span className="cat">Benefits</span>
              <h4>Partner discounts</h4>
            </div>
          </div>
          <p>Rentals, hosting, business tools, animal meds — codes and member links.</p>
        </Link>
        <Link href="/dashboard/articles" className="perk" style={{ textDecoration: "none" }}>
          <div className="perkhead">
            <span className="icbox"><Icon name="doc" /></span>
            <div>
              <span className="cat">Guides</span>
              <h4>Operator playbooks</h4>
            </div>
          </div>
          <p>Venue outreach, pricing, reviews, and printable event-day checklists.</p>
        </Link>
        <Link href="/dashboard/downloads" className="perk" style={{ textDecoration: "none" }}>
          <div className="perkhead">
            <span className="icbox"><Icon name="printer" /></span>
            <div>
              <span className="cat">Downloads</span>
              <h4>Printable signs &amp; forms</h4>
            </div>
          </div>
          <p>Safety signs, booking agreement, rate sheet, and more, printed with your business name.</p>
        </Link>
        <Link href="/dashboard/badge" className="perk" style={{ textDecoration: "none" }}>
          <div className="perkhead">
            <span className="icbox"><Icon name="badge" /></span>
            <div>
              <span className="cat">Badge</span>
              <h4>Your member badge</h4>
            </div>
          </div>
          <p>Add the PAWS badge to your website and social pages.</p>
        </Link>
      </div>

      {listing && listing.approved && (
        <p className="fineprint">
          Your public profile:{" "}
          <Link href={`/members/${listing.slug}`} className="font-semibold" style={{ color: "var(--blue)" }}>
            pawsassociation.com/members/{listing.slug}
          </Link>
        </p>
      )}
    </div>
  );
}
