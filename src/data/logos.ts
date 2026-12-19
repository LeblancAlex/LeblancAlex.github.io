// Logos des fiches de ressources. Pour en ajouter un, déposez un fichier SVG ou PNG
// dans src/assets/logos, nommé comme la fiche (par exemple python.svg pour outils/python.md).
import type { ImageMetadata } from 'astro';

const fichiers = import.meta.glob<ImageMetadata>('../assets/logos/*.{svg,png}', {
	eager: true,
	import: 'default',
});

const logos = new Map(
	Object.entries(fichiers).map(([chemin, image]) => [chemin.split('/').pop()!.replace(/\.(svg|png)$/, ''), image]),
);

export const logoFor = (nom: string) => logos.get(nom);

// Couvertures de livres et affiches de films ou de séries (src/assets/couvertures),
// nommées comme la fiche : culture/dark.md utilise couvertures/dark.jpg.
const couvertures = import.meta.glob<ImageMetadata>('../assets/couvertures/*.{jpg,jpeg,png,webp}', {
	eager: true,
	import: 'default',
});

const affiches = new Map(
	Object.entries(couvertures).map(([chemin, image]) => [
		chemin.split('/').pop()!.replace(/\.(jpe?g|png|webp)$/, ''),
		image,
	]),
);

export const coverFor = (nom: string) => affiches.get(nom);
