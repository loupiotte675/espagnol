# La suite

Fait : les 6 villes, de A1 à C2 (39 quartiers, 195 leçons, 39 missions, 6 tests).
Et aussi : le roman (24 chapitres), la série à écouter (8 épisodes), 239 packs de mots, 31 petits textes à écrire, « Mes séries ».
Mots : 3 150 dans les leçons, 4 780 dans les packs, 109 dans les histoires, soit 8 039.

L'objectif de 8 000 mots est atteint. À enrichir ensuite : d'autres épisodes et chapitres, une 2e mission par quartier.

Contrôles à lancer avant de pousser :
- `node outils/construire.mjs --version` : contenu, sommaire, liste du service worker.
- `node outils/jouer.mjs A1` puis `node outils/jouer.mjs A1 --son` (une ville à la fois) : tout se joue jusqu'au bout, chaque phrase a sa voix.
- `node outils/jouer.mjs roman-A1 serie-B1 packs-A1` : les histoires et les packs.
- `node outils/videos-test.mjs video.webm sous-titres.srt` : « Mes séries » (une vidéo de 2 minutes ; les sous-titres attendus sont dans le test).
- `node outils/voix-test.mjs`, `hors-ligne.mjs`, `progression-test.mjs`, `rappel-test.mjs`.
- `node outils/captures.mjs dossier "#/" "#/quartier/cafe"` : regarder les écrans.
