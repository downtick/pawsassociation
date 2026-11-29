import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyListingStopToken } from "@/lib/emailTokens";

// POST only (button on /stop): mail scanners follow GET links and would
// opt businesses out without anyone clicking.
export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const l = String(form?.get("l") ?? "");
  const t = String(form?.get("t") ?? "");
  const back = new URL("/stop", request.url);
  back.searchParams.set("l", l);
  back.searchParams.set("t", t);

  if (!/^[0-9a-f-]{36}$/i.test(l) || !verifyListingStopToken(l, t)) {
    back.searchParams.set("status", "invalid");
    return NextResponse.redirect(back, 303);
  }

  const db = createAdminClient();
  const { error } = await db.from("listing_private_contacts").update({ outreach_opt_out: true }).eq("listing_id", l);
  back.searchParams.set("status", error ? "error" : "done");
  if (error) console.error("[stop-listing] opt-out failed:", error.message);
  return NextResponse.redirect(back, 303);
}
