# leblancalex.github.io

Site personnel d'Alex Leblanc, fait avec [Astro](https://astro.build) et hébergé sur GitHub Pages : <https://leblancalex.github.io>

## Commandes

| Commande          | Action                                         |
| ----------------- | ---------------------------------------------- |
| `npm install`     | Installe les dépendances                       |
| `npm run dev`     | Lance le site en local sur `localhost:4321`    |
| `npm run build`   | Construit le site dans `dist/`                 |
| `npm run preview` | Affiche la version construite                  |
| `npm run check`   | Vérifie les types et les composants            |

Chaque `git push` sur `main` déclenche `.github/workflows/deploy.yml`, qui construit et publie le site.

## Où modifier quoi

| Contenu                         | Fichier                                   |
| ------------------------------- | ----------------------------------------- |
| Nom, bio, liens, menu           | `src/config.ts`                           |
| Billets de blogue (Markdown)    | `src/content/blog/*.md`                   |
| Projets (Markdown)              | `src/content/projets/*.md`                |
| Page Ressources (guide)         | `src/data/ressources.ts`                  |
| Thèmes (couleurs)               | `src/styles/global.css`, `src/data/themes.ts` |

Le texte source du guide est dans `Guide IA et projets.md`.

## Thèmes

Tokyo Night, Dolomites, Helios et Clair. La touche `T` passe d'un thème à l'autre (`Maj+T` pour reculer). Le premier thème de `src/data/themes.ts` est celui par défaut.
