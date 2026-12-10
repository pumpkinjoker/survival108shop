import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(3),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    description: z.string().min(10),
    date: z.coerce.date(),
    category: z.enum(['preparedness', 'water', 'power', 'nature']),
    cover: z.string().default('/images/field-notes.svg'),
    coverAlt: z.string().default('ภาพประกอบอุปกรณ์เตรียมพร้อม'),
    readingMinutes: z.number().int().min(1).default(4),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
    demo: z.boolean().default(false),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { posts };
