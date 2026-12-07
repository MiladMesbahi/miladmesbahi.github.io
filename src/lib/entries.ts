// Which entries appear, in what order, and where they link. Pages query
// entries only through these helpers, so drafts and ordering are decided here.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'research'> | CollectionEntry<'projects'>;

/** Published entries: ongoing work first, then newest first. */
export async function entries<C extends 'research' | 'projects'>(collection: C) {
  const published = await getCollection(collection, ({ data }) => !data.draft);
  return published.sort(byRecency);
}

/** Entries marked `featured`, in the order given by their numbers. */
export async function featured() {
  const all = [...(await entries('research')), ...(await entries('projects'))];
  return all
    .filter((entry) => entry.data.featured !== undefined)
    .sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0));
}

function byRecency(a: Entry, b: Entry) {
  return (
    Number(b.data.ongoing) - Number(a.data.ongoing) ||
    b.data.date.valueOf() - a.data.date.valueOf() ||
    a.data.title.localeCompare(b.data.title)
  );
}

/** An entry gets its own page only if its Markdown file has a body. */
export function hasPage(entry: Entry) {
  return Boolean(entry.body?.trim());
}

/** Its own page if it has one; otherwise its first link (e.g. the lab's site), if any. */
export function href(entry: Entry): string | undefined {
  return hasPage(entry) ? `/${entry.collection}/${entry.id}/` : entry.data.links[0]?.href;
}

/** The short label above a title: "Ongoing research", "ICRA 2026", "Industry · 2025". */
export function kicker(entry: Entry) {
  const year = entry.data.date.getUTCFullYear();
  if (entry.collection === 'research') {
    if (entry.data.ongoing) return 'Ongoing research';
    return entry.data.paper?.venue ?? `Research · ${year}`;
  }
  return entry.data.group === 'industry' ? `Industry · ${year}` : `Project · ${year}`;
}
