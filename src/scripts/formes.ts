// Nuages de points des formes du héros : méduse, corail et baleine.
//
// Chaque générateur retourne exactement `n` points (x, y, z, ton) :
//   - x vers la droite, y vers le haut, z vers l'observateur, environ dans [-1, 1] ;
//   - ton : 0 = encre la plus foncée, 1 = blanc.
// Les générateurs sont déterministes : la même graine donne la même forme.

export type Nuage = Float32Array;
export type Forme = 'meduse' | 'corail' | 'baleine';

type V3 = [number, number, number];
type Alea = () => number;

const TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
	const t = clamp((v - a) / (b - a));
	return t * t * (3 - 2 * t);
};
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [
	a[1] * b[2] - a[2] * b[1],
	a[2] * b[0] - a[0] * b[2],
	a[0] * b[1] - a[1] * b[0],
];
const norm = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const unit = (a: V3): V3 => {
	const l = norm(a) || 1;
	return [a[0] / l, a[1] / l, a[2] / l];
};
const rotX = ([x, y, z]: V3, a: number): V3 => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rotY = ([x, y, z]: V3, a: number): V3 => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rotZ = ([x, y, z]: V3, a: number): V3 => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];

function mulberry(seed: number): Alea {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const gauss = (rnd: Alea) => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(TAU * rnd());

/** Courbe lisse (Catmull-Rom) passant par des couples (position, valeur). */
function courbe(points: [number, number][]) {
	return (s: number) => {
		let i = 0;
		while (i < points.length - 2 && s > points[i + 1][0]) i++;
		const [x1, y1] = points[i];
		const [x2, y2] = points[i + 1];
		const [x0, y0] = points[i - 1] ?? points[i];
		const [x3, y3] = points[i + 2] ?? points[i + 1];
		const h = x2 - x1;
		const t = clamp((s - x1) / h);
		const m1 = x2 === x0 ? 0 : ((y2 - y0) / (x2 - x0)) * h;
		const m2 = x3 === x1 ? 0 : ((y3 - y1) / (x3 - x1)) * h;
		const t2 = t * t;
		const t3 = t2 * t;
		return (2 * t3 - 3 * t2 + 1) * y1 + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * y2 + (t3 - t2) * m2;
	};
}

/** Surface paramétrée (u, v) ∈ [0, 1]² : position, puis densité et ton selon l'orientation. */
type Surface = {
	at: (u: number, v: number) => V3;
	/** nz : composante de la normale vers l'observateur, entre -1 et 1. */
	look: (u: number, v: number, nz: number, p: V3) => { ton: number; densite: number };
	poids: number;
	flou?: number;
};

/** Tire des points sur une surface, en proportion de l'aire et de la densité voulue. */
function semer(out: number[], s: Surface, n: number, rnd: Alea) {
	const e = 1e-3;
	const essai = () => {
		const u = rnd() * (1 - e);
		const v = rnd() * (1 - e);
		const p = s.at(u, v);
		const normale = cross(sub(s.at(u + e, v), p), sub(s.at(u, v + e), p));
		const aire = norm(normale) / (e * e);
		const nz = aire > 0 ? normale[2] / (aire * e * e) : 0;
		const { ton, densite } = s.look(u, v, nz, p);
		return { p, ton, w: aire * densite };
	};
	let max = 0;
	for (let i = 0; i < 1500; i++) max = Math.max(max, essai().w);
	const flou = s.flou ?? 0.004;
	for (let i = 0, garde = 0; i < n && garde < n * 60; garde++) {
		const { p, ton, w } = essai();
		if (rnd() * max > w) continue;
		out.push(p[0] + gauss(rnd) * flou, p[1] + gauss(rnd) * flou, p[2] + gauss(rnd) * flou, ton);
		i++;
	}
}

/** Retire les points cachés derrière une surface plus proche (tampon de profondeur). */
function masquer(points: number[], cellule: number, marge: number) {
	const taille = Math.ceil(4 / cellule);
	const profondeur = new Float32Array(taille * taille).fill(-Infinity);
	const index = (x: number, y: number) =>
		clamp(Math.floor((y + 2) / cellule), 0, taille - 1) * taille + clamp(Math.floor((x + 2) / cellule), 0, taille - 1);
	for (let i = 0; i < points.length; i += 4) {
		const k = index(points[i], points[i + 1]);
		profondeur[k] = Math.max(profondeur[k], points[i + 2]);
	}
	const out: number[] = [];
	for (let i = 0; i < points.length; i += 4) {
		if (points[i + 2] < profondeur[index(points[i], points[i + 1])] - marge) continue;
		out.push(points[i], points[i + 1], points[i + 2], points[i + 3]);
	}
	return out;
}

/**
 * Ajuste le nombre de points à `n`, ajoute le grain (points blancs ou foncés isolés)
 * et trie grossièrement de gauche à droite, pour que les points voyagent peu d'une
 * forme à l'autre.
 */
function finir(points: number[], n: number, rnd: Alea): Nuage {
	const total = points.length / 4;
	const ordre = Array.from({ length: n }, (_, i) => (i < total ? i : Math.floor(rnd() * total)));
	if (total > n) {
		for (let i = 0; i < n; i++) ordre[i] = Math.min(total - 1, Math.floor(((i + rnd()) * total) / n));
	}
	const cle = new Map<number, number>();
	ordre.forEach((k, i) => cle.set(i, points[k * 4] + gauss(rnd) * 0.35));
	const rang = ordre.map((_, i) => i).sort((a, b) => cle.get(a)! - cle.get(b)!);
	const out = new Float32Array(n * 4);
	rang.forEach((i, j) => {
		const k = ordre[i] * 4;
		const double = i >= total ? 0.006 : 0;
		let ton = points[k + 3] + gauss(rnd) * 0.09;
		const grain = rnd();
		if (grain < 0.07) ton = 0.85 + rnd() * 0.15;
		else if (grain < 0.12) ton *= 0.35;
		// Quelques points clairs débordent du contour, comme une poussière.
		const halo = rnd() < 0.06 ? 0.016 : 0;
		if (halo) ton = 0.7 + rnd() * 0.3;
		out[j * 4] = points[k] + gauss(rnd) * (double + halo);
		out[j * 4 + 1] = points[k + 1] + gauss(rnd) * (double + halo);
		out[j * 4 + 2] = points[k + 2];
		out[j * 4 + 3] = clamp(ton);
	});
	return out;
}

/* ----- Méduse ----- */

/** Inclinaison de l'axe de la méduse (l'ombrelle pointe vers le haut, à droite). */
export const INCLINAISON_MEDUSE = -0.42;

function meduse(n: number, rnd: Alea): Nuage {
	const cotes = 15;
	const vue = (p: V3): V3 => rotZ(rotX(p, -0.36), INCLINAISON_MEDUSE);
	const R = 0.56;
	const H = 0.44;
	const y0 = 0.36;

	// Ombrelle : dôme à côtes, bord festonné légèrement rentrant.
	const ombrelle = (u: number, v: number, k = 1): V3 => {
		const a = u * TAU;
		const phi = Math.pow(v, 0.8) * 1.78;
		const feston = Math.abs(Math.sin((a * cotes) / 2));
		const r = R * k * Math.sin(phi) * (1 + 0.035 * feston * smooth(0.2, 0.9, v));
		const y = y0 + H * k * Math.cos(phi) * (phi > Math.PI / 2 ? 0.9 : 1) - 0.05 * feston * smooth(0.75, 1, v);
		return [r * Math.cos(a), y, r * Math.sin(a)];
	};

	const out: number[] = [];
	const arriere: number[] = [];
	const N = n;

	semer(
		out,
		{
			poids: 1,
			at: (u, v) => vue(ombrelle(u, v)),
			look: (u, v, nz) => {
				if (nz < -0.02) return { ton: 0, densite: 0 };
				const cote = Math.pow(1 - Math.abs(Math.sin(u * TAU * cotes * 0.5)), 6);
				const bord = Math.pow(1 - clamp(nz), 2.6);
				const marge = smooth(0.84, 1, v);
				const ton = 0.05 + 0.2 * smooth(0.3, 0.85, v) + 0.6 * cote * smooth(0.1, 0.35, v) + 0.6 * bord + 0.55 * marge;
				return { ton, densite: 0.75 + 0.8 * cote * smooth(0.1, 0.35, v) + 0.7 * bord + 1.1 * marge };
			},
		},
		N * 0.42,
		rnd,
	);

	// Intérieur de l'ombrelle, visible par l'ouverture.
	semer(
		arriere,
		{
			poids: 1,
			at: (u, v) => vue(ombrelle(u, 0.35 + 0.65 * v, 0.95)),
			look: (u, v, nz) => {
				if (nz > 0) return { ton: 0, densite: 0 };
				const pli = Math.pow(Math.abs(Math.cos(u * TAU * cotes)), 3);
				return { ton: 0.05 + 0.3 * pli * v + 0.4 * smooth(0.9, 1, v), densite: 0.8 + 0.4 * pli };
			},
		},
		N * 0.12,
		rnd,
	);
	// On ne garde de l'intérieur que ce que l'ombrelle ne cache pas.
	const devant = masquer([...out, ...arriere], 0.022, 0.12);
	out.length = 0;
	for (const v of devant) out.push(v);

	// Bras oraux : rubans froncés qui descendent du centre.
	const bras = 6;
	for (let b = 0; b < bras; b++) {
		const a0 = (b / bras) * TAU + 0.4;
		const longueur = 1.15 + 0.35 * rnd();
		const ph = rnd() * TAU;
		const largeur = 0.07 + 0.03 * rnd();
		const axe = (s: number): V3 => {
			const etale = 0.13 + 0.1 * s;
			return [
				Math.cos(a0) * etale + 0.075 * s * Math.sin(s * 5.2 + ph) - 0.1 * s * s,
				y0 + 0.12 - s * longueur,
				Math.sin(a0) * etale + 0.07 * s * Math.cos(s * 4.3 + ph),
			];
		};
		semer(
			out,
			{
				poids: 1,
				flou: 0.006,
				at: (u, v) => {
					const c = axe(u);
					const q = v * 2 - 1;
					const w = largeur * (1 - 0.62 * u) * (0.75 + 0.35 * Math.sin(u * 11 + ph));
					const fronce = Math.abs(q) ** 1.5 * 0.05 * (1 - 0.4 * u);
					const f = u * 62 + ph * 3;
					const dir = a0 + 1.2 + u * 2.4;
					return vue([
						c[0] + Math.cos(dir) * w * q + fronce * Math.sin(f + q * 2),
						c[1] + fronce * 0.7 * Math.cos(f * 0.9),
						c[2] + Math.sin(dir) * w * q + fronce * Math.cos(f),
					]);
				},
				look: (u, v) => {
					const q = Math.abs(v * 2 - 1);
					return {
						ton: 0.12 + 0.78 * Math.pow(q, 1.6) + 0.16 * Math.sin(u * 62 + ph * 3) * q + 0.12 * u,
						densite: (0.55 + 0.75 * q) * (1 - 0.55 * u),
					};
				},
			},
			(N * 0.3) / bras,
			rnd,
		);
	}

	// Tentacules : filaments fins partant du bord.
	const filaments = 17;
	for (let f = 0; f < filaments; f++) {
		const a = ((f + 0.6 * rnd()) / filaments) * TAU;
		const longueur = 0.75 + 0.95 * rnd();
		const ph = rnd() * TAU;
		const amp = 0.05 + 0.06 * rnd();
		const freq = 5.5 + 4 * rnd();
		const ep = 0.0045 + 0.006 * rnd();
		const quota = (N * 0.15 * longueur) / (filaments * 1.22);
		for (let i = 0; i < quota; i++) {
			const s = Math.pow(rnd(), 1.25);
			const ecart = R * 0.97 * (1 - 0.2 * s);
			const largeur = ep * (1.2 + 0.5 * s);
			const p = vue([
				Math.cos(a) * ecart + amp * s * 2 * Math.sin(s * freq + ph) - 0.2 * s * s,
				y0 - 0.1 - s * longueur,
				Math.sin(a) * ecart + amp * s * Math.cos(s * freq * 0.8 + ph),
			]);
			out.push(
				p[0] + gauss(rnd) * largeur,
				p[1] + gauss(rnd) * largeur,
				p[2] + gauss(rnd) * largeur,
				0.38 + 0.45 * s + 0.25 * rnd(),
			);
		}
	}
	return finir(out, n, rnd);
}

/* ----- Corail ----- */

function corail(n: number, rnd: Alea): Nuage {
	// Ramification récursive : des branches maîtresses en éventail, qui portent des
	// rameaux alternés de plus en plus fins jusqu'au bord d'une enveloppe à lobes.
	type Segment = { x0: number; y0: number; x1: number; y1: number; z: number; r: number };
	const base = -0.8;
	const segments: Segment[] = [];
	const pas = 0.011;

	/** 0 au pied, 1 sur le bord de l'enveloppe. */
	const etendue = (x: number, y: number) => {
		const dx = x / 1.02;
		const dy = (y - base) / 1.58;
		const a = Math.atan2(dy, dx);
		const lobes = 0.93 + 0.055 * Math.sin(a * 13 + 0.6) + 0.03 * Math.sin(a * 29 + 2);
		return Math.hypot(dx, dy) / lobes;
	};

	// Grille d'occupation : une branche s'arrête avant d'en toucher une autre.
	const cellule = 0.0105;
	const cote = Math.ceil(2.6 / cellule);
	const grille = new Int32Array(cote * cote).fill(-1);
	const occupe = (x: number, y: number, ids: number[]) => {
		const cx = Math.floor((x + 1.3) / cellule);
		const cy = Math.floor((y + 1.3) / cellule);
		for (let j = -1; j <= 1; j++) {
			for (let i = -1; i <= 1; i++) {
				const id = grille[(cy + j) * cote + cx + i];
				if (id >= 0 && !ids.includes(id)) return true;
			}
		}
		return false;
	};
	const marquer = (x: number, y: number, id: number) => {
		grille[Math.floor((y + 1.3) / cellule) * cote + Math.floor((x + 1.3) / cellule)] = id;
	};

	type Pousse = { x: number; y: number; angle: number; longueur: number; r: number; niveau: number; z: number; parent: number };
	let file: Pousse[] = [];
	// Croissance niveau par niveau : les grandes branches prennent leur place en premier.
	const maitresses = [-1.27, -0.96, -0.58, -0.2, 0.17, 0.55, 0.94, 1.26];
	for (const angle of maitresses) {
		file.push({ x: angle * 0.045, y: base, angle: angle * 0.5, longueur: 1.7, r: 0.025 + 0.005 * rnd(), niveau: 0, z: (rnd() - 0.5) * 0.2, parent: -1 });
	}
	let compteur = 0;
	const ecarts = [0.055, 0.038, 0.028, 0.023, 0.02];
	const maxima = [1.7, 0.62, 0.3, 0.15, 0.075, 0.045];
	while (file.length) {
		const suite: Pousse[] = [];
		for (const q of file) {
			const id = compteur++;
			const etapes = Math.ceil(q.longueur / pas);
			const ph = rnd() * TAU;
			const cible = q.niveau === 0 ? q.angle * 2 : q.angle + (rnd() - 0.5) * 0.5;
			let { x, y } = q;
			let a = q.angle;
			let sens = rnd() < 0.5 ? 1 : -1;
			let prochain = q.niveau === 0 ? 0.14 + 0.06 * rnd() : ecarts[q.niveau] * (0.6 + 0.5 * rnd());
			for (let i = 0; i < etapes; i++) {
				const parcouru = i * pas;
				const t = i / etapes;
				// Ondulation douce, et redressement vers la lumière pour les rameaux.
				a = lerp(a, cible, 0.022) + 0.05 * Math.sin(ph + parcouru * 17) + (rnd() - 0.5) * 0.13;
				if (q.niveau > 0) a = lerp(a, Math.atan2(x, y - base + 0.15), 0.025);
				const nx = x + Math.sin(a) * pas;
				const ny = y + Math.cos(a) * pas;
				const libre = q.niveau === 0 ? parcouru < 0.35 : parcouru < 0.03 + q.r;
				if (ny < base - 0.01 + 0.14 * Math.abs(nx) || etendue(nx, ny) > 1 || (!libre && occupe(nx, ny, [id, q.parent]))) break;
				const ri = q.r * (1 - 0.75 * t);
				segments.push({ x0: x, y0: y, x1: nx, y1: ny, z: q.z, r: ri });
				marquer(nx, ny, id);
				x = nx;
				y = ny;
				if (q.niveau < 5 && parcouru > prochain) {
					suite.push({
						x,
						y,
						angle: a + sens * (0.5 + 0.35 * rnd()),
						longueur: Math.min(q.longueur * (1 - t) * 0.75 + 0.04, maxima[q.niveau + 1]) * (0.7 + 0.5 * rnd()),
						r: Math.max(0.0014, ri * 0.58),
						niveau: q.niveau + 1,
						z: q.z + (rnd() - 0.5) * 0.14,
						parent: id,
					});
					sens = rnd() < 0.85 ? -sens : sens;
					prochain = parcouru + ecarts[q.niveau] * (0.7 + 0.6 * rnd());
				}
			}
		}
		file = suite;
	}

	const cumul = new Float64Array(segments.length);
	let somme = 0;
	segments.forEach((q, i) => {
		somme += 0.0036 + q.r * 0.95;
		cumul[i] = somme;
	});
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const cible = rnd() * somme;
		let a = 0;
		let b = segments.length - 1;
		while (a < b) {
			const m = (a + b) >> 1;
			if (cumul[m] < cible) a = m + 1;
			else b = m;
		}
		const q = segments[a];
		const t = rnd();
		const largeur = q.r * 0.52 + 0.0027;
		const ex = gauss(rnd) * largeur;
		const ey = gauss(rnd) * largeur;
		const x = lerp(q.x0, q.x1, t);
		const y = lerp(q.y0, q.y1, t);
		const bord = smooth(0.66, 0.97, etendue(x, y));
		const coeur = smooth(0.0018, 0.015, q.r);
		out.push(
			x + ex,
			y + ey,
			q.z + gauss(rnd) * largeur,
			0.44 - 0.4 * coeur + 0.5 * bord + (rnd() < 0.2 ? 0.35 : 0),
		);
	}
	return finir(out, n, rnd);
}

/* ----- Baleine à bosse ----- */

function baleine(n: number, rnd: Alea): Nuage {
	// Profils le long du corps, du museau (0) au pédoncule de la queue (1).
	const dos = courbe([[0, 0.012], [0.04, 0.04], [0.12, 0.066], [0.24, 0.105], [0.38, 0.142], [0.52, 0.135], [0.68, 0.092], [0.84, 0.05], [1, 0.03]]);
	const ventre = courbe([[0, 0.014], [0.04, 0.062], [0.12, 0.118], [0.24, 0.172], [0.38, 0.182], [0.52, 0.146], [0.68, 0.088], [0.84, 0.047], [1, 0.029]]);
	const flanc = courbe([[0, 0.02], [0.05, 0.07], [0.16, 0.122], [0.34, 0.165], [0.52, 0.142], [0.7, 0.085], [0.86, 0.036], [1, 0.016]]);
	// Ligne médiane : tête légèrement relevée, queue qui remonte.
	const ligne = courbe([[0, 0.05], [0.2, 0.03], [0.45, 0.03], [0.7, 0.0], [0.88, 0.055], [1, 0.15]]);
	const vue = (p: V3): V3 => rotZ(rotY(rotX(p, -0.34), -0.42), 0.1);
	const axe = (s: number): V3 => [0.98 - 1.72 * s, ligne(s), 0];

	const peau = (u: number, v: number): V3 => {
		const a = v * TAU; // 0 : dos, π : ventre
		const c = Math.cos(a);
		const plis = c < 0 ? 1 + 0.02 * Math.cos(a * 34) * smooth(0.6, 0.45, u) : 1;
		const [x, y] = axe(u);
		const t = 1e-2;
		const pente = Math.atan2(ligne(Math.min(1, u + t)) - ligne(Math.max(0, u - t)), 1.72 * 2 * t);
		const h = (c > 0 ? dos(u) : ventre(u)) * c * plis;
		return vue([x + Math.sin(pente) * h, y + Math.cos(pente) * h, flanc(u) * Math.sin(a) * plis]);
	};

	const out: number[] = [];
	semer(
		out,
		{
			poids: 1,
			at: peau,
			look: (u, v, nz) => {
				if (nz < -0.05) return { ton: 0, densite: 0 };
				const a = Math.abs(v < 0.5 ? v : 1 - v) * 2; // 0 : dos, 1 : ventre
				const bord = Math.pow(1 - clamp(nz), 2.4);
				const limite = 0.56 + 0.1 * smooth(0.35, 0.8, u) + 0.02 * Math.sin(u * 40);
				const clair = smooth(limite - 0.05, limite + 0.08, a) * smooth(0.86, 0.6, u);
				const pli = 0.5 + 0.5 * Math.cos(v * TAU * 34);
				const gorge = clair * smooth(0.62, 0.48, u);
				// Commissure de la bouche et œil.
				const bouche = Math.exp(-(((a - (0.5 + 0.13 * smooth(0.0, 0.2, u))) / 0.018) ** 2)) * smooth(0.215, 0.19, u);
				const ton = 0.13 + 0.1 * smooth(0.1, 0.5, a) + 0.62 * bord + clair * 0.42 + gorge * (pli - 0.5) * 0.62 + bouche * 0.6;
				return { ton, densite: 0.62 + 0.9 * bord + 0.35 * clair + gorge * (pli - 0.4) * 0.7 + bouche * 1.2 };
			},
		},
		n * 0.66,
		rnd,
	);

	// Nageoires : surfaces minces le long d'une courbe, avec un bord d'attaque bosselé.
	const nageoire = (base: V3, coude: V3, bout: V3, corde: V3, largeur: number, part: number, ombre: number) => {
		const c = courbe([[0, 0.72], [0.18, 1], [0.5, 0.86], [0.8, 0.52], [1, 0.08]]);
		semer(
			out,
			{
				poids: 1,
				at: (u, v) => {
					const p = add(add([base[0] * (1 - u) ** 2, base[1] * (1 - u) ** 2, base[2] * (1 - u) ** 2], coude, 2 * u * (1 - u)), bout, u * u);
					const bosses = v < 0.5 ? 0.1 * Math.sin(u * 38) * (1 - 2 * v) : 0;
					return add(p, corde, largeur * c(u) * (v - 0.5 + bosses));
				},
				look: (u, v) => {
					const q = Math.abs(v * 2 - 1);
					return { ton: ombre + 0.62 * q ** 3 + 0.18 * u, densite: 0.75 + 0.8 * q ** 3 };
				},
			},
			n * part,
			rnd,
		);
	};
	const epaule = peau(0.27, 0.31);
	nageoire(add(epaule, [0, 0.01, 0.02]), add(epaule, [-0.1, -0.36, 0.2]), add(epaule, [-0.52, -0.52, 0.26]), unit([-0.86, 0.42, 0]), 0.17, 0.1, 0.2);
	const epaule2 = peau(0.25, 0.6);
	nageoire(add(epaule2, [0.02, 0.03, -0.12]), add(epaule2, [0.14, -0.2, -0.2]), add(epaule2, [0.02, -0.46, -0.24]), unit([-0.95, -0.1, 0]), 0.13, 0.045, 0.3);

	// Aileron dorsal, petit et recourbé.
	const crete = (s: number) => peau(s, 0.055);
	semer(
		out,
		{
			poids: 1,
			at: (u, v) => {
				const p = crete(0.6 + 0.13 * u);
				const h = 0.085 * Math.sin(Math.PI * Math.pow(1 - u, 1.4)) ** 0.8 * v;
				return [p[0] - h * 0.9, p[1] + h - 0.012, p[2] + 0.02];
			},
			look: (_u, v) => ({ ton: 0.15 + 0.6 * v ** 3, densite: 0.9 + v }),
		},
		n * 0.008,
		rnd,
	);

	// Queue : deux lobes, tournés vers l'observateur pour qu'on les voie bien.
	const fin = vue(axe(1));
	const arriere = unit([-0.86, 0.5, 0]);
	const attaque = (u: number) => -0.04 + 0.05 * u + 0.17 * u ** 2.2;
	const fuite = (u: number) => 0.115 + 0.075 * smooth(0, 0.2, u) - 0.03 * Math.sin(Math.PI * smooth(0.2, 1, u)) + 0.01 * u;
	for (const cote of [1, -1]) {
		const envergure: V3 = cote > 0 ? [0.2, 0.27, 0.12] : [-0.1, -0.29, -0.12];
		semer(
			out,
			{
				poids: 1,
				at: (u, v) => {
					const b = lerp(attaque(u), Math.max(fuite(u), attaque(u) + 0.004), v);
					const p = add(fin, arriere, b);
					return add(p, envergure, u + 0.12 * Math.sin(u * 3) * u);
				},
				look: (u, v) => {
					const q = Math.abs(v * 2 - 1);
					return { ton: 0.14 + 0.62 * q ** 4 + 0.2 * u ** 2, densite: 0.8 + 0.9 * q ** 4 };
				},
			},
			n * 0.065,
			rnd,
		);
	}

	const visibles = masquer(out, 0.02, 0.075);

	// Œil.
	const oeil = peau(0.205, 0.335);
	for (let i = 0; i < n * 0.002; i++) {
		const a = rnd() * TAU;
		const anneau = rnd() < 0.5;
		const r = anneau ? 0.0125 + gauss(rnd) * 0.0012 : 0.006 * Math.sqrt(rnd());
		visibles.push(oeil[0] + r * Math.cos(a) * 1.2, oeil[1] + r * Math.sin(a), oeil[2] + 0.02, anneau ? 0.95 : 0);
	}
	return finir(visibles, n, rnd);
}

const generateurs: Record<Forme, (n: number, rnd: Alea) => Nuage> = { meduse, corail, baleine };

export const creerForme = (forme: Forme, n: number) =>
	generateurs[forme](n, mulberry({ meduse: 11, corail: 29, baleine: 5 }[forme]));
