// Correction des petits textes (exercice « redaction »). Tout se passe dans le téléphone, sans internet.
// Chaque règle repère une faute typique de francophone : { re, mieux, pourquoi, sauf }
//   re : ce qu'on cherche ; mieux : la version juste ($1, $2… = les morceaux trouvés) ou une fonction ;
//   sauf : si ce qui précède correspond, ce n'est pas une faute.
// Principe : on préfère rater une faute plutôt que d'en inventer une.
(function () {
  // \b ne connaît pas les accents : on borne les mots nous-mêmes.
  const r = (s) => new RegExp(`(?<!\\p{L})(?:${s})${/ \(\?=.*\)$/.test(s) ? "" : "(?!\\p{L})"}`, "giu"); // une règle qui regarde le mot d'après finit déjà par « (?=…) »
  const JOURS = "lunes|martes|miércoles|jueves|viernes|sábado|domingo", MOIS = "enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre";
  const FEM = "casa|mesa|calle|noche|tarde|semana|ciudad|playa|mañana|habitación|cocina|camisa|persona|gente|tienda|comida|cena|película|canción|estación|leche|sal|sangre|nariz|flor|llave|carne|cuenta|maleta|reunión|empresa|serie|historia|palabra|idea|vez";
  const MASC = "coche|libro|día|problema|tren|trabajo|hotel|piso|perro|gato|vino|pan|café|dinero|tiempo|año|mes|color|dolor|viaje|mapa|clima|idioma|programa|tema|sistema|planeta|sofá|billete|restaurante|médico|cine|parque|museo|barrio|correo|móvil|ordenador|garaje|mensaje";
  const PP = { ido: 1, hecho: 1, visto: 1, dicho: 1, escrito: 1, puesto: 1, vuelto: 1, abierto: 1, roto: 1, comido: 1 };
  window.REGLES_ECRIT = [
    // ───── Être et avoir ─────
    { re: r("(soy|estoy) (\\d+|veinte|treinta|cuarenta|cincuenta) años"), mieux: "tengo $2 años", pourquoi: "L'âge se dit avec tener, comme en français : tengo 30 años." },
    { re: r("(?:soy|estoy) (hambre|sed|sueño|frío|calor|miedo|prisa|razón)"), mieux: "tengo $1", pourquoi: "Faim, soif, sommeil, froid, peur : on les « a », avec tener." },
    { re: r("(?:he|yo he) (hambre|sed|sueño|frío|calor|miedo|\\d+ años|un|una)"), mieux: "tengo $1", pourquoi: "Haber ne sert qu'à fabriquer le passé (he comido). Pour posséder, c'est tener." },
    { re: r("(soy|es|son|somos|eres) (cansado|cansada|cansados|cansadas|enfermo|enferma|contento|contenta|contentos|contentas|ocupado|ocupada|preocupado|preocupada|sentado|sentada)"), mieux: (m) => `${{ soy: "estoy", es: "está", son: "están", somos: "estamos", eres: "estás" }[m[1].toLowerCase()]} ${m[2]}`, pourquoi: "Un état du moment (fatigué, malade, content) se dit avec estar." },
    { re: r("(estoy|está|están|estamos|estás) (francés|francesa|español|española|profesor|profesora|médico|médica|estudiante|alto|alta|simpático|simpática)"), mieux: (m) => `${{ estoy: "soy", está: "es", están: "son", estamos: "somos", estás: "eres" }[m[1].toLowerCase()]} ${m[2]}`, pourquoi: "Ce qu'on est (nationalité, métier, caractère) se dit avec ser." },
    { re: r("(soy|es|son|somos|eres) (en|aquí|allí|cerca|lejos)"), mieux: (m) => `${{ soy: "estoy", es: "está", son: "están", somos: "estamos", eres: "estás" }[m[1].toLowerCase()]} ${m[2]}`, pourquoi: "Pour dire où l'on est, c'est toujours estar.", sauf: /(fiesta|concierto|reunión|boda|cita|clase|cena|partido|que|esto|eso|lo importante|hoy|mañana)\s*$/i },
    { re: r("hay (el|la|los|las|mi|mis|tu|tus)"), mieux: (m) => `${/s$/i.test(m[1]) ? "están" : "está"} ${m[1]}`, pourquoi: "Hay va avec un, una, un nombre ou rien. Avec el, la, mi : está.", sauf: /(que|solo|no)\s*$/i },
    { re: r("(son|es) las una"), mieux: "es la una", pourquoi: "Une heure est au singulier : es la una." },
    { re: r("es las (dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)"), mieux: "son las $1", pourquoi: "À partir de deux heures, c'est un pluriel : son las dos." },
    // ───── Le passé ─────
    { re: r("(?:soy|es|somos|son|eres|estoy) (ido|venido|llegado|salido|entrado|vuelto|nacido|quedado)"), mieux: (m) => { const v = m[0].split(" ")[0].toLowerCase(); return `${{ soy: "he", estoy: "he", es: "ha", somos: "hemos", son: "han", eres: "has" }[v]} ${m[1]}`; }, pourquoi: "En espagnol, le passé composé se fait toujours avec haber : he ido, jamais « je suis allé »." },
    { re: r("(he|has|ha|hemos|habéis|han) (ida|venida|llegada|salida|comida|idos|venidos|llegados|salidos|vista|vistos|hechos|hecha)"), mieux: (m) => `${m[1]} ${m[2].toLowerCase().replace(/as?$|os$/, "o")}`, pourquoi: "Après haber, le participe ne s'accorde jamais : ella ha ido." },
    { re: r("(he|has|ha|hemos|habéis|han) (hacido|ponido|escribido|vido|decido|abrido|rompido|volvido|morido)"), mieux: (m) => `${m[1]} ${{ hacido: "hecho", ponido: "puesto", escribido: "escrito", vido: "visto", decido: "dicho", abrido: "abierto", rompido: "roto", volvido: "vuelto", morido: "muerto" }[m[2].toLowerCase()]}`, pourquoi: "Ce participe est irrégulier : il s'apprend par cœur." },
    { re: r("ayer (he|has|ha|hemos|habéis|han) ido"), mieux: (m) => `ayer ${{ he: "fui", has: "fuiste", ha: "fue", hemos: "fuimos", "habéis": "fuisteis", han: "fueron" }[m[1].toLowerCase()]}`, pourquoi: "Ayer, c'est fini : on emploie le passé simple. Ir donne fui, fuiste, fue…" },
    { re: r("ayer (he|has|ha|hemos|han) (\\p{L}+(?:ado|ido|cho|sto))"), mieux: (m) => `ayer + passé simple (${m[2]})`, pourquoi: "Ayer, c'est fini : en Espagne on emploie le passé simple (ayer comí, ayer fui)." },
    // ───── Aimer, plaire ─────
    { re: r("yo gusto"), mieux: "me gusta", pourquoi: "Aimer se dit « ça me plaît » : me gusta el café." },
    { re: r("(me|te|le|nos|os|les) gusta (los|las)"), mieux: "$1 gustan $2", pourquoi: "Plusieurs choses me plaisent : gustan." },
    { re: r("(me|te|le|nos|os|les) gustan (el|la)"), mieux: "$1 gusta $2", pourquoi: "Une seule chose me plaît : gusta." },
    { re: r("(?:yo )?amo (el|la|los|las) (café|chocolate|música|playa|vino|pizza|cine|deporte|fútbol|libros|películas)"), mieux: (m) => `me encanta${/s$/.test(m[1]) ? "n" : ""} ${m[1]} ${m[2]}`, pourquoi: "Amar, c'est pour les gens. Pour les choses : me encanta." },
    // ───── Petits mots ─────
    { re: r("a el"), mieux: "al", pourquoi: "A + el se collent : al." },
    { re: r("de el"), mieux: "del", pourquoi: "De + el se collent : del." },
    { re: r("(voy|vas|va|vamos|vais|van|fui|fue|fuimos|fueron) (en) (Madrid|España|Francia|París|Barcelona|Sevilla|la playa|casa|el médico|el banco)"), mieux: (m) => `${m[1]} a${/^el /.test(m[3]) ? "l " + m[3].slice(3) : " " + m[3]}`, pourquoi: "Aller quelque part : ir a. En, c'est pour l'endroit où l'on est déjà." },
    { re: r("(he|has|ha|hemos|habéis|han) ido en (casa|la playa|Madrid|España|Francia|París|Barcelona|Sevilla)"), mieux: "$1 ido a $2", pourquoi: "On va « à » un endroit : ir a. En, c'est quand on y est déjà." },
    { re: r("(\\d+|veinte|treinta|cuarenta|cincuenta|muchos|dos|tres|cuatro|cinco|diez) (anos|ano)"), mieux: (m) => `${m[1]} años`, pourquoi: "Attention au ñ : años (ans). Sans le ñ, c'est un autre mot, très gênant !" },
    { re: r("(como|donde) (estas|esta|estan|vives|vas|te llamas)"), mieux: (m) => `${{ como: "cómo", donde: "dónde" }[m[1].toLowerCase()]} ${{ estas: "estás", esta: "está", estan: "están" }[m[2].toLowerCase()] || m[2]}`, pourquoi: "Dans une question, ce mot prend un accent, et le verbe estar aussi : ¿Dónde estás?" , sauf: /\p{L} $/u },
    { re: r("(voy|vas|va|vamos|vais|van) (comer|comprar|ver|hacer|trabajar|dormir|estudiar|viajar|salir|llamar|visitar|tener|ser|estar|hablar|leer|escribir|beber|cenar|jugar|aprender)"), mieux: "$1 a $2", pourquoi: "Aller faire quelque chose : ir a + verbe. Le a est obligatoire." },
    { re: r("(tengo|tienes|tiene|tenemos|tenéis|tienen) (?:de|a) (ir|hacer|trabajar|comprar|estudiar|llamar|pagar|salir|dormir)"), mieux: "$1 que $2", pourquoi: "Devoir : tener que + verbe." },
    { re: r("en (" + JOURS + ")"), mieux: "el $1", pourquoi: "« Lundi » se dit el lunes, sans en." },
    { re: r("para (ti|mi) (?=\\p{L}+ar)"), mieux: "para $1 ", pourquoi: "" },
    { re: r("por (comprar|ver|hablar|aprender|comer|ir|visitar|estudiar|viajar)"), mieux: "para $1", pourquoi: "Le but (pour faire) se dit para.", sauf: /(gracias|perdón|empezar|empiezo|preocupado|perdona|optar|lucha|luchar)\s*$/i },
    { re: r("para mi(?! \\p{L})"), mieux: "para mí", pourquoi: "Mí (moi) prend un accent. Mi sans accent, c'est « mon »." },
    { re: r("con (mi|mí)(?! \\p{L})"), mieux: "conmigo", pourquoi: "Avec moi : conmigo, en un seul mot." },
    { re: r("con (mi|mí) (?=(?:en|el|la|al|a|y|para|por|mañana|hoy|esta|este)(?!\\p{L}))"), mieux: "conmigo ", pourquoi: "Avec moi : conmigo, en un seul mot." },
    { re: r("con ti"), mieux: "contigo", pourquoi: "Avec toi : contigo, en un seul mot." },
    { re: r("(muy) (mucho|mucha|muchos|muchas)"), mieux: "$2", pourquoi: "Muy et mucho ne se mettent pas ensemble : mucho, ou muchísimo." },
    { re: r("mucho (bueno|buena|bonito|bonita|grande|caro|cara|simpático|simpática|cansado|cansada|contento|contenta|interesante|importante|difícil|fácil|bien|tarde|temprano)"), mieux: "muy $1", pourquoi: "Devant un adjectif, « très » se dit muy." },
    { re: r("más (bueno|buena|malo|mala) que"), mieux: (m) => `${/^b/i.test(m[1]) ? "mejor" : "peor"} que`, pourquoi: "Meilleur : mejor. Pire : peor." },
    { re: r("(un|el) otro"), mieux: (m) => (m[1].toLowerCase() === "un" ? "otro" : "el otro"), pourquoi: "Otro se met sans un : otro café, por favor." },
    { re: r("una otra"), mieux: "otra", pourquoi: "Otra se met sans una : otra vez." },
    { re: r("y (?=(?:i|hi(?!e))\\p{L}+)"), mieux: "e ", pourquoi: "Devant le son « i », y devient e : padre e hijo." },
    { re: r("o (?=(?:o|ho)\\p{L}+)"), mieux: "u ", pourquoi: "Devant le son « o », o devient u : siete u ocho." },
    { re: r("porqué (?=(?:me|te|se|es|está|no|tengo|estoy|quiero|soy|hay)(?!\\p{L}))"), mieux: "porque ", pourquoi: "« Parce que » : porque, en un mot et sans accent." },
    { re: r("(también) no"), mieux: "tampoco", pourquoi: "« Non plus » se dit tampoco." },
    // ───── Le genre des noms ─────
    { re: r(`(un|el|este|mucho) (${FEM})`), mieux: (m) => `${{ un: "una", el: "la", este: "esta", mucho: "mucha" }[m[1].toLowerCase()]} ${m[2]}`, pourquoi: "Ce mot est féminin en espagnol.", sauf: /(por|mañana)\s*$/i },
    { re: r(`(una|la|esta|mucha) (${MASC})`), mieux: (m) => `${{ una: "un", la: "el", esta: "este", mucha: "mucho" }[m[1].toLowerCase()]} ${m[2]}`, pourquoi: "Ce mot est masculin en espagnol." },
    { re: r("(buen|bueno) (tardes|noches)"), mieux: "buenas $2", pourquoi: "Tardes et noches sont féminins : buenas tardes." },
    { re: r("buenas días"), mieux: "buenos días", pourquoi: "Día est masculin : buenos días." },
    // ───── Accents qui changent le mot ─────
    { re: r("(que|como|donde|cuando|cuanto|quien) (?=[^.!?\\n]*\\?)"), mieux: (m) => `${{ que: "qué", como: "cómo", donde: "dónde", cuando: "cuándo", cuanto: "cuánto", quien: "quién" }[m[1].toLowerCase()]} `, pourquoi: "Dans une question, ce mot prend un accent.", sauf: /\p{L}[^¿]*$/u },
    { re: r("esta (?=(?:cansado|cansada|bien|mal|en|aquí|cerca|lejos|cerrado|abierto|enfermo|enferma)(?!\\p{L}))"), mieux: "está ", pourquoi: "Le verbe estar prend un accent : está. Sans accent, esta veut dire « cette »." },
    { re: r("tu (?=(?:eres|tienes|estás|quieres|puedes|vas|has)(?!\\p{L}))"), mieux: "tú ", pourquoi: "Tú (toi) prend un accent. Tu sans accent, c'est « ton »." },
    { re: r("si,"), mieux: "sí,", pourquoi: "« Oui » prend un accent : sí." },
    // ───── Majuscules ─────
    { re: new RegExp(`(?<=\\p{L},? )(${[...`${JOURS}|${MOIS}`.split("|")].map((m) => m[0].toUpperCase() + m.slice(1)).join("|")})(?!\\p{L})`, "gu"), mieux: (m) => ({ toString: () => m[1].toLowerCase() }).toString(), pourquoi: "Les jours et les mois s'écrivent sans majuscule." },
    // ───── Mots français ou faux amis ─────
    { re: r("(très|avec|mais|parce que|aussi|bonjour|merci|toujours|jamais|beaucoup)"), mieux: (m) => ({ très: "muy", avec: "con", mais: "pero", "parce que": "porque", aussi: "también", bonjour: "hola", merci: "gracias", toujours: "siempre", jamais: "nunca", beaucoup: "mucho" }[m[1].toLowerCase()]), pourquoi: "C'est encore le mot français." },
    { re: r("(soy|estoy|está|es) (constipado) (?:del|de) (?:estómago|vientre)"), mieux: "$1 estreñido", pourquoi: "Faux ami : constipado veut dire enrhumé." },
  ].filter((x) => x.pourquoi);
})();
