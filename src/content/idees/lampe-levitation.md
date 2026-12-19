---
titre: "Lampe en lévitation magnétique"
resume: "Un objet qui flotte dans le vide, maintenu par un électroaimant."
domaines: ["Contrôle", "Électromagnétisme"]
difficulte: 2
materiel: "Électroaimant, capteur à effet Hall, transistor de puissance, microcontrôleur, aimant permanent. En option : une bobine d'induction pour alimenter une DEL sans fil."
defi: "Régler un régulateur PID rapide et stable."
ordre: 6
ressources:
  - outils/arduino
  - outils/python
  - outils/matplotlib
---

## Étapes suggérées

1. Mesurer le champ de l'aimant avec le capteur à effet Hall, à différentes distances.
2. Commander l'électroaimant avec le transistor de puissance, sans oublier la diode de roue libre qui protège le transistor.
3. Programmer un régulateur PID sur le microcontrôleur.
4. Enregistrer la position et la commande, puis les tracer pour régler les gains P, I et D.
5. En option, ajouter la DEL alimentée sans fil par induction.
