---
nom: "Matplotlib"
categorie: calcul
description: "Bibliothèque Python pour tracer des graphiques à partir de mesures ou de simulations."
url: "https://matplotlib.org"
ordre: 4
infos:
  "Prix": "Gratuit"
  "Licence": "Libre (basée sur la licence PSF)"
  "Langage": "Python"
---

## À quoi ça sert

Matplotlib trace des graphiques en Python : courbes, nuages de points, histogrammes, barres d'erreur, cartes de couleurs, graphiques 3D. On peut régler chaque détail et exporter en PNG, PDF ou SVG pour un rapport.

## Pour commencer

1. Installez-la avec `pip install matplotlib`.
2. Tracez une courbe : `import matplotlib.pyplot as plt`, puis `plt.plot(x, y)` et `plt.show()`.
3. Pour des mesures avec incertitudes, utilisez `plt.errorbar(x, y, yerr=dy, fmt="o")`.
4. La galerie de matplotlib.org montre des centaines d'exemples avec leur code.

## Bon à savoir

- Nommez toujours les axes avec la grandeur et l'unité, par exemple `plt.xlabel("Temps (s)")`.
