// Les 6 villes : une par niveau, reliées par le train. Passer de niveau = prendre le train.
// fichiers : le contenu de la ville, chargé seulement quand on y entre.
// prevus : les quartiers des prochaines vagues, affichés avec un cadenas.
window.VILLES = [
  { id: "A1", nom: "Villasol", sousTitre: "La petite ville où tout commence", couleur: "#ff7a59", mots: 645,
    quartiers: ["cafe", "gare", "boutique", "supermarche", "rue", "hotel", "restaurant", "meteo"],
    fichiers: ["contenu/outils-contenu.js", "contenu/a1-1.js", "contenu/a1-2.js", "contenu/a1-3.js"] },
  { id: "A2", nom: "Los Naranjos", sousTitre: "La vie de tous les jours", couleur: "#f2a93b", fonce: "#b8650a", mots: 502, vague: 2, quartiers: ["appart", "medecin", "banque", "poste", "sport", "aeroport", "fete"],
    fichiers: ["contenu/outils-contenu.js", "contenu/a2-1.js", "contenu/a2-2.js", "contenu/a2-3.js"] },
  { id: "B1", nom: "Puerto Azul", sousTitre: "Le port, le travail, les histoires", couleur: "#5b6ee1", mots: 388, vague: 3, quartiers: ["bureau", "appels", "garage", "plage", "location", "infos"],
    fichiers: ["contenu/outils-contenu.js", "contenu/b1-1.js", "contenu/b1-2.js"] },
  { id: "B2", nom: "Brillantes", sousTitre: "La ville des écrans et des débats", couleur: "#e2557a", mots: 384, vague: 4, quartiers: ["cinema", "series", "debat", "actus", "entretien", "labo"],
    fichiers: ["contenu/outils-contenu.js", "contenu/b2-1.js", "contenu/b2-2.js"] },
  { id: "C1", nom: "Ciudad Estudio", sousTitre: "Comprendre comme un natif", couleur: "#4a3aa8", mots: 384, vague: 5, quartiers: ["humour", "accents", "argot", "bar", "podcast", "studio"],
    fichiers: ["contenu/outils-contenu.js", "contenu/c1-1.js", "contenu/c1-2.js"] },
  { id: "C2", nom: "Ciudad Cervantes", sousTitre: "La vieille ville des lettres", couleur: "#0f8a7a", mots: 384, vague: 6, quartiers: ["ateneo", "justicia", "teatro", "universidad", "parlamento", "mirador"],
    fichiers: ["contenu/outils-contenu.js", "contenu/c2-1.js", "contenu/c2-2.js"] },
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
  C1: [
    ["« C'est du gâteau » :", "Es pan comido.", "Es un pastel.", "Es la leche."], ["« Hay gato encerrado » :", "Il y a anguille sous roche.", "Le chat est enfermé dehors.", "Il pleut des cordes."], ["¡Ni que ___ millonario!", "fuera", "soy", "sería"],
    ["« Vos tenés razón » (Argentine) :", "Tú tienes razón.", "Vosotros tenéis razón.", "Ellos tienen razón."], ["Au Mexique, à des amis :", "¿Ustedes vienen?", "¿Vosotros venís?", "¿Vos venís?"], ["Pour prendre un taxi à Buenos Aires :", "tomar un taxi", "coger un taxi", "sacar un taxi"],
    ["« No te rayes » :", "Ne te prends pas la tête.", "Ne te coupe pas les cheveux.", "Ne raccroche pas."], ["« Paso de ir » :", "Je n'ai aucune envie d'y aller.", "Je passe te chercher.", "J'y suis déjà allé."], ["À une inconnue dans le train :", "¿Le importaría bajar la voz?", "¡Cierra el pico!", "Calla, tía."],
    ["___ más lo pienso, menos lo entiendo.", "Cuanto", "Tanto", "Como"], ["Es como si ___ magia.", "fuera", "es", "sea"], ["« Dès son arrivée » :", "nada más llegar", "por llegar", "sin llegar"],
    ["Ojalá te ___ llamado. (regret)", "hubiera", "haya", "había"], ["Como ___ tarde, me voy. (menace)", "llegues", "llegas", "llegarás"], ["« Quoi qu'il arrive » :", "pase lo que pase", "pasa lo que pasa", "pasará lo que pasa"],
    ["« Tuviese » équivaut à :", "tuviera", "tuvo", "tenía"], ["Complète : Más vale pájaro en mano…", "que ciento volando", "que gato encerrado", "que mal acompañado"], ["« Tú mismo », dit d'un ton sec :", "À tes risques et périls.", "C'est toi le meilleur.", "Moi aussi."],
    ["« A lo que iba » :", "Pour revenir à mon sujet", "Là où j'allais hier", "À bientôt"], ["« Fallait le dire avant ! » :", "¡Haberlo dicho antes!", "¡Lo has dicho antes!", "¡Dirás antes!"],
  ],
  C2: [
    ["___ un delito", "cometer", "elaborar", "impartir"], ["Date prisa, ___ llegaremos tarde.", "si no", "sino", "sí no"], ["« Une amie de longue date » :", "una vieja amiga", "una amiga vieja", "una amiga antigua de edad"],
    ["___ una ley", "infringir", "infligir", "afligir"], ["Lo doy ___ hecho.", "por", "de", "a"], ["« Quien hiciere ruido » :", "Quiconque fera du bruit", "Qui a fait du bruit", "Qui faisait du bruit"],
    ["« De lo contrario » :", "faute de quoi", "au contraire de lui", "bien sûr"], ["Siempre y cuando se ___ a tiempo.", "pague", "paga", "pagará"], ["« Usted » vient de :", "vuestra merced", "vuestro estado", "usual"],
    ["¡Quién ___ volar! (vœu)", "pudiera", "puede", "podría"], ["Dondequiera que ___, te esperaré.", "vayas", "vas", "irás"], ["No sabes lo ___ que son.", "bonitas", "bonita", "bonitamente"],
    ["Si bien ___ razón, exagera.", "tiene", "tenga", "tuviese"], ["___ las luces, empezó la película.", "Apagadas", "Apagado", "Apagando"], ["Le plat est délicieux :", "Está rico.", "Es rico.", "Hay rico."],
    ["« Crecimiento negativo » :", "ça baisse", "ça monte doucement", "ça stagne"], ["« No da su brazo a torcer » :", "Il ne cède jamais.", "Il s'est blessé.", "Il ne serre pas la main."], ["« No es precisamente barato » :", "C'est cher.", "C'est donné.", "Le prix est précis."],
    ["À quelqu'un en deuil :", "Te acompaño en el sentimiento.", "Me alegro en el alma.", "Que te mejores."], ["« Ou plutôt » :", "mejor dicho", "más bien dicho que", "dicho sea de paso"],
  ],
};
Object.keys(window.TESTS).forEach((n) => { window.TESTS[n] = window.TESTS[n].map(([consigne, ...choix]) => ({ type: "qcm", consigne, choix, bonne: 0 })); });
