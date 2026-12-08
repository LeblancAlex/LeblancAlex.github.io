---
nom: "Node.js"
categorie: web
description: "Exécute du JavaScript hors du navigateur; nécessaire pour installer et lancer un projet React ou Svelte."
url: "https://nodejs.org"
ordre: 5
infos:
  "Prix": "Gratuit"
  "Licence": "MIT"
  "Créé en": "2009"
---

## À quoi ça sert

Node.js exécute du JavaScript sur l'ordinateur, hors du navigateur. On s'en sert surtout pour les outils de développement web : installer des paquets avec npm, lancer un serveur de développement, construire le site final.

On peut aussi écrire des serveurs et des scripts avec Node.js. Le logiciel MagicMirror² du miroir intelligent fonctionne avec Node.js.

## Pour commencer

1. Installez la version LTS depuis nodejs.org.
2. Vérifiez l'installation avec `node --version` et `npm --version`.
3. Dans un dossier de projet, `npm install` installe les paquets listés dans `package.json`.

## Bon à savoir

- Les versions LTS (support à long terme) sont les plus stables.
- Le dossier `node_modules` peut être très gros. Il ne faut pas le mettre dans Git.
