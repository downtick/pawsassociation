"use server";

import { revalidatePath } from "next/cache";
import { sendHeldLeadsToNewOwner } from "@/lib/leadNudge";
import { requireAdmin } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendWelcomeEmail, sendListingApprovedEmail } from "@/lib/emails";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pawsassociation.com";

// ============================================================================
// Admin server actions. Every one starts with requireAdmin() (reads the
// caller's session-based role — never trust client input for this) and,
// where it mutates a member, writes a member_events row with actor_id set
// to the acting admin. Follows admin-features.md.
// ============================================================================

export async function setMembershipStatus(memberId: string, status: string, reason?: string) {
  const admin = await requireAdmin();
  const db = createAdminClient();

  await db.from("profiles").update({ membership_status: status }).eq("id", memberId);
  await db.from("member_events").insert({
    member_id: memberId,
    actor_id: admin.id,
    event: "status_set",
    detail: { status, reason },
  });

  revalidatePath(`/admin/members/${memberId}`);
  revalidatePath("/admin/members");
}

export async function grantFreeDays(memberId: string, days: number, reason?: string) {
  const admin = await requireAdmin();
  const db = createAdminClient();

  const { data: member } = await db.from("profiles").select("comp_until, current_period_end, billing_source").eq("id", memberId).single();
  const now = new Date();
  const base = [member?.comp_until, member?.current_period_end]
    .filter(Boolean)
    .map((d: string) => new Date(d))
    .reduce((max, d) => (d > max ? d : max), now);

  const newCompUntil = new Date(base.getTime() + days * 24 * 60 * 60 * 1000);

  await db
    .from("profiles")
    .update({
      comp_until: newCompUntil.toISOString(),
      billing_source: member?.billing_source === "stripe" ? "stripe" : "comp",
    })
    .eq("id", memberId);

  await db.from("member_events").insert({
    member_id: memberId,
    actor_id: admin.id,
    event: "free_days_granted",
    detail: { days, reason, new_comp_until: newCompUntil.toISOString() },
  });

  revalidatePath(`/admin/members/${memberId}`);
}

export async function setAdminNote(memberId: string, note: string) {
  const admin = await requireAdmin();
  const db = createAdminClient();
  await db.from("profiles").update({ admin_note: note }).eq("id", memberId);
  await db.from("member_events").insert({ member_id: memberId, actor_id: admin.id, event: "status_set", detail: { admin_note: true } });
  revalidatePath(`/admin/members/${memberId}`);
}

export async function toggleAdminRole(memberId: string, makeAdmin: boolean) {
  const admin = await requireAdmin();
  const db = createAdminClient();

  if (!makeAdmin) {
    const { count } = await db.from("profiles").select("id", { count: "exact", head: true }).eq("role", "admin");
    if ((count ?? 0) <= 1) {
      throw new Error("Cannot remove the last remaining admin.");
    }
  }

  await db.from("profiles").update({ role: makeAdmin ? "admin" : "member" }).eq("id", memberId);
  await db.from("member_events").insert({
    member_id: memberId,
    actor_id: admin.id,
    event: makeAdmin ? "admin_granted" : "admin_revoked",
  });

  revalidatePath(`/admin/members/${memberId}`);
}

export async function cancelMembership(memberId: string) {
  const admin = await requireAdmin();
  const db = createAdminClient();
  await db.from("profiles").update({ membership_status: "canceled", comp_until: null }).eq("id", memberId);
  await db.from("member_events").insert({ member_id: memberId, actor_id: admin.id, event: "canceled", detail: { by: "admin" } });
  revalidatePath(`/admin/members/${memberId}`);
}

// "Upgrade" a registered account to a free (comp) membership: full member
// access for `days` without paying. Same mechanism as grantFreeDays, recorded
// as its own event so the timeline reads clearly.
export async function grantFreeMembership(memberId: string, days: number, reason?: string) {
  if (!Number.isFinite(days) || days < 1 || days > 3650) throw new Error("Pick between 1 day and 10 years.");
  await grantFreeDays(memberId, days, reason || "Free membership (admin upgrade)");
  const admin = await requireAdmin();
  await createAdminClient().from("member_events").insert({
    member_id: memberId,
    actor_id: admin.id,
    event: "comp_started",
    detail: { days, reason: reason || "Free membership (admin upgrade)" },
  });
  revalidatePath(`/admin/members/${memberId}`);
  revalidatePath("/admin/members");
}

// Permanently delete an account: the auth user, and by cascade their
// profile, timeline, leads and their listing. Guard rails: never yourself,
// never the last admin, and never someone with a live Stripe subscription
// (deleting them here would leave Stripe billing a person who no longer
// exists — cancel in Stripe first).
export async function deleteMemberAccount(memberId: string, confirmEmail: string) {
  const admin = await requireAdmin();
  if (memberId === admin.id) throw new Error("You can't delete your own account.");
  const db = createAdminClient();

  const { data: m } = await db
    .from("profiles")
    .select("email, role, membership_status, billing_source, stripe_subscription_id")
    .eq("id", memberId)
    .single();
  if (!m) throw new Error("Member not found.");
  if (confirmEmail.trim().toLowerCase() !== (m.email || "").toLowerCase()) {
    throw new Error("The email you typed doesn't match this member.");
  }
  if (m.role === "admin") throw new Error("Revoke their admin access first.");
  if (m.stripe_subscription_id && ["active", "past_due"].includes(m.membership_status)) {
    throw new Error("They still have an active Stripe subscription. Cancel it in Stripe (or Cancel membership) first, then delete.");
  }

  const { error } = await db.auth.admin.deleteUser(memberId);
  if (error) throw new Error(`Delete failed: ${error.message}`);
  console.info(`[admin] ${admin.id} deleted member ${memberId} (${m.email})`);
  revalidatePath("/admin/members");
}

export interface CreateMemberInput {
  email: string;
  firstName: string;
  lastName: string;
  state?: string;
  compDays: number; // 0 = no access yet
  sendWelcome: boolean;
  passwordMode: "temp" | "link";
}

function randomTempPassword(): string {
  return Math.random().toString(36).slice(-6) + Math.random().toString(36).toUpperCase().slice(-4) + "!1";
}

// Hand-create a member without them going through /join or paying — the
// comp/partner-provided membership path.
export async function createMemberByAdmin(input: CreateMemberInput) {
  const admin = await requireAdmin();
  const db = createAdminClient();

  const tempPassword = input.passwordMode === "temp" ? randomTempPassword() : undefined;

  const { data: created, error } = await db.auth.admin.createUser({
    email: input.email,
    password: tempPassword,
    email_confirm: true,
  });
  if (error || !created.user) {
    throw new Error(error?.message || "Failed to create auth user.");
  }

  const compUntil = input.compDays > 0 ? new Date(Date.now() + input.compDays * 24 * 60 * 60 * 1000).toISOString() : null;

  const { data: member } = await db
    .from("profiles")
    .update({
      role: "member",
      first_name: input.firstName,
      last_name: input.lastName,
      state: input.state || null,
      plan: "comp",
      membership_status: compUntil ? "active" : "pending",
      billing_source: "comp",
      comp_until: compUntil,
    })
    .eq("id", created.user.id)
    .select()
    .single();

  await db.from("member_events").insert({
    member_id: created.user.id,
    actor_id: admin.id,
    event: "member_created_by_admin",
    detail: {
      compDays: input.compDays,
      passwordMode: input.passwordMode,
    },
  });

  let setPasswordLink: string | undefined;
  if (input.passwordMode === "link") {
    setPasswordLink = await setPasswordUrl(input.email);
  }

  if (input.sendWelcome && member) {
    await sendWelcomeEmail({
      to: member.email,
      firstName: member.first_name || "",
      memberNumber: member.member_number || "",
      tempPassword,
      setPasswordLink,
    }).catch((err) => console.error("Admin-created welcome email error:", err));

    await db.from("member_events").insert({ member_id: created.user.id, actor_id: admin.id, event: "welcome_email_sent" });
  }

  revalidatePath("/admin/members");
  return { id: created.user.id, memberNumber: member?.member_number };
}

// A recovery link that opens /auth/confirm (button-protected from mail
// scanners) and then /reset-password. Never use generateLink's action_link
// in an email: it is one-click and a scanner spends it before the member
// sees it.
async function setPasswordUrl(email: string): Promise<string | undefined> {
  const { data } = await createAdminClient().auth.admin.generateLink({ type: "recovery", email });
  const hash = data?.properties?.hashed_token;
  return hash ? `${SITE_URL}/auth/confirm?token_hash=${hash}&type=recovery&kind=recovery` : undefined;
}

// ── Account emails & verification (admin member page) ───────────────────────

async function memberEmail(memberId: string) {
  const { data } = await createAdminClient()
    .from("profiles")
    .select("email, first_name, member_number")
    .eq("id", memberId)
    .single();
  if (!data?.email) throw new Error("Member not found.");
  return data;
}

// Re-sends the "Confirm your PAWS account" email (Supabase template, so it
// goes through the same SMTP2GO setup as the original).
export async function resendVerificationEmail(memberId: string) {
  const admin = await requireAdmin();
  const member = await memberEmail(memberId);
  const db = createAdminClient();
  const { error } = await db.auth.resend({ type: "signup", email: member.email });
  if (error) throw new Error(error.message);
  await db.from("member_events").insert({ member_id: memberId, actor_id: admin.id, event: "verification_resent" });
  revalidatePath(`/admin/members/${memberId}`);
}

// For when the email never arrives (quarantine, typo'd spam filter) and the
// admin has confirmed the person's identity another way.
export async function markEmailVerified(memberId: string) {
  const admin = await requireAdmin();
  const db = createAdminClient();
  const { error } = await db.auth.admin.updateUserById(memberId, { email_confirm: true });
  if (error) throw new Error(error.message);
  await db.from("member_events").insert({ member_id: memberId, actor_id: admin.id, event: "email_verified_by_admin" });
  revalidatePath(`/admin/members/${memberId}`);
  revalidatePath("/admin/members");
}

// Sends the "Reset your PAWS password" email (Supabase template).
export async function sendPasswordResetEmail(memberId: string) {
  const admin = await requireAdmin();
  const member = await memberEmail(memberId);
  const db = createAdminClient();
  const { error } = await db.auth.resetPasswordForEmail(member.email, {
    redirectTo: `${SITE_URL}/reset-password`,
  });
  if (error) throw new Error(error.message);
  await db.from("member_events").insert({ member_id: memberId, actor_id: admin.id, event: "password_reset_sent" });
  revalidatePath(`/admin/members/${memberId}`);
}

// Re-sends the PAWS welcome email, with a set-password link so it doubles as
// a "here's how to get in" email.
export async function resendWelcomeEmail(memberId: string) {
  const admin = await requireAdmin();
  const member = await memberEmail(memberId);
  await sendWelcomeEmail({
    to: member.email,
    firstName: member.first_name || "",
    memberNumber: member.member_number || "",
    setPasswordLink: await setPasswordUrl(member.email),
  });
  await createAdminClient()
    .from("member_events")
    .insert({ member_id: memberId, actor_id: admin.id, event: "welcome_email_sent", detail: { resent: true } });
  revalidatePath(`/admin/members/${memberId}`);
}

// ── Listing moderation (the directory review queue) ─────────────────────────

export async function setListingApproved(listingId: string, approved: boolean) {
  const admin = await requireAdmin();
  const db = createAdminClient();

  const { data: listing } = await db
    .from("listings")
    .update({ approved })
    .eq("id", listingId)
    .select("profile_id, business_name")
    .single();

  if (listing?.profile_id) {
    await db.from("member_events").insert({
      member_id: listing.profile_id,
      actor_id: admin.id,
      event: approved ? "profile_approved" : "profile_unapproved",
      detail: { business_name: listing.business_name },
    });
    if (approved) {
      await sendApprovedEmailOnce(listingId, listing.profile_id, admin.id).catch((err) =>
        console.error("Listing approved email error:", err)
      );
    }
  }

  revalidatePath("/admin", "layout"); // nav Approvals count, /admin/approvals
  revalidatePath("/admin/listings");
  revalidatePath("/directory");
}

// "Your listing is approved" email: paying members only (active, past_due,
// or a current comp), and only the FIRST approval of a given listing, so
// re-approving after an edit doesn't email them again. The send is recorded
// as a member_events row, which is also what makes it once-only.
async function sendApprovedEmailOnce(listingId: string, profileId: string, adminId: string) {
  const db = createAdminClient();
  const { data: prior } = await db
    .from("member_events")
    .select("id")
    .eq("member_id", profileId)
    .eq("event", "listing_approved_email")
    .contains("detail", { listing_id: listingId })
    .limit(1);
  if (prior?.length) return;

  const { data: member } = await db
    .from("profiles")
    .select("email, first_name, membership_status, comp_until")
    .eq("id", profileId)
    .single();
  if (!member?.email) return;
  const paying =
    member.membership_status === "active" ||
    member.membership_status === "past_due" ||
    (member.comp_until && Date.parse(member.comp_until) > Date.now());
  if (!paying) return;

  const { data: l } = await db
    .from("listings")
    .select("slug, business_name, categories!category_id(slug), listing_categories(categories(slug))")
    .eq("id", listingId)
    .single();
  if (!l) return;
  type Cat = { slug: string } | { slug: string }[] | null;
  const slugsOf = (c: Cat) => (Array.isArray(c) ? c.map((x) => x.slug) : c ? [c.slug] : []);
  const typeSlugs = [
    ...new Set([
      ...slugsOf(l.categories as Cat),
      ...((l.listing_categories as { categories: Cat }[] | null) ?? []).flatMap((lc) => slugsOf(lc.categories)),
    ]),
  ];

  const res = await sendListingApprovedEmail({
    to: member.email,
    firstName: member.first_name,
    businessName: l.business_name,
    slug: l.slug,
    typeSlugs,
  });
  if (res.ok) {
    await db.from("member_events").insert({
      member_id: profileId,
      actor_id: adminId,
      event: "listing_approved_email",
      detail: { listing_id: listingId, business_name: l.business_name },
    });
  }
}

// Hands a pre-seeded listing to the member who claimed it, after the admin
// has verified they own the business. Refuses rather than overwrites: the
// listing must still be unclaimed, and the member must have paid access and
// no listing of their own (the dashboard shows one listing per member).
export async function transferListing(listingId: string, rawEmail: string): Promise<{ ok: boolean; message: string }> {
  const admin = await requireAdmin();
  const db = createAdminClient();
  const email = rawEmail.trim().toLowerCase();
  if (!email) return { ok: false, message: "Enter the member's email." };

  const { data: member } = await db
    .from("profiles")
    .select("id, email, first_name, membership_status, comp_until")
    .ilike("email", email)
    .maybeSingle();
  if (!member) return { ok: false, message: `No member with ${email}. They need to join first.` };

  const hasAccess =
    ["active", "past_due"].includes(member.membership_status) ||
    (!!member.comp_until && new Date(member.comp_until) > new Date());
  if (!hasAccess) {
    return { ok: false, message: `That member's status is "${member.membership_status}" — they haven't finished paying, so the listing would disappear from the directory. Move it once they've joined.` };
  }

  const { data: own } = await db.from("listings").select("business_name").eq("profile_id", member.id).maybeSingle();
  if (own) {
    return { ok: false, message: `That member already has a listing ("${own.business_name}"). Delete or keep theirs first — a member can only have one.` };
  }

  const { data: moved } = await db
    .from("listings")
    .update({ profile_id: member.id })
    .eq("id", listingId)
    .is("profile_id", null)
    .select("business_name, slug")
    .maybeSingle();
  if (!moved) return { ok: false, message: "That listing is already claimed." };

  await db.from("member_events").insert({
    member_id: member.id,
    actor_id: admin.id,
    event: "listing_transferred",
    detail: { listing_id: listingId, business_name: moved.business_name },
  });

  // Requests collected while the listing was unclaimed now belong to the
  // member (they show in /dashboard/leads); email them so none are missed.
  const held = await sendHeldLeadsToNewOwner({
    listingId,
    businessName: moved.business_name,
    to: member.email,
    firstName: member.first_name,
  }).catch((err) => {
    console.error("Held leads email error:", err);
    return 0;
  });

  revalidatePath("/admin/listings");
  revalidatePath(`/admin/members/${member.id}`);
  revalidatePath(`/members/${moved.slug}`);
  revalidatePath("/directory");
  return {
    ok: true,
    message: `Moved "${moved.business_name}" to ${email}.${held ? ` Emailed them ${held} waiting request${held === 1 ? "" : "s"}.` : ""}`,
  };
}

export async function setListingFeatured(listingId: string, featured: boolean) {
  await requireAdmin();
  const db = createAdminClient();
  await db.from("listings").update({ featured }).eq("id", listingId);
  revalidatePath("/admin/listings");
  revalidatePath("/directory");
}

export async function deleteListing(listingId: string) {
  await requireAdmin();
  const db = createAdminClient();
  await db.from("listings").delete().eq("id", listingId);
  revalidatePath("/admin/listings");
  revalidatePath("/directory");
}
