# L'IA comme partenaire de projet

Guide pour les étudiants en Sciences de la nature : outils, ressources et idées de projets concrets à réaliser avec un agent de programmation dans VS Code.

---

## 1. Outils

### Environnement de travail

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **VS Code** | Éditeur de code gratuit où l'on écrit, exécute et débogue ses programmes avec l'aide d'un agent d'IA; c'est le point de départ de tous les projets. | [code.visualstudio.com](https://code.visualstudio.com) |
| **Git** | Garde l'historique de chaque modification du code; on l'utilise dès le début d'un projet pour pouvoir revenir en arrière en cas d'erreur. | [git-scm.com](https://git-scm.com) |
| **GitHub** | Héberge les projets Git en ligne pour travailler en équipe et présenter ses réalisations dans un portfolio. | [github.com](https://github.com) |

### Agents d'IA

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **GitHub Copilot** | Agent d'IA intégré à VS Code qui écrit, explique et corrige du code; gratuit pour les étudiants vérifiés par GitHub Education (les conditions changent souvent). | [github.com/features/copilot](https://github.com/features/copilot) |
| **Claude Code** | Agent de programmation d'Anthropic, offert en extension VS Code, qui peut planifier et modifier tout un projet; il demande un abonnement Claude payant. | [code.claude.com/docs](https://code.claude.com/docs/en/overview) |

### Rédaction scientifique

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **Typst** | Langage moderne de mise en page, plus simple et plus rapide que LaTeX; idéal pour les rapports de labo et les notes avec beaucoup d'équations. | [typst.app](https://typst.app) |
| **LaTeX** | La norme pour les articles, mémoires et thèses scientifiques; Overleaf permet de l'utiliser en ligne, sans installation. | [latex-project.org](https://www.latex-project.org) |
| **Zotero** | Gestionnaire gratuit de références qui produit automatiquement les bibliographies pour Typst, LaTeX ou Word. | [zotero.org](https://www.zotero.org) |

### Langages de programmation

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **Python** | Langage polyvalent et facile à apprendre pour les calculs, l'analyse de données, les graphiques et la vision par ordinateur; le premier choix pour la plupart des projets. | [python.org](https://www.python.org) |
| **Julia** | Langage conçu pour le calcul scientifique, aussi simple à écrire que Python mais beaucoup plus rapide; idéal pour les simulations numériques lourdes. | [julialang.org](https://julialang.org) |
| **C++** | Langage très performant, utilisé en robotique, en jeux vidéo et sur les microcontrôleurs; c'est la base du code Arduino. | [isocpp.org](https://isocpp.org) |
| **Rust** | Langage rapide qui bloque plusieurs erreurs de mémoire dès la compilation; utile pour les programmes exigeants et les systèmes embarqués. | [rust-lang.org](https://www.rust-lang.org) |

### Développement web

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **HTML** | Langage qui structure le contenu d'une page web (titres, textes, images, liens); avec le CSS pour le style, c'est la base de tout site, comme un portfolio. | [MDN – HTML](https://developer.mozilla.org/fr/docs/Web/HTML) |
| **JavaScript** | Langage qui rend les pages web interactives (boutons, animations, graphiques, simulations); il s'exécute directement dans le navigateur. | [MDN – JavaScript](https://developer.mozilla.org/fr/docs/Web/JavaScript) |
| **React** | Bibliothèque JavaScript très répandue pour construire une interface à partir de composants réutilisables; utile pour les sites complexes et les applications web. | [react.dev](https://react.dev) |
| **Svelte** | Cadre web plus léger et plus simple à apprendre que React, qui produit des sites rapides; un bon choix pour un premier projet web interactif. | [svelte.dev](https://svelte.dev) |
| **Node.js** | Permet d'exécuter du JavaScript hors du navigateur; nécessaire pour installer et lancer un projet React ou Svelte. | [nodejs.org](https://nodejs.org) |
| **GitHub Pages** | Héberge gratuitement un site web à partir d'un dépôt GitHub; idéal pour mettre un portfolio en ligne. | [pages.github.com](https://pages.github.com) |

### Calcul scientifique et mathématiques

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **Jupyter** | Cahiers interactifs qui mêlent code, graphiques et texte; parfaits pour analyser des données de labo étape par étape. | [jupyter.org](https://jupyter.org) |
| **NumPy** | Bibliothèque Python pour calculer rapidement sur des vecteurs et des matrices; la base de presque tout le calcul scientifique en Python. | [numpy.org](https://numpy.org) |
| **SciPy** | Bibliothèque Python d'outils numériques prêts à l'emploi : intégration, équations différentielles, régression, traitement de signal. | [scipy.org](https://scipy.org) |
| **Matplotlib** | Bibliothèque Python pour tracer des graphiques de qualité à partir de mesures ou de simulations. | [matplotlib.org](https://matplotlib.org) |
| **Mathematica** | Logiciel de calcul symbolique et numérique pour résoudre des équations, dériver, intégrer et visualiser des fonctions; licence payante, vérifiez si le cégep en offre une. | [wolfram.com/mathematica](https://www.wolfram.com/mathematica) |
| **Wolfram Alpha** | Moteur de calcul en ligne pour vérifier rapidement une dérivée, une intégrale ou une conversion d'unités; la version de base est gratuite. | [wolframalpha.com](https://www.wolframalpha.com) |
| **GeoGebra** | Logiciel gratuit pour visualiser la géométrie, les fonctions et les vecteurs, en 2D comme en 3D. | [geogebra.org](https://www.geogebra.org) |
| **Desmos** | Calculatrice graphique en ligne pour tracer des fonctions et voir l'effet d'un paramètre avec des curseurs. | [desmos.com](https://www.desmos.com) |

### Électronique

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **Arduino** | Cartes à microcontrôleur simples pour lire des capteurs et commander des moteurs ou des DEL; le point de départ en électronique. | [arduino.cc](https://www.arduino.cc) |
| **Raspberry Pi** | Petit ordinateur sous Linux de la taille d'une carte de crédit; on le choisit quand le projet a besoin d'une caméra, d'un écran ou d'Internet, comme le miroir intelligent. | [raspberrypi.com](https://www.raspberrypi.com) |
| **ESP32** | Microcontrôleur peu coûteux avec Wi-Fi et Bluetooth intégrés; le choix naturel quand un projet doit communiquer avec un cellulaire ou Internet. | [espressif.com](https://www.espressif.com/en/products/socs/esp32) |
| **PlatformIO** | Extension VS Code pour programmer Arduino, ESP32 et d'autres microcontrôleurs, avec gestion automatique des bibliothèques. | [platformio.org](https://platformio.org) |
| **KiCad** | Logiciel libre pour dessiner des schémas électroniques et concevoir ses propres circuits imprimés. | [kicad.org](https://www.kicad.org) |

### Conception 3D

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **Tinkercad** | Outil gratuit dans le navigateur pour la modélisation 3D simple et la simulation de circuits Arduino; idéal pour débuter. | [tinkercad.com](https://www.tinkercad.com) |
| **Onshape** | Logiciel de CAO professionnel qui fonctionne dans le navigateur, gratuit avec un compte éducation; pour concevoir des pièces mécaniques précises. | [onshape.com](https://www.onshape.com) |
| **FreeCAD** | Logiciel de CAO libre et gratuit, installé sur l'ordinateur, pour la conception paramétrique de pièces. | [freecad.org](https://www.freecad.org) |
| **Blender** | Logiciel libre et gratuit de modélisation, d'animation et de rendu 3D; pour les formes organiques, les animations et les rendus réalistes d'un projet. | [blender.org](https://www.blender.org) |

### Image et vidéo

| Outil | À quoi ça sert | Lien |
|---|---|---|
| **Affinity** | Application gratuite de Canva qui réunit retouche photo, dessin vectoriel et mise en page, comme Photoshop, Illustrator et InDesign; il faut un compte Canva gratuit. | [Affinity par Canva](https://canva.com/newsroom/news/all-new-affinity) |
| **DaVinci Resolve** | Logiciel de montage vidéo professionnel, gratuit dans sa version de base; pour monter la vidéo de présentation d'un projet ou d'un portfolio. | [blackmagicdesign.com](https://www.blackmagicdesign.com/products/davinciresolve) |

---

## 2. Sites et ressources

### Tutoriels et inspiration

- **Random Nerd Tutorials** (randomnerdtutorials.com) : tutoriels ESP32 et Raspberry Pi très complets.
- **Adafruit Learn** (learn.adafruit.com) et **SparkFun Learn** (learn.sparkfun.com) : un guide pour presque chaque capteur.
- **Instructables** et **Hackaday.io** : des milliers de projets documentés.
- **MIT Maker Portfolio** (mitadmissions.org) : des exemples de projets d'étudiants, très inspirants.
- Documentation officielle : **docs.arduino.cc** et **raspberrypi.com/documentation**.

### Apprendre et s'exercer

- **freeCodeCamp** ([freecodecamp.org](https://www.freecodecamp.org)) : cours gratuits et interactifs de développement web, de HTML jusqu'à React.
- **Exercism** ([exercism.org](https://exercism.org)) : exercices de programmation guidés en Python, Rust, Julia, C++ et bien d'autres langages.
- **Project Euler** ([projecteuler.net](https://projecteuler.net)) : problèmes de maths de plus en plus difficiles, à résoudre en programmant.
- **3Blue1Brown** ([3blue1brown.com](https://www.3blue1brown.com)) : vidéos de maths très visuelles sur l'algèbre linéaire, le calcul, les réseaux de neurones et plus.
- **MIT OpenCourseWare** ([ocw.mit.edu](https://ocw.mit.edu)) : notes, vidéos et devoirs de vrais cours universitaires du MIT, gratuitement.

#### Chaînes YouTube

| Chaîne | Sujets |
| --- | --- |
| [Fireship](https://www.youtube.com/@Fireship) | Des capsules sur les langages et les outils du web, dont la série « 100 Seconds ». |
| [Veritasium](https://www.youtube.com/@veritasium) | Des expériences en physique et en ingénierie qui mettent nos intuitions à l’épreuve. |
| [Channel 5 with Andrew Callaghan](https://www.youtube.com/@Channel5YouTube) | Andrew Callaghan couvre la politique et la culture populaire en allant à la rencontre des personnes concernées. |
| [Coffeezilla](https://www.youtube.com/@Coffeezilla) | Des enquêtes sur les fraudes en ligne, les cryptomonnaies et les promesses de placement. |
| [Kurzgesagt – In a Nutshell](https://www.youtube.com/@kurzgesagt) | Des animations sur l’espace, la biologie et les grandes échelles de temps et de distance. |
| [Huberman Lab](https://www.youtube.com/@hubermanlab) | Le balado d’Andrew Huberman sur le cerveau, le sommeil et la physiologie humaine. |
| [Steve Mould](https://www.youtube.com/@SteveMould) | Steve Mould construit et filme des montages pour comprendre des phénomènes physiques surprenants. |
| [Abide By Reason](https://www.youtube.com/@AbideByReason) | Dan Kosakowski retrace l’origine d’idées de maths et de physique, des séries de Fourier à l’entropie. |
| [minutephysics](https://www.youtube.com/@minutephysics) | De courtes explications de physique en dessins, de la lumière à la relativité. |
| [Welch Labs](https://www.youtube.com/@WelchLabs) | Des séries sur les nombres complexes et les réseaux de neurones, avec des explications visuelles. |
| [ARTE](https://www.youtube.com/@arte) | Des documentaires et reportages en français sur l’histoire, les sciences, les arts et la géopolitique. |
| [Ally Boothroyd \| Sarovara Yoga](https://www.youtube.com/@SarovaraYoga) | Des séances de yoga nidra et de méditation guidée en anglais, de durées variées. |
| [Tom Scott](https://www.youtube.com/@TomScottGo) | Des visites de lieux singuliers et des explications sur l’informatique et le fonctionnement des infrastructures. |
| [Vsauce](https://www.youtube.com/@Vsauce) | Michael Stevens part de questions du quotidien pour explorer la perception, les mathématiques et la philosophie. |
| [The School of Life](https://www.youtube.com/@theschooloflifetv) | Des essais sur les émotions, les relations et la place de la philosophie dans la vie quotidienne. |
| [Richard Behiel](https://www.youtube.com/@RichBehiel) | Des explications détaillées de la relativité, de la mécanique quantique et de l’électromagnétisme. |
| [braintruffle](https://www.youtube.com/@BrainTruffle) | Des simulations pour explorer le chaos, la dynamique des foules et le mouvement des pendules. |
| [Astrum](https://www.youtube.com/@astrumspace) | Des vidéos sur les planètes, leurs lunes et les découvertes des sondes spatiales. |
| [PBS Space Time](https://www.youtube.com/@pbsspacetime) | Matt O’Dowd explique l’astrophysique, la relativité et la physique quantique à l’aide de schémas. |
| [Quanta Magazine](https://www.youtube.com/@QuantaScienceChannel) | Les vidéos de la rédaction de Quanta Magazine sur la recherche en mathématiques, en physique et en biologie. |
| [exurb1a](https://www.youtube.com/@exurb1a) | Des récits de science-fiction où l’humour côtoie les questions de philosophie. |

### Modèles 3D

- **Printables** et **Thingiverse** : des pièces prêtes à imprimer, à modifier au besoin.

### Ressources liées aux projets

- **MagicMirror²** (magicmirror.builders) : le logiciel libre du miroir intelligent.
- **Stockfish** (stockfishchess.org) : le moteur d'échecs libre pour l'échiquier robotisé.
- **Afficheur à palettes de Scott Bezek** (github.com/scottbez1/splitflap) : un projet libre très bien documenté.
- **Wokwi** (wokwi.com) : la version web du simulateur, idéale pour tester un montage.
- **GitHub Education** (education.github.com) : l'accès étudiant à Copilot et à d'autres outils.

### Fournisseurs

- **RobotShop** (Mirabel, Québec) : robotique, capteurs, moteurs.
- **Digi-Key** et **Mouser** : composants électroniques.
- **Adafruit** et **SparkFun** : modules faciles à utiliser et bien documentés.

---

## 3. Projets

Chaque projet combine du code écrit avec l'agent, de l'électronique et de la fabrication.

### Vue d'ensemble

| # | Projet | Domaines | Difficulté |
|---|---|---|---|
| 1 | Horloge à tubes Nixie | Électronique, haute tension | Élevée |
| 2 | Auto téléguidée solaire | Énergie, mécanique, embarqué | Moyenne |
| 3 | Miroir intelligent | Logiciel, menuiserie | Facile à moyenne |
| 4 | Table à sable cinétique | Mécanique, maths, moteurs | Moyenne à élevée |
| 5 | Afficheur à palettes | Mécanique de précision | Élevée |
| 6 | Lampe en lévitation magnétique | Contrôle, électromagnétisme | Moyenne |
| 7 | Échiquier robotisé | Robotique, IA de jeu | Élevée |
| 8 | Afficheur à ferrofluide | Électromagnétisme, audio | Moyenne à élevée |
| 9 | Afficheur à persistance rétinienne | Électronique, mécanique | Moyenne |
| 10 | Glissière de caméra motorisée | Mécanique, contrôle du mouvement | Moyenne |
| 11 | Yeux animatroniques | Mécanique, vision par ordinateur | Moyenne |

### 1. Horloge à tubes Nixie

Des tubes néon des années 1960 affichent l'heure en orange.

- **Matériel principal :** tubes Nixie, module d'alimentation survolteur (environ 170 V), circuit de pilotage des tubes, ESP32 qui prend l'heure par Wi-Fi, boîtier imprimé en 3D ou en bois.
- **Défi :** concevoir le circuit de pilotage et un boîtier soigné.
- **Sécurité :** 170 V peut blesser. Utilisez un module d'alimentation tout fait et faites vérifier le montage avant la mise sous tension.

### 2. Petite auto téléguidée solaire

Une auto commandée au cellulaire, qui roule à l'énergie du soleil.

- **Matériel principal :** panneau solaire, supercondensateur ou petite pile avec circuit de charge protégé, deux moteurs, pilote de moteur, ESP32 (Bluetooth), châssis imprimé en 3D.
- **Défi :** le bilan d'énergie. Mesurer la courbe du panneau, choisir le stockage, calculer l'autonomie et le temps de recharge.
- **Idée de compétition :** la plus grande distance parcourue avec une seule recharge. En hiver, les tests peuvent se faire sous une lampe puissante.

### 3. Miroir intelligent

Un miroir qui affiche la météo, l'horaire d'autobus et l'agenda.

- **Matériel principal :** écran recyclé, miroir sans tain (verre ou acrylique), Raspberry Pi, cadre en bois, détecteur de présence.
- **Logiciel :** MagicMirror², avec des modules à programmer soi-même.
- **Défi :** le cadre, la ventilation de l'écran et la consommation électrique (l'écran s'allume seulement quand quelqu'un passe).

### 4. Table à sable cinétique

Une bille d'acier, guidée par un aimant sous le sable, trace des motifs.

- **Matériel principal :** bille d'acier, aimant puissant, deux moteurs pas-à-pas, mécanisme cartésien (X et Y) ou polaire (bras rotatif et chariot), sable fin, éclairage DEL.
- **Défi :** générer des motifs par code (spirales, rosaces, courbes de Lissajous), les convertir en coordonnées polaires et réduire le bruit des moteurs.

### 5. Afficheur à palettes (split-flap)

Comme les anciens tableaux de départs des gares : des palettes qui claquent pour afficher des mots.

- **Matériel principal :** un moteur pas-à-pas par module, capteurs à effet Hall, palettes imprimées ou découpées, ESP32.
- **Défi :** la précision mécanique et la synchronisation de plusieurs modules. Commencez par un seul module.

### 6. Lampe en lévitation magnétique

Un objet qui flotte dans le vide, maintenu par un électroaimant.

- **Matériel principal :** électroaimant, capteur à effet Hall, transistor de puissance, microcontrôleur, aimant permanent. En option : une bobine d'induction pour alimenter une DEL sans fil.
- **Défi :** régler un régulateur PID rapide et stable.

### 7. Échiquier robotisé

Les pièces se déplacent toutes seules pour jouer contre l'ordinateur ou contre quelqu'un à distance.

- **Matériel principal :** chariot à deux axes sous la planche (courroies, moteurs pas-à-pas), électroaimant, pièces aimantées, capteurs de pièces, Raspberry Pi avec Stockfish.
- **Défi :** faire passer une pièce entre les autres sans les accrocher, et détecter les coups joués par l'humain.

### 8. Afficheur à ferrofluide

Un liquide magnétique noir qui forme des pics au rythme de la musique.

- **Matériel principal :** ferrofluide, contenant en verre, grille d'électroaimants avec leurs pilotes, micro, microcontrôleur.
- **Défi :** analyser les fréquences de la musique en temps réel et empêcher le liquide de tacher la paroi.

### 9. Afficheur à persistance rétinienne

Une barre de DEL qui tourne très vite et fait apparaître une image ou l'heure dans le vide.

- **Matériel principal :** barre de DEL adressables, moteur, capteur à effet Hall, microcontrôleur rapide, alimentation de la partie tournante.
- **Défi :** synchroniser l'affichage à chaque tour et équilibrer la pièce.
- **Sécurité :** la pièce tourne vite. Prévoyez un couvercle transparent.

### 10. Glissière de caméra motorisée

Un rail motorisé pour des vidéos en accéléré qui bougent doucement.

- **Matériel principal :** profilé d'aluminium, courroie, moteur pas-à-pas et son pilote, microcontrôleur. En option : un deuxième moteur pour pivoter la caméra.
- **Défi :** programmer des profils de vitesse et d'accélération pour un mouvement fluide, sans vibration.

### 11. Yeux animatroniques

Des yeux mécaniques qui suivent les gens du regard.

- **Matériel principal :** servomoteurs (yeux et paupières), mécanisme imprimé en 3D, caméra, Raspberry Pi ou ordinateur avec détection de visages (OpenCV ou MediaPipe).
- **Défi :** un mécanisme compact et des mouvements naturels (clignements, petits mouvements rapides des yeux).
