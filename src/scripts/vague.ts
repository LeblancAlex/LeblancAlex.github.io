// Vague du héros : elle se lève, se courbe et grandit sans cesse, sans jamais déferler.
//
// Le contour est décrit par deux courbes, le dos et le creux, qui se rejoignent à la pointe
// de la crête. Chaque étape donne huit points par courbe, de la base à la pointe. Entre les
// étapes, tout suit une interpolation d'Hermite.

type Points = number[][];
type Etape = {
	t: number; // âge de la vague, en secondes
	x: number; // avancée de la vague
	crete: number; // 0 : houle lisse, 1 : crête chargée d'écume
	dos: Points;
	creux: Points;
};

const ETAPES: Etape[] = [
	{
		// Houle
		t: 0, x: -1.05, crete: 0,
		dos: [[-1.9, -0.46], [-1.55, -0.4], [-1.25, -0.32], [-1.02, -0.25], [-0.82, -0.22], [-0.64, -0.225], [-0.48, -0.255], [-0.34, -0.3]],
		creux: [[1.5, -0.4], [0.5, -0.42], [0.2, -0.42], [0.02, -0.41], [-0.1, -0.39], [-0.2, -0.365], [-0.28, -0.335], [-0.335, -0.305]],
	},
	{
		// La face se redresse
		t: 2.2, x: -0.6, crete: 0.25,
		dos: [[-1.9, -0.46], [-1.52, -0.36], [-1.22, -0.17], [-1, 0.01], [-0.82, 0.1], [-0.66, 0.11], [-0.54, 0.06], [-0.46, -0.02]],
		creux: [[1.5, -0.4], [0.4, -0.42], [0, -0.415], [-0.22, -0.37], [-0.34, -0.28], [-0.41, -0.18], [-0.44, -0.1], [-0.455, -0.03]],
	},
	{
		// La crête se penche
		t: 3.8, x: -0.28, crete: 0.8,
		dos: [[-1.9, -0.46], [-1.5, -0.32], [-1.2, -0.03], [-0.95, 0.25], [-0.73, 0.4], [-0.54, 0.42], [-0.41, 0.34], [-0.34, 0.23]],
		creux: [[1.5, -0.4], [0.3, -0.42], [-0.3, -0.385], [-0.58, -0.22], [-0.65, -0.02], [-0.58, 0.14], [-0.46, 0.22], [-0.355, 0.225]],
	},
	{
		// Pleine volute
		t: 5, x: -0.05, crete: 1,
		dos: [[-1.9, -0.46], [-1.48, -0.28], [-1.17, 0.07], [-0.9, 0.39], [-0.64, 0.54], [-0.39, 0.5], [-0.23, 0.36], [-0.17, 0.2]],
		creux: [[1.5, -0.4], [0.25, -0.42], [-0.48, -0.36], [-0.78, -0.1], [-0.76, 0.15], [-0.58, 0.3], [-0.37, 0.29], [-0.21, 0.19]],
	},
	{
		// Même volute, plus haute et plus large
		t: 6.5, x: 0.02, crete: 1,
		dos: [[-2, -0.46], [-1.55, -0.26], [-1.22, 0.13], [-0.92, 0.49], [-0.64, 0.655], [-0.37, 0.61], [-0.2, 0.45], [-0.13, 0.27]],
		creux: [[1.5, -0.4], [0.32, -0.42], [-0.47, -0.35], [-0.8, -0.06], [-0.77, 0.22], [-0.58, 0.39], [-0.35, 0.38], [-0.18, 0.26]],
	},
];

const dos = new Float32Array(16);
const creux = new Float32Array(16);

/** Contour de la vague, `temps` secondes après le début de son apparition. */
export function etatVague(temps: number) {
	// Croissance continue pendant tout le passage à l'écran (une vingtaine de secondes).
	const age = Math.min(6.5, 1.4 + 6.08 * (1 - Math.exp(-temps / 11)));

	const dernier = ETAPES.length - 1;
	let i = 0;
	while (i < dernier - 1 && ETAPES[i + 1].t <= age) i++;
	const [a, b, c, d] = [ETAPES[Math.max(0, i - 1)], ETAPES[i], ETAPES[i + 1], ETAPES[Math.min(dernier, i + 2)]];
	const pas = c.t - b.t;
	const q = (age - b.t) / pas;
	const q2 = q * q;
	const q3 = q2 * q;
	const lire = (f: (e: Etape) => number) => {
		const mb = ((f(c) - f(a)) / (c.t - a.t)) * pas;
		const mc = ((f(d) - f(b)) / (d.t - b.t)) * pas;
		return (2 * q3 - 3 * q2 + 1) * f(b) + (q3 - 2 * q2 + q) * mb + (3 * q2 - 2 * q3) * f(c) + (q3 - q2) * mc;
	};
	const x = lire((e) => e.x);
	for (let k = 0; k < 8; k++) {
		dos[2 * k] = x + lire((e) => e.dos[k][0]);
		dos[2 * k + 1] = lire((e) => e.dos[k][1]);
		creux[2 * k] = x + lire((e) => e.creux[k][0]);
		creux[2 * k + 1] = lire((e) => e.creux[k][1]);
	}
	return { dos, creux, crete: Math.min(1, Math.max(0, lire((e) => e.crete))) };
}
