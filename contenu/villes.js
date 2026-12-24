// Les 6 villes : une par niveau, reliées par le train. Passer de niveau = prendre le train.
// fichiers : le contenu de la ville, chargé seulement quand on y entre.
// prevus : les quartiers des prochaines vagues, affichés avec un cadenas.
window.VILLES = [
  { id: "A1", nom: "Villasol", sousTitre: "La petite ville où tout commence", couleur: "#ff7a59", mots: 600,
    quartiers: ["cafe", "gare", "boutique", "supermarche", "rue", "hotel", "restaurant", "meteo"],
    fichiers: ["contenu/outils-contenu.js", "contenu/a1-1.js", "contenu/a1-2.js", "contenu/a1-3.js"] },
  { id: "A2", nom: "Los Naranjos", sousTitre: "La vie de tous les jours", couleur: "#f2a93b", fonce: "#b8650a", mots: 1500, vague: 2, quartiers: ["appart", "medecin", "banque", "poste", "sport", "aeroport", "fete"],
    fichiers: ["contenu/outils-contenu.js", "contenu/a2-1.js", "contenu/a2-2.js", "contenu/a2-3.js"] },
  { id: "B1", nom: "Puerto Azul", sousTitre: "Le port, le travail, les histoires", couleur: "#5b6ee1", mots: 2500, vague: 3, quartiers: ["bureau", "appels", "garage", "plage", "location", "infos"],
    fichiers: ["contenu/outils-contenu.js", "contenu/b1-1.js", "contenu/b1-2.js"] },
  { id: "B2", nom: "Brillantes", sousTitre: "La ville des écrans et des débats", couleur: "#e2557a", mots: 4000, vague: 4, quartiers: ["cinema", "series", "debat", "actus", "entretien", "labo"],
    fichiers: ["contenu/outils-contenu.js", "contenu/b2-1.js", "contenu/b2-2.js"] },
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
  ],
  A2: [
    ["Complète : Este piso es más grande ___ el otro.", "que", "como", "de"], ["« Mieux que » :", "mejor que", "más bueno que", "más bien que"],
    ["¿Los platos? Yo ___ lavo.", "los", "les", "lo"], ["Complète : Me ___ los pies.", "duelen", "duele", "duelo"],
    ["Complète : Hoy ___ comido mucho.", "he", "soy", "tengo"], ["Complète : Ayer ___ al cine.", "fui", "he ido", "voy"],
    ["Complète : Antes ___ en un pueblo.", "vivía", "viví", "vivo"], ["« Il a fait » (hier) :", "hizo", "hice", "hació"],
    ["« Je le lui donne » :", "Se lo doy.", "Le lo doy.", "Lo le doy."], ["Le médecin dit : « Prenez ce sirop. »", "Tome este jarabe.", "Toma este jarabe.", "Tomo este jarabe."],
    ["Complète : Gracias ___ tu ayuda.", "por", "para", "de"], ["« D'habitude, je cours » :", "Suelo correr.", "Suelo corriendo.", "Uso correr."],
    ["« J'habite ici depuis deux ans » :", "Llevo dos años viviendo aquí.", "Llevo dos años vivir aquí.", "Vivo aquí hace dos años desde."], ["Complète : Si ___ , iremos al museo.", "llueve", "lloverá", "llovió"],
    ["« Il y aura » :", "habrá", "haberá", "hay"], ["Complète : Dormía cuando ___ el teléfono.", "sonó", "sonaba", "suena"],
    ["« Ça te dit de venir ? »", "¿Te apetece venir?", "¿Te apeteces venir?", "¿Apeteces vienes?"], ["Complète : Es la playa ___ bonita de España.", "más", "la más", "muy más"],
    ["Complète : No hay ___ en casa.", "nadie", "alguien", "algo"], ["Complète : Acabo ___ llegar.", "de", "a", "que"],
  ],
  B1: [
    ["Complète : Quiero que ___ conmigo.", "vengas", "vienes", "venir"], ["Complète : No creo que ___ verdad.", "sea", "es", "será"], ["Complète : Creo que ___ razón.", "tienes", "tengas", "tener"],
    ["Complète : Cuando ___ a casa, te llamaré.", "llegue", "llegaré", "llego"], ["Complète : Si ___ dinero, viajaría.", "tuviera", "tenía", "tendría"], ["« Je le ferais » :", "Lo haría.", "Lo haré.", "Lo hacería."],
    ["« Il me dit de venir » :", "Me dice que venga.", "Me dice que viene.", "Me dice venir."], ["Dijo que ___ cansado.", "estaba", "está", "estará"], ["Cuando llegué, el tren ya ___ salido.", "había", "ha", "hubiera"],
    ["« Ne le fais pas ! »", "¡No lo hagas!", "¡No hazlo!", "¡No lo haz!"], ["« J'aurais dû appeler » :", "Debería haber llamado.", "Debería llamar ayer.", "Debo haber llamaría."], ["Los ladrones ___ por la policía.", "fueron detenidos", "fueron detener", "han detenidos"],
    ["Complète : Más ___ mil personas.", "de", "que", "como"], ["« On vend des voitures » :", "Se venden coches.", "Se vende coches.", "Venden se coches."], ["Complète : Busco un piso que ___ balcón.", "tenga", "tiene", "tendrá"],
    ["« Malgré la pluie » :", "a pesar de la lluvia", "aunque la lluvia", "en vez de la lluvia"], ["Habla como si ___ el jefe.", "fuera", "es", "será"], ["« Ce que je veux » :", "lo que quiero", "que quiero", "el que lo quiero"],
    ["« Je suis prêt » :", "Estoy listo.", "Soy listo.", "Tengo listo."], ["Sigue recto hasta que ___ el puente.", "veas", "ves", "verás"],
  ],
  B2: [
    ["Complète : Quería que me ___ la verdad.", "dijeras", "dices", "digas"], ["Complète : Me alegro de que ___ venido.", "hayas", "has", "habías"], ["Complète : Si hubiera sabido, ___ venido.", "habría", "había", "habré"],
    ["Complète : Por muy caro que ___, lo compro.", "sea", "es", "será"], ["« Si j'avais su » :", "de haberlo sabido", "de lo haber sabido", "si lo sabía ayer"], ["No es Pablo, ___ Diego.", "sino", "pero", "si no"],
    ["Una mujer ___ marido miente.", "cuyo", "que su", "cuya"], ["Entró sin que nadie lo ___.", "viera", "vio", "ve"], ["« C'était sans doute le vent » :", "Habrá sido el viento.", "Ha habido el viento.", "Fue siendo el viento."],
    ["Llueve poco, de ahí que ___ agua.", "falte", "falta", "faltará"], ["Dudo que ___ verdad.", "sea", "es", "será"], ["Los precios han subido ___ cinco por ciento.", "un", "de", "a"],
    ["« J'en suis à l'épisode trois » :", "Voy por el capítulo tres.", "Estoy al capítulo tres.", "Voy en capítulo tres."], ["Puede que ___ razón.", "tengas", "tienes", "tendrás"], ["« Je suis doué pour cuisiner » :", "Se me da bien cocinar.", "Me doy bien cocinar.", "Soy bien de cocinar."],
    ["Sueño ___ viajar.", "con", "de", "en"], ["« J'ai fini par accepter » :", "Acabé aceptando.", "Acabé de aceptar.", "Acabé por aceptado."], ["Más vale que te ___.", "calles", "callas", "callarás"],
    ["Dentro de diez años, todo ___ cambiado.", "habrá", "ha", "hubo"], ["« C'est ici que tout a commencé » :", "Fue aquí donde empezó todo.", "Fue aquí que empezó todo.", "Es aquí empezó todo."],
  ],
};
Object.keys(window.TESTS).forEach((n) => { window.TESTS[n] = window.TESTS[n].map(([consigne, ...choix]) => ({ type: "qcm", consigne, choix, bonne: 0 })); });
