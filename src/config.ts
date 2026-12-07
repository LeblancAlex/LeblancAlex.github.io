// Informations personnelles affichées sur le site.
// Modifiez ce fichier pour changer le nom, la bio et les liens.

export const SITE = {
	name: 'Alex Leblanc',
	initials: 'AL',
	description:
		'Projets, blogue et ressources pour les étudiants en sciences de la nature.',
	lang: 'fr-CA',
};

// À compléter : quelques phrases sur vous (formation, travail, intérêts).
export const BIO = [
	"Je m'appelle Alex Leblanc.",
	'Sur ce site, je publie mes projets, des billets de blogue et un guide de ressources pour les étudiants en sciences de la nature.',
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
	{ href: '/blog/', label: 'Blog' },
	{ href: '/ressources/', label: 'Ressources' },
];
