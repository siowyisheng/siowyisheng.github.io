import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const optionalString = z.string().trim().optional().transform(v => v || undefined);

const project = {
  title: z.string(),
  blurb: z.string(),
  date: z.coerce.date(),
  timing: z.enum(['at', 'from', 'until']).default('at'),
  image: optionalString,
  trailer: optionalString,
  link: optionalString,
  draft: z.boolean().default(false),
};

const software = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/software' }),
  schema: z.object({
    ...project,
    role: z.enum(['built', 'contributed']).default('built'),
    roleDetail: optionalString,
    repo: optionalString,
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experiences' }),
  schema: z.object({
    ...project,
    scale: z.enum(['small', 'medium', 'large']),
  }),
});

export const collections = { software, experiences };
