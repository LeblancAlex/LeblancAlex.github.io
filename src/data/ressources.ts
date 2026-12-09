// Sections et catégories de la page Ressources.
// Les fiches elles-mêmes sont dans src/content/ressources (outils, sites, culture)
// et src/content/idees (idées de projets), un fichier Markdown par fiche.

export type SectionId = 'outils' | 'sites' | 'culture';

export type Categorie = {
	id: string;
	titre: string;
	/** Teinte (0 à 360) des pastilles de la catégorie. */
	teinte: number;
	section: SectionId;
};

export const guide = {
	titre: 'Mes ressources',
	intro:
		"Des outils, des sites, des livres, des films et des séries que j'ai découverts au fil du temps, utiles pour des projets scientifiques et dans la vie de tous les jours. La page contient aussi des idées de projets.",
};

export const sections: Record<SectionId, { titre: string; numero: string }> = {
	outils: { titre: 'Outils', numero: '01' },
	sites: { titre: 'Sites et ressources', numero: '02' },
	culture: { titre: 'Livres, films et séries', numero: '04' },
};

/** Ordre d'affichage des catégories dans la page. */
export const categories: Categorie[] = [
	{ id: 'environnement', titre: 'Environnement de travail', teinte: 210, section: 'outils' },
	{ id: 'systeme', titre: "Système d'exploitation", teinte: 95, section: 'outils' },
	{ id: 'agents', titre: "Agents d'IA", teinte: 275, section: 'outils' },
	{ id: 'redaction', titre: 'Rédaction scientifique', teinte: 165, section: 'outils' },
	{ id: 'langages', titre: 'Langages de programmation', teinte: 45, section: 'outils' },
	{ id: 'web', titre: 'Développement web', teinte: 195, section: 'outils' },
	{ id: 'calcul', titre: 'Calcul scientifique et mathématiques', teinte: 330, section: 'outils' },
	{ id: 'electronique', titre: 'Électronique', teinte: 15, section: 'outils' },
	{ id: 'conception-3d', titre: 'Conception 3D', teinte: 130, section: 'outils' },
	{ id: 'image-video', titre: 'Image et vidéo', teinte: 350, section: 'outils' },
	{ id: 'confidentialite', titre: 'Confidentialité et sécurité', teinte: 250, section: 'outils' },
	{ id: 'utilitaires', titre: 'Utilitaires', teinte: 70, section: 'outils' },
	{ id: 'divertissement', titre: 'Divertissement', teinte: 310, section: 'outils' },

	{ id: 'tutoriels', titre: 'Tutoriels et inspiration', teinte: 25, section: 'sites' },
	{ id: 'apprendre', titre: "Apprendre et s'exercer", teinte: 200, section: 'sites' },
	{ id: 'modeles-3d', titre: 'Modèles 3D', teinte: 130, section: 'sites' },
	{ id: 'liees-aux-projets', titre: 'Ressources liées aux projets', teinte: 285, section: 'sites' },
	{ id: 'fournisseurs', titre: 'Fournisseurs', teinte: 45, section: 'sites' },

	{ id: 'livres', titre: 'Livres', teinte: 35, section: 'culture' },
	{ id: 'films', titre: 'Films', teinte: 5, section: 'culture' },
	{ id: 'series', titre: 'Séries', teinte: 185, section: 'culture' },
];

/* ---------- Idées de projets ---------- */

export const difficultes = [
	{ niveau: 1, label: 'Facile à moyenne' },
	{ niveau: 2, label: 'Moyenne' },
	{ niveau: 3, label: 'Moyenne à élevée' },
	{ niveau: 4, label: 'Élevée' },
] as const;

export const labelDifficulte = (n: number) => difficultes.find((d) => d.niveau === n)?.label ?? '';

export const projetsIntro =
	"La plupart des projets combinent du code écrit avec l'agent, de l'électronique et de la fabrication.";

/* ---------- Utilitaires ---------- */

export const domaine = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** Texte sans accents ni majuscules, pour la recherche. */
export const normaliser = (texte: string) =>
	texte
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase();

export const pad = (n: number) => String(n).padStart(2, '0');
