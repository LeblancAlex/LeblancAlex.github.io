# leblancalex.github.io

Site personnel d'Alexandre Leblanc, fait avec [Astro](https://astro.build) et hébergé sur GitHub Pages : <https://leblancalex.github.io>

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
| Catégories de ressources        | `src/data/ressources.ts`                  |
| Ressources : une fiche par outil, site, livre, film ou série | `src/content/ressources/<section>/*.md` |
| Ressources : idées de projets   | `src/content/idees/*.md`                  |
| Logos des fiches                | `src/assets/logos/`                       |
| Thèmes (couleurs)               | `src/styles/global.css`, `src/data/themes.ts` |

Le texte source du guide est dans `Guide IA et projets.md`.

### Ajouter une ressource

1. Créez un fichier Markdown dans `src/content/ressources/outils/`, `sites/` ou `culture/`. Le nom du fichier donne l'adresse de la fiche : `outils/python.md` devient `/ressources/outils/python/`.
2. Remplissez l'en-tête (`nom`, `categorie`, `description`, `url`, `ordre`, et au besoin `infos`) en copiant une fiche existante. La catégorie doit exister dans `src/data/ressources.ts`.
3. Écrivez le texte de la fiche sous l'en-tête.
4. Déposez le logo dans `src/assets/logos/`, avec le même nom que la fiche (`python.svg`). Pour réutiliser un autre logo, ajoutez `logo: nom-du-fichier` dans l'en-tête. Sans logo, la carte affiche les initiales.

## Thèmes

Clair, Dolomites, Tokyo Night et Helios. La touche `T` passe d'un thème à l'autre (`Maj+T` pour reculer). Le premier thème de `src/data/themes.ts` est celui par défaut.
