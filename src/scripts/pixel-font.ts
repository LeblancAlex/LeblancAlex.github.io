// Police matricielle 5×7 pour dessiner un nom en pixels dans la grille du héros.

const GLYPHS: Record<string, string> = {
	A: '01110 10001 10001 11111 10001 10001 10001',
	B: '11110 10001 10001 11110 10001 10001 11110',
	C: '01110 10001 10000 10000 10000 10001 01110',
	D: '11110 10001 10001 10001 10001 10001 11110',
	E: '11111 10000 10000 11110 10000 10000 11111',
	F: '11111 10000 10000 11110 10000 10000 10000',
	G: '01110 10001 10000 10111 10001 10001 01111',
	H: '10001 10001 10001 11111 10001 10001 10001',
	I: '01110 00100 00100 00100 00100 00100 01110',
	J: '00111 00010 00010 00010 00010 10010 01100',
	K: '10001 10010 10100 11000 10100 10010 10001',
	L: '10000 10000 10000 10000 10000 10000 11111',
	M: '10001 11011 10101 10101 10001 10001 10001',
	N: '10001 11001 10101 10101 10011 10001 10001',
	O: '01110 10001 10001 10001 10001 10001 01110',
	P: '11110 10001 10001 11110 10000 10000 10000',
	Q: '01110 10001 10001 10001 10101 10010 01101',
	R: '11110 10001 10001 11110 10100 10010 10001',
	S: '01111 10000 10000 01110 00001 00001 11110',
	T: '11111 00100 00100 00100 00100 00100 00100',
	U: '10001 10001 10001 10001 10001 10001 01110',
	V: '10001 10001 10001 10001 10001 01010 00100',
	W: '10001 10001 10001 10101 10101 10101 01010',
	X: '10001 10001 01010 00100 01010 10001 10001',
	Y: '10001 10001 01010 00100 00100 00100 00100',
	Z: '11111 00001 00010 00100 01000 10000 11111',
	'-': '00000 00000 00000 11111 00000 00000 00000',
	'.': '00000 00000 00000 00000 00000 01100 01100',
	"'": '00100 00100 01000 00000 00000 00000 00000',
};

export const GLYPH_H = 7;
const GLYPH_W = 5;
const SPACE_W = 3;
const LINE_GAP = 3;

const clean = (text: string) =>
	text
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toUpperCase();

/** Largeur d'une ligne, en cellules. */
export function lineWidth(line: string) {
	const chars = [...clean(line)];
	return chars.reduce((w, ch, i) => w + (ch === ' ' ? SPACE_W : GLYPH_W) + (i < chars.length - 1 ? 1 : 0), 0);
}

/** Dimensions (colonnes, rangées) d'un bloc de lignes. */
export function blockSize(lines: string[]) {
	return {
		cols: Math.max(...lines.map(lineWidth)),
		rows: lines.length * GLYPH_H + (lines.length - 1) * LINE_GAP,
	};
}

/** Coordonnées des cellules allumées, centrées ligne par ligne. */
export function cells(lines: string[]) {
	const { cols } = blockSize(lines);
	const out: { c: number; r: number }[] = [];
	lines.forEach((line, li) => {
		const chars = [...clean(line)];
		let x = Math.floor((cols - lineWidth(line)) / 2);
		const y0 = li * (GLYPH_H + LINE_GAP);
		for (const ch of chars) {
			if (ch === ' ') {
				x += SPACE_W + 1;
				continue;
			}
			const rows = (GLYPHS[ch] ?? GLYPHS['.']).split(' ');
			rows.forEach((bits, r) => {
				[...bits].forEach((b, c) => {
					if (b === '1') out.push({ c: x + c, r: y0 + r });
				});
			});
			x += GLYPH_W + 1;
		}
	});
	return out;
}

/** Découpe un nom en lignes pour petit écran (un mot par ligne). */
export const narrowLines = (name: string) => name.trim().split(/\s+/);
