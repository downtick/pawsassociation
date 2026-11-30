import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";
import ListingActions from "@/components/admin/ListingActions";
import { isTestEmail } from "@/lib/testAccounts";

export const metadata: Metadata = { title: "Approvals" };
export const dynamic = "force-dynamic";

type Owner = {
  id: string;
  email: string | null;
  first_name: string | null;
  last_name: string | null;
  membership_status: string;
  comp_until: string | null;
  created_at?: string;
};

const isPaying = (p: Owner | null) =>
  Boolean(p && (p.membership_status === "active" || p.membership_status === "past_due" || (p.comp_until && Date.parse(p.comp_until) > Date.now())));
const nameOf = (p: Owner | null) => (p ? [p.first_name, p.last_name].filter(Boolean).join(" ") : "");
const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", year: "numeric" });

// Just the listings a person is waiting on: member-created listings not yet
// approved (paying members first), plus paid members who haven't created a
// listing yet, so "where is the new member's listing?" always has an answer.
// The ~800 unclaimed imports stay in Listings, not here.
export default async function ApprovalsPage() {
  await requireAdmin();
  const db = createAdminClient();

  const { data: waitingRaw, error } = await db
    .from("listings")
    .select("id, slug, business_name, city, state, bio, phone, website, logo_url, photo_urls, approved, featured, created_at, categories!category_id(name), profiles!profile_id(id, email, first_name, last_name, membership_status, comp_until)")
    .eq("approved", false)
    .not("profile_id", "is", null)
    .order("created_at", { ascending: true });
  if (error) console.error("[approvals] listings query failed:", error.message);

  type Row = {
    id: string; slug: string; business_name: string; city: string | null; state: string | null; bio: string | null;
    phone: string | null; website: string | null; logo_url: string | null; photo_urls: string[] | null;
    approved: boolean; featured: boolean; created_at: string;
    categories: { name: string } | null; profiles: Owner | null;
  };
  const waiting = ((waitingRaw ?? []) as unknown as Row[]).sort(
    (a, b) => Number(isPaying(b.profiles)) - Number(isPaying(a.profiles))
  );

  // Paid members with no listing at all yet.
  const { data: payingRaw } = await db
    .from("profiles")
    .select("id, email, first_name, last_name, membership_status, comp_until, created_at")
    .eq("role", "member")
    .order("created_at", { ascending: false })
    .limit(500);
  // Test accounts (email has both "+" and "test") are left out.
  const paying = ((payingRaw ?? []) as Owner[]).filter((p) => isPaying(p) && !isTestEmail(p.email));
  const { data: owned } = paying.length
    ? await db.from("listings").select("profile_id").in("profile_id", paying.map((p) => p.id))
    : { data: [] as { profile_id: string }[] };
  const hasListing = new Set((owned ?? []).map((o) => o.profile_id));
  const noListing = paying.filter((p) => !hasListing.has(p.id));

  return (
    <div>
      <h1 className="mb-2 text-3xl">Approvals</h1>
      <p className="mb-8 text-sm" style={{ color: "var(--ink-3)" }}>
        Listings members have created that are waiting for you, paying members first. Approving a paying
        member&apos;s listing puts it live and emails them their &ldquo;listing approved&rdquo; message.
      </p>

      <h2 className="mb-3 text-xl">Waiting for approval ({waiting.length})</h2>
      {waiting.length === 0 ? (
        <p className="mb-10 text-sm" style={{ color: "var(--ink-3)" }}>Nothing waiting. You&apos;re all caught up.</p>
      ) : (
        <div className="mb-10 grid gap-4">
          {waiting.map((l) => {
            const p = l.profiles;
            const photos = (l.photo_urls?.length ?? 0) + (l.logo_url ? 1 : 0);
            return (
              <div key={l.id} className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-lg font-semibold">{l.business_name}</p>
                      {isPaying(p) ? <span className="pill on">Paying member</span> : <span className="pill off">Not paid ({p?.membership_status})</span>}
                    </div>
                    <p className="text-sm" style={{ color: "var(--ink-3)" }}>
                      {l.categories?.name ?? "No category"} · {[l.city, l.state].filter(Boolean).join(", ") || "No location"} · created {fmt(l.created_at)}
                    </p>
                    <p className="mt-1 text-sm">
                      {nameOf(p) || "(no name)"} · {p?.email}
                      {p && (
                        <> · <Link href={`/admin/members/${p.id}`} className="font-semibold" style={{ color: "var(--blue)" }}>Member record</Link></>
                      )}
                    </p>
                    <p className="mt-3 text-sm" style={{ color: "var(--ink-2)", whiteSpace: "pre-wrap" }}>
                      {l.bio?.trim() ? (l.bio.length > 400 ? `${l.bio.slice(0, 400)}…` : l.bio) : <em>No description yet.</em>}
                    </p>
                    <p className="mt-2 text-xs" style={{ color: "var(--ink-3)" }}>
                      Phone: {l.phone || "—"} · Website: {l.website ? <a href={l.website} target="_blank" rel="noopener noreferrer" style={{ color: "var(--blue)" }}>{l.website}</a> : "—"} · Photos: {photos}
                    </p>
                  </div>
                  <div className="flex-none">
                    <ListingActions listingId={l.id} approved={l.approved} featured={l.featured} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <h2 className="mb-1 text-xl">Paid members who haven&apos;t created a listing yet ({noListing.length})</h2>
      <p className="mb-3 text-sm" style={{ color: "var(--ink-3)" }}>
        Nothing to approve until they fill in their listing. If they claimed an existing listing, use
        &ldquo;Move to member&rdquo; on it in Listings instead.
      </p>
      {noListing.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--ink-3)" }}>None.</p>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <tbody>
              {noListing.map((p) => (
                <tr key={p.id} className="border-b" style={{ borderColor: "var(--rule)" }}>
                  <td className="p-3 font-semibold">{nameOf(p) || "(no name)"}</td>
                  <td className="p-3">{p.email}</td>
                  <td className="p-3" style={{ color: "var(--ink-3)" }}>Joined {p.created_at ? fmt(p.created_at) : "—"}</td>
                  <td className="p-3 text-right">
                    <Link href={`/admin/members/${p.id}`} className="font-semibold" style={{ color: "var(--blue)" }}>Member record</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
