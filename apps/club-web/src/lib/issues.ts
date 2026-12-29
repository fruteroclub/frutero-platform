// The only file that knows where Issues come from. When the platform API serves them, change it here.
import { getCollection } from "astro:content";
import type { Article, Issue } from "./issue";

/** Newest first. */
export async function getIssues(): Promise<Issue[]> {
  const byDate = new Map<string, Article[]>();
  const entries = (await getCollection("articles")).sort((a, b) => a.data.order - b.data.order);
  for (const { id, data: { order: _, ...data }, rendered } of entries) {
    const [date, slug] = id.split("/") as [string, string];
    byDate.set(date, [...(byDate.get(date) ?? []), { ...data, slug, html: rendered?.html ?? "" }]);
  }
  return [...byDate]
    .map(([date, articles]) => ({ date, articles: articles as Issue["articles"] }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
