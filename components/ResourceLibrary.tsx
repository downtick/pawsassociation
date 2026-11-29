"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

export interface LibraryItem {
  slug: string;
  href: string;
  title: string;
  summary: string;
  kind: "Guide" | "Playbook" | "Course lesson" | "Download";
  memberOnly: boolean;
  /** null = useful for every animal business. */
  types: string[] | null;
}

// Pick one or more business types to see what's written for them. Items
// tagged for a selected type come first; items for every animal business
// follow. Selection is mirrored in ?for= so a filtered view can be shared.
export default function ResourceLibrary({
  items,
  types,
}: {
  items: LibraryItem[];
  types: { slug: string; name: string }[];
}) {
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const valid = new Set(types.map((t) => t.slug));
    const fromUrl = (new URLSearchParams(window.location.search).get("for") ?? "")
      .split(",")
      .filter((s) => valid.has(s));
    if (fromUrl.length) setSelected(fromUrl);
  }, [types]);

  function update(next: string[]) {
    setSelected(next);
    const url = new URL(window.location.href);
    if (next.length) url.searchParams.set("for", next.join(","));
    else url.searchParams.delete("for");
    window.history.replaceState(null, "", url.toString());
  }
  const toggle = (slug: string) =>
    update(selected.includes(slug) ? selected.filter((s) => s !== slug) : [...selected, slug]);

  const { specific, general } = useMemo(() => {
    if (!selected.length) return { specific: [] as LibraryItem[], general: items };
    return {
      specific: items.filter((i) => i.types?.some((t) => selected.includes(t))),
      general: items.filter((i) => !i.types),
    };
  }, [items, selected]);

  const names = types.filter((t) => selected.includes(t.slug)).map((t) => t.name);

  return (
    <div>
      <h2 className="mb-1 text-xl">What kind of animal business do you run?</h2>
      <p className="mb-4 text-sm" style={{ color: "var(--ink-3)" }}>
        Pick one or more to see the guides, lessons, and printable tools for your business.
      </p>
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter by business type">
        {types.map((t) => {
          const on = selected.includes(t.slug);
          return (
            <button
              key={t.slug}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(t.slug)}
              className="rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors"
              style={
                on
                  ? { background: "var(--blue)", borderColor: "var(--blue)", color: "#fff" }
                  : { background: "var(--ground-2)", borderColor: "var(--rule)", color: "var(--ink)" }
              }
            >
              {on ? "✓ " : ""}{t.name}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => update([])}
        className={selected.length ? "btn btn-primary !px-4 !py-2 !text-sm" : "btn btn-ghost !px-4 !py-2 !text-sm"}
        disabled={!selected.length}
      >
        Show all articles &amp; resources ({items.length})
      </button>

      {selected.length > 0 && (
        <Section
          title={`For ${names.join(", ")}`}
          empty="Nothing written just for this business type yet. Everything below applies to you."
          items={specific}
        />
      )}
      <Section
        title={selected.length ? "For every animal business" : "All articles & resources"}
        items={general}
      />
    </div>
  );
}

function Section({ title, items, empty }: { title: string; items: LibraryItem[]; empty?: string }) {
  return (
    <div className="mt-8">
      <h3 className="mb-3 text-lg">{title} <span style={{ color: "var(--ink-3)", fontWeight: 400 }}>({items.length})</span></h3>
      {items.length === 0 ? (
        empty ? <p className="text-sm" style={{ color: "var(--ink-3)" }}>{empty}</p> : null
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <Link key={`${i.kind}-${i.slug}`} href={i.href} className="card card-hover block p-5 !no-underline">
              <span className="text-xs font-semibold uppercase" style={{ color: "var(--ink-3)", letterSpacing: ".06em" }}>
                {i.kind}{i.memberOnly ? " · Members" : " · Free"}
              </span>
              <h4 className="mb-1 mt-1 font-semibold" style={{ color: "var(--ink)" }}>{i.title}</h4>
              <p className="text-sm" style={{ color: "var(--ink-3)" }}>{i.summary}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
