import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

const projets = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		// Lien principal de la carte (site, démo, page interne).
		link: z.string().optional(),
		// Dépôt GitHub, s'il y en a un.
		repo: z.url().optional(),
		featured: z.boolean().default(false),
		// Teinte (0 à 360) de l'image générée de la carte.
		hue: z.number().min(0).max(360).default(25),
	}),
});

export const collections = { blog, projets };
