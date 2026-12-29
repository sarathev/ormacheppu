import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS, DECADES } from './site';

const entries = defineCollection({
  // Every .md file under src/content/entries/<category>/ becomes one page.
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: z.object({
    title: z.string(),
    title_ml: z.string(),
    category: z.enum(CATEGORY_SLUGS),
    decade: z.enum(DECADES),
    year: z.number().optional(),
    summary: z.string(),
    didYouKnow: z.string().optional(),
    image: z.string().optional(),
    image_credit: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { entries };
