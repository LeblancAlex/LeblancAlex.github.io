import { defineCollection, reference } from 'astro:content';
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
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			tags: z.array(z.string()).default([]),
			// Lien principal de la carte (site, démo, page interne).
			link: z.string().optional(),
			// Dépôt GitHub, s'il y en a un.
			repo: z.url().optional(),
			featured: z.boolean().default(false),
			draft: z.boolean().default(false),
			// Teinte (0 à 360) de l'image générée de la carte, quand il n'y a pas d'image.
			hue: z.number().min(0).max(360).default(25),
			// Image de la carte (capture d'écran, aperçu), chemin relatif au fichier Markdown.
			cover: image().optional(),
		}),
});

// Fiches de la page Ressources : un fichier par outil, site, livre, film ou série.
// Le dossier donne la section (outils, sites, culture), le nom du fichier donne l'adresse de la fiche.
const ressources = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/ressources' }),
	schema: z.object({
		nom: z.string(),
		// Identifiant d'une catégorie de src/data/ressources.ts.
		categorie: z.string(),
		// Autres catégories de la même section dans lesquelles afficher la fiche.
		categoriesSecondaires: z.array(z.string()).default([]),
		// Texte court affiché sur la carte.
		description: z.string(),
		url: z.url(),
		// Texte du lien. Par défaut : le domaine de l'URL.
		label: z.string().optional(),
		// Nom du fichier de logo dans src/assets/logos, sans extension. Par défaut : le nom de la fiche.
		logo: z.string().optional(),
		ordre: z.number().default(0),
		// Petites informations affichées à côté du texte (Prix, Plateformes, Auteur, etc.).
		infos: z.record(z.string(), z.string()).default({}),
	}),
});

// Idées de projets de la page Ressources.
const idees = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/idees' }),
	schema: z.object({
		titre: z.string(),
		resume: z.string(),
		domaines: z.array(z.string()),
		difficulte: z.number().int().min(1).max(4),
		materiel: z.string(),
		defi: z.string(),
		logiciel: z.string().optional(),
		competition: z.string().optional(),
		securite: z.string().optional(),
		ordre: z.number(),
		// Fiches utiles pour ce projet, par exemple « outils/esp32 ».
		ressources: z.array(reference('ressources')).default([]),
	}),
});

// Cours donnés, affichés sur la page Enseignement. Un fichier par cours ; son nom donne l'adresse
// de la page du cours (203-314-ri.md → /enseignement/203-314-ri/).
const cours = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/cours' }),
	schema: z.object({
		titre: z.string(),
		// Sigle officiel du cours, par exemple 203-NYA-05.
		sigle: z.string().optional(),
		// Session affichée, par exemple « Automne 2025 ».
		session: z.string(),
		// Date de début de la session, pour l'ordre de la ligne du temps.
		debut: z.coerce.date(),
		cegep: z.string().optional(),
		programme: z.string().optional(),
		description: z.string().default(''),
		// Chapitres du cours, avec le lien de chaque document. Un document sans lien est affiché « à venir ».
		chapitres: z
			.array(
				z.object({
					numero: z.string(),
					titre: z.string(),
					contenu: z.string().optional(),
					notes: z.string().nullish(),
					diapos: z.string().nullish(),
					exercices: z.string().nullish(),
				}),
			)
			.default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog, projets, ressources, idees, cours };
