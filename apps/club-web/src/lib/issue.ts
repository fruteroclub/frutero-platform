import type { Topic } from "@frutero/ui";

export type Article = {
  slug: string;
  topic: Topic;
  title: string;
  summary: string;
  /** Trusted HTML. */
  html: string;
  takeaway?: string;
  source?: { name: string; href: string };
  invite: boolean;
};

/** Articles are in order, and the first is the lead. */
export type Issue = { date: string; articles: [Article, ...Article[]] };

/** The Article to read next. After the last one comes the lead. */
export function nextArticle({ articles }: Issue, slug: string): Article | undefined {
  if (articles.length < 2) return undefined;
  return articles[(articles.findIndex((a) => a.slug === slug) + 1) % articles.length];
}

/** An Issue date has no time, so it must not move with the time zone of the machine. */
export const dateLabel = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
