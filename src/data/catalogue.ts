// Lecture des fiches de ressources et des idées de projets (côté serveur seulement).
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { categories, domaine, type Categorie, type SectionId } from './ressources';
import { coverFor, logoFor } from './logos';

export type Ressource = {
	entry: CollectionEntry<'ressources'>;
	id: string;
	section: SectionId;
	slug: string;
	href: string;
	cat: Categorie;
	nom: string;
	description: string;
	url: string;
	label: string;
	logo?: ImageMetadata;
	/** Couverture du livre ou affiche du film (section culture). */
	cover?: ImageMetadata;
	/** Nom unique pour les transitions de page (logo de la carte vers la fiche). */
	vt: string;
};

export type Idee = {
	entry: CollectionEntry<'idees'>;
	slug: string;
	href: string;
	numero: number;
};

const rang = new Map(categories.map((c, i) => [c.id, i]));
const comparerParOrdre = (a: Ressource, b: Ressource) =>
	a.entry.data.ordre - b.entry.data.ordre || a.nom.localeCompare(b.nom, 'fr');

export async function getRessources(): Promise<Ressource[]> {
	const entries = await getCollection('ressources');
	return entries
		.map((entry) => {
			const [section, slug] = entry.id.split('/') as [SectionId, string];
			const [cat] = [entry.data.categorie, ...entry.data.categoriesSecondaires].map((id) => {
				const categorie = categories.find((c) => c.id === id);
				if (!categorie) throw new Error(`Catégorie inconnue « ${id} » dans ${entry.id}`);
				if (categorie.section !== section)
					throw new Error(`${entry.id} : la catégorie « ${id} » appartient à la section « ${categorie.section} »`);
				return categorie;
			});
			return {
				entry,
				id: entry.id,
				section,
				slug,
				href: `/ressources/${section}/${slug}/`,
				cat,
				nom: entry.data.nom,
				description: entry.data.description,
				url: entry.data.url,
				label: entry.data.label ?? domaine(entry.data.url),
				logo: logoFor(entry.data.logo ?? slug),
				cover: section === 'culture' ? coverFor(slug) : undefined,
				vt: `logo-${section}-${slug}`,
			};
		})
		.sort((a, b) => rang.get(a.cat.id)! - rang.get(b.cat.id)! || comparerParOrdre(a, b));
}

/** Les catégories avec leurs fiches, dans l'ordre de la page. */
export async function getCatalogue() {
	const ressources = await getRessources();
	const groupes = categories.map((cat) => ({
		...cat,
		items: ressources
			.filter((r) => r.cat.id === cat.id || r.entry.data.categoriesSecondaires.includes(cat.id))
			.sort(comparerParOrdre)
			.map((r) => (r.cat.id === cat.id ? r : { ...r, cat, vt: `catalogue-${cat.id}-${r.vt}` })),
	}));
	const total = (section: SectionId) => ressources.filter((r) => r.section === section).length;
	return { ressources, groupes, total };
}

export async function getIdees(): Promise<Idee[]> {
	const entries = (await getCollection('idees')).sort((a, b) => a.data.ordre - b.data.ordre);
	return entries.map((entry, i) => ({
		entry,
		slug: entry.id,
		href: `/ressources/projets/${entry.id}/`,
		numero: i + 1,
	}));
}
