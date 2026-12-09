---
nom: "Julia"
categorie: langages
description: "Langage conçu pour le calcul scientifique, aussi simple à écrire que Python mais beaucoup plus rapide; utile pour les simulations numériques lourdes."
url: "https://julialang.org"
ordre: 2
infos:
  "Prix": "Gratuit"
  "Licence": "MIT"
  "Créé en": "2012"
---

## À quoi ça sert

Julia a été conçu pour le calcul scientifique. Le code ressemble à du Python ou du MATLAB, mais il est compilé à la volée et s'exécute à une vitesse proche du C. On l'utilise pour les simulations, les équations différentielles et l'optimisation.

Le paquet DifferentialEquations.jl résout la plupart des types d'équations différentielles.

## Pour commencer

1. Installer Julia avec juliaup (instructions sur julialang.org).
2. Installer l'extension Julia dans VS Code.
3. Dans le REPL, taper `]` pour ouvrir le gestionnaire de paquets, puis `add Plots`.
4. Avec Pluto.jl, on écrit des cahiers interactifs qui se recalculent quand on change une valeur.

## Bon à savoir

- La première exécution d'un programme est plus lente, le temps que Julia compile le code. Les suivantes sont rapides.
- Les tableaux commencent à l'indice 1, comme en MATLAB.
