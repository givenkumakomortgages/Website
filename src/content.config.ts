import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    cluster: z.enum(['buying', 'renewal', 'refinance', 'equity', 'education']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
