# La suite

Fait : les 6 villes, de A1 à C2 (39 quartiers, 166 leçons, 39 missions, 6 tests).
Mots : A1 645, A2 502, B1 388, B2 384, C1 384, C2 384, soit 2 687.

À enrichir ensuite : le vocabulaire (objectif à long terme : 8 000 mots ; de A2 à C2, 4 à 5 leçons par quartier, donc de la place pour d'autres).

Présent dans l'appli d'anglais, pas encore ici : les histoires (roman, série à écouter), les packs de mots, « Mes séries » (sous-titres), les petits textes à écrire.

Contrôles à lancer avant de pousser :
- `node outils/construire.mjs --version` : contenu, sommaire, liste du service worker.
- `node outils/jouer.mjs A1` puis `node outils/jouer.mjs A1 --son` (une ville à la fois) : tout se joue jusqu'au bout, chaque phrase a sa voix.
- `node outils/voix-test.mjs`, `hors-ligne.mjs`, `progression-test.mjs`, `rappel-test.mjs`.
- `node outils/captures.mjs dossier "#/" "#/quartier/cafe"` : regarder les écrans.
