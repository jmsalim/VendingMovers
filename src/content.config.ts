import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/cities' }),
  schema: z.object({
    name: z.string(),
    state: z.string().default('FL'),
    metaTitle: z.string(),
    metaDescription: z.string(),
    heroHeading: z.string(),
    heroSubheading: z.string(),
    description: z.string(),
    neighborhoods: z.array(z.string()),
    geo: z.object({
      lat: z.number(),
      lng: z.number(),
    }),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('VendingMovers'),
  }),
});

export const collections = { cities, blog };
