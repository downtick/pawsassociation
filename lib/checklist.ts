"use server";

import { revalidatePath } from "next/cache";
import { getCurrentAccess } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";
import { MANUAL_ITEMS } from "@/lib/checklistItems";

// A member ticks off a first-week checklist item we can't detect on our own
// (badge on their website, Google profile...). Stored as a member_events row
// so no new table is needed.
export async function markChecklistItem(item: string): Promise<{ ok: boolean }> {
  if (!MANUAL_ITEMS.includes(item)) return { ok: false };
  const access = await getCurrentAccess();
  if (!access) return { ok: false };
  const { error } = await createAdminClient()
    .from("member_events")
    .insert({ member_id: access.id, actor_id: access.id, event: "checklist_done", detail: { item } });
  if (error) {
    console.error("[checklist] mark failed:", error.message);
    return { ok: false };
  }
  revalidatePath("/dashboard");
  return { ok: true };
}
