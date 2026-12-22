// Champ de particules du héros (WebGL 2). Chaque particule est rappelée par un
// ressort vers sa place dans la forme courante. Le pointeur et l'onde d'un clic la
// poussent. La simulation roule sur la carte graphique (transform feedback).
import { INCLINAISON_MEDUSE, type Forme, type Nuage } from './formes';

export type Rect = { mx: number; my: number; hx: number; hy: number };
export type Couleurs = [number, number, number][]; // quatre couleurs, du foncé au clair

const FORMES: Forme[] = ['baleine', 'meduse', 'corail'];
const PAUSE = 10; // secondes passées sur chaque forme
const PASSAGE = 3.6; // secondes pour aller d'une forme à l'autre
const MAX_ONDES = 6;
const MAX_CALMES = 3;

const SIMULATION = `#version 300 es
precision highp float;
layout(location = 0) in vec4 a_a;
layout(location = 1) in vec4 a_b;
layout(location = 2) in vec4 a_alea;
layout(location = 3) in vec4 a_etat;

uniform vec2 u_taille;
uniform float u_t;
uniform float u_dt;
uniform float u_passage;
uniform bool u_fige;
uniform ivec2 u_formes;
uniform vec3 u_placeA;
uniform vec3 u_placeB;
uniform vec4 u_pointeur; // position, vitesse
uniform float u_force;
uniform vec4 u_ondes[${MAX_ONDES}]; // centre, rayon, amplitude

out vec4 v_etat;
out vec2 v_aspect;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

vec3 animer(vec3 p, int forme) {
	if (forme == 0) {
		// Baleine : l'ondulation croît vers la queue.
		float queue = clamp((0.45 - p.x) / 1.4, 0.0, 1.0);
		float nageoire = smoothstep(-0.16, -0.5, p.y) * smoothstep(-0.55, -0.2, p.x);
		p.y += 0.11 * queue * queue * sin(u_t * 1.15 + p.x * 2.4) + 0.018 * sin(u_t * 1.15 - 1.0);
		p.x += 0.05 * nageoire * sin(u_t * 0.9 + 0.8);
		p.y += 0.03 * nageoire * cos(u_t * 0.9);
	} else if (forme == 1) {
		// Méduse : l'ombrelle bat, les tentacules suivent avec du retard.
		vec2 q = rot(${(-INCLINAISON_MEDUSE).toFixed(3)}) * p.xy;
		float bas = clamp((0.34 - q.y) / 1.5, 0.0, 1.0);
		float temps = u_t * 1.5;
		float battement = sin(temps - bas * 5.0);
		q.x *= 1.0 + 0.05 * battement * (1.0 - bas);
		p.z *= 1.0 + 0.05 * battement * (1.0 - bas);
		q.y += 0.022 * sin(temps + 1.3 - bas * 3.0);
		q.x += 0.11 * bas * sin(q.y * 5.0 + u_t * 1.1 + p.z * 2.5);
		p.xy = rot(${INCLINAISON_MEDUSE.toFixed(3)}) * q;
	} else {
		// Corail : le courant plie surtout le haut.
		float h = clamp((p.y + 0.8) / 1.6, 0.0, 1.0);
		p.x += 0.032 * h * h * sin(u_t * 0.7 + p.y * 2.4 + p.z * 5.0);
		p.y += 0.01 * h * sin(u_t * 0.9 + p.x * 4.0);
	}
	return p;
}

vec2 placer(vec3 p, int forme, vec3 place) {
	p = animer(p, forme);
	float lacet = 0.11 * sin(u_t * 0.21);
	p.xz = vec2(p.x * cos(lacet) + p.z * sin(lacet), p.z * cos(lacet) - p.x * sin(lacet));
	return place.xy + vec2(p.x, -p.y) * place.z * (1.0 + 0.12 * p.z);
}

void main() {
	// Quelques particules flottent librement dans tout le héros.
	bool libre = a_alea.x < 0.025;
	float retard = 0.55 * a_alea.y + 0.45 * clamp(a_a.y * 0.5 + 0.5, 0.0, 1.0);
	float m = smoothstep(0.0, 1.0, clamp((u_passage * 1.7 - retard * 0.7), 0.0, 1.0));

	vec2 cible = mix(placer(a_a.xyz, u_formes.x, u_placeA), placer(a_b.xyz, u_formes.y, u_placeB), m);
	float ton = mix(a_a.w, a_b.w, m);
	float alpha = 1.0;

	// En route, les particules suivent un courant qui les disperse.
	float route = sin(3.14159 * m);
	vec2 q = cible / 210.0;
	vec2 courant = vec2(
		sin(q.y * 1.9 + u_t * 0.5 + a_alea.z * 2.0) + 0.6 * sin(q.x * 2.7 + a_alea.w * 6.283),
		cos(q.x * 1.6 - u_t * 0.4 + a_alea.w * 2.0) + 0.6 * cos(q.y * 2.3 + a_alea.z * 6.283)
	);
	cible += courant * route * 85.0 * (0.4 + a_alea.z);
	alpha *= 1.0 - 0.45 * route;

	if (libre) {
		vec2 depart = vec2(a_alea.z, a_alea.w) * (u_taille + 80.0);
		cible = mod(depart + u_t * vec2(5.0, -7.0) * (0.4 + 40.0 * a_alea.x), u_taille + 80.0) - 40.0;
		cible += 14.0 * vec2(sin(u_t * 0.4 + a_alea.y * 6.283), cos(u_t * 0.33 + a_alea.y * 6.283));
		ton = 0.55 + 0.45 * a_alea.y;
		alpha = 0.7;
	}

	vec2 pos = a_etat.xy;
	vec2 vit = a_etat.zw;
	if (u_fige || (libre && distance(pos, cible) > 300.0)) {
		pos = cible;
		vit = vec2(0.0);
	} else {
		float raideur = mix(16.0, 46.0, a_alea.z);
		vec2 acc = (cible - pos) * raideur - vit * 7.0;

		vec2 d = pos - u_pointeur.xy;
		float portee = exp(-dot(d, d) / 9800.0);
		float angle = (a_alea.w - 0.5) * 1.6;
		vec2 dir = rot(angle) * (d / (length(d) + 4.0));
		acc += u_force * portee * (dir * 3600.0 * (0.35 + a_alea.y) + u_pointeur.zw * 2.2);

		for (int i = 0; i < ${MAX_ONDES}; i++) {
			if (u_ondes[i].w <= 0.0) continue;
			vec2 e = pos - u_ondes[i].xy;
			float l = length(e) + 0.001;
			float u = (l - u_ondes[i].z) / 30.0;
			acc += (e / l) * u_ondes[i].w * exp(-0.5 * u * u) * (0.5 + a_alea.y);
		}
		vit += acc * u_dt;
		pos += vit * u_dt;
	}

	// Une particule écartée de sa place s'assombrit, comme un grain soulevé.
	float ecart = smoothstep(14.0, 95.0, distance(pos, cible)) * (1.0 - route);
	ton = mix(ton, ton * 0.35, ecart * 0.8);

	v_etat = vec4(pos, vit);
	v_aspect = vec2(ton, alpha);
}`;

const RIEN = `#version 300 es
precision mediump float;
out vec4 c;
void main() { c = vec4(0.0); }`;

const RENDU_SOMMETS = `#version 300 es
precision highp float;
layout(location = 0) in vec4 a_etat;
layout(location = 1) in vec2 a_aspect;
layout(location = 2) in vec4 a_alea;
uniform vec2 u_taille;
uniform float u_echelle;
uniform float u_opacite;
uniform vec3 u_couleurs[4];
uniform vec4 u_calmes[${MAX_CALMES}];
uniform float u_calmeMin[${MAX_CALMES}];
out vec4 v_couleur;

void main() {
	vec2 p = a_etat.xy;
	gl_Position = vec4(p.x / u_taille.x * 2.0 - 1.0, 1.0 - p.y / u_taille.y * 2.0, 0.0, 1.0);
	float grain = a_alea.w * a_alea.w;
	gl_PointSize = (1.5 + 1.3 * grain * grain + 0.35 * a_aspect.x) * u_echelle;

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
out vec4 c;
void main() {
	float r = length(gl_PointCoord - 0.5) * 2.0;
	c = v_couleur * (1.0 - smoothstep(0.62, 1.0, r));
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
		if (forme === 'meduse') return [w * 0.62, h * 0.72, w * 0.42];
		return [w * 0.5, h - w * 0.42, w * 0.54];
	}
	if (forme === 'baleine') {
		const e = Math.min(w * 0.36, h * 0.51);
		return [w * 0.5, h * 0.695, e];
	}
	if (forme === 'meduse') {
		const e = Math.min(w * 0.27, h * 0.41);
		return [Math.min(w * 0.81, w - e * 0.74), h * 0.58, e];
	}
	const e = Math.min(w * 0.4, h * 0.42);
	return [w * 0.5, h - e * 0.78, e];
}

function programme(gl: WebGL2RenderingContext, sommets: string, fragments: string, sorties?: string[]) {
	const p = gl.createProgram()!;
	for (const [type, source] of [[gl.VERTEX_SHADER, sommets], [gl.FRAGMENT_SHADER, fragments]] as const) {
		const s = gl.createShader(type)!;
		gl.shaderSource(s, source);
		gl.compileShader(s);
		if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
		gl.attachShader(p, s);
	}
	if (sorties) gl.transformFeedbackVaryings(p, sorties, gl.INTERLEAVED_ATTRIBS);
	gl.linkProgram(p);
	if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'programme');
	const lieux = new Map<string, WebGLUniformLocation | null>();
	return {
		p,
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

	const sim = programme(gl, SIMULATION, RIEN, ['v_etat', 'v_aspect']);
	const rendu = programme(gl, RENDU_SOMMETS, RENDU_FRAGMENTS);

	const tampon = (donnees: Float32Array, usage: number) => {
		const b = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, b);
		gl.bufferData(gl.ARRAY_BUFFER, donnees, usage);
		return b;
	};
	const alea = tampon(Float32Array.from({ length: n * 4 }, Math.random), gl.STATIC_DRAW);
	const etats = [0, 1].map(() => tampon(new Float32Array(n * 6), gl.DYNAMIC_COPY));
	const formes: (WebGLBuffer | null)[] = [null, null, null];
	const retour = gl.createTransformFeedback();
	const vaoSim = gl.createVertexArray();
	const vaoRendu = [0, 1].map((i) => {
		const vao = gl.createVertexArray();
		gl.bindVertexArray(vao);
		gl.bindBuffer(gl.ARRAY_BUFFER, etats[i]);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0);
		gl.enableVertexAttribArray(1);
		gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
		gl.bindBuffer(gl.ARRAY_BUFFER, alea);
		gl.enableVertexAttribArray(2);
		gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
		return vao;
	});
	gl.bindVertexArray(null);

	let w = 1;
	let h = 1;
	let dpr = 1;
	let etroit = false;
	let lu = 0; // tampon d'état à lire
	let temps = 0;
	let courante = 0;
	let depuis = 0; // temps écoulé sur la forme courante
	let debut = -1; // temps de la première image
	let placer = true; // la prochaine image place les particules sans ressort
	let vivant = true;
	const pointeur = { x: -9999, y: -9999, vx: 0, vy: 0, force: 0, actif: false };
	const ondes: { x: number; y: number; age: number }[] = [];
	const calmes = new Float32Array(MAX_CALMES * 4);
	const calmesMin = new Float32Array(MAX_CALMES).fill(1);
	const couleurs = new Float32Array(12);

	const charger = async (k: number) => {
		const nuage = await demander(FORMES[k], n);
		if (!vivant || gl.isContextLost()) return;
		formes[k] = tampon(nuage, gl.STATIC_DRAW);
	};
	// Une seule forme si les animations sont réduites, sinon les autres suivent.
	const pret = charger(courante);
	if (!reduit) pret.then(() => charger((courante + 1) % 3)).then(() => charger((courante + 2) % 3));

	function simuler(dt: number, fige: boolean) {
		const suivante = (courante + 1) % FORMES.length;
		const passage = Math.min(1, Math.max(0, (depuis - PAUSE) / PASSAGE));
		const autre = formes[suivante] ? suivante : courante;
		gl.useProgram(sim.p);
		gl.uniform2f(sim.u('u_taille'), w, h);
		gl.uniform1f(sim.u('u_t'), temps);
		gl.uniform1f(sim.u('u_dt'), dt);
		gl.uniform1f(sim.u('u_passage'), passage);
		gl.uniform1i(sim.u('u_fige'), fige ? 1 : 0);
		gl.uniform2i(sim.u('u_formes'), courante, autre);
		gl.uniform3fv(sim.u('u_placeA'), composer(FORMES[courante], w, h, etroit));
		gl.uniform3fv(sim.u('u_placeB'), composer(FORMES[autre], w, h, etroit));
		gl.uniform4f(sim.u('u_pointeur'), pointeur.x, pointeur.y, pointeur.vx, pointeur.vy);
		gl.uniform1f(sim.u('u_force'), pointeur.force);
		const o = new Float32Array(MAX_ONDES * 4);
		ondes.forEach((onde, i) => o.set([onde.x, onde.y, 200 * onde.age, 3000 * (1 - onde.age / 3.4) ** 2], i * 4));
		gl.uniform4fv(sim.u('u_ondes'), o);

		gl.bindVertexArray(vaoSim);
		[formes[courante], formes[autre], alea, etats[lu]].forEach((b, i) => {
			gl.bindBuffer(gl.ARRAY_BUFFER, b);
			gl.enableVertexAttribArray(i);
			gl.vertexAttribPointer(i, 4, gl.FLOAT, false, i === 3 ? 24 : 0, 0);
		});
		gl.bindBuffer(gl.ARRAY_BUFFER, null);
		gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, retour);
		gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, etats[1 - lu]);
		gl.enable(gl.RASTERIZER_DISCARD);
		gl.beginTransformFeedback(gl.POINTS);
		gl.drawArrays(gl.POINTS, 0, n);
		gl.endTransformFeedback();
		gl.disable(gl.RASTERIZER_DISCARD);
		gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
		gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
		lu = 1 - lu;
	}

	return {
		pret,

		taille(largeur: number, hauteur: number, densite: number, estEtroit: boolean, zones: (Rect & { min: number })[]) {
			// Un redimensionnement replace les particules, sans les faire voler.
			if (Math.abs(largeur - w) > 1 || Math.abs(hauteur - h) > 1) placer = true;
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

		couleurs(palette: Couleurs) {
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
			if (!formes[courante] || gl.isContextLost()) return;
			if (debut < 0) debut = temps;
			temps += dt;
			if (!reduit) {
				// La forme suivante attend que son nuage soit prêt.
				const suivante = (courante + 1) % FORMES.length;
				if (depuis < PAUSE || formes[suivante]) depuis += dt;
				if (depuis >= PAUSE + PASSAGE) {
					courante = suivante;
					depuis = 0;
				}
			}
			const cible = pointeur.actif ? 0.55 + 0.45 * Math.min(1, Math.hypot(pointeur.vx, pointeur.vy) / 400) : 0;
			pointeur.force += (cible - pointeur.force) * Math.min(1, dt * 8);
			const frein = Math.exp(-dt * 7);
			pointeur.vx *= frein;
			pointeur.vy *= frein;
			for (const onde of ondes) onde.age += dt;
			while (ondes.length && ondes[0].age > 3.4) ondes.shift();

			if (reduit || placer) {
				simuler(0, true);
				placer = false;
			} else {
				// Pas de temps borné, pour que les ressorts restent stables.
				const pas = Math.max(1, Math.ceil(dt / 0.018));
				for (let i = 0; i < pas; i++) simuler(dt / pas, false);
			}

			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.enable(gl.BLEND);
			gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			gl.useProgram(rendu.p);
			gl.uniform2f(rendu.u('u_taille'), w, h);
			gl.uniform1f(rendu.u('u_echelle'), dpr * (etroit ? 0.82 : Math.min(1.35, Math.max(0.9, h / 900))));
			gl.uniform1f(rendu.u('u_opacite'), reduit ? 1 : Math.min(1, (temps - debut) / 1.4));
			gl.uniform3fv(rendu.u('u_couleurs'), couleurs);
			gl.uniform4fv(rendu.u('u_calmes'), calmes);
			gl.uniform1fv(rendu.u('u_calmeMin'), calmesMin);
			gl.bindVertexArray(vaoRendu[lu]);
			gl.drawArrays(gl.POINTS, 0, n);
			gl.bindVertexArray(null);
		},

		arreter() {
			vivant = false;
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		},
	};
}
