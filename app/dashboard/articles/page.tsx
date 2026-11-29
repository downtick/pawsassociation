import type { Metadata } from "next";
import Link from "next/link";
import { requireActiveMember } from "@/lib/access";
import { MEMBER_ARTICLES, PUBLIC_ARTICLES, PLAYBOOK_ARTICLES } from "@/content/articles";
import { businessTypesFor } from "@/content/businessTypes";
import { getCategory } from "@/lib/directory";

export const metadata: Metadata = { title: "Grow Your Animal Business", robots: { index: false } };

export default async function GuidesPage() {
  await requireActiveMember();

  return (
    <div>
      <h1 className="mb-2 text-3xl">Grow Your Animal Business</h1>
      <p className="mb-8" style={{ color: "var(--ink-3)" }}>
        {MEMBER_ARTICLES.length} lessons on marketing, pricing, and operations.
        Most come with a printable download in the Downloads tab.
      </p>

      <ol className="mb-12 grid gap-3">
        {MEMBER_ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link href={`/dashboard/articles/${a.slug}`} className="card card-hover flex items-start gap-4 p-5">
              <span className="stepno mt-1 w-6 flex-none">{String(a.lesson).padStart(2, "0")}</span>
              <span>
                <span className="block font-semibold" style={{ color: "var(--ink)" }}>{a.title}</span>
                <span className="text-sm" style={{ color: "var(--ink-3)" }}>{a.summary}</span>
                {a.download && <span className="badge mt-2 inline-flex !px-2 !py-0.5 text-[10px]">Includes download</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <section className="mb-12">
        <h2 className="mb-1 text-xl">Playbooks</h2>
        <p className="mb-4 text-sm" style={{ color: "var(--ink-3)" }}>
          Hands-on trainings, some written for a specific kind of business.{" "}
          <Link href="/learn" className="font-semibold" style={{ color: "var(--blue)" }}>Filter everything by business type</Link>.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {PLAYBOOK_ARTICLES.map((a) => {
            const types = businessTypesFor(a.slug);
            return (
              <Link key={a.slug} href={`/dashboard/articles/${a.slug}`} className="card card-hover block p-5">
                <span className="text-xs font-semibold uppercase" style={{ color: "var(--ink-3)", letterSpacing: ".06em" }}>
                  {types ? types.map((t) => getCategory(t)?.name).filter(Boolean).join(" · ") : "Every animal business"}
                </span>
                <span className="mt-1 block font-semibold" style={{ color: "var(--ink)" }}>{a.title}</span>
                <span className="text-sm" style={{ color: "var(--ink-3)" }}>{a.summary}</span>
                {a.download && <span className="badge mt-2 inline-flex !px-2 !py-0.5 text-[10px]">Includes download</span>}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="mb-3 text-xl">Public guides</h2>
        <p className="mb-3 text-sm" style={{ color: "var(--ink-3)" }}>
          On the public learning hub — useful to share with venues and clients.
        </p>
        <ul className="space-y-2 text-[15px]">
          {PUBLIC_ARTICLES.map((a) => (
            <li key={a.slug}>
              <Link href={`/learn/${a.slug}`} className="font-semibold" style={{ color: "var(--blue)" }}>
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
