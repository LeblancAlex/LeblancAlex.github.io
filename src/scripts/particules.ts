// Champ de particules du héros (WebGL 2). Chaque particule est rappelée par un
// ressort vers sa place dans la forme courante. Le pointeur et l'onde d'un clic la
// poussent. La simulation roule sur la carte graphique (transform feedback).
import {
	GRAINES_PISSENLIT,
	INCLINAISON_MEDUSE,
	SOIES_PISSENLIT,
	type Forme,
	type Nuage,
} from './formes';
import { PHENOMENES } from './phenomenes';
import { etatVague } from './vague';

export type Rect = { mx: number; my: number; hx: number; hy: number };
export type Couleurs = [number, number, number][]; // quatre couleurs, du foncé au clair

/** Formes du héros. La première ouvre chaque visite, les autres suivent au hasard. `anime` choisit le mouvement. */
const SEQUENCE: { forme: Forme; anime: number; pause: number; passage: number }[] = [
	{ forme: 'baleine', anime: 0, pause: 10, passage: 3.6 },
	{ forme: 'aurore', anime: 10, pause: 11, passage: 3.6 },
	{ forme: 'colibri', anime: 9, pause: 10, passage: 3.6 },
	{ forme: 'vague', anime: 8, pause: 12, passage: 3.6 },
	{ forme: 'trou-noir', anime: 6, pause: 12, passage: 3.6 },
	{ forme: 'flocon', anime: 11, pause: 12, passage: 3.6 },
	{ forme: 'pieuvre', anime: 3, pause: 10, passage: 3.6 },
	{ forme: 'dunes', anime: 13, pause: 11, passage: 3.6 },
	{ forme: 'comete', anime: 14, pause: 10, passage: 3.6 },
	{ forme: 'meduse', anime: 1, pause: 10, passage: 3.6 },
	{ forme: 'galaxie', anime: 5, pause: 10, passage: 3.6 },
	{ forme: 'pissenlit', anime: 7, pause: 12, passage: 3.6 },
	{ forme: 'eclipse', anime: 12, pause: 12, passage: 3.6 },
	{ forme: 'corail', anime: 2, pause: 10, passage: 3.6 },
];
const NOM = 20; // mouvement réservé au nom
const MAX_ONDES = 6;
const MAX_CALMES = 3;

/** Mouvement de chaque forme : du GLSL qui modifie `p`, `ton` et `alpha`. */
const MOUVEMENTS: Record<number, string> = {
	0: `
	// Baleine : l'ondulation croît vers la queue.
	float queue = clamp((0.45 - p.x) / 1.4, 0.0, 1.0);
	float nageoire = smoothstep(-0.16, -0.5, p.y) * smoothstep(-0.55, -0.2, p.x);
	p.y += 0.11 * queue * queue * sin(u_t * 1.15 + p.x * 2.4) + 0.018 * sin(u_t * 1.15 - 1.0);
	p.x += 0.05 * nageoire * sin(u_t * 0.9 + 0.8);
	p.y += 0.03 * nageoire * cos(u_t * 0.9);`,
	1: `
	// Méduse : l'ombrelle bat, les tentacules suivent avec du retard.
	vec2 q = rot(${(-INCLINAISON_MEDUSE).toFixed(3)}) * p.xy;
	float bas = clamp((0.34 - q.y) / 1.5, 0.0, 1.0);
	float temps = u_t * 1.5;
	float battement = sin(temps - bas * 5.0);
	q.x *= 1.0 + 0.05 * battement * (1.0 - bas);
	p.z *= 1.0 + 0.05 * battement * (1.0 - bas);
	q.y += 0.022 * sin(temps + 1.3 - bas * 3.0);
	q.x += 0.11 * bas * sin(q.y * 5.0 + u_t * 1.1 + p.z * 2.5);
	p.xy = rot(${INCLINAISON_MEDUSE.toFixed(3)}) * q;`,
	2: `
	// Corail : le courant plie surtout le haut.
	float h = clamp((p.y + 0.8) / 1.6, 0.0, 1.0);
	p.x += 0.032 * h * h * sin(u_t * 0.7 + p.y * 2.4 + p.z * 5.0);
	p.y += 0.01 * h * sin(u_t * 0.9 + p.x * 4.0);`,
	3: `
	// Pieuvre : une onde parcourt les bras, le manteau respire.
	float d = length(p.xy);
	float bras = smoothstep(0.14, 0.9, d) * (1.0 - smoothstep(0.12, 0.3, p.y) * smoothstep(0.42, 0.25, abs(p.x - 0.05)));
	p.xy = rot(0.17 * bras * sin(u_t * 0.8 - d * 3.6 + 2.0 * p.x)) * p.xy;
	float manteau = smoothstep(0.2, 0.45, p.y) * smoothstep(0.42, 0.25, abs(p.x - 0.05));
	p.x = mix(p.x, 0.06 + (p.x - 0.06) * (1.0 + 0.045 * sin(u_t * 1.3)), manteau);
	p.y += 0.02 * sin(u_t * 0.65);`,
	5: 'p = galaxie(p, ton);',
	6: 'p = trouNoir(p, ton, alpha);',
	7: 'p = pissenlit(p, ton, alpha);',
	8: 'p = vague(p, ton, alpha);',
	9: 'p = colibri(p, ton, alpha);',
	10: 'p = aurore(p, ton, alpha);',
	11: 'p = flocon(p, ton, alpha);',
	12: 'p = eclipse(p, ton, alpha);',
	13: 'p = dunes(p, ton, alpha);',
	14: 'p = comete(p, ton, alpha);',
};

/** Fonction qui place un point de la forme A ou B à l'écran, avec le mouvement de cette forme. */
const placer = (nom: 'A' | 'B', anime: number) => `
vec2 placer${nom}(vec3 p, inout float ton, inout float alpha) {
	vec3 place = u_place${nom};
	bords = vec2(-place.x - 24.0, u_taille.x - place.x + 24.0) / place.z;
	age = u_ages.${nom === 'A' ? 'x' : 'y'};
	${MOUVEMENTS[anime]}
	float lacet = ${anime === 8 || anime > 9 ? '0.0' : '0.11 * sin(u_t * 0.21)'};
	p.xz = vec2(p.x * cos(lacet) + p.z * sin(lacet), p.z * cos(lacet) - p.x * sin(lacet));
	return place.xy + vec2(p.x, -p.y) * place.z * (1.0 + 0.12 * p.z);
}
`;

/** Près du trou noir, les étoiles du fond sont déviées par effet de lentille. */
const LENTILLE = (nom: 'A' | 'B', force: string) => `
		vec2 d = cible - u_place${nom}.xy;
		float l = length(d) + 0.01;
		float einstein = 0.4 * u_place${nom}.z;
		cible = u_place${nom}.xy + d / l * mix(l, 0.5 * (l + sqrt(l * l + 4.0 * einstein * einstein)), ${force});`;

/** La Lune de l'éclipse cache les étoiles du fond. */
const LUNE = (nom: 'A' | 'B', force: string) => `
		alpha *= mix(1.0, smoothstep(0.33, 0.36, distance(cible, u_place${nom}.xy) / u_place${nom}.z), ${force});`;

/**
 * Programme qui fait bouger les particules. Chaque forme a le sien, et chaque passage d'une
 * forme à l'autre aussi (`b`) : un seul programme pour toutes les formes serait bien plus lent.
 */
const simulation = (a: number, b: number | null) => `#version 300 es
precision highp float;
layout(location = 0) in vec4 a_a;
layout(location = 1) in vec4 a_b;
layout(location = 2) in vec4 a_alea;
layout(location = 3) in vec4 a_etat;
layout(location = 4) in vec2 a_cible;

uniform vec2 u_taille;
uniform float u_t;
uniform float u_dt;
uniform float u_passage;
uniform bool u_fige;
uniform float u_clair; // 1 sur un thème clair, 0 sur un thème sombre
uniform vec3 u_placeA;
uniform vec3 u_placeB;
uniform vec4 u_pointeur; // position, vitesse
uniform float u_force;
uniform vec4 u_ondes[${MAX_ONDES}]; // centre, rayon, amplitude
uniform float u_souplesse; // réaction au pointeur et aux clics
uniform vec2 u_dos[8]; // contour actuel de la vague
uniform vec2 u_creux[8];
uniform float u_crete; // 0 : houle lisse, 1 : crête chargée d'écume
uniform vec2 u_ages; // secondes depuis le début de l'apparition des formes A et B
uniform float u_dispersion; // éparpillement de départ, en pixels

out vec4 v_etat;
out vec4 v_aspect; // ton, opacité, place visée

// Réglés par placerA() ou placerB() pour la forme en cours.
vec2 bords; // bords gauche et droit de l'écran, dans le repère de la forme
float age;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

/*
 * Trou noir de Schwarzschild, disque vu presque par la tranche. Un point du disque (r, φ)
 * est placé là où sa lumière arrive : déviation selon l'approximation de Beloborodov
 * (2002), et image secondaire qui tend vers l'anneau de photons (b = 3√3/2 r_s). Le ton
 * suit l'intensité reçue, avec décalage gravitationnel et effet Doppler.
 * La matière tourne plus vite près du centre, dérive vers l'intérieur, puis plonge sous la
 * dernière orbite stable (3 r_s). Des filaments turbulents et deux points chauds circulent.
 */
float impact(float r, float cosPsi) {
	float c = 1.0 - (1.0 - cosPsi) * (1.0 - 1.0 / r);
	return r / sqrt(1.0 - 1.0 / r) * sqrt(max(0.0, 1.0 - c * c));
}

/* Filaments : bruit étiré par la rotation différentielle, renouvelé en continu. */
float filaments(float r, float phi, float omega) {
	const float DUREE = 9.0;
	float somme = 0.0;
	for (int i = 0; i < 2; i++) {
		float x = u_t / DUREE + 0.5 * float(i);
		float age = fract(x);
		float graine = floor(x) * 2.7 + float(i) * 1.3;
		float a = phi - omega * (age - 0.35) * DUREE;
		float n = sin(3.0 * a + 5.0 * log(r) + graine)
			+ 0.8 * sin(5.0 * a - 11.0 * log(r) + 2.1 * graine + 1.4 * sin(2.0 * a + graine))
			+ 0.6 * sin(9.0 * a + 23.0 * log(r) + 3.3 * graine);
		somme += n * (1.0 - abs(2.0 * age - 1.0));
	}
	return somme / 2.4;
}

/* Vitesse angulaire : loi de Kepler, x = (3 / r)^1.5, adoucie près du centre. */
const float OMEGA = 1.05, FREIN = 0.8;
float rotation(float x) { return OMEGA * x / (1.0 + FREIN * x); }

vec3 trouNoir(vec3 p, inout float ton, inout float alpha) {
	const float CRITIQUE = 2.598, ECHELLE = 10.5;
	const float K = 1.335, DERIVE = 0.0125, CHUTE = 0.035;
	float grain = ton;
	// L'observateur monte et descend lentement au-dessus du disque.
	float inclinaison = 1.40 + 0.095 * sin(u_t * 0.16);
	float sinI = sin(inclinaison), cosI = cos(inclinaison);
	mat2 roulis = rot(-0.15 + 0.045 * sin(u_t * 0.11));

	float depart = p.x;
	if (p.z > 1.5) {
		// Ombre : pleine sur un thème clair. Sur un fond déjà noir, elle reste vide et
		// ces particules vont grossir le disque.
		if (u_clair > 0.5) {
			ton = -1.0; // grains foncés et plus gros, pour une ombre pleine
			return vec3(p.x * cos(p.y), p.x * sin(p.y), 0.0) / ECHELLE;
		}
		depart = pow(p.x / 2.56, 2.0);
		p.z = 0.0;
	}

	// Spirale vers l'intérieur : r = 3 e^{ku}, u de 1 à 0. L'angle est l'intégrale exacte
	// de la vitesse de rotation le long de cette dérive.
	float v = fract(depart + u_t * DERIVE);
	float r, phi, omega;
	float tours = OMEGA / (1.5 * K * FREIN * DERIVE / (1.0 - CHUTE));
	float bord = log(1.0 + FREIN * exp(-1.5 * K));
	if (v < 1.0 - CHUTE) {
		float u = 1.0 - v / (1.0 - CHUTE);
		r = 3.0 * exp(K * u);
		float x = exp(-1.5 * K * u);
		omega = rotation(x);
		phi = p.y + tours * (log(1.0 + FREIN * x) - bord);
		alpha *= smoothstep(1.0, 0.86, u);
	} else {
		float q = (v - 1.0 + CHUTE) / CHUTE;
		r = 3.0 - 1.85 * q * q;
		omega = rotation(1.0) * (1.0 + q);
		phi = p.y + tours * (log(1.0 + FREIN) - bord) + rotation(1.0) * CHUTE / DERIVE * q * (1.0 + 0.8 * q);
		alpha *= 1.0 - smoothstep(0.55, 1.0, q);
	}

	vec3 n = vec3(cos(phi), sin(phi) * cosI, -sin(phi) * sinI);
	vec2 dir = normalize(n.xy + vec2(1e-5));
	float b = impact(r, n.z);
	float force = 1.0;
	if (p.z > 0.5) {
		float psi = acos(clamp(n.z, -1.0, 1.0));
		b = CRITIQUE + (impact(r, -1.0) - CRITIQUE) * exp(-(3.14159 - psi) * 1.8);
		dir = -dir;
		force = 0.8;
		alpha *= smoothstep(9.0, 5.5, r) * smoothstep(2.2, 2.9, r);
	}

	// Lumière : flux du disque, filaments et points chauds, puis effets relativistes.
	float vitesse = sqrt(0.5 / max(r - 1.0, 0.9));
	float g = sqrt(max(0.05, 1.0 - 1.5 / r)) / (1.0 + vitesse * cos(phi) * sinI);
	float texture = filaments(r, phi, omega);
	float eclat = pow(3.0 / r, 1.45) * exp(0.75 * texture);
	for (int i = 0; i < 2; i++) {
		float rc = i == 0 ? 3.9 : 6.1;
		float d = phi - rotation(pow(3.0 / rc, 1.5)) * u_t - 2.4 * float(i);
		d = atan(sin(d), cos(d)) + 0.55 * (r - rc) / rc;
		float x = (r - rc) / (0.13 * rc);
		float pouls = 0.65 + 0.35 * sin(u_t * 0.7 + 2.0 * float(i));
		eclat += (i == 0 ? 2.2 : 0.8) * pouls * exp(-x * x - d * d / 0.11);
	}
	float flux = force * g * g * g * eclat;
	ton = 1.08 * (1.0 - exp(-2.0 * pow(flux, 0.62))) - 0.1 + (grain - 0.5) * 0.24;
	// Les creux des filaments s'effacent, ce qui fait ressortir leur mouvement.
	alpha *= mix(0.3, 1.0, smoothstep(-0.75, 0.15, texture + 0.5 * (grain - 0.5)));

	// Épaisseur du disque, plus grande vers l'extérieur.
	vec2 q = dir * b + vec2(0.0, (fract(grain * 57.3) - 0.5) * 0.035 * r);
	return vec3(roulis * q, 0.0) / ECHELLE;
}

/*
 * Galaxie à ondes de densité cinématiques. Chaque étoile suit une orbite ovale, plus vite
 * près du centre. L'orientation des ovales tourne avec le rayon : les orbites se
 * resserrent le long de deux spirales, qui avancent plus lentement que les étoiles.
 * Les étoiles traversent donc les bras, et certaines s'y allument.
 */
vec3 galaxie(vec3 p, inout float ton) {
	float sorte = floor(p.z / 2.0 + 0.5) * 2.0;
	float z = p.z - sorte;
	float a = p.x;
	float grain = ton;
	float phi = p.y + u_t * 0.13 / (a + 0.16);
	float r = a;
	float scintille = 0.5 + 0.5 * sin(u_t * (1.2 + 2.4 * fract(grain * 7.0)) + grain * 90.0);
	if (sorte > 3.0) {
		ton = 1.02 - 2.2 * a + 0.12 * (scintille - 0.5);
	} else {
		// Chaque étoile s'écarte un peu de la spirale idéale, et un quart d'entre elles
		// forment deux bras plus faibles entre les bras principaux.
		vec3 tirage = fract(p.y * vec3(57.31, 113.7, 211.9));
		float faible = step(0.74, tirage.z);
		float ecart = (tirage.x + tirage.y - 1.0) * (0.42 + 0.3 * faible);
		float spirale = log(a / 0.1) / 0.4 + u_t * 0.085 + ecart + 1.5708 * faible;
		float force = smoothstep(0.08, 0.26, a) * (1.0 - 0.45 * smoothstep(0.85, 1.3, a));
		float phase = 2.0 * (phi - spirale);
		r = a * (1.0 - 0.105 * force * cos(phase));
		phi += 0.5 * 0.72 * force * cos(phase);
		phase += 0.72 * force * cos(phase);
		// Crête du bras à phase = π/2, poussière juste avant.
		float crete = 0.5 + 0.5 * sin(phase);
		float poussiere = smoothstep(0.8, 1.0, sin(phase + 0.75)) * force;
		ton = 0.2 + (0.5 - 0.16 * faible) * crete * crete * force + 0.45 * smoothstep(0.34, 0.08, a) + 0.3 * (grain - 0.5);
		ton -= 0.3 * poussiere;
		if (sorte > 1.0) ton = mix(ton, 0.72 + 0.4 * scintille, smoothstep(0.7, 0.97, crete) * force);
		// Quelques étoiles brillantes partout dans le disque.
		if (grain > 0.955) ton = 0.65 + 0.35 * scintille;
	}
	// Le disque oscille lentement, comme si l'observateur se déplaçait.
	float inclinaison = 1.12 + 0.13 * sin(u_t * 0.13);
	vec3 q = vec3(r * cos(phi), r * sin(phi), z);
	q = vec3(q.x, q.y * cos(inclinaison) + q.z * sin(inclinaison), q.z * cos(inclinaison) - q.y * sin(inclinaison));
	q.xy = rot(0.2 + 0.05 * sin(u_t * 0.09)) * q.xy;
	return q;
}

/* Pissenlit : la tête se balance, et une partie des graines s'envole au vent, puis repousse. */
vec3 pissenlit(vec3 p, inout float ton, inout float alpha) {
	const float RAYON = 0.5;
	vec2 vent = vec2(0.035 * sin(u_t * 0.6) + 0.015 * sin(u_t * 1.7), 0.008 * sin(u_t * 0.9));
	if (p.x < -0.5) {
		float h = clamp(-p.z / 1.3, 0.0, 1.0);
		return vec3(vec2(p.y, p.z) + vent * (1.0 - h) * (1.0 - h), 0.0);
	}
	float id = p.x;
	float hauteur = 1.0 - 2.0 * (id + 0.5) / ${GRAINES_PISSENLIT}.0;
	float tour = id * 2.399963;
	float large = sqrt(1.0 - hauteur * hauteur);
	vec3 dir = vec3(large * cos(tour), hauteur, large * sin(tour));
	dir.xz = rot(0.4 * sin(u_t * 0.2)) * dir.xz;

	vec3 base = vec3(vent, 0.0);
	float hasard = fract(id * 0.6180340 + 0.37);
	if (hasard > 0.7) {
		float cycle = fract(u_t / 17.0 + fract(id * 0.7548777));
		float vol = clamp((cycle - 0.22) / 0.78, 0.0, 1.0);
		float loin = 3.4 * pow(vol, 1.35);
		base += dir * 0.3 * smoothstep(0.0, 0.12, vol);
		base += vec3(loin, 0.16 * loin * (hasard * 6.0 - 5.0) + 0.09 * sin(vol * 13.0 + id) * smoothstep(0.05, 0.3, vol), 0.15 * loin * sin(id));
		dir = normalize(mix(dir, vec3(0.3 + 0.25 * sin(u_t * 0.8 + id), 1.0, 0.25 * cos(u_t * 0.6 + id)), smoothstep(0.02, 0.25, vol)));
		alpha *= smoothstep(0.0, 0.07, cycle) * (1.0 - smoothstep(0.85, 1.0, vol));
	}
	vec3 e1 = normalize(cross(dir, vec3(0.13, 0.31, 0.94)));
	vec3 e2 = cross(dir, e1);
	float soie = floor(p.z);
	float ecart = (p.z - soie) * 0.21;
	float angle = soie * 6.28318 / ${SOIES_PISSENLIT}.0 + id + 0.06 * sin(u_t * 2.2 + soie + id);
	vec3 q = base + RAYON * (dir * p.y + (e1 * cos(angle) + e2 * sin(angle)) * ecart);
	ton -= 0.3 * smoothstep(0.1, -0.45, q.z - base.z) * step(base.x, 0.3);
	return q;
}

/* Vague sur le point de déferler : l'eau monte sans cesse le long du creux jusqu'à la crête. */
vec2 profil(bool dos, float s) {
	float f = clamp(s, 0.0, 1.0) * 7.0;
	int i = int(min(floor(f), 6.0));
	float t = f - float(i);
	int a = max(i - 1, 0), b = min(i + 2, 7);
	vec2 p0 = dos ? u_dos[a] : u_creux[a], p1 = dos ? u_dos[i] : u_creux[i];
	vec2 p2 = dos ? u_dos[i + 1] : u_creux[i + 1], p3 = dos ? u_dos[b] : u_creux[b];
	return 0.5 * (2.0 * p1 + (p2 - p0) * t + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t * t + (3.0 * p1 - p0 - 3.0 * p2 + p3) * t * t * t);
}

vec3 vague(vec3 p, inout float ton, inout float alpha) {
	float grain = ton - 0.5;
	vec2 q;
	if (p.z < 0.5) {
		// Corps de la vague
		float u = fract(p.x + u_t * 0.075);
		float s = pow(u, 1.35);
		float k = p.y;
		q = mix(profil(false, s), profil(true, s), k);
		// Lignes de courant foncées et claires, comme dans une estampe.
		float bande = sin(6.28318 * (k * 6.5 + 0.2 * sin(s * 7.0 + k * 5.0 - u_t * 0.9)));
		ton = 0.08 + 0.38 * smoothstep(-0.15, 0.45, bande) + 0.26 * smoothstep(0.86, 1.0, bande) + 0.18 * grain;
		// Le haut de la vague, plus mince, laisse passer la lumière.
		ton += 0.2 * smoothstep(0.35, 0.85, s) * u_crete;
		// Reflets qui remontent la face.
		ton += 0.22 * smoothstep(0.8, 1.0, sin(s * 11.0 - u_t * 2.3 + 9.0 * sin(k * 9.0)));
		float ecume = smoothstep(0.62, 0.95, s + 0.16 * sin(k * 37.0 + 2.0 * sin(s * 30.0)) * s + 0.3 * grain) * smoothstep(0.2, 0.8, u_crete);
		ton = mix(ton, 0.93, ecume * 0.85);
		ton = mix(ton, 0.04, smoothstep(0.03, 0.0, k) * (1.0 - ecume));
		alpha *= smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.96, u);
	} else if (p.z < 2.0) {
		// Écume : une frange légère qui suit la crête et roule avec l'eau.
		float t = p.z - 1.0;
		float s = 0.42 + 0.58 * t;
		vec2 e = normalize(profil(true, s + 0.015) - profil(true, s - 0.015) + vec2(1e-5));
		float ampleur = smoothstep(0.0, 0.35, t) * mix(0.3, 1.0, u_crete);
		float rouleau = 0.6 + 0.4 * sin(t * 34.0 - u_t * 2.4 + 2.0 * sin(t * 13.0 + u_t * 0.7));
		// Vers l'intérieur, elle reste dans l'épaisseur de la lèvre, qui finit en pointe.
		q = p.y > 0.0
			? profil(true, s) + vec2(-e.y, e.x) * p.y * ampleur * rouleau * smoothstep(1.0, 0.7, t)
			: mix(profil(true, s), profil(false, s), -7.0 * p.y);
		q += e * p.x * smoothstep(1.0, 0.85, t);
		alpha *= smoothstep(0.2, 0.75, u_crete) * smoothstep(0.0, 0.15, t);
	} else if (p.z < 3.0) {
		// Embruns arrachés à la crête par le vent, surtout vers l'arrière.
		vec2 tirage = fract(p.xy * vec2(37.7, 91.3) + ton * 5.1);
		float vie = fract(p.x * 7.13 + u_t * (0.2 + 0.14 * p.y));
		float tir = vie * 1.6;
		vec2 vitesse = p.y > 0.75 ? vec2(0.1 + 0.25 * tirage.x, 0.1 + 0.2 * tirage.y) : vec2(-0.14 - 0.38 * tirage.x, 0.1 + 0.2 * tirage.y);
		q = profil(true, 0.5 + 0.4 * p.x) + vec2(0.0, 0.02) + vitesse * tir - vec2(0.0, 0.16) * tir * tir;
		alpha *= smoothstep(0.0, 0.08, vie) * smoothstep(1.0, 0.5, vie) * smoothstep(0.45, 0.95, u_crete);
		ton = 0.92 + 0.16 * grain;
	} else {
		// Mer, d'un bord à l'autre de l'écran, avec la perspective de la surface.
		float x = mix(bords.x, bords.y, fract(p.x + u_t * 0.006));
		float prof = 0.19 * p.y;
		q = vec2(x, -0.375 - prof);
		q.y += (0.011 * sin(x * 5.0 - u_t * 1.1) + 0.006 * sin(x * 13.0 - u_t * 1.7 + 2.0)) * (1.0 + 5.0 * prof);
		float ligne = sin(prof * 120.0 / (1.0 + 4.0 * prof) + 1.3 * sin(x * 5.0 - u_t * 0.5));
		ton = 0.1 + 0.36 * smoothstep(-0.1, 0.6, ligne) + 0.35 * smoothstep(0.012, 0.0, prof) + 0.16 * grain;
	}
	return vec3(q, 0.0);
}

/* Colibri en vol stationnaire. Le flou des ailes vient d'un léger décalage de phase. */
vec3 colibri(vec3 p, inout float ton, inout float alpha) {
	vec2 vol = vec2(0.045 * sin(u_t * 0.55) + 0.012 * sin(u_t * 2.3), 0.035 * sin(u_t * 0.9) + 0.01 * sin(u_t * 3.1));
	mat2 posture = rot(0.3 + 0.04 * sin(u_t * 0.7));
	if (p.z > 5.0) {
		bool devant = p.z < 15.0;
		float flou = (fract(ton * 911.7) + fract(ton * 5237.3) - 1.0) * 0.95;
		float phase = u_t * 10.5 + flou - 0.55 * p.x;
		float battement = sin(phase);
		// Angle depuis l'horizontale : les ailes balaient de l'arrière vers l'avant.
		float angle = (devant ? 0.5 : 1.95) + 0.5 * battement * (devant ? 1.0 : -1.0);
		float raccourci = 0.86 + 0.14 * cos(phase);
		vec2 q = rot(angle) * vec2(p.x * 0.86 * raccourci, p.y * (0.75 + 0.25 * cos(phase)));
		q += devant ? vec2(-0.02, 0.17) : vec2(-0.06, 0.2);
		alpha *= devant ? 0.85 : 0.55;
		return vec3(posture * q + vol, devant ? 0.15 : -0.15);
	}
	// Reflets sur le plumage, et queue qui compense le mouvement.
	ton += 0.12 * sin(u_t * 1.8 + p.x * 40.0 + p.y * 55.0) * smoothstep(0.05, 0.3, p.y);
	float queue = smoothstep(-0.25, -0.75, p.y);
	p.x += 0.07 * queue * sin(u_t * 1.1 + 0.6);
	return vec3(posture * p.xy + vol, p.z);
}

${PHENOMENES}

/*
 * Éclairage du nom : intensité |Σ E|² de trois ondes sphériques et d'une onde plane de
 * référence. L'onde d'un clic s'ajoute au même champ, donc elle interfère avec lui.
 */
float eclairage(vec2 p) {
	const float K = 6.28318 / 132.0;
	float prof = 0.75 * length(u_taille);
	vec2 E = vec2(2.0, 0.0);
	vec4 sources[3] = vec4[3](vec4(-0.35, 0.12, 0.64, 0.0), vec4(0.82, 1.4, 1.16, 1.7), vec4(1.3, 0.25, 0.32, 3.8));
	vec3 rythme = vec3(0.77, 0.853, 0.688);
	for (int i = 0; i < 3; i++) {
		float r = length(vec3(p - sources[i].xy * u_taille, prof));
		float phase = K * (r - prof) + sources[i].w - rythme[i] * u_t;
		E += sources[i].z * prof / r * vec2(cos(phase), sin(phase));
	}
	for (int i = 0; i < ${MAX_ONDES}; i++) {
		if (u_ondes[i].w <= 0.0) continue;
		float d = distance(p, u_ondes[i].xy);
		float u = d - u_ondes[i].z;
		float a = 2.6 * u_ondes[i].w / 3000.0 * exp(-u * u / 1729.0) / sqrt(1.0 + d / 70.0);
		E += a * vec2(cos(u * 0.08976), sin(u * 0.08976));
	}
	return clamp((dot(E, E) / 16.97 - 0.15) / 0.3, 0.0, 1.0);
}


${a === NOM ? '' : placer('A', a)}${b === null ? '' : placer('B', b)}
void main() {
	// Quelques particules flottent librement dans tout le héros.
	const bool nom = ${a === NOM};
	bool libre = !nom && a_alea.x < 0.025;
	float retard = 0.55 * a_alea.y + 0.45 * clamp(a_a.y * 0.5 + 0.5, 0.0, 1.0);
	float m = ${b === null ? '0.0' : 'smoothstep(0.0, 1.0, clamp((u_passage * 1.7 - retard * 0.7), 0.0, 1.0))'};

	float tonA = a_a.w, tonB = a_b.w, alphaA = 1.0, alphaB = 1.0;
	vec2 cible;
	float ton;
	float alpha = 1.0;
	float route = 0.0;
	${a === NOM ? `
		cible = a_a.xy;
		float lueur = eclairage(cible);
		// Bord des lettres souligné, grain léger, quelques éclats.
		float eclat = step(0.96, a_alea.x) * (0.5 + 0.5 * sin(u_t * 1.6 + a_alea.w * 40.0));
		ton = mix(0.64 + 0.28 * lueur + 0.12 * a_a.z, 0.27 * lueur - 0.08 * a_a.z, u_clair);
		ton += (a_alea.y - 0.5) * 0.11 + 0.22 * eclat;` : `
		cible = placerA(a_a.xyz, tonA, alphaA);
		ton = tonA;
		alpha = alphaA;`}
	${b === null ? '' : `
		if (m > 0.0) cible = mix(cible, placerB(a_b.xyz, tonB, alphaB), m);
		ton = mix(tonA, tonB, m);
		alpha = mix(alphaA, alphaB, m);

		// En route, les particules suivent un courant qui les disperse.
		route = sin(3.14159 * m);
		vec2 q = cible / 210.0;
		vec2 courant = vec2(
			sin(q.y * 1.9 + u_t * 0.5 + a_alea.z * 2.0) + 0.6 * sin(q.x * 2.7 + a_alea.w * 6.283),
			cos(q.x * 1.6 - u_t * 0.4 + a_alea.w * 2.0) + 0.6 * cos(q.y * 2.3 + a_alea.z * 6.283)
		);
		cible += courant * route * 85.0 * (0.4 + a_alea.z);
		alpha *= 1.0 - 0.45 * route;`}

	if (libre) {
		vec2 depart = vec2(a_alea.z, a_alea.w) * (u_taille + 80.0);
		cible = mod(depart + u_t * vec2(5.0, -7.0) * (0.4 + 40.0 * a_alea.x), u_taille + 80.0) - 40.0;
		cible += 14.0 * vec2(sin(u_t * 0.4 + a_alea.y * 6.283), cos(u_t * 0.33 + a_alea.y * 6.283));
		ton = 0.55 + 0.45 * a_alea.y;
		alpha = 0.7;
		${a === 6 ? LENTILLE('A', '1.0 - m') : b === 6 ? LENTILLE('B', 'm') : ''}
		${a === 12 ? LUNE('A', '1.0 - m') : b === 12 ? LUNE('B', 'm') : ''}
	}

	vec2 pos = a_etat.xy;
	vec2 vit = a_etat.zw;
	if (u_fige || (libre && distance(a_cible, cible) > 300.0)) {
		pos = cible + u_dispersion * (0.2 + a_alea.z) * vec2(cos(a_alea.w * 6.283), 0.7 * sin(a_alea.w * 6.283));
		vit = vec2(0.0);
	} else {
		// La particule accompagne le mouvement de la forme. Le ressort ne corrige que
		// l'écart, sinon les ailes et les orbites rapides seraient floues.
		pos += (cible - a_cible) * (1.0 - 0.7 * route);
		float raideur = mix(16.0, 46.0, a_alea.z);
		// Le nom revient vite et sans rebond, pour rester net.
		if (nom) raideur = 58.0 + 26.0 * a_alea.z;
		vec2 acc = (cible - pos) * raideur - vit * (nom ? 16.0 : 7.0);

		vec2 d = pos - u_pointeur.xy;
		float portee = exp(-dot(d, d) / 9800.0);
		float angle = (a_alea.w - 0.5) * 1.6;
		vec2 dir = rot(angle) * (d / (length(d) + 4.0));
		acc += u_souplesse * u_force * portee * (dir * 3600.0 * (0.35 + a_alea.y) + u_pointeur.zw * 2.2);

		for (int i = 0; i < ${MAX_ONDES}; i++) {
			if (u_ondes[i].w <= 0.0) continue;
			vec2 e = pos - u_ondes[i].xy;
			float l = length(e) + 0.001;
			float u = (l - u_ondes[i].z) / 30.0;
			acc += (e / l) * u_souplesse * u_ondes[i].w * exp(-0.5 * u * u) * (0.5 + a_alea.y);
		}
		vit += acc * u_dt;
		pos += vit * u_dt;
	}

	// Une particule écartée de sa place s'assombrit, comme un grain soulevé.
	float ecart = smoothstep(14.0, 95.0, distance(pos, cible)) * (1.0 - route);
	ton = mix(ton, ton * 0.35, ecart * 0.8);

	v_etat = vec4(pos, vit);
	v_aspect = vec4(ton, alpha, cible);
}`;

const RIEN = `#version 300 es
precision mediump float;
out vec4 c;
void main() { c = vec4(0.0); }`;

const RENDU_SOMMETS = `#version 300 es
precision highp float;
layout(location = 0) in vec4 a_etat;
layout(location = 1) in vec4 a_aspect;
layout(location = 2) in vec4 a_alea;
uniform vec2 u_taille;
uniform float u_echelle;
uniform float u_opacite;
uniform float u_grain; // taille imposée (nom), sinon 0
uniform vec3 u_couleurs[4];
uniform vec4 u_calmes[${MAX_CALMES}];
uniform float u_calmeMin[${MAX_CALMES}];
out vec4 v_couleur;
flat out float v_carre; // les grains du nom sont carrés et jointifs

void main() {
	vec2 p = a_etat.xy;
	gl_Position = vec4(p.x / u_taille.x * 2.0 - 1.0, 1.0 - p.y / u_taille.y * 2.0, 0.0, 1.0);
	float grain = a_alea.w * a_alea.w;
	// Un ton de -1 demande un grain foncé et plus gros.
	gl_PointSize = (1.5 + 1.3 * grain * grain + 0.35 * max(a_aspect.x, 0.0) + 3.0 * max(-a_aspect.x - 0.5, 0.0)) * u_echelle;
	if (u_grain > 0.0) gl_PointSize = u_grain;
	v_carre = u_grain > 0.0 ? 1.0 : 0.0;

	float t = clamp(a_aspect.x, 0.0, 1.0) * 3.0;
	vec3 couleur = t < 1.0 ? mix(u_couleurs[0], u_couleurs[1], t)
		: t < 2.0 ? mix(u_couleurs[1], u_couleurs[2], t - 1.0)
		: mix(u_couleurs[2], u_couleurs[3], t - 2.0);

	// Zones calmes : les particules s'effacent derrière le texte.
	float calme = 1.0;
	for (int i = 0; i < ${MAX_CALMES}; i++) {
		if (u_calmes[i].z <= 0.0) continue;
		vec2 d = abs(p - u_calmes[i].xy) / u_calmes[i].zw;
		float r = pow(d.x * d.x * d.x + d.y * d.y * d.y, 1.0 / 3.0);
		calme = min(calme, mix(u_calmeMin[i], 1.0, smoothstep(0.7, 1.35, r)));
	}
	float alpha = a_aspect.y * u_opacite * calme;
	v_couleur = vec4(couleur * alpha, alpha);
}`;

const RENDU_FRAGMENTS = `#version 300 es
precision mediump float;
in vec4 v_couleur;
flat in float v_carre;
out vec4 c;
void main() {
	float r = length(gl_PointCoord - 0.5) * 2.0;
	c = v_couleur * (v_carre > 0.5 ? 1.0 : 1.0 - smoothstep(0.62, 1.0, r));
}`;

/* ----- Nuages, gardés en mémoire d'une page à l'autre ----- */

const nuages = new Map<string, Promise<Nuage>>();
let ouvrier: Worker | undefined;

function demander(forme: Forme, n: number) {
	const cle = `${forme}:${n}`;
	let promesse = nuages.get(cle);
	if (!promesse) {
		ouvrier ??= new Worker(new URL('./formes.worker.ts', import.meta.url), { type: 'module' });
		const w = ouvrier;
		promesse = new Promise((resolve) => {
			const recevoir = ({ data }: MessageEvent<{ forme: Forme; n: number; nuage: Nuage }>) => {
				if (data.forme !== forme || data.n !== n) return;
				w.removeEventListener('message', recevoir);
				resolve(data.nuage);
			};
			w.addEventListener('message', recevoir);
			w.postMessage({ forme, n });
		});
		nuages.set(cle, promesse);
	}
	return promesse;
}

/** Position (px CSS) et échelle de chaque forme dans le héros. */
function composer(forme: Forme, w: number, h: number, etroit: boolean): [number, number, number] {
	if (etroit) {
		if (forme === 'baleine') return [w * 0.52, h * 0.79, w * 0.5];
		if (forme === 'meduse') return [w * 0.61, h * 0.76, w * 0.42];
		if (forme === 'corail') return [w * 0.5, h - w * 0.42, w * 0.54];
		if (forme === 'pieuvre') return [w * 0.5, h * 0.79, w * 0.44];
		if (forme === 'pissenlit') return [w * 0.34, h * 0.76, w * 0.5];
		if (forme === 'vague') return [w * 0.68, h - w * 0.38, w * 0.76];
		if (forme === 'colibri') return [w * 0.54, h * 0.775, w * 0.4];
		if (forme === 'aurore') return [w * 0.5, h * 0.78, h * 0.36];
		if (forme === 'flocon') return [w * 0.5, h * 0.79, w * 0.43];
		if (forme === 'eclipse') return [w * 0.5, h * 0.79, w * 0.5];
		if (forme === 'dunes') return [w * 0.5, h - w * 0.46, w * 0.78];
		if (forme === 'comete') return [w * 0.5, h * 0.79, w * 0.62];
		return [w * 0.5, h * 0.79, w * 0.52];
	}
	if (forme === 'baleine') {
		const e = Math.min(w * 0.36, h * 0.51);
		return [w * 0.5, h * 0.695, e];
	}
	if (forme === 'meduse') {
		const e = Math.min(w * 0.3, h * 0.285);
		return [w * 0.5 + e * 0.3, h * 0.738, e];
	}
	if (forme === 'corail') {
		const e = Math.min(w * 0.4, h * 0.42);
		return [w * 0.5, h - e * 0.78, e];
	}
	if (forme === 'pieuvre') return [w * 0.5, h * 0.69, Math.min(w * 0.36, h * 0.36)];
	if (forme === 'galaxie') return [w * 0.5, h * 0.71, Math.min(w * 0.4, h * 0.54)];
	if (forme === 'pissenlit') return [w * 0.19, h * 0.62, Math.min(w * 0.3, h * 0.44)];
	if (forme === 'vague') {
		const e = Math.min(w * 0.36, h * 0.4);
		return [w * 0.5 + e * 0.5, h - e * 0.5, e];
	}
	if (forme === 'colibri') return [w * 0.5, h * 0.745, Math.min(w * 0.3, h * 0.35)];
	if (forme === 'aurore') return [w * 0.5, h * 0.74, h * 0.5];
	if (forme === 'flocon') return [w * 0.5, h * 0.775, Math.min(w * 0.3, h * 0.25)];
	if (forme === 'eclipse') return [w * 0.5, h * 0.765, Math.min(w * 0.4, h * 0.46)];
	if (forme === 'dunes') {
		const e = Math.min(w * 0.4, h * 0.46);
		return [w * 0.5, h - e * 0.58, e];
	}
	if (forme === 'comete') return [w * 0.5, h * 0.745, Math.min(w * 0.36, h * 0.5)];
	// Trou noir : large, sous le texte.
	return [w * 0.5, h * 0.73, Math.min(w * 0.42, h * 0.62)];
}

function programme(gl: WebGL2RenderingContext, sommets: string, fragments: string, sorties?: string[]) {
	const p = gl.createProgram()!;
	for (const [type, source] of [[gl.VERTEX_SHADER, sommets], [gl.FRAGMENT_SHADER, fragments]] as const) {
		const s = gl.createShader(type)!;
		gl.shaderSource(s, source);
		gl.compileShader(s);
		gl.attachShader(p, s);
	}
	if (sorties) gl.transformFeedbackVaryings(p, sorties, gl.INTERLEAVED_ATTRIBS);
	gl.linkProgram(p);
	// Demander l'état d'un programme bloque la page jusqu'à la fin de sa compilation : on
	// attend donc la première utilisation, et `pret` permet de savoir sans bloquer.
	const parallele = gl.getExtension('KHR_parallel_shader_compile');
	let verifie = false;
	const lieux = new Map<string, WebGLUniformLocation | null>();
	return {
		pret: () => !parallele || Boolean(gl.getProgramParameter(p, parallele.COMPLETION_STATUS_KHR)),
		activer: () => {
			if (!verifie && !gl.getProgramParameter(p, gl.LINK_STATUS)) {
				const journaux = gl.getAttachedShaders(p)?.map((s) => gl.getShaderInfoLog(s)) ?? [];
				throw new Error([gl.getProgramInfoLog(p), ...journaux].filter(Boolean).join('\n'));
			}
			verifie = true;
			gl.useProgram(p);
		},
		supprimer: () => gl.deleteProgram(p),
		u: (nom: string) => {
			if (!lieux.has(nom)) lieux.set(nom, gl.getUniformLocation(p, nom));
			return lieux.get(nom)!;
		},
	};
}

export function creerParticules(canvas: HTMLCanvasElement, n: number, reduit: boolean) {
	const contexte = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' });
	if (!contexte || contexte.isContextLost()) return null;
	const gl = contexte;

	const programmes = new Map<string, ReturnType<typeof programme>>();
	/** Programme d'une forme, ou du passage de `a` à `b`. La compilation démarre au premier appel. */
	const obtenir = (a: number, b: number | null = null) => {
		const cle = `${a}:${b}`;
		let p = programmes.get(cle);
		if (!p) programmes.set(cle, (p = programme(gl, simulation(a, b), RIEN, ['v_etat', 'v_aspect'])));
		return p;
	};
	let sim = obtenir(NOM);
	const rendu = programme(gl, RENDU_SOMMETS, RENDU_FRAGMENTS);

	const tampon = (donnees: Float32Array, usage: number) => {
		const b = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, b);
		gl.bufferData(gl.ARRAY_BUFFER, donnees, usage);
		return b;
	};
	/** Ensemble de particules simulées ensemble : les formes d'un côté, le nom de l'autre. */
	const creerLot = (nombre: number) => {
		const alea = tampon(Float32Array.from({ length: nombre * 4 }, Math.random), gl.STATIC_DRAW);
		const etats = [0, 1].map(() => tampon(new Float32Array(nombre * 8), gl.DYNAMIC_COPY));
		const vaos = etats.map((etat) => {
			const vao = gl.createVertexArray();
			gl.bindVertexArray(vao);
			gl.bindBuffer(gl.ARRAY_BUFFER, etat);
			gl.enableVertexAttribArray(0);
			gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
			gl.enableVertexAttribArray(1);
			gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
			gl.bindBuffer(gl.ARRAY_BUFFER, alea);
			gl.enableVertexAttribArray(2);
			gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
			return vao;
		});
		gl.bindVertexArray(null);
		return { nombre, alea, etats, vaos, lu: 0, placer: true };
	};
	type Lot = ReturnType<typeof creerLot>;
	const fond = creerLot(n);
	let lettres: Lot | undefined;
	let placesNom: WebGLBuffer | null = null;
	let grainNom = 0;
	let dispersion = reduit ? 0 : 170; // le nom se rassemble à la première image seulement
	const formes: (WebGLBuffer | null)[] = SEQUENCE.map(() => null);
	const retour = gl.createTransformFeedback();
	const vaoSim = gl.createVertexArray();

	let w = 1;
	let h = 1;
	let dpr = 1;
	let etroit = false;
	let temps = 0;
	let courante = 0;
	let depuis = 0; // temps écoulé sur la forme courante
	let debut = -1; // temps de la première image
	let vivant = true;
	const pointeur = { x: -9999, y: -9999, vx: 0, vy: 0, force: 0, actif: false };
	const ondes: { x: number; y: number; age: number }[] = [];
	const calmes = new Float32Array(MAX_CALMES * 4);
	const calmesMin = new Float32Array(MAX_CALMES).fill(1);
	const couleurs = new Float32Array(12);

	const demandes = new Set<number>();
	const charger = async (k: number, precedente?: number) => {
		obtenir(SEQUENCE[k].anime);
		if (precedente !== undefined) obtenir(SEQUENCE[precedente].anime, SEQUENCE[k].anime);
		if (demandes.has(k)) return;
		demandes.add(k);
		const nuage = await demander(SEQUENCE[k].forme, n);
		if (!vivant || gl.isContextLost()) return;
		formes[k] = tampon(nuage, gl.STATIC_DRAW);
	};
	// Tirage sans remise : aucune forme ne revient avant que toutes soient passées.
	let tirage = SEQUENCE.map((_, k) => k).filter((k) => k !== courante);
	const tirer = () => {
		if (!tirage.length) tirage = SEQUENCE.map((_, k) => k);
		const choix = tirage.filter((k) => k !== courante);
		const k = choix[Math.floor(Math.random() * choix.length)];
		tirage = tirage.filter((autre) => autre !== k);
		return k;
	};
	let suivante = tirer();
	let arrivee = SEQUENCE[courante].passage; // durée du passage vers la forme courante
	// Chaque forme est préparée pendant que la précédente est à l'écran. Une seule
	// suffit si les animations sont réduites.
	const pret = charger(courante);
	if (!reduit) pret.then(() => charger(suivante, courante));
	let clair = true;
	/** La forme `k` peut-elle remplacer la forme courante ? */
	const prete = (k: number) =>
		formes[k] && obtenir(SEQUENCE[k].anime).pret() && obtenir(SEQUENCE[courante].anime, SEQUENCE[k].anime).pret();

	/** Avance un lot de `dt`, d'une forme `a` vers une forme `b`. */
	function simuler(lot: Lot, dt: number, fige: boolean, a: WebGLBuffer | null, b: WebGLBuffer | null) {
		gl.uniform1f(sim.u('u_dt'), dt);
		gl.uniform1i(sim.u('u_fige'), fige ? 1 : 0);
		gl.bindVertexArray(vaoSim);
		[a, b, lot.alea, lot.etats[lot.lu]].forEach((tamponLu, i) => {
			gl.bindBuffer(gl.ARRAY_BUFFER, tamponLu);
			gl.enableVertexAttribArray(i);
			gl.vertexAttribPointer(i, 4, gl.FLOAT, false, i === 3 ? 32 : 0, 0);
		});
		gl.enableVertexAttribArray(4);
		gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 32, 24);
		gl.bindBuffer(gl.ARRAY_BUFFER, null);
		gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, retour);
		gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, lot.etats[1 - lot.lu]);
		gl.enable(gl.RASTERIZER_DISCARD);
		gl.beginTransformFeedback(gl.POINTS);
		gl.drawArrays(gl.POINTS, 0, lot.nombre);
		gl.endTransformFeedback();
		gl.disable(gl.RASTERIZER_DISCARD);
		gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
		gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
		lot.lu = 1 - lot.lu;
	}

	function avancer(lot: Lot, dt: number, a: WebGLBuffer | null, b: WebGLBuffer | null) {
		if (reduit || lot.placer) {
			simuler(lot, 0, true, a, b);
			lot.placer = false;
			return;
		}
		// Pas de temps borné, pour que les ressorts restent stables.
		const pas = Math.max(1, Math.ceil(dt / 0.018));
		for (let i = 0; i < pas; i++) simuler(lot, dt / pas, false, a, b);
	}

	/** Choisit le programme et lui donne les réglages communs. */
	function activer(p: ReturnType<typeof programme>) {
		sim = p;
		sim.activer();
		gl.uniform2f(sim.u('u_taille'), w, h);
		gl.uniform1f(sim.u('u_t'), temps);
		gl.uniform1f(sim.u('u_clair'), clair ? 1 : 0);
		gl.uniform4f(sim.u('u_pointeur'), pointeur.x, pointeur.y, pointeur.vx, pointeur.vy);
		gl.uniform1f(sim.u('u_force'), pointeur.force);
		const o = new Float32Array(MAX_ONDES * 4);
		ondes.forEach((onde, i) => o.set([onde.x, onde.y, 200 * onde.age, 3000 * (1 - onde.age / 3.4) ** 2], i * 4));
		gl.uniform4fv(sim.u('u_ondes'), o);
	}

	function avancerFormes(dt: number) {
		const etape = SEQUENCE[courante];
		const enPassage = depuis > etape.pause && prete(suivante);
		const autre = enPassage ? suivante : courante;
		activer(obtenir(etape.anime, enPassage ? SEQUENCE[autre].anime : null));
		gl.uniform1f(sim.u('u_passage'), Math.min(1, Math.max(0, (depuis - etape.pause) / etape.passage)));
		gl.uniform1f(sim.u('u_souplesse'), 1);
		gl.uniform1f(sim.u('u_dispersion'), 0);
		gl.uniform3fv(sim.u('u_placeA'), composer(etape.forme, w, h, etroit));
		gl.uniform3fv(sim.u('u_placeB'), composer(SEQUENCE[autre].forme, w, h, etroit));
		// Une forme commence à évoluer pendant que ses particules se rassemblent.
		const ages = [arrivee + depuis, Math.max(0, depuis - etape.pause)];
		gl.uniform2f(sim.u('u_ages'), ages[0], ages[1]);
		if (etape.forme === 'vague' || SEQUENCE[autre].forme === 'vague') {
			const v = etatVague(etape.forme === 'vague' ? ages[0] : ages[1]);
			gl.uniform2fv(sim.u('u_dos'), v.dos);
			gl.uniform2fv(sim.u('u_creux'), v.creux);
			gl.uniform1f(sim.u('u_crete'), v.crete);
		}
		avancer(fond, dt, formes[courante], formes[autre]);
	}

	function avancerNom(dt: number) {
		if (!lettres) return;
		activer(obtenir(NOM));
		// Le nom réagit moins que les formes, pour rester lisible.
		gl.uniform1f(sim.u('u_souplesse'), 0.7);
		gl.uniform1f(sim.u('u_dispersion'), dispersion);
		avancer(lettres, dt, placesNom, placesNom);
		dispersion = 0;
	}

	function peindre(lot: Lot, opacite: number, grain: number, avecCalmes: boolean) {
		gl.uniform1f(rendu.u('u_opacite'), opacite);
		gl.uniform1f(rendu.u('u_grain'), grain * dpr);
		gl.uniform4fv(rendu.u('u_calmes'), avecCalmes ? calmes : new Float32Array(MAX_CALMES * 4));
		gl.bindVertexArray(lot.vaos[lot.lu]);
		gl.drawArrays(gl.POINTS, 0, lot.nombre);
	}

	return {
		pret,

		taille(largeur: number, hauteur: number, densite: number, estEtroit: boolean, zones: (Rect & { min: number })[]) {
			// Un redimensionnement replace les particules, sans les faire voler.
			if (Math.abs(largeur - w) > 1 || Math.abs(hauteur - h) > 1) fond.placer = true;
			w = largeur;
			h = hauteur;
			dpr = densite;
			etroit = estEtroit;
			calmes.fill(0);
			zones.slice(0, MAX_CALMES).forEach((z, i) => {
				calmes.set([z.mx, z.my, z.hx, z.hy], i * 4);
				calmesMin[i] = z.min;
			});
			const cw = Math.max(1, Math.round(w * dpr));
			const ch = Math.max(1, Math.round(h * dpr));
			if (canvas.width !== cw || canvas.height !== ch) {
				canvas.width = cw;
				canvas.height = ch;
			}
		},

		/** Grains du nom : (x, y, bord) en pixels CSS, et taille d'un grain. */
		nom(places: Float32Array, grain: number) {
			const nombre = places.length / 3;
			if (!nombre) return;
			if (lettres?.nombre !== nombre) lettres = creerLot(nombre);
			grainNom = grain;
			const p = new Float32Array(nombre * 4);
			for (let i = 0; i < nombre; i++) p.set(places.subarray(i * 3, i * 3 + 3), i * 4);
			placesNom ??= gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, placesNom);
			gl.bufferData(gl.ARRAY_BUFFER, p, gl.STATIC_DRAW);
		},

		couleurs(palette: Couleurs, themeClair: boolean) {
			clair = themeClair;
			palette.forEach((c, i) => couleurs.set(c.map((v) => v / 255), i * 3));
		},

		pointeur(x: number, y: number) {
			if (pointeur.actif) {
				pointeur.vx = (x - pointeur.x) * 14;
				pointeur.vy = (y - pointeur.y) * 14;
			}
			pointeur.x = x;
			pointeur.y = y;
			pointeur.actif = true;
		},

		quitter() {
			pointeur.actif = false;
		},

		onde(x: number, y: number) {
			ondes.push({ x, y, age: 0 });
			if (ondes.length > MAX_ONDES) ondes.shift();
		},

		dessiner(dt: number) {
			if (gl.isContextLost()) return;
			const forme = formes[courante];
			if (forme && debut < 0) debut = temps;
			temps += dt;
			if (!reduit && forme) {
				// La forme suivante attend que son nuage et ses programmes soient prêts.
				const { anime, pause, passage } = SEQUENCE[courante];
				if (depuis < pause || prete(suivante)) depuis += dt;
				if (depuis >= pause + passage) {
					// Le programme de ce passage ne resservira pas de sitôt.
					const cle = `${anime}:${SEQUENCE[suivante].anime}`;
					programmes.get(cle)?.supprimer();
					programmes.delete(cle);
					courante = suivante;
					arrivee = passage;
					depuis = 0;
					suivante = tirer();
					charger(suivante, courante);
				}
			}
			const cible = pointeur.actif ? 0.55 + 0.45 * Math.min(1, Math.hypot(pointeur.vx, pointeur.vy) / 400) : 0;
			pointeur.force += (cible - pointeur.force) * Math.min(1, dt * 8);
			const frein = Math.exp(-dt * 7);
			pointeur.vx *= frein;
			pointeur.vy *= frein;
			for (const onde of ondes) onde.age += dt;
			while (ondes.length && ondes[0].age > 3.4) ondes.shift();

			if (forme) avancerFormes(dt);
			avancerNom(dt);

			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.enable(gl.BLEND);
			gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			rendu.activer();
			gl.uniform2f(rendu.u('u_taille'), w, h);
			gl.uniform1f(rendu.u('u_echelle'), dpr * (etroit ? 0.82 : Math.min(1.35, Math.max(0.9, h / 900))));
			gl.uniform3fv(rendu.u('u_couleurs'), couleurs);
			gl.uniform1fv(rendu.u('u_calmeMin'), calmesMin);
			const montee = (depart: number, duree: number) => (reduit ? 1 : Math.min(1, (temps - depart) / duree));
			if (forme) peindre(fond, montee(debut, 1.4), 0, true);
			if (lettres) peindre(lettres, montee(0, 0.9), grainNom, false);
			gl.bindVertexArray(null);
		},

		arreter() {
			vivant = false;
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		},
	};
}
