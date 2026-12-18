# Red Tetris : synthèse du sujet (v5.2)

## Objectif du projet

Développer un Tetris multijoueur en réseau, entièrement en JavaScript, côté client comme côté serveur. Le projet est sponsorisé par Redpelicans.

## Objectifs pédagogiques

- Découvrir JavaScript et son écosystème Full Stack.
- Appliquer la **programmation fonctionnelle**. C'est obligatoire.
- Écrire une logique **asynchrone** côté client et côté serveur.
- Mettre en place des **patterns réactifs**, pour le jeu et pour l'interface.
- Écrire des **tests unitaires** de niveau industriel, adaptés à une chaîne de livraison continue.

## Consignes générales

- Tout le projet est en **JavaScript, dans sa dernière version**. **TypeScript est autorisé.**
- **Côté client :**
    - le mot-clé **`this` est interdit**. Seule exception : les sous-classes personnalisées de `Error` ;
    - la logique du jeu (plateau et pièces) doit être écrite en **fonctions pures** ;
    - vous pouvez utiliser une librairie fonctionnelle (lodash, ramda) ou aucune.
- **Côté serveur :** le code est **orienté objet, avec des prototypes**. Il faut au minimum les classes **`Player`**, **`Piece`** et **`Game`**.
- Le client utilise un **framework JS moderne**.
- **Interdits :**
    - les balises `<TABLE />` ; la mise en page se fait en **grid ou flexbox** ;
    - les librairies de manipulation du DOM, comme jQuery ;
    - **Canvas** ;
    - **SVG**.
- Vous n'avez pas besoin de manipuler le DOM directement.
- **Couverture de tests minimale : 70 %** des statements, des functions et des lines, et **50 %** des branches.

## Partie obligatoire : le jeu

- Le principe est celui du Tetris classique. Les pièces tombent et il faut les placer. Une ligne complète disparaît. La partie se termine quand une nouvelle pièce ne peut plus entrer sur le terrain.
- **Multijoueur :**
    - chaque joueur a son propre terrain ;
    - tous les joueurs reçoivent **la même suite de pièces** ;
    - quand un joueur efface **n lignes**, ses adversaires reçoivent **n − 1 lignes de pénalité indestructibles** en bas de leur terrain.
- Le terrain fait **10 colonnes sur 20 lignes**.
- Chaque joueur voit le **nom de ses adversaires** et le **« spectre »** de leur terrain, c'est-à-dire la hauteur du bloc le plus haut de chaque colonne. Le spectre est mis à jour **en temps réel**.
- Le jeu utilise les **formes et les règles de rotation originales** des tétriminos. Le sujet les montre dans une illustration.
- Il n'y a **pas de score** : le **dernier joueur en jeu gagne**.
- Le jeu propose un mode **solo** et un mode **multijoueur**.

## Déplacement des pièces

Les pièces tombent à **vitesse constante**. Quand une pièce touche la pile, elle ne se fige qu'**à la frame suivante** : le joueur peut donc encore l'ajuster au dernier moment.

| Touche | Action |
| --- | --- |
| ← / → | Déplacement horizontal |
| ↑ | Rotation |
| ↓ | Descente rapide (soft drop) |
| Espace | Chute immédiate (hard drop) |

## Architecture technique

- Le modèle est **client/serveur**. Le client tourne dans un navigateur moderne et le serveur sur **Node.js**.
- Les échanges passent par **HTTP** et par **socket.io**, qui gère les événements dans les deux sens.
- **Rôle du serveur :** gérer les parties et les joueurs, distribuer les pièces et mettre à jour les spectres.
- **Tous les joueurs d'une même partie reçoivent les mêmes pièces, aux mêmes positions et coordonnées**, même s'ils les reçoivent à des moments différents.
- **Aucune persistance** de données n'est demandée.
- Les composants fonctionnels sont conseillés, par exemple les React Hooks.
- Le client doit être une **SPA** (Single Page Application).

## Gestion des parties

- **URL pour rejoindre une partie :** `http://<serveur_ou_ip>:<port>/<room>/<player_name>`. `room` est le nom de la partie et `player_name` le nom du joueur.
- Utilisez un routeur adapté, comme `BrowserRouter` ou `MemoryRouter`.
- **Le premier joueur arrivé devient l'hôte.** C'est lui qui lance et relance la partie.
- **Si l'hôte quitte la partie**, un des joueurs restants prend sa place.
- **Une fois la partie lancée, personne ne peut la rejoindre** avant la manche suivante.
- La partie s'arrête quand **il ne reste qu'un joueur**. On peut jouer **seul**.
- Le serveur doit gérer **plusieurs parties en même temps**.

## Serveur

- Vous devez **définir clairement le partage des responsabilités** entre client et serveur, et **spécifier le protocole réseau**.
- Le serveur tourne en **boucle asynchrone** et traite les événements socket.io.
- Il sert aussi en HTTP **`index.html`**, **`bundle.js`** et les fichiers statiques.

## Client

- C'est une SPA. Le navigateur charge `index.html`, qui pointe vers `bundle.js`. Ce fichier contient toute l'application.
- **Aucun autre fichier HTML n'est échangé.** Tout le rendu et toute la logique se font côté client.
- Le client communique avec le serveur via **socket.io**.
- **Recommandations :**
    - **React ou Vue** pour la vue ;
    - **Redux** pour l'état de l'application ;
    - lodash ou ramda (facultatif) ;
    - **Immutable.js** ou les fonctionnalités ES (spread) pour l'immutabilité ;
    - **redux-thunk** ou **redux-promise** pour l'asynchrone, car Redux est synchrone par défaut.
- Évitez les librairies obsolètes et cherchez des alternatives modernes.

## Boilerplate fourni

- Le dépôt **`red_tetris_boilerplate`** et son README permettent de lancer le serveur, de construire les bundles et d'exécuter les tests et la couverture.
- Il contient une chaîne de tests et des exemples.

## Tests

- **Couverture minimale : 70 %** des statements, des functions et des lines, et **50 %** des branches.
- Les 4 métriques mesurées sont : Statements, Functions, Lines et Branches.
- **Sécurité :** aucun identifiant, clé API ou variable d'environnement ne doit se trouver dans le dépôt. Utilisez un fichier **`.env`** ajouté au `.gitignore`. **Un secret exposé fait échouer le projet.**

## Bonus

- Exemples d'ajouts :
    - un système de score ;
    - la sauvegarde des scores ;
    - de nouveaux modes de jeu (pièces invisibles, gravité plus forte…).
- Le sujet suggère d'explorer la **programmation réactive fonctionnelle (FRP)**, par exemple avec la librairie **flyd**, à la place de React.
- **Les bonus ne sont évalués que si toute la partie obligatoire est terminée et fonctionne.**

## Rendu et évaluation

- Le projet est rendu dans le **dépôt Git**, et **seul son contenu est évalué**. Vérifiez bien les noms de vos dossiers et fichiers.
- **Le jeu doit être entièrement fonctionnel.**
