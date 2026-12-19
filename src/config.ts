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
// Le HTML est permis, pour les liens.
export const BIO = [
	"J'enseigne la physique au cégep depuis l'automne 2026. J'ai une <a href='https://usherbrooke.scholaris.ca/items/ba44faab-24da-4a61-853e-37102ffabf60' target='_blank' rel='noopener' title='Mémoire : Étude des transitions de phase du modèle XXZ à l’aide du groupe de renormalisation fermionique'>maîtrise en physique théorique</a> et j'ai fait une année de doctorat en informatique quantique avant de choisir l'enseignement.",
];

// Mémoire de maîtrise affiché sur la page À propos, au-dessus des articles.
export const MEMOIRE = {
	titre: 'Étude des transitions de phase du modèle XXZ à l’aide du groupe de renormalisation fermionique',
	direction: 'C. Bourbonnais, G. Chitov',
	universite: 'Université de Sherbrooke',
	annee: 2024,
	hdl: '11143/21958',
	href: 'https://usherbrooke.scholaris.ca/items/ba44faab-24da-4a61-853e-37102ffabf60',
};

// Articles scientifiques affichés sur la page À propos, du plus récent au plus ancien.
export const SCHOLAR = 'https://scholar.google.com/citations?user=M2E9lTcAAAAJ&hl=fr';
export const ARTICLES: { titre: string; auteurs: string; revue: string; annee: number; doi: string }[] = [
	{
		titre: 'Critical solutions of nonminimally coupled scalar field theory and first-order thermodynamics of gravity',
		auteurs: 'V. Faraoni, P.-A. Graham, A. Leblanc',
		revue: 'Physical Review D',
		annee: 2022,
		doi: '10.1103/PhysRevD.106.084008',
	},
	{
		titre: 'When can we compute analytically lookback time, age of the universe, and luminosity distance?',
		auteurs: 'S. Jose, A. Leblanc, V. Faraoni',
		revue: 'The European Physical Journal C',
		annee: 2022,
		doi: '10.1140/epjc/s10052-022-10519-2',
	},
	{
		titre: 'Curious case of the Buchdahl-Land-Sultana-Wyman-Ibañez-Sanz spacetime',
		auteurs: 'V. Faraoni, S. Jose, A. Leblanc',
		revue: 'Physical Review D',
		annee: 2022,
		doi: '10.1103/PhysRevD.105.024030',
	},
	{
		titre: 'Fresh look at the effects of gravitational tidal forces on a freely-falling quantum particle',
		auteurs: 'F. Hammad, P. Sadeghi, N. Fleury, A. Leblanc',
		revue: 'International Journal of Modern Physics D',
		annee: 2021,
		doi: '10.1142/S0218271821501212',
	},
	{
		titre: 'What can we learn from the conformal noninvariance of the Klein–Gordon equation?',
		auteurs: 'F. Hammad, P. Sadeghi, N. Fleury, A. Leblanc',
		revue: 'International Journal of Modern Physics A',
		annee: 2021,
		doi: '10.1142/S0217751X21502249',
	},
	{
		titre: 'Disformal mappings of spherical DHOST geometries',
		auteurs: 'V. Faraoni, A. Leblanc',
		revue: 'Journal of Cosmology and Astroparticle Physics',
		annee: 2021,
		doi: '10.1088/1475-7516/2021/08/037',
	},
];

// Outils affichés sur la page À propos.
export const STACK = ['Typst', 'VS Code', 'Git', 'GitHub', 'Linux (Omarchy)', 'Claude Code', 'Codex', 'Obsidian', 'DaVinci Resolve', 'Affinity', 'Proton'];

// Intérêts affichés sur la page À propos.
export const INTERETS: { nom: string; details?: string[] }[] = [
	{ nom: 'Course à pied : marathon et ultra-trail', details: ['Meilleur marathon : 3h07', 'Plus long ultra : 65km, 2000m D+'] },
	{ nom: 'Alimentation' },
	{ nom: 'Cuisine' },
	{ nom: 'Piano' },
	{ nom: 'Méditation' },
];

// Liens de contact. Ajoutez une entrée pour un courriel ou LinkedIn au besoin, par exemple :
// { label: 'Courriel', href: 'mailto:vous@exemple.com', icon: 'mail' },
export const LINKS: { label: string; href: string; icon: 'github' | 'mail' | 'linkedin' }[] = [
	{ label: 'GitHub', href: 'https://github.com/LeblancAlex', icon: 'github' },
];

// Courriel, encodé pour qu'il n'apparaisse ni dans le code source ni dans le HTML.
// Valeur : l'adresse écrite à l'envers, puis encodée en base64. Elle est décodée
// dans le navigateur (page À propos). Pour la changer :
//   python3 -c "import base64;print(base64.b64encode('adresse@exemple.ca'[::-1].encode()).decode())"
export const EMAIL_ENCODED = 'YWMuZWtvb3JicmVoc3VAM2NuYWxiZWwuZXJkbmF4ZWxh';

export const NAV = [
	{ href: '/', label: 'Accueil' },
	{ href: '/a-propos/', label: 'À propos' },
	{ href: '/enseignement/', label: 'Enseignement' },
	{ href: '/projets/', label: 'Projets' },
	{ href: '/blog/', label: 'Blogue' },
	{ href: '/ressources/', label: 'Ressources' },
];
