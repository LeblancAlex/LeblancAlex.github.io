import type { APIRoute } from 'astro';

// Icône du site : « A.L. » en pixels, dans le style du nom de la page d'accueil. Chaque pixel
// est fait de quatre grains, dans les couleurs du thème par défaut (Helios).
const FOND = '#070503';
const TONS = ['#e08a1c', '#ffb938', '#ffcb68', '#ffde9b', '#fff3cf'];
const DESSIN = [
	'.###....#.....',
	'#...#...#.....',
	'#...#...#.....',
	'#...#...#.....',
	'#####...#.....',
	'#...#...#.....',
	'#...#...#.....',
	'#...#...#.....',
	'#...#...#.....',
	'#...#.#.####.#',
];
const GRILLE = 16;

function icone() {
	const lignes = DESSIN.map((l) => l.split(''));
	const x0 = Math.floor((GRILLE - lignes[0].length) / 2);
	const y0 = Math.floor((GRILLE - lignes.length) / 2);
	const traces = TONS.map(() => '');
	let graine = 11;
	const hasard = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
	lignes.forEach((ligne, j) =>
		ligne.forEach((c, i) => {
			if (c !== '#') return;
			for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
				const x = 2 * (x0 + i) + dx;
				const y = 2 * (y0 + j) + dy;
				// Même lueur ondulante que le nom, avec un léger grain.
				const lueur = 0.5 + 0.5 * Math.sin(x * 0.24 - y * 0.11 - 0.4);
				const ton = Math.round(0.6 + 3 * lueur + 1.3 * (hasard() - 0.5));
				traces[Math.min(TONS.length - 1, Math.max(0, ton))] += `M${x} ${y}h1v1h-1z`;
			}
		}),
	);
	const cote = 2 * GRILLE;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cote} ${cote}" width="${cote}" height="${cote}" shape-rendering="crispEdges"><title>A.L.</title><path fill="${FOND}" d="M0 0h${cote}v${cote}H0z"/>${traces.map((d, i) => `<path fill="${TONS[i]}" d="${d}"/>`).join('')}</svg>`;
}

export const GET: APIRoute = () => new Response(icone(), { headers: { 'Content-Type': 'image/svg+xml' } });
