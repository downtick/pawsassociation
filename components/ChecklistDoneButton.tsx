"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { markChecklistItem } from "@/lib/checklist";

export default function ChecklistDoneButton({ item }: { item: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [failed, setFailed] = useState(false);
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          const res = await markChecklistItem(item);
          if (res.ok) router.refresh();
          else setFailed(true);
        })
      }
      className="text-xs font-semibold underline"
      style={{ color: "var(--ink-3)" }}
    >
      {pending ? "Saving…" : failed ? "Couldn't save, try again" : "Mark done"}
    </button>
  );
}
