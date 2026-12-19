---
nom: "SciPy"
categorie: calcul
description: "Bibliothèque Python d'outils numériques prêts à l'emploi : intégration, équations différentielles, régression, traitement de signal."
url: "https://scipy.org"
ordre: 3
infos:
  "Prix": "Gratuit"
  "Licence": "BSD"
  "Langage": "Python"
---

## À quoi ça sert

SciPy regroupe des méthodes numériques prêtes à l'emploi : intégration (`scipy.integrate`), équations différentielles (`solve_ivp`), ajustement de courbes (`curve_fit`), optimisation, interpolation, statistiques et traitement de signal (filtres, transformée de Fourier).

En laboratoire, `curve_fit` sert souvent à ajuster un modèle aux mesures et à obtenir l'incertitude sur les paramètres.

## Pour commencer

1. L'installer avec `pip install scipy`.
2. Essayer `solve_ivp` sur un problème connu, comme un pendule ou une chute avec frottement.
3. Le guide de l'utilisateur sur scipy.org a un exemple pour chaque module.

## Bon à savoir

- Vérifier une méthode numérique sur un cas dont on connaît la réponse exacte avant de l'utiliser sur ses propres données.
