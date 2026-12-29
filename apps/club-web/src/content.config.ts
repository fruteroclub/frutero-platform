import { topics } from "@frutero/ui";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Sample data until the platform API serves Issues. One folder per Issue, named by its date; one file per Article.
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

export const collections = { articles };
