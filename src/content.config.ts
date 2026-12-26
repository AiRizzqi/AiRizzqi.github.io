import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    summary: z.string(),
    method: z.string().optional(),
    resultMetric: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(99),
    repoUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    resultImage: z.string().optional(),
    resultCaption: z.string().optional(),
  }),
});

export const collections = { projects };
