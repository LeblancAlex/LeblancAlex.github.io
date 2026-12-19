# leblancalex.github.io

Site personnel d'Alexandre Leblanc, fait avec [Astro](https://astro.build) : <https://leblancalex.github.io>

```sh
npm install
npm run dev     # localhost:4321
npm run build   # dans dist/
```

Un `git push` sur `main` publie le site.

## Où modifier quoi

| Contenu | Fichier |
| --- | --- |
| Nom, bio, liens, menu | `src/config.ts` |
| Blogue | `src/content/blog/` |
| Projets | `src/content/projets/` |
| Ressources | `src/content/ressources/<section>/`, catégories dans `src/data/ressources.ts` |
| Logos | `src/assets/logos/`, même nom que la fiche |
| Thèmes | `src/data/themes.ts`, `src/styles/global.css` |

Pour ajouter une ressource, copier une fiche existante.
