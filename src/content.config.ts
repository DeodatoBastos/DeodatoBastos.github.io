import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string().min(1),
    authors: z.array(z.string().min(1)).min(1),
    venue: z.string().min(1),
    venueShort: z.string().min(1),
    year: z.number().int().min(2000).max(2100),
    publicationType: z.enum(['conference', 'journal', 'preprint', 'workshop']),
    citationKey: z.string().min(1),
    doi: z.string().optional(),
    publisher: z.string().optional(),
    url: z.url().optional(),
    pdfUrl: z.url().optional(),
    codeUrl: z.url().optional(),
    featured: z.boolean().default(false),
    presentationNote: z.string().optional(),
    abstract: z.string().min(1),
    tags: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().min(1),
    subtitle: z.string().min(1),
    institution: z.string().min(1),
    period: z.string().min(1),
    startYear: z.number().int().min(2000).max(2100),
    endYear: z.number().int().min(2000).max(2100).optional(),
    status: z.enum(['ongoing', 'completed']),
    category: z.enum(['doctoral-research', 'research', 'robotics']),
    featured: z.boolean().default(false),
    summary: z.string().min(1),
    highlights: z.array(z.string().min(1)).min(1),
    methods: z.array(z.string().min(1)).min(1),
    repoUrl: z.url().optional(),
    paperUrl: z.url().optional(),
  }),
});

export const collections = {
  publications,
  projects,
};
