---
title: Comment ce site est construit
description: Astro, GitHub Pages et du Markdown. Voici comment ajouter un billet ou une ressource.
date: 2026-12-07
tags: [Astro, Web]
---

Ce site est fait avec [Astro](https://astro.build). Astro transforme des fichiers Markdown et des composants en pages HTML statiques. Le site n'a pas de serveur : GitHub Pages sert les fichiers directement.

## Le contenu

Les billets du blogue sont des fichiers Markdown dans `src/content/blog/`. Pour publier un billet, j'ajoute un fichier comme celui-ci :

```md
---
title: Mon nouveau billet
description: Une phrase qui résume le billet.
date: 2026-12-07
tags: [Physique]
---

Le texte du billet, en Markdown.
```

Les projets sont dans `src/content/projets/` et les ressources du guide sont dans `src/data/ressources.ts`.

## La mise en ligne

À chaque `git push` sur la branche `main`, une action GitHub construit le site avec `npm run build` et publie le dossier `dist/` sur GitHub Pages. La mise en ligne prend environ une minute.

## Les thèmes

Le site a quatre thèmes : Tokyo Night, Dolomites, Helios et un thème clair. Dolomites et Helios sont deux thèmes que j'ai faits pour Omarchy. La touche <kbd>T</kbd> passe d'un thème à l'autre.
