// Les 5 villes : une par niveau, reliées par le train. Passer de niveau = prendre le train.
// fichiers : le contenu de la ville, chargé seulement quand on y entre.
// prevus : les quartiers des prochaines vagues, affichés avec un cadenas.
window.VILLES = [
  { id: "A1", nom: "Villasol", sousTitre: "La petite ville où tout commence", couleur: "#ff7a59", mots: 600,
    quartiers: ["cafe", "gare", "boutique", "supermarche", "rue", "hotel", "restaurant", "meteo"],
    fichiers: ["contenu/outils-contenu.js", "contenu/a1-1.js", "contenu/a1-2.js", "contenu/a1-3.js"] },
  { id: "A2", nom: "Los Naranjos", sousTitre: "La vie de tous les jours", couleur: "#f2a93b", fonce: "#b8650a", mots: 1500, vague: 2, fichiers: [], quartiers: [],
    prevus: [["L'Appartement", "Louer, décrire son logement", "appart", "#5b8def"], ["Le Médecin", "Dire ce qui ne va pas", "medecin", "#1f9d74"], ["La Banque", "Compte, carte, retrait", "banque", "#3f6fd0"], ["Correos", "Envoyer un colis", "poste", "#d9323c"], ["Le Gimnasio", "Le corps, les habitudes", "sport", "#e08a1e"], ["L'Aéroport", "Voyager sans stress", "aeroport", "#2d9cdb"], ["La Fiesta", "Inviter, raconter", "fete", "#9b51e0"]] },
  { id: "B1", nom: "Puerto Azul", sousTitre: "Le port, le travail, les histoires", couleur: "#5b6ee1", mots: 2500, vague: 3, fichiers: [], quartiers: [],
    prevus: [["L'Oficina", "Le travail, les collègues", "bureau", "#5b6ee1"], ["Appels et mails", "Téléphoner, écrire", "appels", "#1f6fb8"], ["Le Taller", "Faire réparer", "garage", "#e08a1e"], ["La Playa", "Raconter ses vacances", "vacances", "#0097b2"], ["Location de voiture", "Louer, conduire", "location", "#e05d3d"], ["Las Noticias", "Comprendre les infos", "infos", "#c2334d"]] },
  { id: "B2", nom: "Brillantes", sousTitre: "La ville des écrans et des débats", couleur: "#e2557a", mots: 4000, vague: 4, fichiers: [], quartiers: [],
    prevus: [["Le Cine", "Parler de films", "cinema", "#c2334d"], ["Les Séries", "Résumer, donner son avis", "series", "#7b3fc4"], ["Le Café-débat", "Défendre une idée", "debat", "#e08a1e"], ["L'Actualité", "Lire la presse", "actus", "#3f6fd0"], ["L'Entretien", "Décrocher un travail", "entretien", "#1f9d74"], ["Le Labo", "La technologie", "labo", "#5b6ee1"]] },
  { id: "C1", nom: "Ciudad Estudio", sousTitre: "Comprendre comme un natif", couleur: "#4a3aa8", mots: 8000, vague: 5, fichiers: [], quartiers: [],
    prevus: [["Le Club de l'humour", "Blagues et sous-entendus", "humour", "#e2557a"], ["Le Tour des accents", "Espagne, Mexique, Argentine…", "accents", "#1f9d74"], ["La Rue de l'argot", "Parler comme dans la rue", "argot", "#7b3fc4"], ["Le Bar des expressions", "Les images de la langue", "bar", "#c2702e"], ["La Radio", "Les podcasts", "podcast", "#3f6fd0"], ["L'Estudio TV", "Boss final : une série sans sous-titres", "studio", "#4a3aa8"]] },
];
window.VILLES.forEach((v) => { if (v.prevus) v.prevus = v.prevus.map(([nom, situation, dessin, couleur]) => ({ nom, situation, dessin, couleur })); });

// Test de niveau de fin de ville : questions de grammaire écrites à la main (le reste est tiré des leçons).
window.TESTS = {
  A1: [
    ["Complète : Ana ___ profesora.", "es", "está", "eres"], ["Complète : El hotel ___ en la plaza.", "está", "es", "hay"],
    ["Complète : En mi calle ___ dos bancos.", "hay", "están", "son"], ["Complète : Me ___ las fresas.", "gustan", "gusta", "gusto"],
    ["Complète : Yo ___ en Valencia.", "vivo", "vive", "vivir"], ["« Un sac rouge » se dit :", "un bolso rojo", "un rojo bolso", "una bolso roja"],
    ["« J'ai faim » se dit :", "Tengo hambre.", "Soy hambre.", "Estoy hambre."], ["Regarde, il pleut ! →", "¡Mira, está lloviendo!", "¡Mira, es lloviendo!", "¡Mira, hay lloviendo!"],
    ["Complète : Mañana ___ a llover.", "va", "es", "hace"], ["« Il fait chaud » se dit :", "Hace calor.", "Es calor.", "Está calor."],
    ["Complète : ¿___ botellas quieres?", "Cuántas", "Cuántos", "Cuánto"], ["« Il est une heure » se dit :", "Es la una.", "Son las una.", "Está la una."],
    ["Complète : La ducha no ___.", "funciona", "funciono", "funcionar"], ["Complète : Quiero ___ una habitación.", "reservar", "reservo", "reserva"],
    ["« Tourne à gauche » se dit :", "Gira a la izquierda.", "Gira a la derecha.", "Sigue recto."], ["Complète : El tren sale ___ las seis.", "a", "en", "de"],
    ["Pablo et Marta : leurs valises →", "sus maletas", "su maletas", "mis maletas"], ["Complète : Voy ___ parque.", "al", "a el", "en el"],
  ].map(([consigne, ...choix]) => ({ type: "qcm", consigne, choix, bonne: 0 })),
};
