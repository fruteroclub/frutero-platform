import { expect, test } from "vitest";
import { type Article, dateLabel, type Issue, nextArticle } from "../src/lib/issue";

const article = (slug: string): Article => ({ slug, topic: "club", title: slug, summary: "", html: "", invite: false });
const issue: Issue = { date: "2026-12-19", articles: [article("a"), article("b")] };

test("the next Article follows the order, and the last one leads back to the lead", () => {
  expect(nextArticle(issue, "a")?.slug).toBe("b");
  expect(nextArticle(issue, "b")?.slug).toBe("a");
});

test("an Issue with one Article has no next Article", () => {
  expect(nextArticle({ ...issue, articles: [article("a")] }, "a")).toBeUndefined();
});

test("the date of an Issue does not move with the time zone", () => {
  expect(dateLabel("2026-12-19", "es")).toBe("19 de diciembre de 2026");
});
