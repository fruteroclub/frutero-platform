import { topics } from "@frutero/ui";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The Issues live here until the platform API serves them. One folder per Issue, named by its date; one file per Article.
const articles = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/articles" }),
  schema: z.object({
    order: z.number().int().positive(),
    topic: z.enum(topics),
    title: z.string(),
    summary: z.string(),
    takeaway: z.string().optional(),
    source: z.object({ name: z.string(), href: z.url() }).optional(),
    /** The Article ends with the invitation to register as a Builder. */
    invite: z.boolean().default(false),
  }),
});

/** Pages that are only text. The file name is the address. */
const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/pages" }),
  schema: z.object({ title: z.string(), description: z.string() }),
});

export const collections = { articles, pages };
