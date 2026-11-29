import type { Metadata } from "next";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";
import { requireAdmin } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin — PAWS" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  // Member-created listings waiting for approval (not the unclaimed imports).
  const { count: toApprove } = await createAdminClient()
    .from("listings")
    .select("id", { count: "exact", head: true })
    .eq("approved", false)
    .not("profile_id", "is", null);

  return (
    <section className="section" style={{ borderBottom: 0 }}>
      <div className="wrap">
        <div className="app">
          <div className="appbar">
            <div className="tabs" style={{ border: 0, margin: 0, flex: 1 }}>
              <Link href="/admin" className="tab">Overview</Link>
              <Link href="/admin/members" className="tab">Members</Link>
              <Link href="/admin/approvals" className="tab">
                Approvals
                {toApprove ? (
                  <span
                    className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold"
                    style={{ background: "var(--orange)", color: "#fff" }}
                    aria-label={`${toApprove} waiting`}
                  >
                    {toApprove}
                  </span>
                ) : null}
              </Link>
              <Link href="/admin/listings" className="tab">Listings</Link>
              <Link href="/admin/resources" className="tab">Benefits</Link>
              <Link href="/admin/articles" className="tab">Guides</Link>
              <Link href="/admin/audit" className="tab">Audit log</Link>
            </div>
            <LogoutButton className="tab" />
          </div>
          <div className="appbody">{children}</div>
        </div>
      </div>
    </section>
  );
}
