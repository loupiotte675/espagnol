// Chargé au démarrage : les 4 guides, les figurants des dialogues, les défis de la semaine.
// Dans tout le contenu, le champ « en » est le texte ESPAGNOL (même format que l'appli d'anglais, pour réutiliser les outils) ; « fr » est la traduction.
window.GUIDES = {
  lucia: {
    nom: "Lucía", elle: true, role: "camarera au Café del Sol", roles: "au café et au restaurant à Villasol",
    avatar: { peau: "#f3c9a5", cheveux: "#7a4326", haut: "#ff7a59", coiffure: "queue", boucles: true, col: true },
    couleur: "#ff7a59", voix: { lang: "es-ES", pitch: 1.15 },
    bonjour: ["¡Hola! Soy Lucía.", "Bienvenue au café ! Ici, on apprend à dire bonjour et à commander comme un vrai Madrilène."],
    bravo: ["¡Muy bien!", "¡Genial!", "¡Perfecto!", "¡Eso es!"],
    oups: ["¡Casi!", "No exactamente…", "¡Buen intento!"],
  },
  mateo: {
    nom: "Mateo", role: "agent à la Estación del Norte", roles: "à la gare et à l'hôtel à Villasol",
    avatar: { peau: "#e3ae84", cheveux: "#2f221f", haut: "#2d7fd1", coiffure: "court", barbe: true, col: true },
    couleur: "#2d9cdb", voix: { lang: "es-ES", pitch: 0.85 },
    bonjour: ["¡Buenos días! Soy Mateo.", "À la gare, on apprend les nombres, l'heure et comment acheter un billet sans stresser."],
    bravo: ["¡Excelente!", "¡Exacto!", "¡Buen trabajo!", "¡Correcto!"],
    oups: ["¡Cerca!", "Esta vez no.", "Vamos a verlo."],
  },
  carmen: {
    nom: "Carmen", elle: true, role: "vendeuse à la boutique Colores", roles: "à la boutique et au supermarché à Villasol",
    avatar: { peau: "#c98a62", cheveux: "#3b2030", haut: "#9b51e0", coiffure: "boucles", lunettes: "#ffb02e", boucles: true },
    couleur: "#9b51e0", voix: { lang: "es-ES", pitch: 1.05 },
    bonjour: ["¡Buenas! Soy Carmen.", "Dans ma boutique, on parle couleurs, prix et tailles. Tu vas voir, c'est plus facile qu'un essayage !"],
    bravo: ["¡Fantástico!", "¡Qué bien!", "¡Súper!", "¡Lo tienes!"],
    oups: ["¡Uy!", "Mmm, no.", "¡Casi, casi!"],
  },
  hugo: {
    nom: "Hugo", role: "ton coach, il connaît toute la ville", roles: "ton coach partout, dans la rue et au parc à Villasol",
    avatar: { peau: "#f1c39c", cheveux: "#a5612e", haut: "#1fa37e", coiffure: "meche" },
    couleur: "#1fa37e", voix: { lang: "es-ES", pitch: 1.0 },
    bonjour: ["¡Hola otra vez!", "Je t'accompagne partout : révisions, défis de la semaine et jours de flemme."],
    bravo: ["¡Fenomenal!", "¡Bravo!", "¡Bien hecho!", "¡Sigue así!"],
    oups: ["No pasa nada.", "Así se aprende.", "¡Otra vez!"],
  },
};

// Les figurants des dialogues : un prénom, une voix, un avatar.
window.VOIX = {
  pablo: { nom: "Pablo", couleur: "#f2a93b", voix: { lang: "es-ES", pitch: 0.95 }, avatar: { peau: "#e8b48c", cheveux: "#3a2a22", haut: "#f2a93b", coiffure: "frise" } },
  ana: { nom: "Ana", couleur: "#e2557a", voix: { lang: "es-ES", pitch: 1.2 }, avatar: { peau: "#f6d2b5", cheveux: "#d29a4a", haut: "#e2557a", coiffure: "carre" } },
  javier: { nom: "Javier", couleur: "#5b6ee1", voix: { lang: "es-ES", pitch: 0.75 }, avatar: { peau: "#e9b991", cheveux: "#8d8a92", haut: "#5b6ee1", coiffure: "chauve", barbe: true, lunettes: "#3a3550" } },
  marta: { nom: "Marta", couleur: "#17a2a2", voix: { lang: "es-ES", pitch: 1.1 }, avatar: { peau: "#dfa77e", cheveux: "#241a22", haut: "#17a2a2", coiffure: "long" } },
  diego: { nom: "Diego", couleur: "#d9503f", voix: { lang: "es-ES", pitch: 0.85 }, avatar: { peau: "#a86c48", cheveux: "#1f1614", haut: "#d9503f", coiffure: "court" } },
  elena: { nom: "Elena", couleur: "#7a8c2e", voix: { lang: "es-ES", pitch: 1.0 }, avatar: { peau: "#f3cbaa", cheveux: "#b5b0b8", haut: "#7a8c2e", coiffure: "chignon", lunettes: "#7a3f5a" } },
  // Les voix des histoires : Leo raconte le roman, le Farero appelle la nuit dans la série, Aurelio est le propriétaire de la radio.
  leo: { nom: "Leo", couleur: "#3b5b8c", voix: { lang: "es-ES", pitch: 0.9 }, avatar: { peau: "#e6b48d", cheveux: "#54382a", haut: "#3b5b8c", coiffure: "meche", lunettes: "#2b2b3a" } },
  farero: { nom: "El Farero", couleur: "#2f4858", voix: { lang: "es-ES", pitch: 0.65 }, avatar: { peau: "#d9a27a", cheveux: "#dcdcdc", haut: "#2f4858", coiffure: "court", barbe: true, col: true } },
  aurelio: { nom: "Don Aurelio", couleur: "#7a5a3a", voix: { lang: "es-ES", pitch: 0.75 }, avatar: { peau: "#efc3a0", cheveux: "#9a9aa2", haut: "#7a5a3a", coiffure: "chauve", col: true } },
  narrateur: { nom: "Narrateur", couleur: "#5b5870", voix: { lang: "es-ES", pitch: 0.7 }, avatar: { peau: "#e3ae84", cheveux: "#3a2a22", haut: "#5b5870", coiffure: "court" } },
  ecran: { nom: "Écran", couleur: "#0c3b2e", voix: { lang: "es-ES", pitch: 0.6 }, avatar: { peau: "#cfd6d2", cheveux: "#0c3b2e", haut: "#0c3b2e", coiffure: "chauve" } },
};

window.DEFIS = [
  { id: "ecoute", titre: "Oreilles d'or", texte: "Écoute 25 phrases en espagnol", cible: 25, stat: "ecoutes" },
  { id: "cartes", titre: "Mémoire d'éléphant", texte: "Révise 40 cartes", cible: 40, stat: "cartes" },
  { id: "jours", titre: "Petit à petit", texte: "Pratique 4 jours cette semaine", cible: 4, stat: "jours" },
  { id: "ecrit", titre: "Plume espagnole", texte: "Écris 20 bonnes réponses au clavier", cible: 20, stat: "ecrits" },
  { id: "lecons", titre: "Explorateur", texte: "Termine 3 leçons ou missions", cible: 3, stat: "lecons" },
];
