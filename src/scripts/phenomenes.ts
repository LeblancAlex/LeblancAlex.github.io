// Phénomènes naturels du héros : aurore, flocon, éclipse, dunes et comète.
//
// Chaque phénomène a deux parties : un générateur, qui tire des paramètres (quatre nombres
// par particule), et une fonction GLSL du même nom, qui les convertit en positions à chaque
// image. Le quatrième nombre arrive dans `ton`.

type Alea = () => number;

const TAU = Math.PI * 2;
const gauss = (rnd: Alea) => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(TAU * rnd());

/* ----- Aurore ----- */

/** (place le long du rideau, hauteur, numéro du rideau, grain) */
export function aurore(n: number, rnd: Alea) {
	const out: number[] = [];
	const rayons = 170;
	for (let i = 0; i < n; i++) {
		// Les particules se regroupent en rayons verticaux, avec un bord inférieur net.
		const place = rnd() < 0.72 ? (Math.floor(rnd() * rayons) + 0.5 + 0.16 * gauss(rnd)) / rayons : rnd();
		const hauteur = rnd() < 0.14 ? 0.035 * rnd() : Math.min(1, -Math.log(1 - 0.95 * rnd()) / 2.7);
		out.push(place, hauteur, i % 5 < 3 ? 0 : 1, rnd());
	}
	return out;
}

/* ----- Flocon ----- */

/** (x, y, moment où le point gèle, ton), ou neige qui tombe si z = 2. */
export function flocon(n: number, rnd: Alea) {
	type Segment = { x: number; y: number; a: number; l: number; w0: number; w1: number; g0: number; g1: number; nervure: boolean };
	const segments: Segment[] = [];
	const tiers = Math.PI / 3;
	const G = 0.86;
	segments.push({ x: 0, y: 0, a: 0, l: 1, w0: 0.024, w1: 0.012, g0: 0, g1: G, nervure: true });
	const places = [0.19, 0.29, 0.39, 0.49, 0.59, 0.69, 0.78, 0.86, 0.93];
	const longueurs = [0.13, 0.22, 0.19, 0.37, 0.25, 0.26, 0.14, 0.11, 0.055];
	places.forEach((p, i) => {
		const l = longueurs[i];
		for (const cote of [-1, 1]) {
			const g0 = p * G;
			segments.push({ x: p, y: 0, a: cote * tiers, l, w0: 0.016, w1: 0.008, g0, g1: g0 + 0.6 * l, nervure: false });
			// Rameaux sur les branches les plus longues, parallèles au bras principal.
			if (l > 0.2) {
				for (const q of l > 0.3 ? [0.4, 0.6, 0.8] : [0.5, 0.75]) {
					const [x, y] = [p + q * l * Math.cos(tiers), cote * q * l * Math.sin(tiers)];
					const m = 0.3 * l * (1.15 - q);
					const g = g0 + 0.6 * l * q;
					segments.push({ x, y, a: 0, l: m + 0.02, w0: 0.011, w1: 0.006, g0: g, g1: g + 0.6 * m, nervure: false });
					segments.push({ x, y, a: 2 * cote * tiers, l: m, w0: 0.011, w1: 0.006, g0: g, g1: g + 0.6 * m, nervure: false });
				}
			}
		}
	});
	// Plaque centrale : deux hexagones.
	for (const r of [0.085, 0.145]) {
		segments.push({ x: r, y: 0, a: 2 * tiers, l: r, w0: 0.011, w1: 0.011, g0: r * G, g1: r * G, nervure: false });
	}
	const cumul: number[] = [];
	let total = 0;
	for (const s of segments) cumul.push((total += s.l * (s.w0 + s.w1 + 0.012)));

	const out: number[] = [];
	const neige = Math.round(n * 0.035);
	for (let i = 0; i < neige; i++) out.push(rnd(), rnd(), 2, rnd());
	for (let i = neige; i < n; i++) {
		const tirage = rnd() * total;
		const s = segments[cumul.findIndex((c) => c >= tirage)];
		const t = rnd();
		const k = 2 * rnd() - 1;
		const w = (s.w0 + (s.w1 - s.w0) * t) * k * (t > 0.93 ? (1 - t) / 0.07 : 1);
		const [x, y] = [s.x + Math.cos(s.a) * s.l * t - Math.sin(s.a) * w, s.y + Math.sin(s.a) * s.l * t + Math.cos(s.a) * w];
		const bras = Math.floor(rnd() * 6) * tiers;
		// Arêtes brillantes, faces plus foncées, et une nervure claire au centre des bras.
		let ton = 0.3 + 0.55 * Math.abs(k) ** 3 + 0.16 * rnd();
		if (s.nervure && Math.abs(k) < 0.16) ton = 0.95;
		out.push(x * Math.cos(bras) - y * Math.sin(bras), x * Math.sin(bras) + y * Math.cos(bras), s.g0 + (s.g1 - s.g0) * t, ton);
	}
	return out;
}

/* ----- Éclipse ----- */

/** (angle, distance, sorte, grain). Sortes : 0 jets, 1 halo, 2 bord, 3 disque, 4 éclat. */
export function eclipse(n: number, rnd: Alea) {
	const out: number[] = [];
	const disque = Math.round(n * 0.21);
	// Disque rempli en spirale, à l'angle d'or : une couverture égale, sans trous.
	for (let i = 0; i < disque; i++) out.push((i * 0.6180339887) % 1, (i + 0.5) / disque, 3, rnd());
	for (let i = disque; i < n; i++) {
		const q = (i - disque) / (n - disque);
		out.push(rnd(), rnd(), q < 0.53 ? 0 : q < 0.89 ? 1 : q < 0.95 ? 2 : 4, rnd());
	}
	return out;
}

/* ----- Dunes ----- */

const DEMI_LARGEUR = 2;

/** Relief : crêtes sinueuses, pente douce au vent et versant raide sous le vent. */
function relief(x: number, z: number) {
	const p = 0.36 * x + 0.2 * z + 0.17 * Math.sin(0.95 * z + 0.5) + 0.05 * Math.sin(2.1 * z - 0.7 * x) + 0.12;
	const rang = Math.floor(p);
	const f = p - rang;
	// Des sommets le long de chaque crête, et un premier plan presque plat.
	const sommet = 0.5 + 0.5 * Math.sin(0.92 * z - 0.35 * x + 2.4 * rang + 4.2);
	const t = Math.min(1, Math.max(0, (z - 1.2) / 2.6));
	const ampleur = (0.75 + 1.15 * sommet) * (0.28 + 0.72 * t * t * (3 - 2 * t));
	const h = f < 0.7 ? (f / 0.7) ** 1.6 : ((1 - f) / 0.3) ** 1.15;
	return { h: ampleur * h, p, f };
}

/**
 * Surface vue en perspective. Pour chaque colonne de l'écran, on note la hauteur maximale
 * du sable de l'avant vers l'arrière : un point de l'écran montre la première distance qui
 * atteint sa hauteur, donc les versants cachés ne reçoivent aucune particule.
 * (x, y, phase des rides, ton), ou point de départ d'un grain soulevé si z ≥ 2.
 */
export function dunes(n: number, rnd: Alea) {
	const CAMERA = 1.3;
	const FOCALE = 1.25;
	const HORIZON = -0.02;
	const [Z0, Z1, PAS, COLONNES] = [1.15, 11, 640, 1100];
	const soleil = [-0.8, 0.5, -0.33];
	const out: number[] = [];
	const cretes: number[][] = [];
	const surface = Math.round(n * 0.86);
	const distance = (i: number) => Z0 * (Z1 / Z0) ** (i / (PAS - 1));
	const horizons = Array.from({ length: COLONNES }, (_, c) => {
		const dx = ((2 * (c + 0.5)) / COLONNES - 1) * (DEMI_LARGEUR / FOCALE);
		const hauteurs = new Float32Array(PAS);
		let max = -Infinity;
		for (let i = 0; i < PAS; i++) {
			const z = distance(i);
			max = Math.max(max, HORIZON + ((relief(dx * z, z).h - CAMERA) / z) * FOCALE);
			hauteurs[i] = max;
		}
		return hauteurs;
	});
	for (let essais = 0; out.length / 4 < surface && essais < n * 12; essais++) {
		const c = Math.floor(rnd() * COLONNES);
		const sy = -0.62 + 1.05 * rnd();
		const h = horizons[c];
		if (sy > h[PAS - 1] || sy < h[0]) continue;
		let [bas, haut] = [0, PAS - 1];
		while (haut - bas > 1) {
			const m = (bas + haut) >> 1;
			if (h[m] >= sy) haut = m;
			else bas = m;
		}
		const z = distance(bas + (sy - h[bas]) / Math.max(1e-6, h[haut] - h[bas]));
		const dx = ((2 * (c + 0.5)) / COLONNES - 1) * (DEMI_LARGEUR / FOCALE);
		const sx = dx * FOCALE + ((rnd() - 0.5) * 2 * DEMI_LARGEUR) / COLONNES;
		const x = dx * z;
		const r = relief(x, z);
		const e = 0.004;
		const [hx, hz] = [(relief(x + e, z).h - relief(x - e, z).h) / (2 * e), (relief(x, z + e).h - relief(x, z - e).h) / (2 * e)];
		const lumiere = Math.max(0, (-hx * soleil[0] + soleil[1] - hz * soleil[2]) / Math.hypot(hx, 1, hz));
		const ombre = r.f > 0.7;
		const crete = ombre ? 0 : Math.max(0, 1 - (0.7 - r.f) / (0.006 * z + 0.004));
		// Le lointain s'éclaircit et perd son contraste.
		const brume = Math.min(1, Math.max(0, (z - 4) / 7));
		// Versant à l'ombre : presque vide, seulement souligné.
		if (rnd() > (ombre ? 0.16 + 0.3 * brume : 0.3 + 0.7 * lumiere ** 1.4 + crete)) continue;
		let ton = ombre ? 0.02 + 0.12 * rnd() : 0.12 + 0.62 * lumiere ** 1.6 + 0.1 * (rnd() - 0.5);
		ton += (0.35 - ton) * 0.5 * brume + 0.6 * crete;
		out.push(sx / DEMI_LARGEUR, sy, (r.p * 30) % 1, Math.min(1, ton));
		if (!ombre && 0.7 - r.f < 0.012 && z < 9) cretes.push([sx / DEMI_LARGEUR, sy, 1 / (0.6 + 0.4 * z)]);
	}
	while (out.length / 4 < n) {
		const [x, y, echelle] = cretes[Math.floor(rnd() * cretes.length)] ?? [0, -0.3, 0.5];
		out.push(x, y, 2 + Math.min(0.99, echelle), rnd());
	}
	return out;
}

/* ----- Comète ----- */

/** (place le long de la queue, écart, sorte, grain). Sortes : 0 poussières, 1 ions, 2 tête. */
export function comete(n: number, rnd: Alea) {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const q = i / n;
		const sorte = q < 0.54 ? 0 : q < 0.8 ? 1 : 2;
		const ecart = sorte === 0 ? Math.max(-1, Math.min(1, 0.42 * gauss(rnd))) : 2 * rnd() - 1;
		out.push(rnd(), ecart, sorte, rnd());
	}
	return out;
}

/* ----- Mouvements -----
 * Variables fournies par le programme : `bords` (bords gauche et droit de l'écran dans le
 * repère de la forme) et `age` (secondes depuis le début de l'apparition de la forme).
 */

export const PHENOMENES = `
/*
 * Aurore : un grand rideau serpente de l'horizon jusqu'au-dessus de l'observateur, un autre
 * passe derrière dans l'autre sens. Leurs rayons s'allument et s'éteignent lentement.
 */
vec3 aurore(vec3 p, inout float ton, inout float alpha) {
	float grain = ton - 0.5, v = p.y;
	bool devant = p.z < 0.5;
	float k = devant ? 0.0 : 1.0;
	float u = fract(p.x + (devant ? 0.0022 : -0.0018) * u_t);
	float demi = 0.5 * (bords.y - bords.x), milieu = 0.5 * (bords.x + bords.y);
	// Le rideau se rapproche le long de son parcours : il monte et grandit.
	float pli = 6.28318 * (2.1 + 0.4 * k) * u + 2.6 * k + 0.16 * u_t + 0.4 * sin(5.0 * u - 0.1 * u_t);
	float proche = 0.34 + (0.8 - 0.22 * k) * pow(u, 1.7);
	float x = -1.12 + 2.24 * u + (0.055 + 0.085 * proche) * sin(pli);
	proche += 0.07 * cos(pli);
	if (!devant) x = -x;
	float large = 0.5 + 0.5 * sin(p.x * 9.0 - 0.3 * u_t + 2.0 * k + 1.4 * sin(p.x * 5.0 + 0.13 * u_t));
	float fin = 0.5 + 0.5 * sin(p.x * 211.0 + 2.6 * sin(p.x * 67.0 + 0.5 * u_t) + 0.35 * u_t);
	float hauteur = proche * (0.62 + 0.42 * large + 0.24 * fin);
	float base = -0.66 + 0.68 * proche + 0.13 * k;
	vec2 q = vec2(milieu + demi * x * (1.0 + 0.07 * v * hauteur), base + v * hauteur);
	ton = 1.0 - 0.84 * pow(v, 0.6) + 0.2 * (fin - 0.5) + 0.14 * grain;
	alpha *= exp(-0.75 * v) * (0.55 + 0.45 * large) * (0.65 + 0.35 * fin) * (1.0 - 0.4 * k);
	alpha *= smoothstep(0.0, 0.05, u) * smoothstep(1.0, 0.95, u);
	ton = mix(ton, 0.85 - 0.85 * ton, u_clair);
	return vec3(q, 0.0);
}

/* Flocon : la vapeur se dépose sur le cristal, qui se ramifie du centre vers les pointes. */
vec3 flocon(vec3 p, inout float ton, inout float alpha) {
	if (p.z > 1.5) {
		// Neige légère autour du cristal.
		float chute = fract(p.y + u_t * (0.012 + 0.016 * ton));
		vec2 q = vec2(mix(bords.x, bords.y, p.x) + 0.04 * sin(u_t * 0.5 + p.y * 40.0), mix(2.2, -0.9, chute));
		alpha *= 0.75;
		ton = 0.75 + 0.25 * ton;
		return vec3(q, 0.0);
	}
	float gel = 0.1 + 1.0 * (1.0 - exp(-age / 6.5));
	float reste = p.z - gel; // positif : pas encore gelé
	vec2 q = p.xy;
	if (reste > 0.0) {
		vec2 derive = vec2(sin(a_alea.w * 40.0 + u_t * 0.6), cos(a_alea.y * 40.0 + u_t * 0.5));
		q = rot(-1.4 * reste) * q * (1.0 + 1.5 * reste) + derive * min(0.16, 0.5 * reste);
		alpha *= 0.4 * smoothstep(0.75, 0.0, reste);
		ton = 0.45 + 0.3 * a_alea.y;
	}
	ton += 0.55 * exp(-reste * reste / 0.0012);
	// Éclat qui balaie les faces quand le cristal tourne.
	ton += 0.4 * pow(0.5 + 0.5 * sin(dot(q, vec2(3.1, 2.2)) - 0.8 * u_t), 14.0);
	ton = mix(ton, 0.68 * ton, u_clair);
	q = rot(0.26 + 0.05 * u_t) * q;
	// Le cristal est une plaque inclinée, qui se balance un peu.
	float a = 0.5 + 0.14 * sin(0.27 * u_t), b = 0.3 * sin(0.19 * u_t + 0.8);
	vec3 e = vec3(q.x * cos(b), q.y * cos(a) + q.x * sin(b) * sin(a), q.x * sin(b) * cos(a) - q.y * sin(a));
	return vec3(e.xy / (1.0 + 0.28 * e.z), 0.0);
}

/*
 * Éclipse totale : la Lune glisse devant le Soleil. Le dernier rayon forme l'anneau de
 * diamant, puis la couronne apparaît, avec ses longs jets près de l'équateur.
 */
vec3 eclipse(vec3 p, inout float ton, inout float alpha) {
	const float R = 0.34;
	const float AXES[9] = float[9](0.04, 0.44, -0.4, 3.2, 2.72, 3.62, 0.92, -0.98, 2.2);
	const float LARGEURS[9] = float[9](0.36, 0.24, 0.26, 0.38, 0.24, 0.27, 0.2, 0.2, 0.18);
	const float PORTEES[9] = float[9](1.15, 0.72, 0.8, 1.2, 0.85, 0.7, 0.42, 0.46, 0.4);
	float grain = ton, sorte = p.z;
	float ecart = 1.35 * exp(-age / 2.1); // distance entre les centres, en rayons
	float totale = smoothstep(0.085, 0.02, ecart);
	vec2 sens = normalize(vec2(0.82, 0.5));
	float opacite = mix(0.16, 1.0, totale);
	vec2 q;

	if (sorte > 3.5) {
		// Anneau de diamant : un éclat à branches, au dernier point visible du Soleil.
		float eclat = exp(-pow((ecart - 0.06) / 0.021, 2.0));
		float branche = floor(p.x * 8.0) * 0.785398 + 0.2;
		float r = 0.2 * p.y * p.y * p.y * (mod(floor(p.x * 8.0), 2.0) < 0.5 ? 1.0 : 0.55);
		q = sens * R * 0.995 + r * vec2(cos(branche), sin(branche)) + 0.05 * (1.0 - p.y) * vec2(cos(grain * 40.0), sin(grain * 40.0)) * sqrt(grain);
		alpha *= eclat;
		ton = 1.0 - 0.3 * p.y;
	} else {
		if (sorte > 2.5) {
			float a = 6.28318 * p.x;
			q = R * sqrt(p.y) * vec2(cos(a), sin(a));
			float dehors = length(q + sens * R * ecart) - 1.02 * R;
			if (dehors > 0.0) {
				// Partie encore visible du Soleil.
				alpha *= smoothstep(0.0, 0.012, dehors);
				ton = 0.82 + 0.18 * grain;
				return vec3(rot(0.16) * q, 0.0);
			}
			if (u_clair > 0.5) {
				ton = -1.0; // grains foncés et plus gros, pour un disque plein
				return vec3(rot(0.16) * q, 0.0);
			}
			// Sur un fond sombre, la Lune reste vide et ces particules vont à la couronne.
			alpha *= smoothstep(0.0, -0.03, dehors);
			sorte = grain < 0.6 ? 0.0 : 1.0;
		}
		float angle, r;
		if (sorte < 0.5) {
			int j = int(min(floor(p.x * 9.0), 8.0));
			float o = 2.0 * fract(p.x * 9.0) - 1.0;
			o = sign(o) * pow(abs(o), 1.25);
			o = mix(o, (floor(o * 11.0) + 0.5) / 11.0, 0.4);
			float flux = fract(p.y + u_t * 0.011 * (0.7 + 0.6 * grain));
			float s = pow(flux, 1.7);
			r = R * 1.005 + PORTEES[j] * s;
			// Large à la base, le jet se resserre vite en une longue pointe.
			angle = AXES[j] + LARGEURS[j] * o * (1.45 * exp(-4.2 * s) + 0.05 + 0.05 * s) + 0.03 * s * sin(7.0 * s - 0.3 * u_t + 2.0 * float(j));
			ton = 1.02 - 0.95 * pow(s, 0.45);
			alpha *= opacite * pow(1.0 - flux, 1.25) * smoothstep(0.0, 0.03, flux);
		} else if (sorte < 1.5) {
			float raie = (floor(p.x * 120.0) + 0.5 + 0.9 * (grain - 0.5)) / 120.0;
			float longueur = 0.34 + 0.12 * sin(raie * 80.0) * sin(raie * 47.0 + 0.15 * u_t);
			float flux = fract(p.y + u_t * 0.014);
			r = R * 1.005 + longueur * pow(flux, 1.8);
			angle = 6.28318 * raie;
			ton = 0.98 - 0.75 * sqrt(flux);
			alpha *= opacite * pow(1.0 - flux, 1.2);
		} else {
			// Bord brillant et quelques protubérances.
			angle = 6.28318 * p.x;
			r = R * (1.0 + 0.012 * p.y * p.y);
			if (grain > 0.72) {
				float j = floor(p.x * 4.0);
				float o = 2.0 * fract(p.x * 4.0) - 1.0;
				angle = 0.75 + 1.63 * j + 0.075 * o * (1.0 + 0.3 * sin(j * 5.0));
				r = R * (1.0 + (0.07 + 0.05 * fract(j * 0.618)) * sqrt(max(0.0, 1.0 - o * o)) * (0.8 + 0.2 * p.y) * (1.0 + 0.08 * sin(u_t * 0.5 + j)));
			}
			ton = 1.0 - 0.12 * p.y;
			alpha *= opacite;
		}
		q = r * vec2(cos(angle), sin(angle));
	}
	ton += 0.1 * (grain - 0.5);
	ton = mix(ton, 0.88 - 0.85 * ton, u_clair);
	return vec3(rot(0.16) * q, 0.0);
}

/* Dunes : le relief est fixe. Les rides avancent, la lumière passe, le vent soulève le sable. */
vec3 dunes(vec3 p, inout float ton, inout float alpha) {
	float demi = 0.5 * (bords.y - bords.x);
	float etire = ${DEMI_LARGEUR.toFixed(1)} * clamp(demi / ${DEMI_LARGEUR.toFixed(1)}, 0.55, 2.0);
	float grain = ton;
	vec2 q = vec2(p.x * etire, p.y);
	if (p.z < 1.5) {
		// Rides du sable, parallèles aux crêtes, qui avancent avec le vent.
		float pres = mix(0.35, 1.0, smoothstep(0.1, -0.45, p.y)) * smoothstep(0.1, 0.25, ton) * smoothstep(0.98, 0.8, ton);
		float ride = sin(6.28318 * p.z - 0.5 * u_t);
		ton += pres * (0.2 * ride + 0.12 * smoothstep(0.75, 1.0, ride));
		alpha *= 1.0 - 0.45 * pres * smoothstep(0.0, -0.8, ride);
		ton *= 0.94 + 0.16 * sin(q.x * 1.7 + p.y * 2.0 - 0.22 * u_t);
		if (a_alea.z > 0.9) {
			// Grains qui filent au ras du sol.
			float vie = fract(u_t * (0.16 + 0.12 * a_alea.w) + a_alea.y);
			q += vec2(0.17, 0.0) * vie + vec2(0.0, 0.016 * sin(3.14159 * vie));
			alpha *= sin(3.14159 * vie);
			ton = 0.75 + 0.25 * a_alea.w;
		}
		return vec3(q, 0.0);
	}
	// Panaches arrachés aux crêtes.
	float echelle = p.z - 2.0;
	float vie = fract(u_t * (0.09 + 0.08 * a_alea.y) + grain);
	float rafale = 0.5 + 0.5 * sin(0.5 * u_t - 2.2 * q.x);
	q.x += echelle * vie * (0.35 + 0.5 * a_alea.z);
	q.y += echelle * (0.17 * vie * (a_alea.w - 0.25) + 0.035 * vie * sin(q.x * 9.0 - 1.8 * u_t + a_alea.w * 2.0));
	alpha *= pow(1.0 - vie, 1.4) * smoothstep(0.0, 0.04, vie) * (0.25 + 0.75 * rafale);
	ton = 0.78 + 0.22 * a_alea.w;
	return vec3(q, 0.0);
}

/* Comète : une queue de poussières large et courbe, une queue d'ions droite et rapide. */
vec3 comete(vec3 p, inout float ton, inout float alpha) {
	float grain = ton - 0.5;
	vec2 tete = vec2(0.6 * bords.y, -0.2) + vec2(0.02 * sin(0.42 * u_t), 0.018 * sin(0.61 * u_t));
	float longueur = tete.x - bords.x + 0.25;
	vec2 sens = normalize(vec2(-1.0, 0.2)), cote = vec2(0.2, 1.0) / 1.0198;
	vec2 q;
	if (p.z < 0.5) {
		float flux = fract(p.x + u_t * 0.02 * (0.8 + 0.4 * a_alea.z));
		float s = pow(flux, 1.45);
		q = tete + sens * s * longueur - cote * (0.36 * pow(s, 1.7) - p.y * (0.045 + 0.36 * s));
		// Stries en travers de la queue.
		float strie = 0.5 + 0.5 * sin(26.0 * p.y * (0.4 + 0.6 * s) + 19.0 * s - 0.25 * u_t);
		ton = 0.95 - 0.8 * pow(s, 0.45) + 0.24 * (strie - 0.5) + 0.16 * grain;
		alpha *= pow(1.0 - flux, 0.8) * (0.55 + 0.45 * strie) * smoothstep(0.0, 0.03, flux);
	} else if (p.z < 1.5) {
		float flux = fract(p.x + u_t * 0.06 * (0.85 + 0.3 * a_alea.z));
		float s = pow(flux, 1.2);
		float fil = (floor(p.y * 4.0) + 0.5 + 0.55 * grain) / 4.0;
		float onde = sin(13.0 * s - 1.1 * u_t) + 0.5 * sin(29.0 * s - 2.1 * u_t + 3.0 * fil);
		q = tete + sens * s * longueur * 1.05 + cote * (fil * (0.012 + 0.085 * s) + 0.018 * s * onde);
		ton = 1.0 - 0.6 * s + 0.2 * grain;
		alpha *= pow(1.0 - flux, 0.7) * smoothstep(0.0, 0.03, flux);
	} else {
		// Tête : noyau brillant et chevelure repoussée vers l'arrière.
		float r = 0.18 * pow(p.x, 1.8);
		float a = 3.14159 * p.y + 1.6 * exp(-14.0 * r) * sin(0.3 * u_t) + 0.12 * u_t;
		q = r * vec2(cos(a), sin(a));
		q = tete + q + sens * r * r * 4.5;
		ton = 1.05 - 0.75 * pow(p.x, 0.9) + 0.15 * grain;
		alpha *= pow(1.0 - p.x, 1.1);
	}
	ton = mix(ton, 0.88 - 0.85 * ton, u_clair);
	return vec3(q, 0.0);
}
`;
