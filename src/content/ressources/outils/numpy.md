---
nom: "NumPy"
categorie: calcul
description: "Bibliothèque Python pour calculer rapidement sur des vecteurs et des matrices; la base de presque tout le calcul scientifique en Python."
url: "https://numpy.org"
ordre: 2
infos:
  "Prix": "Gratuit"
  "Licence": "BSD"
  "Langage": "Python"
---

## À quoi ça sert

NumPy ajoute à Python des tableaux de nombres (vecteurs, matrices) et les opérations mathématiques qui vont avec. Les calculs se font en code compilé, donc beaucoup plus vite qu'avec des boucles Python.

SciPy, Matplotlib, pandas et la plupart des bibliothèques scientifiques en Python sont construites sur NumPy.

## Pour commencer

1. Installez-le avec `pip install numpy`.
2. Créez un tableau : `import numpy as np`, puis `x = np.linspace(0, 10, 100)`.
3. Calculez sur tout le tableau d'un coup : `y = np.sin(x) * np.exp(-x / 5)`.

## Bon à savoir

- Évitez les boucles `for` sur les éléments d'un tableau. Une opération sur le tableau entier est plus rapide et plus courte.
