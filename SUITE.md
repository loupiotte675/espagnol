# La suite

Vague 1 (faite) : Villasol, A1 en entier.

Vagues suivantes, une ville entière à chaque fois (quartiers prévus dans `contenu/villes.js`) :
- Vague 2 : Los Naranjos (A2) : passé (he comido, comí), futur, pronoms, comparaisons, petits textes à écrire avec correction.
- Vague 3 : Puerto Azul (B1). Vague 4 : Brillantes (B2). Vague 5 : Ciudad Estudio (C1) et le boss final.

Présent dans l'appli d'anglais, pas encore ici : les histoires (roman, série à écouter), les packs de mots, « Mes séries » (sous-titres), les petits textes à écrire.

Contrôles à lancer avant de pousser :
- `node outils/construire.mjs --version` : contenu, sommaire, liste du service worker.
- `node outils/jouer.mjs A1` puis `node outils/jouer.mjs A1 --son` : tout se joue jusqu'au bout, chaque phrase a sa voix.
- `node outils/voix-test.mjs`, `hors-ligne.mjs`, `progression-test.mjs`, `rappel-test.mjs`.
- `node outils/captures.mjs dossier "#/" "#/quartier/cafe"` : regarder les écrans.
