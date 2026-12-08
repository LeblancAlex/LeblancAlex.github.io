// Informations personnelles affichées sur le site.
// Modifiez ce fichier pour changer le nom, la bio et les liens.

export const SITE = {
	name: 'Alexandre Leblanc',
	initials: 'AL',
	// Description pour les moteurs de recherche et les aperçus de liens.
	description: 'Projets, blogue et ressources pour les étudiants en Sciences de la nature.',
	// Phrase courte affichée dans le pied de page.
	tagline: 'Site web personnel.',
	lang: 'fr-CA',
};

// Quelques phrases sur vous, affichées sur l'accueil et la page À propos.
export const BIO = [
	"Je m'appelle Alexandre Leblanc. J'ai une maîtrise en physique et j'enseigne au cégep.",
];

// Outils affichés sur la page À propos.
export const STACK = ['Typst', 'VS Code', 'Git', 'Linux (Omarchy)', 'Astro'];

// Liens de contact. Ajoutez une entrée pour un courriel ou LinkedIn au besoin, par exemple :
// { label: 'Courriel', href: 'mailto:vous@exemple.com', icon: 'mail' },
export const LINKS: { label: string; href: string; icon: 'github' | 'mail' | 'linkedin' }[] = [
	{ label: 'GitHub', href: 'https://github.com/LeblancAlex', icon: 'github' },
];

export const NAV = [
	{ href: '/', label: 'Accueil' },
	{ href: '/a-propos/', label: 'À propos' },
	{ href: '/projets/', label: 'Projets' },
	{ href: '/blog/', label: 'Blogue' },
	{ href: '/ressources/', label: 'Ressources' },
];
