---
nom: "Git"
categorie: environnement
description: "Garde l'historique de chaque modification du code; on l'utilise dès le début d'un projet pour pouvoir revenir en arrière en cas d'erreur."
url: "https://git-scm.com"
ordre: 2
infos:
  "Prix": "Gratuit"
  "Licence": "GPL v2"
  "Créé en": "2005, par Linus Torvalds"
---

## À quoi ça sert

Git enregistre l'état d'un projet à chaque « commit ». On peut revoir chaque modification, revenir à une version qui fonctionnait, ou essayer une idée dans une branche sans toucher au reste.

Si un agent d'IA casse quelque chose, on revient au dernier commit.

## Pour commencer

1. Installez Git (git-scm.com). Sur Mac et Linux, il est souvent déjà installé.
2. Indiquez votre nom et votre courriel : `git config --global user.name "Votre nom"` et `git config --global user.email "vous@exemple.com"`.
3. Dans le dossier du projet : `git init`, puis `git add .` et `git commit -m "Premier commit"`.
4. Dans VS Code, l'onglet Contrôle de code source fait la même chose avec des boutons.

## Bon à savoir

- Git et GitHub sont deux choses différentes. Git fonctionne sur votre ordinateur; GitHub héberge les dépôts en ligne.
- Faites un commit à chaque étape qui fonctionne, avec un message qui dit ce qui a changé.
