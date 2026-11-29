import type { Metadata } from "next";
import { SITE } from "@/lib/siteConfig";

export const metadata: Metadata = { title: "Email preferences", robots: { index: false } };

// Opt-out for emails to businesses whose listing isn't claimed yet.
export default async function StopPage({ searchParams }: { searchParams: Promise<{ l?: string; t?: string; status?: string }> }) {
  const { l = "", t = "", status } = await searchParams;

  const message =
    status === "done"
      ? `Done. ${SITE.name} won't email you about your listing again.`
      : status === "invalid"
        ? `This link isn't valid. Email ${SITE.supportEmail} and we'll stop the emails by hand.`
        : status === "error"
          ? `Something went wrong on our end. Email ${SITE.supportEmail} and we'll stop the emails by hand.`
          : null;

  return (
    <section className="section flex-1 flex items-center justify-center py-16 px-6">
      <div className="max-w-md w-full card p-8 text-center">
        <h1 className="text-2xl mb-3">Email preferences</h1>
        {message ? (
          <p className="text-[var(--ink-2)] mb-6">{message}</p>
        ) : (
          <>
            <p className="text-[var(--ink-2)] mb-6">
              Stop emails from {SITE.name} about your directory listing, including notices that someone asked
              about booking you?
            </p>
            <form action="/api/email/stop-listing" method="post">
              <input type="hidden" name="l" value={l} />
              <input type="hidden" name="t" value={t} />
              <button type="submit" className="btn-primary justify-center w-full">Stop these emails</button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
