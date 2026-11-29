import { sendEmail } from "./smtp2go";
import { wrap, esc } from "./emails";
import { SITE } from "./siteConfig";
import { createAdminClient } from "./supabase/admin";
import { listingStopToken } from "./emailTokens";
import { PRICE_DOLLARS } from "./membershipPolicy";

// Two emails around requests that arrive for an UNCLAIMED listing:
//
// 1. sendUnclaimedLeadNudge — to the business (owner email from
//    listing_private_contacts): "someone asked about booking you, claim your
//    listing". Never includes the requester's name, email, phone or message:
//    those are the member benefit. At most once per 30 days per listing,
//    never after an opt-out, never to an address that already has an account.
//    Off unless LEAD_NUDGE_ENABLED=1 (opt-outs from the Sendy claim campaigns
//    must be loaded into outreach_opt_out first).
//
// 2. sendHeldLeadsToNewOwner — when an admin moves the listing to a paying
//    member, the requests that were held back are emailed to them in full.
//    (They also appear in /dashboard/leads, since leads belong to the listing.)

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pawsassociation.com";
const ORANGE_DEEP = "#C2410C";
const BLUE = "#2563EB";
const MUTED = "#64748B";
const INK = "#0F172A";
const HAIR = "#E2E8F0";
const NUDGE_EVERY_DAYS = 30;
// The founding rate line drops out of the email on its own after this.
const FOUNDING_ENDS = new Date("2027-01-01T08:00:00Z"); // midnight Pacific, Jan 1

export function leadNudgeEnabled(): boolean {
  return process.env.LEAD_NUDGE_ENABLED === "1";
}

export async function sendUnclaimedLeadNudge(listing: { id: string; slug: string; business_name: string }): Promise<void> {
  if (!leadNudgeEnabled()) return;
  const db = createAdminClient();

  const { data: contact, error } = await db
    .from("listing_private_contacts")
    .select("email, owner_name, outreach_opt_out, lead_nudge_at")
    .eq("listing_id", listing.id)
    .maybeSingle();
  if (error) {
    // Most likely the outreach columns haven't been added yet.
    console.error("[lead-nudge] contact lookup failed:", error.message);
    return;
  }
  if (!contact) return;
  const email = contact.email?.trim().toLowerCase();
  if (!email || contact.outreach_opt_out) return;

  // Already has an account (maybe mid-signup): the claim flow covers them.
  const { data: existing } = await db.from("profiles").select("id").ilike("email", email).maybeSingle();
  if (existing) return;

  // Reserve the send first, conditionally, so two requests arriving together
  // can't both email the business.
  const cutoff = new Date(Date.now() - NUDGE_EVERY_DAYS * 86_400_000).toISOString();
  const { data: reserved } = await db
    .from("listing_private_contacts")
    .update({ lead_nudge_at: new Date().toISOString() })
    .eq("listing_id", listing.id)
    .or(`lead_nudge_at.is.null,lead_nudge_at.lt.${cutoff}`)
    .select("listing_id");
  if (!reserved?.length) return;

  const { count } = await db.from("leads").select("id", { count: "exact", head: true }).eq("listing_id", listing.id);
  const waiting = count ?? 1;

  const firstName = (contact.owner_name || "").trim().split(/\s+/)[0] || "";
  const claimUrl = `${SITE_URL}/claim?listing=${encodeURIComponent(listing.slug)}`;
  const listingUrl = `${SITE_URL}/members/${encodeURIComponent(listing.slug)}`;
  const stopUrl = `${SITE_URL}/stop?l=${listing.id}&t=${listingStopToken(listing.id)}`;
  const founding = Date.now() < FOUNDING_ENDS.getTime();
  const name = esc(listing.business_name);
  const waitingLine =
    waiting > 1
      ? `${waiting} requests for ${name} are waiting.`
      : `The request for ${name} is waiting.`;
  const priceLine = founding
    ? `Membership is $${PRICE_DOLLARS} a year, or $99 for your first year with code <strong>FOUNDING99</strong> through December 31.`
    : `Membership is $${PRICE_DOLLARS} a year.`;

  const html = wrap(
    "Someone asked about booking you",
    `<p>Hi ${esc(firstName) || "there"},</p>
     <p>Someone just asked about booking <strong>${name}</strong> through your listing in the ${esc(SITE.name)} directory.</p>
     <p>Your listing hasn't been claimed yet, so the request came to us instead of you, and we can't pass along their details. ${waitingLine} Claim your listing and join, and you'll see the full request (name, email, phone, event date and message) in your leads inbox, and every new one is emailed to you the moment it arrives.</p>
     <p>${priceLine}</p>
     <p style="margin:22px 0"><a href="${claimUrl}" style="display:inline-block;background:${ORANGE_DEEP};color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:12px 22px;border-radius:9px">Claim ${name} &rarr;</a></p>
     <p><a href="${listingUrl}" style="color:${BLUE}">See your listing</a></p>`,
    `<br/>${esc(SITE.mailingAddress)}<br/>You're getting this because ${name} is listed in the ${esc(SITE.name)} directory. <a href="${stopUrl}" style="color:${MUTED}">Stop these emails</a>.`
  );
  const text = [
    `Hi ${firstName || "there"},`,
    ``,
    `Someone just asked about booking ${listing.business_name} through your listing in the ${SITE.name} directory.`,
    ``,
    `Your listing hasn't been claimed yet, so the request came to us instead of you, and we can't pass along their details. ${waiting > 1 ? `${waiting} requests for ${listing.business_name} are waiting.` : `The request for ${listing.business_name} is waiting.`} Claim your listing and join, and you'll see the full request in your leads inbox, and every new one is emailed to you the moment it arrives.`,
    ``,
    priceLine.replace(/<[^>]+>/g, ""),
    ``,
    `Claim ${listing.business_name}: ${claimUrl}`,
    `Your listing: ${listingUrl}`,
    ``,
    SITE.mailingAddress,
    `Stop these emails: ${stopUrl}`,
  ].join("\n");

  const res = await sendEmail({
    to: email,
    subject: `Someone asked about booking ${listing.business_name}`,
    html,
    text,
  });
  if (!res.ok) {
    // Free the slot so the next request can try again.
    await db.from("listing_private_contacts").update({ lead_nudge_at: null }).eq("listing_id", listing.id);
  }
}

interface HeldLead {
  name: string;
  email: string;
  phone: string | null;
  event_date: string | null;
  message: string | null;
  created_at: string;
}

/** After a listing moves to a paying member: email them every request it collected before. */
export async function sendHeldLeadsToNewOwner(opts: {
  listingId: string;
  businessName: string;
  to: string;
  firstName?: string | null;
}): Promise<number> {
  const db = createAdminClient();
  const { data } = await db
    .from("leads")
    .select("name, email, phone, event_date, message, created_at")
    .eq("listing_id", opts.listingId)
    .order("created_at", { ascending: false })
    .limit(50);
  const leads = (data as HeldLead[] | null) ?? [];
  if (!leads.length) return 0;

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", year: "numeric" });
  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 0;color:${MUTED};width:110px;vertical-align:top">${label}</td><td style="padding:4px 0;color:${INK}">${value}</td></tr>`;

  const blocks = leads
    .map(
      (l) => `<div style="border:1px solid ${HAIR};border-radius:8px;padding:12px 14px;margin:12px 0">
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          ${row("Received", esc(fmt(l.created_at)))}
          ${row("Name", `<strong>${esc(l.name)}</strong>`)}
          ${row("Email", `<a href="mailto:${esc(l.email)}" style="color:${BLUE}">${esc(l.email)}</a>`)}
          ${row("Phone", esc(l.phone || "—"))}
          ${row("Event date", esc(l.event_date || "Not specified"))}
        </table>
        <p style="white-space:pre-wrap;background:#F8FAFC;border-radius:6px;padding:10px;margin:8px 0 0;font-size:14px">${esc(l.message || "")}</p>
      </div>`
    )
    .join("");

  const n = leads.length;
  const html = wrap(
    n === 1 ? "A request was waiting for you" : `${n} requests were waiting for you`,
    `<p>Hi ${esc(opts.firstName || "") || "there"},</p>
     <p><strong>${esc(opts.businessName)}</strong> is now on your account. ${n === 1 ? "This request came in" : "These requests came in"} before you joined. Some may be a while old, so it's worth replying soon. From now on, new requests are emailed to you the moment they arrive.</p>
     ${blocks}
     <p><a href="${SITE_URL}/dashboard/leads" style="color:${BLUE};font-weight:700">See all your leads &rarr;</a></p>`
  );
  const text =
    `${opts.businessName} is now on your account. These requests came in before you joined:\n\n` +
    leads
      .map((l) => `Received: ${fmt(l.created_at)}\nName: ${l.name}\nEmail: ${l.email}\nPhone: ${l.phone || "—"}\nEvent date: ${l.event_date || "Not specified"}\nMessage: ${l.message || ""}`)
      .join("\n\n---\n\n") +
    `\n\nAll your leads: ${SITE_URL}/dashboard/leads`;

  const res = await sendEmail({
    to: opts.to,
    subject: n === 1 ? `A booking request was waiting for ${opts.businessName}` : `${n} booking requests were waiting for ${opts.businessName}`,
    html,
    text,
  });
  return res.ok ? n : 0;
}
