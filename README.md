# 💄 Glow & Style - Mini Blog

## Description
Mini blog de type magazine (beauté, mode et lifestyle). Les articles sont
chargés depuis un fichier JSON et affichés dynamiquement avec JavaScript
(titre, image, contenu, date).

## Fonctionnalités principales
- Chargement des articles avec `fetch()` depuis `articles.json`
- Affichage dynamique des articles avec le DOM
- Filtrage par catégorie
- Page de détail avec le texte complet de chaque article
- Design responsive (mobile, tablette, ordinateur)
- Animations CSS

## 🔗 Rendu final
https://cyrinemedallel-pixel.github.io/medallel_cyrine_mini-blog/

## Nouveautés explorées
- Utilisation de `fetch()` avec `async/await`
- Création et modification d'éléments avec le DOM
- Filtrage d'un tableau avec `filter()`
- Animations CSS et design responsive
- Publication d'un site avec GitHub Pages
- Utilisation de Git : commits, push, dépôt distant

## Difficultés rencontrées
- Live Server affichait « Application introuvable » (navigateur par défaut non défini)
- Erreur 404 sur `images/fashion.jpg` : l'image n'était pas trouvée
- Erreur JSON « Expected ',' » : une virgule manquante entre deux articles
- Le bouton « Lire la suite » n'affichait que le résumé de l'article
- Git non reconnu dans le terminal, puis dépôt relié à un mauvais lien

## Solutions apportées
- Ouverture manuelle de `http://127.0.0.1:5500` et réglage du navigateur par défaut
- Vérification des noms exacts des fichiers dans le dossier `images`
- Lecture du message d'erreur dans la console (F12) et ajout de la virgule
- Ajout du champ `contenuComplet` dans le JSON et modification de `afficherDetails()`
- Installation de Git, redémarrage de VS Code, puis correction avec `git remote set-url`