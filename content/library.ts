import { PUBLIC_ARTICLES, MEMBER_ARTICLES, PLAYBOOK_ARTICLES } from "@/content/articles";
import { DOWNLOADS } from "@/content/downloads";
import { businessTypesFor } from "@/content/businessTypes";
import type { LibraryItem } from "@/components/ResourceLibrary";

// Everything a visitor or member can read or print, as one list, tagged by
// business type. Public pages link to the public URLs; the member dashboard
// passes member=true to link straight to the members-only versions.
export function libraryItems(member = false): LibraryItem[] {
  return [
    ...PUBLIC_ARTICLES.map((a) => ({
      slug: a.slug, href: `/learn/${a.slug}`, title: a.title, summary: a.summary,
      kind: "Guide" as const, memberOnly: false, types: businessTypesFor(a.slug),
    })),
    ...PLAYBOOK_ARTICLES.map((a) => ({
      slug: a.slug, href: member ? `/dashboard/articles/${a.slug}` : `/learn/${a.slug}`, title: a.title, summary: a.summary,
      kind: "Playbook" as const, memberOnly: true, types: businessTypesFor(a.slug),
    })),
    ...MEMBER_ARTICLES.map((a) => ({
      slug: a.slug, href: member ? `/dashboard/articles/${a.slug}` : `/learn/${a.slug}`, title: a.title, summary: a.summary,
      kind: "Course lesson" as const, memberOnly: true, types: businessTypesFor(a.slug),
    })),
    ...DOWNLOADS.map((d) => ({
      slug: d.slug, href: member ? `/api/downloads/${d.slug}` : `/downloads/${d.slug}`, title: d.title, summary: d.summary,
      kind: "Download" as const, memberOnly: true, types: businessTypesFor(d.slug),
    })),
  ];
}

/** Items written for any of these business types, most specific first. */
export function picksFor(types: string[], member = true, limit = 6): LibraryItem[] {
  const all = libraryItems(member);
  const set = new Set(types);
  const specific = all.filter((i) => i.types?.some((t) => set.has(t)));
  // Fewer types tagged = more specific to this business.
  specific.sort((a, b) => (a.types?.length ?? 99) - (b.types?.length ?? 99));
  // Mix in one of each kind first so the list isn't all signs.
  const out: LibraryItem[] = [];
  for (const kind of ["Playbook", "Guide", "Download", "Course lesson"] as const) {
    const first = specific.find((i) => i.kind === kind && !out.includes(i));
    if (first) out.push(first);
  }
  for (const i of specific) if (out.length < limit && !out.includes(i)) out.push(i);
  return out.slice(0, limit);
}
