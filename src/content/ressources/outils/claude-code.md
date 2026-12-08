---
nom: "Claude Code"
categorie: agents
description: "Agent de programmation d'Anthropic, offert en extension VS Code, qui peut planifier et modifier tout un projet; il demande un abonnement Claude payant."
url: "https://code.claude.com/docs/en/overview"
label: "code.claude.com/docs"
ordre: 2
infos:
  "Éditeur": "Anthropic"
  "Prix": "Abonnement Claude payant ou crédits API"
  "Fonctionne dans": "Terminal, VS Code, JetBrains, application de bureau"
---

## À quoi ça sert

Claude Code est un agent de programmation d'Anthropic. On lui décrit une tâche en français; il lit le projet, propose un plan, modifie les fichiers et lance les commandes nécessaires (tests, installation de paquets, Git). Il demande la permission avant les actions sensibles.

Il s'utilise dans le terminal ou dans VS Code avec l'extension officielle.

## Pour commencer

1. Prenez un abonnement Claude (Pro ou plus) ou ouvrez un compte API chez Anthropic.
2. Installez l'extension Claude Code dans VS Code, ou l'outil en ligne de commande (instructions sur code.claude.com).
3. Ouvrez le dossier du projet et décrivez ce que vous voulez faire. En mode plan, il présente son plan et attend votre accord avant de modifier les fichiers.
4. Ajoutez à la racine du projet un fichier `CLAUDE.md` avec les consignes à suivre : langage, conventions, commandes de test.

## Bon à savoir

- Faites des commits souvent : il est alors facile d'annuler une modification.
- Relisez les modifications proposées. Vous devez pouvoir expliquer le code remis.
