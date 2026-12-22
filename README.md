# Pas loin !

Jeu de cartes web en français, sans dépendance ni serveur applicatif.

## Lancer le jeu

Ouvrir `index.html` dans un navigateur. Pour le mettre en ligne, publier les fichiers de ce dossier sur un hébergement de site statique (par exemple GitHub Pages, Netlify ou Cloudflare Pages). Aucun build ni compte utilisateur n’est requis par l’application.

## Contenu et commandes

- Sept thèmes : géographie, musique, sciences et nature, cinéma et séries, histoire, sport et Fun facts.
- 1 580 cartes générées depuis 158 faits chiffrés, avec dix formulations par fait. Fun facts en rassemble 500, sur 50 faits variés.
- Toucher ou cliquer la carte pour révéler la réponse et son complément explicatif.
- Faire glisser la carte horizontalement ou utiliser « Passer » pour continuer.
- Les favoris et les 120 derniers faits tirés sont conservés dans le navigateur (localStorage).
- « Réinitialiser les questions vues » efface uniquement l’historique de tirage.

Les faits et leurs réponses sont regroupés dans `questions.js`; le contenu peut être enrichi ou corrigé à cet endroit.
