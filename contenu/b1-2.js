// Puerto Azul (B1), 2/2 : la plage, la location, les infos. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;

// ───────────────────────────── 4. LA PLAGE ─────────────────────────────
window.QUARTIERS_B1.push({
  id: "plage", nom: "La Playa del Faro", situation: "Raconter ses vacances", niveau: "B1", guide: "lucia", dessin: "plage", couleur: "#0097b2",
  bonjour: ["¡Por fin vacaciones!", "J'ai fermé le café une semaine ! On apprend à raconter un voyage pour de vrai, avec du suspense, des regrets et des surprises."],
  lecons: [
    lecon("plage-1", "Raconter un voyage", "nada más llegar", {
      r: redac("Un souvenir de voyage", 40, "Raconte un voyage que tu as aimé. Mélange le décor (imparfait) et l'action (passé simple).", [
      ["Dis où et quand tu es allé", "\\b(fui|fuimos|viaje|viajamos|estuve|estuvimos)\\b", "El verano pasado fui a Galicia."],
      ["Décris le décor", "\\b(era|eran|habia|hacia|estaba|estaban)\\b", "El mar estaba frío y hacía viento."],
      ["Raconte un moment précis", "\\bun dia\\b|\\buna (noche|manana|tarde)\\b|\\bde repente\\b", "Una noche vimos delfines."],
      ["Dis ce que tu en gardes", "\\b(nunca|recuerdo|me gustaria|volver|inolvidable|lo mejor)\\b", "Nunca lo voy a olvidar."]],
      "El verano pasado fui a Galicia con dos amigos. El mar estaba frío y hacía viento, pero el paisaje era precioso. Una noche salimos a cenar en el puerto y, de repente, vimos tres delfines muy cerca del barco. Nunca lo voy a olvidar. Me gustaría volver algún día.",
      "L'été dernier, je suis allé en Galice avec deux amis. La mer était froide et il y avait du vent, mais le paysage était magnifique. Un soir, nous sommes sortis dîner au port et, soudain, nous avons vu trois dauphins tout près du bateau. Je ne l'oublierai jamais. J'aimerais y retourner un jour."),
      n: [
        note("Trois temps pour un récit : le décor (<b>hacía sol</b>), l'événement (<b>llegamos</b>), ce qui s'était passé avant (<b>habíamos reservado</b>). Et <b>nada más llegar</b> = à peine arrivés, <b>al llegar</b> = en arrivant.", "Al llegar, vimos que habían cerrado el hotel.", "En arrivant, nous avons vu qu'on avait fermé l'hôtel.",
          q("« En sortant » :", "al salir | en saliendo | cuando salir"),
          t("Nada más ___, empezó a llover. (llegar)", "À peine arrivés, il s'est mis à pleuvoir.", "llegar")),
        note("<b>Ser</b> ou <b>estar</b> change le sens de certains adjectifs : <b>es aburrido</b> (il est ennuyeux) / <b>está aburrido</b> (il s'ennuie). <b>Es listo</b> (intelligent) / <b>está listo</b> (prêt). <b>Es rico</b> (riche) / <b>está rico</b> (délicieux).", "El guía era aburrido y nosotros estábamos aburridos.", "Le guide était ennuyeux et nous nous ennuyions.",
          q("« Je suis prêt » :", "Estoy listo. | Soy listo. | Tengo listo."),
          q("« Mi tío es rico » veut dire :", "Mon oncle a de l'argent | Mon oncle est délicieux | Mon oncle est prêt")),
      ],
      mots: `viajero | voyageur | Es un gran viajero. | C'est un grand voyageur.
recorrer | parcourir | Quiero recorrer toda la costa. | Je veux parcourir toute la côte.
destino | destination, destin | Nuestro destino era Cádiz. | Notre destination était Cadix.
alojarse | loger | Es barato alojarse en el pueblo. | C'est pas cher de loger au village.
orilla | bord (de l'eau) | Paseamos por la orilla. | Nous nous promenons au bord de l'eau.
sombrilla | parasol | He perdido la sombrilla. | J'ai perdu le parasol.
broncearse | bronzer | Le encanta broncearse. | Il adore bronzer.
marea | marée | La marea sube por la noche. | La marée monte la nuit.
faro | phare | Se ve el faro desde aquí. | On voit le phare d'ici.
pescador | pêcheur | El pescador vuelve al puerto. | Le pêcheur revient au port.
gaviota | mouette | Una gaviota me robó el pan. | Une mouette m'a volé mon pain.
medusa | méduse | Me picó una medusa. | Une méduse m'a piqué.
al llegar | en arrivant | Al llegar, no había nadie. | En arrivant, il n'y avait personne.
nada más salir | à peine sorti | Nada más salir, me perdí. | À peine sorti, je me suis perdu.
inolvidable | inoubliable | Fue un viaje inolvidable. | Ce fut un voyage inoubliable.
listo | prêt, malin | ¿Estás listo para salir? | Tu es prêt à sortir ?`,
      d: dial("L'hôtel fantôme", 1.2, "A=lucia,B=ana", `A | ¿Qué tal tus vacaciones? | Comment étaient tes vacances ?
B | Inolvidables. Habíamos reservado un hotel con vistas al mar. | Inoubliables. On avait réservé un hôtel avec vue sur la mer.
A | ¡Qué envidia! | Quelle chance !
B | Espera. Al llegar, vimos que el hotel no existía. | Attends. En arrivant, on a vu que l'hôtel n'existait pas.
A | ¡No me lo creo! ¿Y qué hicisteis? | Je n'y crois pas ! Et qu'est-ce que vous avez fait ?
B | Un pescador nos alquiló su barco para dormir. | Un pêcheur nous a loué son bateau pour dormir.
A | Entonces sí teníais vistas al mar. | Alors vous aviez bien vue sur la mer.
B | Demasiadas. Subió la marea. | Un peu trop. La marée est montée.`, `Pourquoi n'ont-ils pas dormi à l'hôtel ? | Il n'existait pas | Il était complet | Il était trop cher
Où ont-ils dormi ? | Sur un bateau | Sur la plage | Dans la voiture`),
    }),
    lecon("plage-2", "Regrets et reproches", "debería haber…", {
      n: [
        note("Le regret : <b>debería haber</b> + participe (j'aurais dû). <b>Debería haber reservado</b> = j'aurais dû réserver. <b>Podrías haberme avisado</b> = tu aurais pu me prévenir.", "Deberíamos haber salido antes.", "Nous aurions dû partir plus tôt.",
          t("Debería ___ traído agua.", "J'aurais dû apporter de l'eau.", "haber"),
          q("« Tu aurais pu m'appeler » :", "Podrías haberme llamado. | Puedes haberme llamado. | Podrías me llamar.")),
        note("<b>¡Ojalá!</b> = si seulement, pourvu que ! Il vient de l'arabe. <b>Ojalá</b> + subjonctif présent pour un espoir possible (<b>ojalá haga sol</b>), + subjonctif imparfait pour un rêve (<b>ojalá estuviera allí</b>).", "¡Ojalá haga sol mañana!", "Pourvu qu'il fasse beau demain !",
          t("¡Ojalá ___ pronto! (venir, él)", "Pourvu qu'il vienne vite !", "venga"),
          q("Tu rêves d'être à la plage :", "¡Ojalá estuviera en la playa! | ¡Ojalá estoy en la playa! | ¡Ojalá estaré en la playa!")),
      ],
      mots: `ojalá | pourvu que, si seulement | Ojalá tengas razón. | Pourvu que tu aies raison.
arrepentirse | regretter | No sirve de nada arrepentirse. | Ça ne sert à rien de regretter.
debería haber | j'aurais dû | Debería haber llamado antes. | J'aurais dû appeler avant.
decepción | déception | Fue una gran decepción. | Ce fut une grande déception.
decepcionado | déçu | Estoy un poco decepcionado. | Je suis un peu déçu.
desastre | désastre, catastrophe | El viaje fue un desastre. | Le voyage a été un désastre.
esperaba | j'attendais, j'espérais | Era mejor de lo que esperaba. | C'était mieux que ce que j'attendais.
peor que nunca | pire que jamais | La comida era peor que nunca. | La nourriture était pire que jamais.
quemarse | se brûler | Es fácil quemarse al sol. | On se brûle facilement au soleil.
sombra | ombre | Me quedo en la sombra. | Je reste à l'ombre.
cucaracha | cafard | Había una cucaracha en el baño. | Il y avait un cafard dans la salle de bains.
folleto | brochure, dépliant | El folleto mentía. | La brochure mentait.
mentir | mentir | No me gusta mentir. | Je n'aime pas mentir.
mentira | mensonge | ¡Eso es mentira! | C'est un mensonge !
por suerte | heureusement | Por suerte, encontramos un taxi. | Heureusement, nous avons trouvé un taxi.
merece la pena | ça en vaut la peine | El faro merece la pena. | Le phare en vaut la peine.`,
      d: dial("Le coup de soleil", 1.2, "A=diego,B=lucia", `A | Debería haberme puesto crema. | J'aurais dû mettre de la crème.
B | Te lo dije tres veces. | Je te l'ai dit trois fois.
A | Podrías habérmelo dicho cuatro. | Tu aurais pu me le dire quatre fois.
B | Diego, estás del color de una gamba. | Diego, tu es de la couleur d'une crevette.
A | Ojalá estuviera en la nevera, como ellas. | Si seulement j'étais au frigo, comme elles.
B | Ven a la sombra, anda. | Allez, viens à l'ombre.`, `Combien de fois Lucía l'a-t-elle prévenu ? | Trois | Quatre | Jamais
À quoi ressemble Diego ? | À une crevette | À une tomate | À un poisson`),
    }),
    lecon("plage-3", "Nature et environnement", "hay que proteger", {
      n: [
        note("La relative qui cherche quelque chose d'incertain → <b>subjonctif</b> : <b>busco una playa que esté limpia</b> (je cherche une plage qui soit propre, si elle existe). Quelque chose de connu → indicatif : <b>conozco una playa que está limpia</b>.", "Busco un hotel que admita perros.", "Je cherche un hôtel qui accepte les chiens.",
          q("Busco a alguien que ___ alemán.", "hable | habla | hablará"),
          q("Tengo un amigo que ___ alemán.", "habla | hable | hablara")),
        note("Le <b>gérondif</b> pour dire comment : <b>se aprende viajando</b> (on apprend en voyageant). Pas de « en » devant ! Et <b>sin</b> + infinitif pour le contraire : <b>sin hacer ruido</b>.", "Se ayuda recogiendo plástico.", "On aide en ramassant du plastique.",
          t("Se aprende ___. (viajar)", "On apprend en voyageant.", "viajando"),
          q("« Sans parler » :", "sin hablar | sin hablando | no hablando")),
      ],
      mots: `medio ambiente | environnement | Hay que cuidar el medio ambiente. | Il faut prendre soin de l'environnement.
naturaleza | nature | Me gusta la naturaleza. | J'aime la nature.
proteger | protéger | Queremos proteger la costa. | Nous voulons protéger la côte.
contaminación | pollution | La contaminación del aire es grave. | La pollution de l'air est grave.
contaminar | polluer | No hay que contaminar el mar. | Il ne faut pas polluer la mer.
reciclar | recycler | Es fácil reciclar el papel. | C'est facile de recycler le papier.
plástico | plastique | Hay plástico en la arena. | Il y a du plastique dans le sable.
residuos | déchets | Los residuos llegan al mar. | Les déchets arrivent à la mer.
tortuga | tortue | Vimos una tortuga enorme. | Nous avons vu une énorme tortue.
delfín | dauphin | Un delfín siguió el barco. | Un dauphin a suivi le bateau.
animal | animal | Es un animal muy listo. | C'est un animal très malin.
planta | plante, étage | Es una planta del desierto. | C'est une plante du désert.
incendio | incendie | Hubo un incendio en el bosque. | Il y a eu un incendie dans la forêt.
sequía | sécheresse | La sequía dura dos años. | La sécheresse dure depuis deux ans.
cambio climático | changement climatique | El cambio climático nos afecta a todos. | Le changement climatique nous touche tous.
voluntario | bénévole | Soy voluntario los domingos. | Je suis bénévole le dimanche.
desperdiciar | gaspiller | No hay que desperdiciar agua. | Il ne faut pas gaspiller l'eau.`,
      l: lect("Un dimanche utile", "Cada domingo, un grupo de voluntarios limpia la Playa del Faro. La idea fue de Lucía, que un día encontró una tortuga atrapada en una bolsa. «La liberamos entre tres personas. Aquella noche no pude dormir», recuerda. Buscaba a dos o tres personas que quisieran ayudar; vinieron cuarenta. En un año han recogido dos toneladas de residuos: botellas, zapatos, una lavadora y hasta una carta de amor. «La carta la guardamos —dice Lucía—. Lo demás lo reciclamos».", "Chaque dimanche, un groupe de bénévoles nettoie la plage du Phare. L'idée est venue de Lucía, qui a trouvé un jour une tortue prise dans un sac. « Nous l'avons libérée à trois. Cette nuit-là, je n'ai pas pu dormir », se souvient-elle. Elle cherchait deux ou trois personnes qui voudraient aider ; quarante sont venues. En un an, ils ont ramassé deux tonnes de déchets : des bouteilles, des chaussures, un lave-linge et même une lettre d'amour. « La lettre, nous l'avons gardée, dit Lucía. Le reste, nous l'avons recyclé. »", `Pourquoi Lucía a-t-elle commencé ? | Elle a trouvé une tortue piégée | Le maire l'a demandé | Elle s'ennuyait
Combien de personnes sont venues ? | Quarante | Trois | Deux
Qu'ont-ils gardé ? | Une lettre d'amour | Le lave-linge | Les bouteilles`),
    }),
    lecon("plage-4", "Rencontres", "seguimos en contacto", {
      n: [
        note("L'un l'autre : <b>nos vemos</b> (on se voit), <b>se escriben</b> (ils s'écrivent). Et <b>caer bien / mal</b>, qui marche comme gustar : <b>me cae bien</b> = je le trouve sympa.", "Tu amiga me cae muy bien.", "Je trouve ton amie très sympa.",
          q("« Il ne me revient pas » :", "Me cae mal. | Me caigo mal. | Se cae mal."),
          t("Pablo y Ana me ___ bien.", "Je trouve Pablo et Ana sympas.", "caen")),
        note("Devenir, en espagnol, a plusieurs mots : <b>ponerse</b> (humeur passagère : ponerse triste), <b>hacerse</b> (choix ou métier : hacerse médico), <b>volverse</b> (changement de caractère : volverse loco), <b>quedarse</b> (résultat : quedarse solo).", "Se hizo pescador y se volvió muy tranquilo.", "Il est devenu pêcheur et il est devenu très calme.",
          q("Estudió mucho y ___ médica.", "se hizo | se puso | se quedó"),
          q("Cuando oyó la noticia, ___ muy contento.", "se puso | se hizo | se volvió médico")),
      ],
      mots: `me cae bien | je le trouve sympa | Tu primo me cae bien. | Je trouve ton cousin sympa.
seguir en contacto | rester en contact | Queremos seguir en contacto. | Nous voulons rester en contact.
presumido | vaniteux, crâneur | Es guapo, pero muy presumido. | Il est beau, mais très crâneur.
cariñoso | affectueux | Es un perro muy cariñoso. | C'est un chien très affectueux.
sincero | sincère | Sé sincero conmigo. | Sois sincère avec moi.
egoísta | égoïste | No seas egoísta. | Ne sois pas égoïste.
generoso | généreux | Fue muy generoso con nosotros. | Il a été très généreux avec nous.
celoso | jaloux | Está celoso de su hermano. | Il est jaloux de son frère.
carácter | caractère | Tiene un carácter fuerte. | Il a un caractère fort.
ligar | draguer | Intentaba ligar con la guía. | Il essayait de draguer la guide.
enamorarse | tomber amoureux | Es fácil enamorarse en verano. | C'est facile de tomber amoureux en été.
romper con | rompre avec | Ana quiere romper con Luis. | Ana veut rompre avec Luis.
relación | relation | Tienen una buena relación. | Ils ont une bonne relation.
de acuerdo con | d'accord avec, selon | No estoy de acuerdo con ella. | Je ne suis pas d'accord avec elle.
desconocido | inconnu | Habló con un desconocido. | Il a parlé avec un inconnu.
casualidad | hasard, coïncidence | ¡Qué casualidad verte aquí! | Quelle coïncidence de te voir ici !`,
      d: dial("Quelle coïncidence !", 1.22, "A=marta,B=javier", `A | ¡Javier! ¡Qué casualidad! ¿Tú también de vacaciones? | Javier ! Quelle coïncidence ! Toi aussi en vacances ?
B | Sí, buscaba un sitio donde no conociera a nadie. | Oui, je cherchais un endroit où je ne connaîtrais personne.
A | Vaya. Pues Pablo está en la sombrilla de al lado. | Ah. Eh bien, Pablo est sous le parasol d'à côté.
B | ¿Con la guitarra? | Avec la guitare ?
A | Con la guitarra. | Avec la guitare.
B | ¿Hay otra playa cerca? | Il y a une autre plage près d'ici ?
A | Sí, pero allí está Elena con cuarenta voluntarios. | Oui, mais là-bas il y a Elena avec quarante bénévoles.`, `Que cherchait Javier ? | La solitude | Ses voisins | Une guitare
Qui est tout près de lui ? | Pablo et sa guitare | Elena | Personne`),
    }),
    lecon("plage-5", "Camping et montagne", "cuanto más subes…", {
      n: [
        note("<b>Cuanto más… más…</b> = plus… plus… : <b>cuanto más</b> subes, <b>más</b> frío hace = plus tu montes, plus il fait froid. Et <b>cuanto menos… menos…</b> = moins… moins…", "Cuanto más camino, más hambre tengo.", "Plus je marche, plus j'ai faim.",
          t("___ más practicas, mejor hablas.", "Plus tu pratiques, mieux tu parles.", "Cuanto"),
          q("« Plus je dors, plus je suis fatigué » :", "Cuanto más duermo, más cansado estoy. | Más duermo, más cansado estoy. | Tanto más duermo que cansado.")),
        note("<b>Tan… que</b> avec un adjectif, <b>tanto/tanta/tantos/tantas… que</b> avec un nom : estaba <b>tan</b> cansado <b>que</b> me dormí ; había <b>tantas</b> estrellas <b>que</b> no dormí.", "Hacía tanto calor que nos bañamos.", "Il faisait si chaud qu'on s'est baignés.",
          t("Había ___ mosquitos que nos fuimos.", "Il y avait tellement de moustiques qu'on est partis.", "tantos"),
          q("Choisis :", "Era tan bonito que lloré. | Era tanto bonito que lloré. | Era tan bonito como lloré.")),
      ],
      mots: `mochilero | routard | El mochilero duerme en la playa. | Le routard dort sur la plage.
fogata | feu de camp | Hicimos una fogata. | On a fait un feu de camp.
cantimplora | gourde | La cantimplora está vacía. | La gourde est vide.
cima | sommet | Llegamos a la cima a las ocho. | On est arrivés au sommet à huit heures.
refugio | refuge | Dormimos en un refugio. | On a dormi dans un refuge.
picnic | pique-nique | Hacemos un picnic en el bosque. | On fait un pique-nique dans la forêt.
nevera portátil | glacière | La bebida está en la nevera portátil. | La boisson est dans la glacière.
prismáticos | jumelles | Vi un águila con los prismáticos. | J'ai vu un aigle avec les jumelles.
excursionista | randonneur | Un excursionista nos ayudó. | Un randonneur nous a aidés.
sudor | sueur | Tengo la frente llena de sudor. | J'ai le front plein de sueur.
ampolla | ampoule (au pied) | Tengo una ampolla en el pie. | J'ai une ampoule au pied.
repelente | anti-moustique | Olvidé el repelente. | J'ai oublié l'anti-moustique.
empinado | raide, pentu | El camino es muy empinado. | Le chemin est très raide.
estrellado | étoilé | El cielo estaba estrellado. | Le ciel était étoilé.
montar la tienda | monter la tente | Tardamos una hora en montar la tienda. | On a mis une heure à monter la tente.
al aire libre | en plein air | Me gusta dormir al aire libre. | J'aime dormir en plein air.`,
      l: lect("La nuit au sommet", "Subimos a la cima de noche para ver salir el sol. El camino era tan empinado que nadie hablaba. Cuanto más subíamos, más frío hacía. A las cinco llegamos y nos sentamos en silencio. Había tantas estrellas que mi hermano apagó la linterna. A las siete, por fin, todo se volvió naranja. Hice cien fotos. Al bajar, me di cuenta: había dejado el dedo delante de la cámara en todas. Mi hermano se rio tanto que se cayó. «No importa —me dijo—, las mejores fotos las llevamos dentro».", "On est montés au sommet de nuit pour voir le lever du soleil. Le chemin était si raide que personne ne parlait. Plus on montait, plus il faisait froid. À cinq heures on est arrivés et on s'est assis en silence. Il y avait tant d'étoiles que mon frère a éteint la lampe. À sept heures, enfin, tout est devenu orange. J'ai fait cent photos. En redescendant, je m'en suis rendu compte : j'avais laissé mon doigt devant l'objectif sur toutes. Mon frère a tellement ri qu'il est tombé. « Ce n'est pas grave, m'a-t-il dit, les meilleures photos, on les porte en nous. »", `Pourquoi personne ne parlait ? | Le chemin était trop raide | Ils étaient fâchés | Il pleuvait
Quel est le problème des photos ? | Un doigt devant l'objectif | Il faisait trop noir | L'appareil est tombé`),
    }),
  ],
  mission: { titre: "Mission : ta meilleure histoire", lieu: "La Playa del Faro", role: "veut tout savoir de tes vacances", lignes: [
    dit("¡Siéntate en la sombra! Cuéntame tu último viaje.", "Assieds-toi à l'ombre ! Raconte-moi ton dernier voyage."),
    libre("Commence ton récit (Fui a… / Fuimos a…)", "(fui|fuimos|viaj|estuve|estuvimos)", "Fui a Portugal con unos amigos.", "¡Qué bonito! ¿Y qué tal el hotel?", "Que c'est beau ! Et l'hôtel, c'était comment ?"),
    dit("¿El hotel era como en el folleto?", "L'hôtel était comme sur la brochure ?"),
    choix(["Era peor de lo que esperaba.", "¡Los folletos siempre mienten!", "Les brochures mentent toujours !"], ["Era mejor de lo que esperaba.", "¡Qué suerte!", "Quelle chance !"], ["!Era más peor que yo esperé.", "¿Más peor?", "Peor veut déjà dire « plus mauvais » : peor de lo que esperaba."]),
    dit("¿Y pasó algo raro?", "Et il s'est passé quelque chose de bizarre ?"),
    choix(["Al llegar, me robó el bocadillo una gaviota.", "¡Conozco a esa gaviota!", "Je connais cette mouette !"], ["!Al llegando, me robó una gaviota.", "¿Al llegando?", "Al + infinitif : al llegar."], ["Nada más salir, nos perdimos.", "¡Las mejores vacaciones empiezan así!", "Les meilleures vacances commencent comme ça !"]),
    dit("¿Te arrepientes de algo?", "Tu regrettes quelque chose ?"),
    choix(["Debería haberme quedado más días.", "Siempre pasa lo mismo.", "C'est toujours pareil."], ["!Debería quedar más días ayer.", "¿Ayer? ¿Más días?", "J'aurais dû rester : debería haberme quedado."], ["No, fue inolvidable.", "¡Así me gusta!", "Voilà ce que j'aime !"]),
    dit("¿Conociste a alguien simpático?", "Tu as rencontré quelqu'un de sympa ?"),
    choix(["Sí, un pescador que me cayó muy bien.", "¿Seguís en contacto?", "Vous êtes restés en contact ?"], ["!Sí, un pescador que se cayó muy bien.", "¿Se cayó? ¿Al agua?", "Se cayó = il est tombé. Sympa à mes yeux : me cayó bien."]),
    dit("Mira qué cielo. ¿Qué te gustaría hacer mañana?", "Regarde ce ciel. Qu'aimerais-tu faire demain ?"),
    libre("Exprime un espoir ou une envie (Ojalá…, Me gustaría…)", "(ojala|gustaria|quiero|querria|apetece|encantaria)", "Ojalá haga sol. Me gustaría ver delfines.", "¡Ojalá! Salimos a las siete.", "Pourvu que ! On part à sept heures."),
  ] },
});

// ───────────────────────────── 5. LA LOCATION DE VOITURE ─────────────────────────────
window.QUARTIERS_B1.push({
  id: "location", nom: "Coches Rápidos", situation: "Louer, conduire, trouver sa route", niveau: "B1", guide: "carmen", dessin: "location", couleur: "#e05d3d",
  bonjour: ["¿Coche pequeño, mediano o descapotable?", "Mon cousin a une agence de location, je l'aide cet été. Contrats, routes, contretemps : tu vas tout savoir gérer."],
  lecons: [
    lecon("location-1", "Louer une voiture", "con tal de que…", {
      n: [
        note("Les conditions : <b>siempre que</b> ou <b>con tal de que</b> (à condition que), <b>a no ser que</b> (à moins que) + subjonctif. Et <b>por si acaso</b> = au cas où, tout seul à la fin de la phrase.", "Puede salir de España, siempre que nos avise.", "Vous pouvez sortir d'Espagne, à condition de nous prévenir.",
          t("Te lo presto siempre que ___ cuidado. (tener, tú)", "Je te le prête à condition que tu fasses attention.", "tengas"),
          q("« Au cas où » :", "por si acaso | por casualidad | a no ser que")),
        note("<b>Cualquier</b> = n'importe quel : <b>cualquier coche</b>, <b>cualquier día</b>. Après le nom ou tout seul, il gagne un a : <b>un día cualquiera</b>. <b>Cualquiera puede hacerlo</b> = n'importe qui peut le faire.", "Llámeme a cualquier hora.", "Appelez-moi à n'importe quelle heure.",
          q("« N'importe quel jour » :", "cualquier día | cualquiera día | cada día"),
          t("___ puede conducir esto.", "N'importe qui peut conduire ça.", "cualquiera")),
      ],
      mots: `alquiler de coches | location de voitures | Busco un alquiler de coches. | Je cherche une location de voitures.
conducir | conduire | No sé conducir. | Je ne sais pas conduire.
conductor | conducteur | El conductor tiene más de 25 años. | Le conducteur a plus de 25 ans.
permiso de conducir | permis de conduire | Su permiso de conducir, por favor. | Votre permis de conduire, s'il vous plaît.
automático | automatique | Prefiero un coche automático. | Je préfère une voiture automatique.
marcha | vitesse (boîte) | No entra la marcha atrás. | La marche arrière ne passe pas.
maletero | coffre | No cabe nada en el maletero. | Rien ne rentre dans le coffre.
asiento trasero | siège arrière | El niño va en el asiento trasero. | L'enfant est sur le siège arrière.
volante | volant | Las manos en el volante. | Les mains sur le volant.
depósito | réservoir, caution | El depósito está lleno. | Le réservoir est plein.
arañazo | rayure, égratignure | Ya había un arañazo aquí. | Il y avait déjà une rayure ici.
devolución | restitution, retour | La devolución es a las doce. | La restitution est à midi.
descapotable | décapotable | ¡Quiero el descapotable! | Je veux la décapotable !
por si acaso | au cas où | Llevo un mapa por si acaso. | J'ai une carte au cas où.
siempre que | à condition que | Vale, siempre que pagues tú. | D'accord, à condition que tu paies.
suplemento | supplément | Hay un suplemento de diez euros. | Il y a un supplément de dix euros.`,
      d: dial("La toute petite voiture", 1.22, "A=carmen,B=pablo", `A | Aquí tiene su coche. El más barato, como pidió. | Voici votre voiture. La moins chère, comme vous l'avez demandé.
B | ¿Esto es un coche? ¿Dónde está el maletero? | C'est une voiture, ça ? Où est le coffre ?
A | Lo tiene en la mano. | Vous l'avez dans la main.
B | Pensaba que era una caja de zapatos. | Je pensais que c'était une boîte à chaussures.
A | Si quiere, tengo un descapotable por veinte euros más. | Si vous voulez, j'ai une décapotable pour vingt euros de plus.
B | ¿Y si llueve? | Et s'il pleut ?
A | Lleve un paraguas, por si acaso. | Prenez un parapluie, au cas où.`, `Que dit Pablo de la voiture ? | Qu'elle est minuscule | Qu'elle est trop chère | Qu'elle est belle
Que propose Carmen ? | Une décapotable | Un vélo | Un coffre plus grand`),
    }),
    lecon("location-2", "Sur la route", "sigue hasta que veas", {
      n: [
        note("<b>Hasta que</b> (jusqu'à ce que) + subjonctif si c'est à venir : <b>sigue hasta que veas el puente</b>. <b>Antes de que</b> + subjonctif toujours : <b>antes de que llegue</b>. <b>Mientras</b> + subjonctif = tant que.", "Sigue recto hasta que llegues al faro.", "Continue tout droit jusqu'à ce que tu arrives au phare.",
          t("Espera hasta que ___ verde. (estar)", "Attends jusqu'à ce que ce soit vert.", "esté"),
          q("Vámonos antes de que ___.", "llueva | llueve | lloverá")),
        note("Le lieu précis : <b>a dos kilómetros de</b> (à deux kilomètres de), <b>al fondo</b> (au fond), <b>a mano derecha</b> (sur la droite), <b>dar la vuelta</b> (faire demi-tour).", "Está a dos kilómetros, a mano derecha.", "C'est à deux kilomètres, sur la droite.",
          q("Tu t'es trompé de route. Tu dois :", "dar la vuelta | dar una fiesta | dar las gracias"),
          t("El pueblo está ___ diez kilómetros.", "Le village est à dix kilomètres.", "a")),
      ],
      mots: `carretera | route | La carretera está cortada. | La route est coupée.
autopista | autoroute | La autopista es de pago. | L'autoroute est payante.
peaje | péage | El peaje cuesta seis euros. | Le péage coûte six euros.
atasco | embouteillage | Hay un atasco enorme. | Il y a un énorme embouteillage.
rotonda | rond-point | En la rotonda, a la izquierda. | Au rond-point, à gauche.
cruce | carrefour | Gira en el próximo cruce. | Tourne au prochain carrefour.
curva | virage | ¡Cuidado con la curva! | Attention au virage !
señal | panneau, signal | No he visto la señal. | Je n'ai pas vu le panneau.
desvío | déviation | Hay un desvío por obras. | Il y a une déviation à cause de travaux.
obras | travaux | Las obras terminan en junio. | Les travaux se terminent en juin.
gasolinera | station-service | ¿Hay una gasolinera cerca? | Il y a une station-service près d'ici ?
atajo | raccourci | Conozco un atajo. | Je connais un raccourci.
perderse | se perdre | Es imposible perderse. | Il est impossible de se perdre.
dar la vuelta | faire demi-tour | Tenemos que dar la vuelta. | Nous devons faire demi-tour.
hasta que | jusqu'à ce que | Sigue hasta que veas el mar. | Continue jusqu'à ce que tu voies la mer.
adelantamiento | dépassement | Fue un adelantamiento peligroso. | Ce fut un dépassement dangereux.`,
      d: dial("Je connais un raccourci", 1.22, "A=diego,B=ana", `A | No hace falta mapa. Conozco un atajo. | Pas besoin de carte. Je connais un raccourci.
B | La última vez que dijiste eso, acabamos en Portugal. | La dernière fois que tu as dit ça, on a fini au Portugal.
A | Fue un viaje precioso. | C'était un voyage magnifique.
B | Íbamos al supermercado, Diego. | On allait au supermarché, Diego.
A | Sigue recto hasta que veas una rotonda. | Continue tout droit jusqu'à ce que tu voies un rond-point.
B | Veo una vaca. | Je vois une vache.
A | Entonces gira en la vaca. | Alors tourne à la vache.`, `Où avaient-ils fini la dernière fois ? | Au Portugal | Au supermarché | En France
Que voit Ana ? | Une vache | Un rond-point | La mer`),
    }),
    lecon("location-3", "Contretemps", "a pesar de", {
      n: [
        note("<b>A pesar de</b> + nom ou infinitif = malgré : <b>a pesar de la lluvia</b>. <b>En vez de</b> = au lieu de : <b>en vez de llorar, llama a la grúa</b>. <b>Gracias a</b> pour une cause heureuse, <b>por culpa de</b> pour une malheureuse.", "A pesar del atasco, llegamos a tiempo.", "Malgré l'embouteillage, nous sommes arrivés à temps.",
          q("« Malgré le froid » :", "a pesar del frío | aunque el frío | en vez del frío"),
          t("En ___ de esperar, vamos andando.", "Au lieu d'attendre, allons-y à pied.", "vez")),
        note("Faire une supposition avec le <b>futur</b> : <b>¿Dónde está Ana? — Estará en casa</b> (elle doit être chez elle). Au passé, le conditionnel : <b>serían las tres</b> (il devait être trois heures).", "No contesta. Estará conduciendo.", "Il ne répond pas. Il doit être en train de conduire.",
          q("« Il doit être dix heures » :", "Serán las diez. | Son de las diez. | Fueron las diez."),
          t("No está aquí. ___ en el taller. (estar)", "Il n'est pas là. Il doit être au garage.", "estará")),
      ],
      mots: `imprevisto | imprévu | Ha surgido un imprevisto. | Un imprévu est survenu.
surgir | survenir | Puede surgir un problema. | Un problème peut survenir.
a pesar de | malgré | Salimos a pesar de la tormenta. | Nous sortons malgré l'orage.
en vez de | au lieu de | Ven en vez de llamar. | Viens au lieu d'appeler.
quedarse atrapado | rester coincé | Es horrible quedarse atrapado en un ascensor. | C'est horrible de rester coincé dans un ascenseur.
empujar | pousser | ¿Me ayudas a empujar el coche? | Tu m'aides à pousser la voiture ?
tirar | tirer, jeter | Hay que tirar de la puerta. | Il faut tirer la porte.
rueda de repuesto | roue de secours | No hay rueda de repuesto. | Il n'y a pas de roue de secours.
chaleco | gilet | Ponte el chaleco amarillo. | Mets le gilet jaune.
barro | boue | El coche está lleno de barro. | La voiture est pleine de boue.
asustado | effrayé | El perro parece asustado. | Le chien a l'air effrayé.
calmarse | se calmer | Hay que calmarse un poco. | Il faut se calmer un peu.
solucionar | résoudre, régler | Lo vamos a solucionar juntos. | On va régler ça ensemble.
apañarse | se débrouiller | No es fácil apañarse solo. | Ce n'est pas facile de se débrouiller seul.
de todas formas | de toute façon | De todas formas, ya es tarde. | De toute façon, il est déjà tard.
estará | il doit être, il sera | Estará en la oficina. | Il doit être au bureau.`,
      l: lect("Avis en ligne", "Dos estrellas. Alquilamos un coche para tres días. En la foto era un descapotable rojo; en realidad era rojo por el óxido y descapotable por accidente. A pesar de todo, lo aceptamos. El segundo día nos quedamos atrapados en el barro. En vez de una grúa, la empresa mandó a un primo con un burro. Tengo que reconocer que el burro era muy profesional. Doy una estrella al burro y otra a Carmen, que nos devolvió el dinero y nos invitó a cenar.", "Deux étoiles. Nous avons loué une voiture pour trois jours. Sur la photo, c'était une décapotable rouge ; en réalité, elle était rouge à cause de la rouille et décapotable par accident. Malgré tout, nous l'avons acceptée. Le deuxième jour, nous sommes restés coincés dans la boue. Au lieu d'une dépanneuse, l'entreprise a envoyé un cousin avec un âne. Je dois reconnaître que l'âne était très professionnel. Je donne une étoile à l'âne et une autre à Carmen, qui nous a remboursés et nous a invités à dîner.", `Pourquoi la voiture était-elle rouge ? | À cause de la rouille | Elle était neuve | C'est la couleur de la marque
Qui est venu les aider ? | Un cousin et un âne | Une dépanneuse | La police
À qui va la deuxième étoile ? | À Carmen | Au cousin | À la voiture`),
    }),
    lecon("location-4", "Villes et villages", "cuyo castillo…", {
      r: redac("Ville ou village ?", 40, "Où vivrais-tu, si tu pouvais choisir ? Compare la ville et le village.", [
      ["Compare les deux", "\\b(mas|menos|tan|mejor|peor)\\b", "La ciudad es más ruidosa que el pueblo."],
      ["Donne un avantage et un inconvénient", "\\b(pero|aunque|sin embargo|en cambio)\\b", "En el pueblo hay paz, pero hay menos trabajo."],
      ["Dis où tu vivrais (conditionnel)", "\\b(viviria|me gustaria|preferiria|elegiria)\\b", "Yo viviría en un pueblo."],
      ["Explique pourquoi", "\\b(porque|ya que|por eso)\\b", "Porque necesito silencio."]],
      "En la ciudad hay más trabajo y más cines, pero la vida es más cara y hay mucho ruido. En el pueblo, en cambio, todo el mundo se conoce. Yo viviría en un pueblo cerca del mar, porque necesito silencio para dormir. Iría a la ciudad los fines de semana.",
      "En ville, il y a plus de travail et plus de cinémas, mais la vie est plus chère et il y a beaucoup de bruit. Au village, en revanche, tout le monde se connaît. Moi, je vivrais dans un village près de la mer, parce que j'ai besoin de silence pour dormir. J'irais en ville le week-end."),
      n: [
        note("Relier avec une préposition : <b>el pueblo en el que</b> nací, <b>la mujer con la que</b> hablé, <b>la razón por la que</b> vine. On garde l'article : <b>el / la / los / las que</b>.", "Es la calle por la que pasamos ayer.", "C'est la rue par laquelle nous sommes passés hier.",
          q("« La fille avec laquelle je danse » :", "la chica con la que bailo | la chica con que la bailo | la chica que bailo con"),
          t("Es la casa en ___ que nací.", "C'est la maison dans laquelle je suis né.", "la")),
        note("<b>Lo que</b> = ce que, ce qui : <b>lo que más me gusta</b> (ce que je préfère). <b>Lo</b> + adjectif = ce qui est… : <b>lo bueno</b> (le bon côté), <b>lo importante</b> (l'important).", "Lo que más me gusta es la gente.", "Ce que je préfère, ce sont les gens.",
          t("No entiendo lo ___ dices.", "Je ne comprends pas ce que tu dis.", "que"),
          q("« Le pire » (la pire chose) :", "lo peor | el peor cosa | la peor que")),
      ],
      mots: `aldea | hameau | Es una aldea de veinte casas. | C'est un hameau de vingt maisons.
habitante | habitant | Cada habitante conoce al alcalde. | Chaque habitant connaît le maire.
ayuntamiento | mairie | El ayuntamiento está en la plaza. | La mairie est sur la place.
alcalde | maire | El alcalde conoce a todos. | Le maire connaît tout le monde.
muralla | rempart | La muralla es del siglo doce. | Le rempart est du douzième siècle.
siglo | siècle | Es un puente del siglo quince. | C'est un pont du quinzième siècle.
torre | tour (bâtiment) | Desde la torre se ve el valle. | De la tour, on voit la vallée.
valle | vallée | El valle está verde en abril. | La vallée est verte en avril.
rodeado de | entouré de | Está rodeado de montañas. | Il est entouré de montagnes.
acogedor | accueillant | Es un pueblo muy acogedor. | C'est un village très accueillant.
animado | animé | El centro está muy animado. | Le centre est très animé.
tradición | tradition | Es una tradición muy antigua. | C'est une tradition très ancienne.
artesanía | artisanat | Compré artesanía local. | J'ai acheté de l'artisanat local.
lo que | ce que, ce qui | Eso es lo que quiero. | C'est ce que je veux.
lo mejor | le mieux | Lo mejor es la comida. | Le mieux, c'est la nourriture.
leyenda | légende | Hay una leyenda sobre la torre. | Il y a une légende sur la tour.`,
      d: dial("La légende de la tour", 1.22, "A=elena,B=carmen", `A | ¿Sabes la leyenda de esta torre? | Tu connais la légende de cette tour ?
B | No. ¿Hay fantasmas? | Non. Il y a des fantômes ?
A | Hay una princesa que espera a su novio desde el siglo quince. | Il y a une princesse qui attend son fiancé depuis le quinzième siècle.
B | ¿Y él no viene? | Et il ne vient pas ?
A | Dijo que conocía un atajo. | Il a dit qu'il connaissait un raccourci.
B | Me suena esa historia. | Cette histoire me dit quelque chose.
A | Lo mejor es que todavía lo buscan en Portugal. | Le mieux, c'est qu'on le cherche encore au Portugal.`, `Depuis quand la princesse attend-elle ? | Le XVe siècle | Un an | Hier
À qui fait penser le fiancé ? | À Diego et son raccourci | À Mateo | À Pablo`),
    }),
    lecon("location-5", "Comparer et choisir", "más caro de lo que pensaba", {
      n: [
        note("Pour comparer avec une idée ou une phrase : <b>más… de lo que</b> + verbe. Es <b>más caro de lo que</b> pensaba = c'est plus cher que je ne pensais. (Avec un simple nom, c'est <b>que</b> : más caro <b>que</b> el tren.)", "Es más fácil de lo que parece.", "C'est plus facile que ça en a l'air.",
          t("Es más grande de ___ creía.", "C'est plus grand que je ne croyais.", "lo que"),
          q("« C'est mieux que je ne pensais » :", "Es mejor de lo que pensaba. | Es mejor que pensaba de. | Es más mejor que lo pensaba.")),
        note("Avec un <b>nombre</b>, c'est <b>más de</b> : <b>más de</b> cien euros = plus de cent euros. Mais <b>no… más que</b> = ne… que : <b>no</b> tengo <b>más que</b> diez euros = je n'ai que dix euros.", "Cuesta más de doscientos euros.", "Ça coûte plus de deux cents euros.",
          t("Tardamos más ___ tres horas.", "On a mis plus de trois heures.", "de"),
          q("« Je n'ai que cinq minutes » :", "No tengo más que cinco minutos. | Tengo más de cinco minutos. | No tengo más de que cinco minutos.")),
      ],
      mots: `tarifa | tarif | La tarifa incluye el seguro. | Le tarif inclut l'assurance.
recargo | supplément | Hay un recargo por la noche. | Il y a un supplément la nuit.
kilometraje | kilométrage | El kilometraje es ilimitado. | Le kilométrage est illimité.
ilimitado | illimité | El tiempo no es ilimitado. | Le temps n'est pas illimité.
depósito lleno | plein (réservoir) | Hay que devolverlo con el depósito lleno. | Il faut la rendre avec le plein.
cambio manual | boîte manuelle | Prefiero el cambio manual. | Je préfère la boîte manuelle.
todoterreno | tout-terrain, 4×4 | Alquilamos un todoterreno. | On a loué un 4×4.
furgoneta | camionnette, fourgonnette | Cabe todo en la furgoneta. | Tout rentre dans la fourgonnette.
caravana | caravane | Viajan en caravana. | Ils voyagent en caravane.
silla infantil | siège enfant | Necesito una silla infantil. | J'ai besoin d'un siège enfant.
arañado | rayé | El lado izquierdo está arañado. | Le côté gauche est rayé.
comparar | comparer | Voy a comparar los precios. | Je vais comparer les prix.
rebajado | en promotion | Está rebajado esta semana. | C'est en promotion cette semaine.
conveniente | pratique, qui convient | Es la hora más conveniente. | C'est l'heure qui convient le mieux.
de sobra | largement, en trop | Tenemos tiempo de sobra. | On a largement le temps.
tener prisa | être pressé | No me gusta tener prisa. | Je n'aime pas être pressé.`,
      d: dial("Le prix qui grossit", 1.2, "A=carmen,B=pablo", `A | El coche cuesta veinte euros al día. | La voiture coûte vingt euros par jour.
B | ¡Es más barato de lo que pensaba! | C'est moins cher que je ne pensais !
A | Más el seguro, claro. | Plus l'assurance, bien sûr.
B | Claro. | Bien sûr.
A | Y hay un recargo por recogerlo aquí. | Et il y a un supplément pour la prendre ici.
B | ¿Dónde más se puede recoger? | On peut la prendre où, sinon ?
A | En ningún sitio. | Nulle part.
B | ¿Cuánto es en total? | Ça fait combien en tout ?
A | Un poco más de setenta. | Un peu plus de soixante-dix.
B | No tengo más que cincuenta. | Je n'ai que cinquante.
A | Entonces le recomiendo una bicicleta. | Alors je vous recommande un vélo.`, `Que pense Pablo du premier prix ? | C'est moins cher que prévu | C'est trop cher | C'est normal
Pourquoi le supplément est-il absurde ? | On ne peut la prendre nulle part ailleurs | La voiture est rayée | Il n'y a pas d'assurance
Combien a Pablo ? | Cinquante euros | Soixante-dix euros | Vingt euros`),
    }),
  ],
  mission: { titre: "Mission : la route des villages", lieu: "Coches Rápidos", role: "tient l'agence et reste au téléphone", lignes: [
    dit("¡Buenas! ¿Qué tipo de coche buscas?", "Salut ! Quel type de voiture cherches-tu ?"),
    choix(["Busco uno que sea barato y cómodo.", "Eso buscamos todos.", "C'est ce qu'on cherche tous."], ["!Busco uno que es barato y cómodo.", "¿Ya sabes cuál es?", "Tu ne sais pas s'il existe → subjonctif : que sea barato."], ["Cualquiera, siempre que tenga maletero.", "¡Qué fácil eres!", "Tu n'es pas difficile !"]),
    dit("¿Sales de la provincia?", "Tu sors de la province ?"),
    libre("Dis où tu vas (Voy a… / Quiero ir a…)", "(voy|quiero|ire|si|no)", "Sí, quiero ir a los pueblos del valle.", "Son preciosos. ¡Cuidado con las curvas!", "Ils sont magnifiques. Attention aux virages !"),
    dit("Fíjate: hay un arañazo aquí. Lo apunto.", "Regarde : il y a une rayure ici. Je le note."),
    choix(["Perfecto. ¿Y si tengo una avería?", "Me llamas a cualquier hora.", "Tu m'appelles à n'importe quelle heure."], ["!Perfecto. ¿Y si tendré una avería?", "¿Si tendrás?", "Après si, le présent : si tengo."]),
    dit("¿Sí? ¿Ya me llamas? ¡Si acabas de salir!", "Allô ? Tu m'appelles déjà ? Tu viens de partir !"),
    choix(["Me he quedado atrapado en el barro.", "¡Mando a mi primo con el burro!", "J'envoie mon cousin avec l'âne !"], ["Creo que me he perdido.", "¿Has seguido un atajo de Diego?", "Tu as suivi un raccourci de Diego ?"], ["!Me he perdido el coche en barro.", "¿Has perdido el coche?", "Coincé dans la boue : me he quedado atrapado en el barro."]),
    dit("Tranquilo. ¿Qué ves alrededor?", "Du calme. Qu'est-ce que tu vois autour ?"),
    libre("Décris le lieu (Hay…, Veo…, Estoy en…)", "(hay|veo|estoy|se ve)", "Veo una torre y muchas vacas.", "Ah, sí. Sigue recto hasta que veas el río.", "Ah oui. Continue tout droit jusqu'à ce que tu voies la rivière."),
    dit("¿Y qué es lo que más te gusta del viaje?", "Et qu'est-ce que tu préfères dans ce voyage ?"),
    choix(["Lo que más me gusta es la gente.", "Oh, ¡qué bonito!", "Oh, que c'est joli !"], ["Lo mejor es la comida.", "¡Por supuesto!", "Évidemment !"], ["!Que más me gusta es la gente.", "¿Que qué?", "« Ce que » = lo que : lo que más me gusta."]),
  ] },
});

// ───────────────────────────── 6. LES INFOS ─────────────────────────────
window.QUARTIERS_B1.push({
  id: "infos", nom: "Canal Puerto", situation: "Comprendre les infos", niveau: "B1", guide: "hugo", dessin: "infos", couleur: "#c2334d",
  bonjour: ["¡En directo desde Puerto Azul!", "Je présente les infos locales. Le journal parle vite et au passif : on va le démonter morceau par morceau."],
  lecons: [
    lecon("infos-1", "Le journal télévisé", "fue detenido", {
      n: [
        note("La voix passive des infos : <b>ser</b> + participe <b>accordé</b> : <b>la ley fue aprobada</b>, <b>los ladrones fueron detenidos</b>. À l'oral, on préfère « ellos » sans sujet : <b>detuvieron a los ladrones</b>.", "Dos hombres fueron detenidos anoche.", "Deux hommes ont été arrêtés hier soir.",
          q("La exposición ___ por el alcalde.", "fue inaugurada | fue inaugurado | ha inaugurada"),
          t("El ladrón fue detenido ___ la policía.", "Le voleur a été arrêté par la police.", "por")),
        note("Prudence de journaliste : <b>según</b> (selon), <b>al parecer</b> (apparemment), <b>presunto</b> (présumé), <b>podría haber</b> + participe (aurait). Ils disent : « on n'est pas sûrs ».", "Según la policía, no hubo heridos.", "Selon la police, il n'y a pas eu de blessés.",
          q("« Apparemment » :", "al parecer | por ejemplo | sin embargo"),
          t("___ los vecinos, hubo un ruido.", "Selon les voisins, il y a eu un bruit.", "según")),
      ],
      mots: `noticias | informations, journal | Veo las noticias a las nueve. | Je regarde les infos à neuf heures.
periodista | journaliste | La periodista habla muy rápido. | La journaliste parle très vite.
en directo | en direct | Estamos en directo. | Nous sommes en direct.
titular | gros titre | Solo he leído el titular. | Je n'ai lu que le gros titre.
suceso | fait divers | Fue un suceso muy raro. | Ce fut un fait divers très étrange.
detener | arrêter | Van a detener al ladrón. | Ils vont arrêter le voleur.
detenido | arrêté | Fue detenido esta mañana. | Il a été arrêté ce matin.
sospechoso | suspect | El sospechoso llevaba un sombrero. | Le suspect portait un chapeau.
robo | vol (délit) | El robo ocurrió anoche. | Le vol a eu lieu hier soir.
ocurrir | se produire | Puede ocurrir otra vez. | Ça peut se reproduire.
investigar | enquêter | La policía va a investigar. | La police va enquêter.
juez | juge | El juez no lo cree. | Le juge ne le croit pas.
según | selon | Según él, es mentira. | Selon lui, c'est un mensonge.
al parecer | apparemment | Al parecer, nadie vio nada. | Apparemment, personne n'a rien vu.
prensa | presse | La prensa habla de él. | La presse parle de lui.
reportaje | reportage | Es un reportaje sobre el puerto. | C'est un reportage sur le port.`,
      d: dial("En direct du port", 1.24, "A=hugo,B=marta", `A | Marta, estamos en directo. ¿Qué ha ocurrido? | Marta, nous sommes en direct. Que s'est-il passé ?
B | Buenas noches, Hugo. Al parecer, ha habido un robo en la pescadería. | Bonsoir, Hugo. Apparemment, il y a eu un vol à la poissonnerie.
A | ¿Se sabe quién es el sospechoso? | Sait-on qui est le suspect ?
B | Según los testigos, es pequeño, blanco y volaba. | Selon les témoins, il est petit, blanc et il volait.
A | ¿Una gaviota? | Une mouette ?
B | La policía no confirma nada. Pero fue vista con dos sardinas. | La police ne confirme rien. Mais elle a été vue avec deux sardines.`, `Où a eu lieu le vol ? | À la poissonnerie | À la banque | Au port
Qui est le suspect ? | Une mouette | Un homme en blanc | Un pilote`),
    }),
    lecon("infos-2", "Politique et société", "la mayoría cree", {
      n: [
        note("Les chiffres dans les infos : <b>el veinte por ciento</b> (20 %), <b>la mitad</b> (la moitié), <b>un tercio</b> (un tiers), <b>la mayoría de</b> (la plupart de), <b>más de</b> + nombre (plus de). Attention : <b>más de</b> cien, pas « más que ».", "Más de la mitad está en contra.", "Plus de la moitié est contre.",
          t("Vinieron más ___ mil personas.", "Plus de mille personnes sont venues.", "de"),
          q("50 % :", "la mitad | un tercio | el medio")),
        note("<b>Estar a favor de</b> (être pour), <b>estar en contra de</b> (être contre). Suivi d'un fait à venir : <b>estoy en contra de que cierren el puerto</b> (subjonctif, bien sûr).", "Estoy a favor de la propuesta.", "Je suis pour la proposition.",
          q("« Je suis contre » :", "Estoy en contra. | Soy contra. | Estoy contrario de."),
          t("Estoy a ___ de los trenes.", "Je suis pour les trains.", "favor")),
      ],
      mots: `gobierno | gouvernement | El gobierno prepara una ley. | Le gouvernement prépare une loi.
ley | loi | La nueva ley sale en mayo. | La nouvelle loi sort en mai.
elecciones | élections | Las elecciones son en junio. | Les élections sont en juin.
votar | voter | Voy a votar por primera vez. | Je vais voter pour la première fois.
partido político | parti politique | Es un partido político nuevo. | C'est un nouveau parti politique.
ciudadano | citoyen | Cada ciudadano puede opinar. | Chaque citoyen peut donner son avis.
derecho | droit | Es un derecho de todos. | C'est un droit pour tous.
manifestación | manifestation | La manifestación fue tranquila. | La manifestation a été calme.
paro | chômage | El paro ha bajado. | Le chômage a baissé.
en paro | au chômage | Mi hermana está en paro. | Ma sœur est au chômage.
encuesta | sondage | Según una encuesta, no. | Selon un sondage, non.
mayoría | majorité, la plupart | La mayoría está contenta. | La plupart sont contents.
mitad | moitié | La mitad no votó. | La moitié n'a pas voté.
a favor de | pour, en faveur de | Estoy a favor de la idea. | Je suis pour l'idée.
en contra de | contre | Todos están en contra de la ley. | Tous sont contre la loi.
debate | débat | Fue un debate muy largo. | Ce fut un très long débat.`,
      l: lect("Le port fermé aux voitures ?", "El ayuntamiento de Puerto Azul quiere cerrar el paseo del puerto a los coches. Según una encuesta publicada ayer, más de la mitad de los vecinos está a favor. «Habrá menos ruido y más niños en la calle», opina una maestra. Los comerciantes no lo tienen tan claro: un tercio teme perder clientes. El alcalde ha prometido que no se tomará ninguna decisión hasta que hable con todos. La gaviota del puerto, protagonista de varios robos, no ha querido hacer declaraciones.", "La mairie de Puerto Azul veut fermer la promenade du port aux voitures. Selon un sondage publié hier, plus de la moitié des habitants y est favorable. « Il y aura moins de bruit et plus d'enfants dans la rue », estime une institutrice. Les commerçants en sont moins sûrs : un tiers craint de perdre des clients. Le maire a promis qu'aucune décision ne serait prise avant qu'il ait parlé avec tout le monde. La mouette du port, auteure de plusieurs vols, n'a pas souhaité faire de déclaration.", `Combien d'habitants sont pour ? | Plus de la moitié | Un tiers | Tous
Que craignent des commerçants ? | De perdre des clients | Le bruit | La mouette
Quand décidera-t-on ? | Après avoir parlé avec tous | Demain | C'est déjà fait`),
    }),
    lecon("infos-3", "Argumenter simplement", "por un lado…", {
      r: redac("Pour ou contre", 45, "Faut-il interdire le téléphone à l'école ? Donne ton avis avec deux raisons.", [
      ["Donne ton avis", "\\b(creo que|pienso que|en mi opinion|me parece que|no creo que)\\b", "Creo que es una buena idea."],
      ["Donne une première raison", "\\b(primero|en primer lugar|por un lado|porque)\\b", "En primer lugar, distrae mucho."],
      ["Donne une deuxième raison ou l'autre côté", "\\b(ademas|por otro lado|en segundo lugar|sin embargo|tambien)\\b", "Además, los niños hablan más."],
      ["Conclus", "\\b(por eso|en conclusion|en resumen|asi que|por lo tanto)\\b", "Por eso estoy a favor."]],
      "En mi opinión, es una buena idea prohibir el móvil en clase. En primer lugar, los alumnos escuchan mejor cuando no tienen la pantalla delante. Además, en el recreo hablan y juegan más. Sin embargo, el móvil puede ser útil para buscar información. Por eso creo que el profesor debería decidir cuándo se usa.",
      "À mon avis, interdire le portable en classe est une bonne idée. D'abord, les élèves écoutent mieux quand ils n'ont pas l'écran devant eux. En plus, à la récréation, ils parlent et jouent davantage. Cependant, le portable peut être utile pour chercher des informations. C'est pourquoi je crois que le professeur devrait décider quand on l'utilise."),
      n: [
        note("Construire son avis : <b>por un lado… por otro lado…</b> (d'un côté, de l'autre), <b>en primer lugar</b> (premièrement), <b>por ejemplo</b>, <b>en conclusión</b>. Et pour nuancer : <b>depende de</b> (ça dépend de).", "Por un lado es barato; por otro lado, es lento.", "D'un côté, c'est bon marché ; de l'autre, c'est lent.",
          q("« Ça dépend » :", "Depende. | Pende. | Es dependiente."),
          t("Por un ___ sí, por otro no.", "D'un côté oui, de l'autre non.", "lado")),
        note("Comparer des quantités : <b>cuanto más… más…</b> (plus… plus…), <b>cada vez más</b> (de plus en plus), <b>cada vez menos</b>. <b>Cada vez hay más gente</b> = il y a de plus en plus de monde.", "Cuanto más leo, más aprendo.", "Plus je lis, plus j'apprends.",
          t("___ más duermo, más cansado estoy.", "Plus je dors, plus je suis fatigué.", "cuanto"),
          q("« De plus en plus cher » :", "cada vez más caro | más y más vez caro | siempre más de caro")),
      ],
      mots: `argumento | argument | Es un buen argumento. | C'est un bon argument.
por un lado | d'un côté | Por un lado, tienes razón. | D'un côté, tu as raison.
en primer lugar | premièrement | En primer lugar, es peligroso. | Premièrement, c'est dangereux.
depende | ça dépend | ¿Es caro? Depende. | C'est cher ? Ça dépend.
ventaja | avantage | La ventaja es el precio. | L'avantage, c'est le prix.
desventaja | inconvénient | Tiene una desventaja: el ruido. | Il a un inconvénient : le bruit.
convencer | convaincre | No me vas a convencer. | Tu ne vas pas me convaincre.
convencido | convaincu | No estoy convencido. | Je ne suis pas convaincu.
exagerar | exagérer | No hay que exagerar. | Il ne faut pas exagérer.
cada vez más | de plus en plus | Hay cada vez más turistas. | Il y a de plus en plus de touristes.
cuanto más | plus… (plus) | Cuanto más corro, más me duele. | Plus je cours, plus j'ai mal.
en cambio | en revanche | Yo, en cambio, prefiero el tren. | Moi, en revanche, je préfère le train.
punto de vista | point de vue | Es otro punto de vista. | C'est un autre point de vue.
prejuicio | préjugé | Es un prejuicio muy común. | C'est un préjugé très courant.
justo | juste | No me parece justo. | Ça ne me semble pas juste.
sociedad | société | La sociedad cambia rápido. | La société change vite.`,
      d: dial("Pour ou contre les touristes", 1.24, "A=lucia,B=javier", `A | Por un lado, los turistas traen dinero. | D'un côté, les touristes apportent de l'argent.
B | Y por otro lado, traen maletas con ruedas a las tres de la mañana. | Et de l'autre, ils apportent des valises à roulettes à trois heures du matin.
A | No exageres. Mi café vive de ellos. | N'exagère pas. Mon café vit grâce à eux.
B | Cada vez hay más. Ya no encuentro sitio en la playa. | Il y en a de plus en plus. Je ne trouve plus de place à la plage.
A | ¿Y tú qué eres cuando viajas? | Et toi, tu es quoi quand tu voyages ?
B | Yo soy un viajero. Es muy distinto. | Moi, je suis un voyageur. C'est très différent.
A | Claro, claro. | Bien sûr, bien sûr.`, `Quel est l'argument de Lucía ? | Ils font vivre son café | Ils sont silencieux | Ils sont peu nombreux
Que dit Javier de lui-même ? | Qu'il est voyageur, pas touriste | Qu'il ne voyage jamais | Qu'il est commerçant`),
    }),
    lecon("infos-4", "Culture et sport à la radio", "acaba de estrenarse", {
      n: [
        note("Dater dans les infos : <b>a principios de</b> (au début de), <b>a mediados de</b> (au milieu de), <b>a finales de</b> (à la fin de), <b>dentro de</b> (dans, délai), <b>a partir de</b> (à partir de).", "El festival será a finales de julio.", "Le festival aura lieu fin juillet.",
          q("« Début mai » :", "a principios de mayo | al primero de mayo | en primer lugar mayo"),
          t("El museo abre a ___ de las diez.", "Le musée ouvre à partir de dix heures.", "partir")),
        note("<b>Como si</b> + subjonctif imparfait = comme si : <b>habla como si fuera el rey</b> (il parle comme s'il était le roi). Toujours, sans exception.", "Celebró el gol como si fuera el primero.", "Il a fêté le but comme si c'était le premier.",
          q("Come como si ___ tres días sin comer.", "llevara | lleva | llevará"),
          t("Me mira como si ___ tonto. (ser, yo)", "Il me regarde comme si j'étais bête.", "fuera")),
      ],
      mots: `estreno | première, sortie | El estreno es el viernes. | La première est vendredi.
estrenar | étrenner, sortir (un film) | Van a estrenar otra película. | Ils vont sortir un autre film.
exposición | exposition | La exposición es gratuita. | L'exposition est gratuite.
artista | artiste | Es una artista de aquí. | C'est une artiste d'ici.
público | public | El público aplaudió mucho. | Le public a beaucoup applaudi.
éxito | succès | La canción fue un éxito. | La chanson a été un succès.
fracaso | échec | La obra fue un fracaso. | La pièce a été un échec.
premio | prix, récompense | Ganó un premio importante. | Il a gagné un prix important.
entrevista | interview, entretien | Vi la entrevista en la tele. | J'ai vu l'interview à la télé.
famoso | célèbre | Es famoso en todo el mundo. | Il est célèbre dans le monde entier.
concierto | concert | El concierto empezó tarde. | Le concert a commencé tard.
canción | chanson | Esa canción me suena. | Cette chanson me dit quelque chose.
derrota | défaite | Fue una derrota muy dura. | Ce fut une défaite très dure.
victoria | victoire | Celebramos la victoria. | Nous avons fêté la victoire.
empate | match nul | El partido terminó en empate. | Le match s'est terminé sur un nul.
a finales de | à la fin de | Vuelvo a finales de mes. | Je reviens à la fin du mois.
como si | comme si | Habla como si lo supiera todo. | Il parle comme s'il savait tout.`,
      d: dial("Le concert de Pablo", 1.24, "A=hugo,B=pablo", `A | Hoy entrevistamos a un artista local: Pablo Vega. | Aujourd'hui, nous interviewons un artiste local : Pablo Vega.
B | Gracias, Hugo. Es un honor. | Merci, Hugo. C'est un honneur.
A | Pablo, tu primer concierto fue a principios de mes. ¿Cómo fue? | Pablo, ton premier concert a eu lieu au début du mois. Comment c'était ?
B | Un éxito. Vino muchísima gente. | Un succès. Énormément de monde est venu.
A | Según la policía, vinieron cuatro personas. | Selon la police, quatre personnes sont venues.
B | Sí, pero aplaudieron como si fueran cuatro mil. | Oui, mais elles ont applaudi comme si elles étaient quatre mille.
A | Una era tu madre. | L'une d'elles était ta mère.`, `Combien de personnes sont venues ? | Quatre | Quatre mille | Aucune
Quand a eu lieu le concert ? | Au début du mois | Hier | À la fin du mois`),
    }),
    lecon("infos-5", "Un fait divers", "resulta que…", {
      n: [
        note("Raconter une info, c'est trois temps : le <b>décor</b> à l'imparfait (<b>dormía</b>), l'<b>événement</b> au passé simple (<b>entró</b>), et ce qui s'était passé <b>avant</b> au plus-que-parfait (<b>había olvidado</b>).", "El ladrón se durmió en la casa que había robado.", "Le voleur s'est endormi dans la maison qu'il avait cambriolée.",
          t("La policía llegó, pero el ladrón ya ___ salido. (haber)", "La police est arrivée, mais le voleur était déjà sorti.", "había"),
          q("Pour le décor (« il pleuvait ») :", "llovía | llovió | había llovido")),
        note("Pour lancer l'histoire à l'oral : <b>resulta que…</b> = figure-toi que…, <b>por lo visto</b> = apparemment, <b>al final</b> = finalement. Un bon récit en a toujours un !", "Por lo visto, nadie lo oyó.", "Apparemment, personne ne l'a entendu.",
          q("« Figure-toi que c'était son frère » :", "Resulta que era su hermano. | Resultado de su hermano. | Se resulta su hermano."),
          t("Por lo ___, fue un error.", "Apparemment, c'était une erreur.", "visto")),
      ],
      mots: `atraco | braquage | Hubo un atraco en el banco. | Il y a eu un braquage à la banque.
atracador | braqueur | El atracador llevaba gafas. | Le braqueur portait des lunettes.
patrulla | patrouille | Llegó una patrulla. | Une patrouille est arrivée.
vecinos asustados | voisins effrayés | Hay muchos vecinos asustados. | Il y a beaucoup de voisins effrayés.
ileso | indemne | El conductor salió ileso. | Le conducteur s'en est sorti indemne.
incidente | incident | Fue un incidente sin gravedad. | C'était un incident sans gravité.
bomberos | pompiers | Llamaron a los bomberos. | On a appelé les pompiers.
sirena | sirène | Oí una sirena a lo lejos. | J'ai entendu une sirène au loin.
derrumbe | effondrement | El derrumbe fue de noche. | L'effondrement a eu lieu la nuit.
rescatado | sauvé, secouru | El perro fue rescatado. | Le chien a été secouru.
testimonio | témoignage | Su testimonio es importante. | Son témoignage est important.
curioso | curieux | Es un caso muy curioso. | C'est une affaire très curieuse.
anónimo | anonyme | Recibieron un mensaje anónimo. | Ils ont reçu un message anonyme.
sucedió | s'est passé | Todo sucedió muy rápido. | Tout s'est passé très vite.
por lo visto | apparemment | Por lo visto, no hay heridos. | Apparemment, il n'y a pas de blessés.
de pronto | tout à coup | De pronto, se apagó la luz. | Tout à coup, la lumière s'est éteinte.`,
      l: lect("Le voleur le plus fatigué", "Un hombre fue detenido ayer en Puerto Azul de una forma muy curiosa. Había entrado de noche en una casa vacía. Por lo visto, llevaba dos días sin dormir. Vio el sofá, se sentó «solo un momento» y se durmió. Cuando los dueños volvieron por la mañana, el hombre todavía dormía, con una manta y el gato encima. Llamaron a la policía sin hacer ruido. «Resulta que hasta había fregado los platos», cuenta la dueña. El gato, según los vecinos, está triste desde entonces.", "Un homme a été arrêté hier à Puerto Azul d'une façon très curieuse. Il était entré de nuit dans une maison vide. Apparemment, il n'avait pas dormi depuis deux jours. Il a vu le canapé, s'est assis « juste un moment » et s'est endormi. Quand les propriétaires sont rentrés le matin, l'homme dormait encore, avec une couverture et le chat sur lui. Ils ont appelé la police sans faire de bruit. « Figurez-vous qu'il avait même fait la vaisselle », raconte la propriétaire. Le chat, selon les voisins, est triste depuis.", `Pourquoi s'est-il endormi ? | Il n'avait pas dormi depuis deux jours | Il avait bu | Il attendait le chat
Qu'avait-il fait avant ? | La vaisselle | Le lit | Un gâteau
Qui le regrette ? | Le chat | La police | La propriétaire`),
    }),
  ],
  mission: { titre: "Mission : tu présentes le journal", lieu: "Canal Puerto, plató 1", role: "t'aide au journal de 21 h", lignes: [
    dit("Entramos en directo en diez segundos. ¿Estás listo?", "On passe en direct dans dix secondes. Tu es prêt ?"),
    choix(["Estoy listo.", "¡Tres, dos, uno…!", "Trois, deux, un… !"], ["!Soy listo.", "Sí, muy inteligente, pero ¿estás preparado?", "Ser listo = être malin. Être prêt : estar listo."]),
    libre("Salue le public et annonce le journal", "(buenas|bienvenid|hola)", "Buenas noches y bienvenidos a las noticias.", "¡Perfecto! Sigue.", "Parfait ! Continue."),
    dit("Primera noticia: el robo. ¿Qué se sabe?", "Première nouvelle : le vol. Que sait-on ?"),
    choix(["El sospechoso fue detenido por la policía.", "Una gaviota menos en el puerto.", "Une mouette de moins au port."], ["Al parecer, la policía ha detenido a una gaviota.", "¡La noticia del año!", "La nouvelle de l'année !"], ["!El sospechoso fue detener la policía.", "¿Él detuvo a la policía?", "Passif : fue detenido por la policía."]),
    dit("Ahora, la encuesta sobre el puerto.", "Maintenant, le sondage sur le port."),
    choix(["Más de la mitad está a favor.", "Un dato muy claro.", "Un chiffre très clair."], ["!Más que la mitad está a favor.", "¿Más… que?", "Avec une quantité : más de."]),
    dit("Una señora pregunta tu opinión. ¿Coches sí o no?", "Une dame demande ton avis. Voitures, oui ou non ?"),
    libre("Donne ton avis avec un argument", "(por un lado|creo|opinion|a favor|en contra|depende|pienso|parece)", "Estoy en contra de los coches: hacen mucho ruido.", "Un buen argumento, sí, señor.", "Un bon argument, ça oui."),
    dit("Y para terminar, el deporte. ¿Qué tal el partido?", "Et pour finir, le sport. Et le match ?"),
    choix(["Terminó en empate, pero jugaron como si fuera la final.", "¡Qué emoción!", "Quelle émotion !"], ["!Jugaron como si es la final.", "¿Como si es?", "Como si + subjonctif imparfait : como si fuera."], ["Fue una derrota, pero el público aplaudió.", "Eso también es una victoria.", "Ça aussi, c'est une victoire."]),
    dit("¡Y corten! Has estado genial.", "Et coupez ! Tu as été génial."),
    choix(["Gracias, estaba muy nervioso.", "¡Pues no se notaba nada!", "Eh bien, ça ne se voyait pas du tout !"], ["!Gracias, era muy corten.", "¿Eras muy qué?", "Le trac du moment : estaba nervioso."]),
  ] },
});
})();
