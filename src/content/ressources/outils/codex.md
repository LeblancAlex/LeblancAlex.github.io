---
nom: "Codex"
categorie: agents
description: "Agent de programmation d'OpenAI, dans le terminal ou en extension VS Code. On s'y connecte avec un compte ChatGPT."
url: "https://developers.openai.com/codex"
label: "developers.openai.com/codex"
ordre: 3
infos:
  "Éditeur": "OpenAI"
  "Prix": "Inclus dans les forfaits ChatGPT (limites selon le forfait) ou crédits API"
  "Fonctionne dans": "Terminal, VS Code et ses dérivés, ChatGPT"
---

## À quoi ça sert

Codex est l'agent de programmation d'OpenAI. Comme Claude Code ou Copilot en mode agent, on lui décrit une tâche; il lit le projet, modifie les fichiers et lance des commandes. On peut aussi lui confier une tâche qui s'exécute dans le nuage (Codex Cloud) et récupérer le résultat plus tard.

Il fonctionne dans le terminal, dans VS Code et ses dérivés (Cursor, Windsurf), et dans ChatGPT.

## Pour commencer

1. Installez l'extension Codex dans VS Code, ou l'outil en ligne de commande avec `npm install -g @openai/codex`.
2. Connectez-vous avec votre compte ChatGPT ou une clé d'API OpenAI.
3. Ouvrez le dossier du projet et décrivez la tâche. Demandez un plan avant toute modification.
4. Ajoutez à la racine du projet un fichier `AGENTS.md` avec les consignes à suivre : langage, conventions, commandes de test.

## Bon à savoir

- Les forfaits qui donnent accès à Codex et les limites d'utilisation changent souvent. Vérifiez la page des tarifs de ChatGPT.
- Dans le terminal, la commande `/status` affiche l'utilisation restante.
