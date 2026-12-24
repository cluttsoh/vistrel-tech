import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Buyer guides. Each .md file in src/content/guides/ becomes /guides/<file name>/.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(), // headline on the page
    seoTitle: z.string(), // browser tab and Google result, about 60 characters
    description: z.string(), // Google result text, about 155 characters
    answer: z.string(), // the short answer, shown first
    topic: z.enum(['posters', 'walls', 'cloud', 'installation']), // preselects the quote form
    order: z.number(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
  }),
});

export const collections = { guides };
