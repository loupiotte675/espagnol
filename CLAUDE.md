# Ciudad Viva : règles du projet

À lire à chaque session. Même appli que English City, pour l'espagnol d'Espagne.

## Le projet
- Pour un vrai débutant francophone, sur téléphone Android, 15 à 30 minutes par jour. Priorités : lire et écrire, écouter, puis parler.
- 6 villes reliées par le train : Villasol (A1), Los Naranjos (A2), Puerto Azul (B1), Brillantes (B2), Ciudad Estudio (C1), Ciudad Cervantes (C2). Toutes écrites et ouvertes. État et suite : `SUITE.md`.
- Un quartier = une situation : 5 à 8 leçons de 5 minutes, puis une mission. Fin de ville : test de niveau, 70 % pour valider.
- **Tout est débloqué** : quartiers, leçons, missions et test se font dans l'ordre que je veux. Jamais de cadenas sur du contenu qui existe (seulement sur les villes pas encore faites). L'accueil propose la suite du dernier quartier visité.
- Mode flemme, défi de la semaine, chaîne qui pardonne 2 jours. Jamais de reproche, de pub, de vies ni de gemmes.

## Les personnages
- **Ne jamais mettre les 4 guides de English City ici** (ni prénom, ni photo, ni voix). Uniquement des avatars classiques, dessinés.
- Lucía (café, restaurant, #ff7a59), Mateo (gare, hôtel, #2d9cdb), Carmen (boutique, supermarché, #9b51e0), Hugo (le coach, rue, parc, #1fa37e). Figurants : Pablo, Ana, Javier, Marta, Diego, Elena. Voix des histoires : Leo (le roman), El Farero, Don Aurelio, le narrateur, l'écran.
- Tout est dans `contenu/guides.js` ; les dessins sont fabriqués par `avatars.js` (peau, cheveux, haut, coiffure, accessoires). Ils respirent, clignent des yeux et réagissent.

## Le contenu
- **Dans les données, le champ `en` est le texte espagnol**, `fr` la traduction (format gardé de l'appli d'anglais).
- Leçons compactes avec `contenu/outils-contenu.js`. Mots : `espagnol | français | phrase | traduction`, 14 à 20 par leçon, le mot tel quel dans sa phrase, aucun doublon entre leçons. Bonne réponse toujours en premier.
- Espagnol d'Espagne : tú et usted, vosotros, euros, vale. Notions expliquées simplement, comme à un enfant de 11 ans, en comparant avec le français.
- Réponses tapées : un accent oublié est accepté avec un rappel ; une lettre finale fausse (o/a, s) est une erreur. Barre de touches á é í ó ú ñ ¿ ¡ sous chaque champ.
- **Histoires** (tout ouvert, dans l'ordre que je veux) : le roman « El tren de medianoche » (24 chapitres, 4 par niveau, `contenu/roman-*.js`) et la série à écouter « Radio Faro » (8 épisodes, B1 à C2, `contenu/serie-*.js`). Tout est inventé pour l'appli. Chaque mot se touche : sa traduction vient de `contenu/lexique.js`.
- **Packs de mots** (Révision) : 239 packs, de 30 à 50 par niveau, 20 mots pile, aucun doublon (`contenu/packs-*.js`). Un nouveau pack s'ajoute à la fin de son niveau : la progression retient son numéro. De vrais mots nouveaux seulement, jamais « mot connu + adjectif » pour gonfler le compte.
- **Petits textes à écrire** : un par quartier de A2 à C2 (`r: redac(…)` dans la leçon), relus sans internet par `contenu/ecrit.js` (fautes de francophones) et `contenu/dico.js`. Mieux vaut rater une faute que d'en inventer une.
- **Mes séries** (`videos.js`) : une vidéo du téléphone avec ses sous-titres espagnols. Rien ne sort du téléphone.
- Tout doit rester faisable en mode silencieux.

## Les voix
- Kokoro, une voix par personnage (`KOKORO` dans `outils/voix.mjs`), prononciation espagnole pour toutes. Texte ajouté ou modifié : `node outils/voix.mjs A1` (ou A2, B1…), puis `construire.mjs`, qui refuse s'il manque un son.
- Les mots qu'on touche un par un dans les histoires ne sont pas enregistrés : la voix du téléphone les dit.
- Toujours passer par `prononcer`, `dire` ou `direSuite` (app.js). Nouvel endroit qui parle : l'ajouter dans `outils/voix-textes.mjs`.

## La technique
- PWA sans framework, GitHub Pages. Tout reste dans le téléphone (localStorage `espagnol`, copie dans IndexedDB).
- **Adresse partagée avec les autres applis** : ne toucher qu'aux caches et clés qui commencent par `espagnol`.
- Fabriqués, à ne pas modifier à la main : `contenu/sommaire.js`, `contenu/sommaire-histoires.js`, `contenu/lexique.js`, `contenu/dico-fr.js`, `contenu/voix-*.js`, `voix/`, la liste `FICHIERS` de `sw.js`.
- `node outils/construire.mjs --version` à chaque mise à jour (change la version du cache et contrôle le contenu). Un mot d'une histoire sans traduction : l'ajouter dans `outils/lexique-manuel.txt`.
- Ne jamais perdre la progression : `progression.js`, contrôlé par `outils/progression-test.mjs`.

## Façon de travailler
- Réponses courtes, en français. Pas de suppositions.
- Le design compte autant que le contenu : regarder chaque écran modifié en 412 × 915 et 360 × 640 avant de rendre la main.
