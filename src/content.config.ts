import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    // Only set for guest writers, posts are mine by default
    guest: z.object({ name: z.string(), url: z.string().url() }).optional(),
  }),
});

export const collections = { blog };
