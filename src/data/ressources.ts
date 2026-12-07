// Contenu de la page Ressources, tiré de « Guide IA et projets.md ».
// Pour ajouter un outil, un site ou un projet, ajoutez une entrée dans la bonne liste.

export type Lien = {
	nom: string;
	description: string;
	url: string;
	/** Texte du lien affiché sur la carte. Par défaut : le domaine de l'URL. */
	label?: string;
};

export type Categorie = {
	id: string;
	titre: string;
	/** Teinte (0 à 360) des pastilles de la catégorie. */
	teinte: number;
	items: Lien[];
};

export const guide = {
	titre: "L'IA comme partenaire de projet",
	intro:
		"Guide pour les étudiants en Sciences de la nature : outils, ressources et idées de projets concrets à réaliser avec un agent de programmation dans VS Code.",
};

/* ---------- 1. Outils ---------- */

export const outils: Categorie[] = [
	{
		id: 'environnement',
		titre: 'Environnement de travail',
		teinte: 210,
		items: [
			{
				nom: 'VS Code',
				description:
					"Éditeur de code gratuit où l'on écrit, exécute et débogue ses programmes avec l'aide d'un agent d'IA; c'est le point de départ de tous les projets.",
				url: 'https://code.visualstudio.com',
			},
			{
				nom: 'Git',
				description:
					"Garde l'historique de chaque modification du code; on l'utilise dès le début d'un projet pour pouvoir revenir en arrière en cas d'erreur.",
				url: 'https://git-scm.com',
			},
			{
				nom: 'GitHub',
				description:
					'Héberge les projets Git en ligne pour travailler en équipe et présenter ses réalisations dans un portfolio.',
				url: 'https://github.com',
			},
		],
	},
	{
		id: 'agents',
		titre: "Agents d'IA",
		teinte: 275,
		items: [
			{
				nom: 'GitHub Copilot',
				description:
					"Agent d'IA intégré à VS Code qui écrit, explique et corrige du code; gratuit pour les étudiants vérifiés par GitHub Education (les conditions changent souvent).",
				url: 'https://github.com/features/copilot',
			},
			{
				nom: 'Claude Code',
				description:
					"Agent de programmation d'Anthropic, offert en extension VS Code, qui peut planifier et modifier tout un projet; il demande un abonnement Claude payant.",
				url: 'https://code.claude.com/docs/en/overview',
				label: 'code.claude.com/docs',
			},
		],
	},
	{
		id: 'redaction',
		titre: 'Rédaction scientifique',
		teinte: 165,
		items: [
			{
				nom: 'Typst',
				description:
					"Langage moderne de mise en page, plus simple et plus rapide que LaTeX; idéal pour les rapports de labo et les notes avec beaucoup d'équations.",
				url: 'https://typst.app',
			},
			{
				nom: 'LaTeX',
				description:
					'La norme pour les articles, mémoires et thèses scientifiques; Overleaf permet de l\'utiliser en ligne, sans installation.',
				url: 'https://www.latex-project.org',
			},
			{
				nom: 'Zotero',
				description:
					'Gestionnaire gratuit de références qui produit automatiquement les bibliographies pour Typst, LaTeX ou Word.',
				url: 'https://www.zotero.org',
			},
		],
	},
	{
		id: 'langages',
		titre: 'Langages de programmation',
		teinte: 45,
		items: [
			{
				nom: 'Python',
				description:
					"Langage polyvalent et facile à apprendre pour les calculs, l'analyse de données, les graphiques et la vision par ordinateur; le premier choix pour la plupart des projets.",
				url: 'https://www.python.org',
			},
			{
				nom: 'Julia',
				description:
					'Langage conçu pour le calcul scientifique, aussi simple à écrire que Python mais beaucoup plus rapide; idéal pour les simulations numériques lourdes.',
				url: 'https://julialang.org',
			},
			{
				nom: 'C++',
				description:
					"Langage très performant, utilisé en robotique, en jeux vidéo et sur les microcontrôleurs; c'est la base du code Arduino.",
				url: 'https://isocpp.org',
			},
			{
				nom: 'Rust',
				description:
					'Langage rapide qui bloque plusieurs erreurs de mémoire dès la compilation; utile pour les programmes exigeants et les systèmes embarqués.',
				url: 'https://www.rust-lang.org',
			},
		],
	},
	{
		id: 'web',
		titre: 'Développement web',
		teinte: 195,
		items: [
			{
				nom: 'HTML',
				description:
					"Langage qui structure le contenu d'une page web (titres, textes, images, liens); avec le CSS pour le style, c'est la base de tout site, comme un portfolio.",
				url: 'https://developer.mozilla.org/fr/docs/Web/HTML',
				label: 'MDN – HTML',
			},
			{
				nom: 'JavaScript',
				description:
					"Langage qui rend les pages web interactives (boutons, animations, graphiques, simulations); il s'exécute directement dans le navigateur.",
				url: 'https://developer.mozilla.org/fr/docs/Web/JavaScript',
				label: 'MDN – JavaScript',
			},
			{
				nom: 'React',
				description:
					'Bibliothèque JavaScript très répandue pour construire une interface à partir de composants réutilisables; utile pour les sites complexes et les applications web.',
				url: 'https://react.dev',
			},
			{
				nom: 'Svelte',
				description:
					'Cadre web plus léger et plus simple à apprendre que React, qui produit des sites rapides; un bon choix pour un premier projet web interactif.',
				url: 'https://svelte.dev',
			},
			{
				nom: 'Node.js',
				description:
					'Permet d\'exécuter du JavaScript hors du navigateur; nécessaire pour installer et lancer un projet React ou Svelte.',
				url: 'https://nodejs.org',
			},
			{
				nom: 'GitHub Pages',
				description:
					'Héberge gratuitement un site web à partir d\'un dépôt GitHub; idéal pour mettre un portfolio en ligne.',
				url: 'https://pages.github.com',
			},
		],
	},
	{
		id: 'calcul',
		titre: 'Calcul scientifique et mathématiques',
		teinte: 330,
		items: [
			{
				nom: 'Jupyter',
				description:
					'Cahiers interactifs qui mêlent code, graphiques et texte; parfaits pour analyser des données de labo étape par étape.',
				url: 'https://jupyter.org',
			},
			{
				nom: 'NumPy',
				description:
					'Bibliothèque Python pour calculer rapidement sur des vecteurs et des matrices; la base de presque tout le calcul scientifique en Python.',
				url: 'https://numpy.org',
			},
			{
				nom: 'SciPy',
				description:
					"Bibliothèque Python d'outils numériques prêts à l'emploi : intégration, équations différentielles, régression, traitement de signal.",
				url: 'https://scipy.org',
			},
			{
				nom: 'Matplotlib',
				description:
					'Bibliothèque Python pour tracer des graphiques de qualité à partir de mesures ou de simulations.',
				url: 'https://matplotlib.org',
			},
			{
				nom: 'Mathematica',
				description:
					'Logiciel de calcul symbolique et numérique pour résoudre des équations, dériver, intégrer et visualiser des fonctions; licence payante, vérifiez si le cégep en offre une.',
				url: 'https://www.wolfram.com/mathematica',
			},
			{
				nom: 'Wolfram Alpha',
				description:
					"Moteur de calcul en ligne pour vérifier rapidement une dérivée, une intégrale ou une conversion d'unités; la version de base est gratuite.",
				url: 'https://www.wolframalpha.com',
			},
			{
				nom: 'GeoGebra',
				description:
					'Logiciel gratuit pour visualiser la géométrie, les fonctions et les vecteurs, en 2D comme en 3D.',
				url: 'https://www.geogebra.org',
			},
			{
				nom: 'Desmos',
				description:
					"Calculatrice graphique en ligne pour tracer des fonctions et voir l'effet d'un paramètre avec des curseurs.",
				url: 'https://www.desmos.com',
			},
		],
	},
	{
		id: 'electronique',
		titre: 'Électronique',
		teinte: 15,
		items: [
			{
				nom: 'Arduino',
				description:
					'Cartes à microcontrôleur simples pour lire des capteurs et commander des moteurs ou des DEL; le point de départ en électronique.',
				url: 'https://www.arduino.cc',
			},
			{
				nom: 'Raspberry Pi',
				description:
					"Petit ordinateur sous Linux de la taille d'une carte de crédit; on le choisit quand le projet a besoin d'une caméra, d'un écran ou d'Internet, comme le miroir intelligent.",
				url: 'https://www.raspberrypi.com',
			},
			{
				nom: 'ESP32',
				description:
					'Microcontrôleur peu coûteux avec Wi-Fi et Bluetooth intégrés; le choix naturel quand un projet doit communiquer avec un cellulaire ou Internet.',
				url: 'https://www.espressif.com/en/products/socs/esp32',
				label: 'espressif.com',
			},
			{
				nom: 'PlatformIO',
				description:
					"Extension VS Code pour programmer Arduino, ESP32 et d'autres microcontrôleurs, avec gestion automatique des bibliothèques.",
				url: 'https://platformio.org',
			},
			{
				nom: 'KiCad',
				description:
					'Logiciel libre pour dessiner des schémas électroniques et concevoir ses propres circuits imprimés.',
				url: 'https://www.kicad.org',
			},
		],
	},
	{
		id: 'conception-3d',
		titre: 'Conception 3D',
		teinte: 130,
		items: [
			{
				nom: 'Tinkercad',
				description:
					'Outil gratuit dans le navigateur pour la modélisation 3D simple et la simulation de circuits Arduino; idéal pour débuter.',
				url: 'https://www.tinkercad.com',
			},
			{
				nom: 'Onshape',
				description:
					'Logiciel de CAO professionnel qui fonctionne dans le navigateur, gratuit avec un compte éducation; pour concevoir des pièces mécaniques précises.',
				url: 'https://www.onshape.com',
			},
			{
				nom: 'FreeCAD',
				description:
					"Logiciel de CAO libre et gratuit, installé sur l'ordinateur, pour la conception paramétrique de pièces.",
				url: 'https://www.freecad.org',
			},
			{
				nom: 'Blender',
				description:
					"Logiciel libre et gratuit de modélisation, d'animation et de rendu 3D; pour les formes organiques, les animations et les rendus réalistes d'un projet.",
				url: 'https://www.blender.org',
			},
		],
	},
	{
		id: 'image-video',
		titre: 'Image et vidéo',
		teinte: 350,
		items: [
			{
				nom: 'Affinity',
				description:
					'Application gratuite de Canva qui réunit retouche photo, dessin vectoriel et mise en page, comme Photoshop, Illustrator et InDesign; il faut un compte Canva gratuit.',
				url: 'https://canva.com/newsroom/news/all-new-affinity',
				label: 'Affinity par Canva',
			},
			{
				nom: 'DaVinci Resolve',
				description:
					"Logiciel de montage vidéo professionnel, gratuit dans sa version de base; pour monter la vidéo de présentation d'un projet ou d'un portfolio.",
				url: 'https://www.blackmagicdesign.com/products/davinciresolve',
				label: 'blackmagicdesign.com',
			},
		],
	},
];

/* ---------- Bonnes pratiques avec un agent ---------- */

export const bonnesPratiques = [
	{ titre: 'Planifiez avant de coder', texte: "Demandez d'abord un plan à l'agent et discutez-en." },
	{ titre: 'Avancez par petites étapes', texte: 'Un capteur à la fois, testé avant de passer au suivant.' },
	{ titre: 'Faites-vous expliquer le code', texte: 'Vous devez pouvoir défendre chaque ligne.' },
	{
		titre: 'Faites un commit à chaque étape qui fonctionne',
		texte: 'Vous pourrez toujours revenir en arrière.',
	},
	{
		titre: 'Tenez un journal de bord',
		texte: 'Vos prompts importants, ce qui a marché, ce qui a échoué.',
	},
	{
		titre: "Vérifiez l'électricité vous-mêmes",
		texte:
			"Tensions, courants, branchements. L'IA peut se tromper, et une erreur de câblage peut brûler un composant.",
		alerte: true,
	},
];

/* ---------- 2. Sites et ressources ---------- */

export const sites: Categorie[] = [
	{
		id: 'tutoriels',
		titre: 'Tutoriels et inspiration',
		teinte: 25,
		items: [
			{
				nom: 'Random Nerd Tutorials',
				description: 'Tutoriels ESP32 et Raspberry Pi très complets.',
				url: 'https://randomnerdtutorials.com',
			},
			{
				nom: 'Adafruit Learn',
				description: 'Un guide pour presque chaque capteur.',
				url: 'https://learn.adafruit.com',
			},
			{
				nom: 'SparkFun Learn',
				description: 'Un guide pour presque chaque capteur.',
				url: 'https://learn.sparkfun.com',
			},
			{
				nom: 'Instructables',
				description: 'Des milliers de projets documentés.',
				url: 'https://www.instructables.com',
			},
			{
				nom: 'Hackaday.io',
				description: 'Des milliers de projets documentés.',
				url: 'https://hackaday.io',
			},
			{
				nom: 'MIT Maker Portfolio',
				description: "Des exemples de projets d'étudiants, très inspirants.",
				url: 'https://mitadmissions.org',
			},
			{
				nom: 'Documentation Arduino',
				description: 'Documentation officielle.',
				url: 'https://docs.arduino.cc',
			},
			{
				nom: 'Documentation Raspberry Pi',
				description: 'Documentation officielle.',
				url: 'https://www.raspberrypi.com/documentation',
				label: 'raspberrypi.com/documentation',
			},
		],
	},
	{
		id: 'apprendre',
		titre: "Apprendre et s'exercer",
		teinte: 200,
		items: [
			{
				nom: 'freeCodeCamp',
				description:
					"Cours gratuits et interactifs de développement web, de HTML jusqu'à React.",
				url: 'https://www.freecodecamp.org',
			},
			{
				nom: 'Exercism',
				description:
					'Exercices de programmation guidés en Python, Rust, Julia, C++ et bien d\'autres langages.',
				url: 'https://exercism.org',
			},
			{
				nom: 'Project Euler',
				description: 'Problèmes de maths de plus en plus difficiles, à résoudre en programmant.',
				url: 'https://projecteuler.net',
			},
			{
				nom: '3Blue1Brown',
				description:
					"Vidéos de maths très visuelles sur l'algèbre linéaire, le calcul, les réseaux de neurones et plus.",
				url: 'https://www.3blue1brown.com',
			},
			{
				nom: 'MIT OpenCourseWare',
				description:
					'Notes, vidéos et devoirs de vrais cours universitaires du MIT, gratuitement.',
				url: 'https://ocw.mit.edu',
			},
		],
	},
	{
		id: 'modeles-3d',
		titre: 'Modèles 3D',
		teinte: 130,
		items: [
			{
				nom: 'Printables',
				description: 'Des pièces prêtes à imprimer, à modifier au besoin.',
				url: 'https://www.printables.com',
			},
			{
				nom: 'Thingiverse',
				description: 'Des pièces prêtes à imprimer, à modifier au besoin.',
				url: 'https://www.thingiverse.com',
			},
		],
	},
	{
		id: 'liees-aux-projets',
		titre: 'Ressources liées aux projets',
		teinte: 285,
		items: [
			{
				nom: 'MagicMirror²',
				description: 'Le logiciel libre du miroir intelligent.',
				url: 'https://magicmirror.builders',
			},
			{
				nom: 'Stockfish',
				description: "Le moteur d'échecs libre pour l'échiquier robotisé.",
				url: 'https://stockfishchess.org',
			},
			{
				nom: 'Afficheur à palettes de Scott Bezek',
				description: 'Un projet libre très bien documenté.',
				url: 'https://github.com/scottbez1/splitflap',
				label: 'github.com/scottbez1/splitflap',
			},
			{
				nom: 'Wokwi',
				description: 'La version web du simulateur, idéale pour tester un montage.',
				url: 'https://wokwi.com',
			},
			{
				nom: 'GitHub Education',
				description: "L'accès étudiant à Copilot et à d'autres outils.",
				url: 'https://education.github.com',
			},
		],
	},
	{
		id: 'fournisseurs',
		titre: 'Fournisseurs',
		teinte: 45,
		items: [
			{
				nom: 'RobotShop',
				description: 'Mirabel, Québec. Robotique, capteurs, moteurs.',
				url: 'https://www.robotshop.com',
			},
			{
				nom: 'Digi-Key',
				description: 'Composants électroniques.',
				url: 'https://www.digikey.ca',
			},
			{
				nom: 'Mouser',
				description: 'Composants électroniques.',
				url: 'https://www.mouser.ca',
			},
			{
				nom: 'Adafruit',
				description: 'Modules faciles à utiliser et bien documentés.',
				url: 'https://www.adafruit.com',
			},
			{
				nom: 'SparkFun',
				description: 'Modules faciles à utiliser et bien documentés.',
				url: 'https://www.sparkfun.com',
			},
		],
	},
];

/* ---------- 3. Projets ---------- */

export const difficultes = [
	{ niveau: 1, label: 'Facile à moyenne' },
	{ niveau: 2, label: 'Moyenne' },
	{ niveau: 3, label: 'Moyenne à élevée' },
	{ niveau: 4, label: 'Élevée' },
] as const;

export type Projet = {
	titre: string;
	resume: string;
	domaines: string[];
	difficulte: 1 | 2 | 3 | 4;
	materiel: string;
	defi: string;
	logiciel?: string;
	competition?: string;
	securite?: string;
};

export const projetsIntro =
	"Chaque projet combine du code écrit avec l'agent, de l'électronique et de la fabrication.";

export const projets: Projet[] = [
	{
		titre: 'Horloge à tubes Nixie',
		resume: "Des tubes néon des années 1960 affichent l'heure en orange.",
		domaines: ['Électronique', 'Haute tension'],
		difficulte: 4,
		materiel:
			"Tubes Nixie, module d'alimentation survolteur (environ 170 V), circuit de pilotage des tubes, ESP32 qui prend l'heure par Wi-Fi, boîtier imprimé en 3D ou en bois.",
		defi: 'Concevoir le circuit de pilotage et un boîtier soigné.',
		securite:
			"170 V peut blesser. Utilisez un module d'alimentation tout fait et faites vérifier le montage avant la mise sous tension.",
	},
	{
		titre: 'Petite auto téléguidée solaire',
		resume: "Une auto commandée au cellulaire, qui roule à l'énergie du soleil.",
		domaines: ['Énergie', 'Mécanique', 'Embarqué'],
		difficulte: 2,
		materiel:
			'Panneau solaire, supercondensateur ou petite pile avec circuit de charge protégé, deux moteurs, pilote de moteur, ESP32 (Bluetooth), châssis imprimé en 3D.',
		defi:
			"Le bilan d'énergie. Mesurer la courbe du panneau, choisir le stockage, calculer l'autonomie et le temps de recharge.",
		competition:
			'La plus grande distance parcourue avec une seule recharge. En hiver, les tests peuvent se faire sous une lampe puissante.',
	},
	{
		titre: 'Miroir intelligent',
		resume: "Un miroir qui affiche la météo, l'horaire d'autobus et l'agenda.",
		domaines: ['Logiciel', 'Menuiserie'],
		difficulte: 1,
		materiel:
			'Écran recyclé, miroir sans tain (verre ou acrylique), Raspberry Pi, cadre en bois, détecteur de présence.',
		logiciel: 'MagicMirror², avec des modules à programmer soi-même.',
		defi:
			"Le cadre, la ventilation de l'écran et la consommation électrique (l'écran s'allume seulement quand quelqu'un passe).",
	},
	{
		titre: 'Table à sable cinétique',
		resume: "Une bille d'acier, guidée par un aimant sous le sable, trace des motifs.",
		domaines: ['Mécanique', 'Maths', 'Moteurs'],
		difficulte: 3,
		materiel:
			"Bille d'acier, aimant puissant, deux moteurs pas-à-pas, mécanisme cartésien (X et Y) ou polaire (bras rotatif et chariot), sable fin, éclairage DEL.",
		defi:
			'Générer des motifs par code (spirales, rosaces, courbes de Lissajous), les convertir en coordonnées polaires et réduire le bruit des moteurs.',
	},
	{
		titre: 'Afficheur à palettes (split-flap)',
		resume:
			'Comme les anciens tableaux de départs des gares : des palettes qui claquent pour afficher des mots.',
		domaines: ['Mécanique de précision'],
		difficulte: 4,
		materiel:
			'Un moteur pas-à-pas par module, capteurs à effet Hall, palettes imprimées ou découpées, ESP32.',
		defi:
			'La précision mécanique et la synchronisation de plusieurs modules. Commencez par un seul module.',
	},
	{
		titre: 'Lampe en lévitation magnétique',
		resume: 'Un objet qui flotte dans le vide, maintenu par un électroaimant.',
		domaines: ['Contrôle', 'Électromagnétisme'],
		difficulte: 2,
		materiel:
			"Électroaimant, capteur à effet Hall, transistor de puissance, microcontrôleur, aimant permanent. En option : une bobine d'induction pour alimenter une DEL sans fil.",
		defi: 'Régler un régulateur PID rapide et stable.',
	},
	{
		titre: 'Échiquier robotisé',
		resume:
			"Les pièces se déplacent toutes seules pour jouer contre l'ordinateur ou contre quelqu'un à distance.",
		domaines: ['Robotique', 'IA de jeu'],
		difficulte: 4,
		materiel:
			'Chariot à deux axes sous la planche (courroies, moteurs pas-à-pas), électroaimant, pièces aimantées, capteurs de pièces, Raspberry Pi avec Stockfish.',
		defi:
			"Faire passer une pièce entre les autres sans les accrocher, et détecter les coups joués par l'humain.",
	},
	{
		titre: 'Afficheur à ferrofluide',
		resume: 'Un liquide magnétique noir qui forme des pics au rythme de la musique.',
		domaines: ['Électromagnétisme', 'Audio'],
		difficulte: 3,
		materiel:
			"Ferrofluide, contenant en verre, grille d'électroaimants avec leurs pilotes, micro, microcontrôleur.",
		defi:
			'Analyser les fréquences de la musique en temps réel et empêcher le liquide de tacher la paroi.',
	},
	{
		titre: 'Afficheur à persistance rétinienne',
		resume:
			"Une barre de DEL qui tourne très vite et fait apparaître une image ou l'heure dans le vide.",
		domaines: ['Électronique', 'Mécanique'],
		difficulte: 2,
		materiel:
			'Barre de DEL adressables, moteur, capteur à effet Hall, microcontrôleur rapide, alimentation de la partie tournante.',
		defi: 'Synchroniser l\'affichage à chaque tour et équilibrer la pièce.',
		securite: 'La pièce tourne vite. Prévoyez un couvercle transparent.',
	},
	{
		titre: 'Glissière de caméra motorisée',
		resume: 'Un rail motorisé pour des vidéos en accéléré qui bougent doucement.',
		domaines: ['Mécanique', 'Contrôle du mouvement'],
		difficulte: 2,
		materiel:
			'Profilé d\'aluminium, courroie, moteur pas-à-pas et son pilote, microcontrôleur. En option : un deuxième moteur pour pivoter la caméra.',
		defi:
			"Programmer des profils de vitesse et d'accélération pour un mouvement fluide, sans vibration.",
	},
	{
		titre: 'Yeux animatroniques',
		resume: 'Des yeux mécaniques qui suivent les gens du regard.',
		domaines: ['Mécanique', 'Vision par ordinateur'],
		difficulte: 2,
		materiel:
			'Servomoteurs (yeux et paupières), mécanisme imprimé en 3D, caméra, Raspberry Pi ou ordinateur avec détection de visages (OpenCV ou MediaPipe).',
		defi:
			'Un mécanisme compact et des mouvements naturels (clignements, petits mouvements rapides des yeux).',
	},
];

/* ---------- Utilitaires ---------- */

export const domaine = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** Texte sans accents ni majuscules, pour la recherche. */
export const normaliser = (texte: string) =>
	texte
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase();

export const totalOutils = outils.reduce((n, c) => n + c.items.length, 0);
export const totalSites = sites.reduce((n, c) => n + c.items.length, 0);
