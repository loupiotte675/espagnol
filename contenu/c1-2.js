// Ciudad Estudio (C1), 2/2 : les expressions, les podcasts, le studio TV. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;

// ───────────────────────────── 4. LE BAR DES EXPRESSIONS ─────────────────────────────
window.QUARTIERS_C1.push({
  id: "bar", nom: "El Bar de los Refranes", situation: "Les images de la langue", niveau: "C1", guide: "carmen", dessin: "bar", couleur: "#c2702e",
  bonjour: ["Aquí nadie tiene pelos en la lengua.", "Mon grand-père parlait uniquement en proverbes. Les expressions sont des petites images : on les visualise, et elles ne partent plus."],
  lecons: [
    lecon("bar-1", "Manger ses mots", "es pan comido", {
      n: [
        note("La cuisine est partout : <b>ser pan comido</b> (être du gâteau), <b>importar un pimiento</b> (s'en ficher comme de l'an quarante), <b>dar calabazas</b> (mettre un râteau), <b>estar como un flan</b> (trembler comme une feuille), <b>ponerse como un tomate</b>.", "El examen fue pan comido.", "L'examen, c'était du gâteau.",
          q("« Me dio calabazas » :", "Elle m'a mis un râteau | Elle m'a offert des courges | Elle m'a cuisiné"),
          q("« Estoy como un flan » :", "Je tremble de trac | Je suis tout mou de fatigue | Je suis sucré")),
        note("Une expression se conjugue : <b>me importa un pimiento</b>, <b>te importaba un pimiento</b>. Mais son image ne bouge pas : pas de « un tomate » à la place du « pimiento » !", "Me importa un pimiento lo que digan.", "Je me fiche de ce qu'ils disent.",
          t("Me ___ un pimiento. (importar)", "Je m'en fiche complètement.", "importa"),
          q("Au passé : « c'était du gâteau »", "fue pan comido | fue pan comida | comió el pan")),
      ],
      mots: `pan comido | du gâteau (facile) | Para ella es pan comido. | Pour elle, c'est du gâteau.
importar un pimiento | s'en ficher | Le debe de importar un pimiento. | Il doit s'en ficher complètement.
dar calabazas | mettre un râteau | Le volvió a dar calabazas. | Elle lui a encore mis un râteau.
como un flan | tremblant de trac | Salió al escenario como un flan. | Il est entré en scène tremblant de trac.
como un tomate | rouge comme une tomate | Se puso como un tomate. | Il est devenu rouge comme une tomate.
estar de mala leche | être de mauvais poil (familier) | Suele estar de mala leche. | Il est souvent de mauvais poil.
del año de la pera | vieux comme Hérode | Ese abrigo es del año de la pera. | Ce manteau est vieux comme Hérode.
la media naranja | la moitié (âme sœur) | Busca la media naranja. | Il cherche sa moitié.
en su salsa | dans son élément | Aquí está en su salsa. | Ici, il est dans son élément.
dar la vuelta a la tortilla | renverser la situation | Logró dar la vuelta a la tortilla. | Il a réussi à renverser la situation.
cortar el bacalao | commander, décider | ¿Quién suele cortar el bacalao? | Qui commande, d'habitude ?
ser la leche | être incroyable (familier) | ¡Puede ser la leche! | Ça peut être génial !
mala uva | mauvais caractère | Lo dijo con mala uva. | Il l'a dit méchamment.
ser del montón | être quelconque | No quiere ser del montón. | Il ne veut pas être quelconque.
a pan y agua | au pain sec et à l'eau | Nos tienen a pan y agua. | On nous met au pain sec et à l'eau.
refrán | proverbe | Es un refrán muy viejo. | C'est un très vieux proverbe.`,
      d: dial("Diego et l'amour", 1.42, "A=diego,B=carmen", `A | Anoche le pedí salir. Estaba como un flan. | Hier soir, je lui ai demandé de sortir avec moi. Je tremblais comme une feuille.
B | ¿Y qué? | Et alors ?
A | Me dio calabazas. | Elle m'a mis un râteau.
B | Lo siento. ¿Qué te dijo exactamente? | Je suis désolée. Qu'est-ce qu'elle t'a dit exactement ?
A | Nada. Me dio dos calabazas. Son del huerto de su padre. | Rien. Elle m'a donné deux courges. Elles viennent du potager de son père.
B | Diego, ¿calabazas de verdad? | Diego, de vraies courges ?
A | Sí. Y me ha invitado a hacer crema el domingo. | Oui. Et elle m'a invité à faire un velouté dimanche.
B | Entonces no te dio calabazas. Bueno, sí. ¡Ay, qué lío! | Alors elle ne t'a pas mis de râteau. Enfin, si. Oh, quel bazar !`, `Que s'est-il réellement passé ? | Il a reçu de vraies courges et une invitation | Elle a refusé | Il n'a pas osé demander
Pourquoi Carmen a-t-elle mal compris ? | À cause de l'expression « dar calabazas » | Elle n'écoutait pas | Diego a menti`),
    }),
    lecon("bar-2", "Le corps en images", "no tiene pelos en la lengua", {
      n: [
        note("Le corps parle : <b>no tener pelos en la lengua</b> (ne pas mâcher ses mots), <b>echar una mano</b>, <b>tener mucha cara</b> (avoir du culot), <b>costar un riñón</b> (coûter un bras… un rein !), <b>hablar por los codos</b> (être un moulin à paroles).", "Habla por los codos.", "C'est un moulin à paroles.",
          q("« Tiene mucha cara » :", "Il a du culot | Il a une grosse tête | Il est cher"),
          q("En français « un bras », en espagnol :", "un riñón | un brazo | una pierna")),
        note("Le petit mot qui change tout : <b>estar hasta las narices de</b> (en avoir par-dessus la tête de), <b>tomar el pelo a</b> alguien, <b>ponerse las pilas</b> (se secouer), <b>dar en el clavo</b> (taper dans le mille).", "Estoy hasta las narices de este ruido.", "J'en ai par-dessus la tête de ce bruit.",
          t("Estoy ___ las narices.", "J'en ai par-dessus la tête.", "hasta"),
          q("« Has dado en el clavo » :", "Tu as tapé dans le mille | Tu t'es blessé | Tu as planté un clou")),
      ],
      mots: `pelos en la lengua | (sans) mâcher ses mots | No tiene pelos en la lengua. | Il ne mâche pas ses mots.
por los codos | comme un moulin à paroles | Mi tía habla por los codos. | Ma tante est un moulin à paroles.
costar un riñón | coûter un bras | Va a costar un riñón. | Ça va coûter un bras.
hasta las narices | (en avoir) par-dessus la tête | Me tiene hasta las narices. | J'en ai par-dessus la tête de lui.
dar en el clavo | taper dans le mille | Acabas de dar en el clavo. | Tu viens de taper dans le mille.
ponerse las pilas | se secouer, s'y mettre | Debe ponerse las pilas. | Il doit se secouer.
cara dura | culot | ¡Qué cara dura! | Quel culot !
codo con codo | main dans la main | Trabajan codo con codo. | Ils travaillent main dans la main.
pie izquierdo | pied gauche | Se levantó con el pie izquierdo. | Il s'est levé du pied gauche.
a ojo | à vue de nez | Echo la sal a ojo. | Je mets le sel à vue de nez.
de boca en boca | de bouche à oreille | La noticia corrió de boca en boca. | La nouvelle a circulé de bouche à oreille.
no pegar ojo | ne pas fermer l'œil | Es horrible no pegar ojo. | C'est horrible de ne pas fermer l'œil.
al pie de la letra | à la lettre | Sigue la receta al pie de la letra. | Suis la recette à la lettre.
mirar por encima del hombro | regarder de haut | No me gusta mirar por encima del hombro. | Je n'aime pas regarder les gens de haut.
con los brazos cruzados | les bras croisés | Se quedó con los brazos cruzados. | Il est resté les bras croisés.
meter las narices | fourrer son nez | Le encanta meter las narices. | Il adore fourrer son nez partout.`,
      l: lect("Ma tante Pilar", "Mi tía Pilar habla por los codos y no tiene pelos en la lengua, una combinación peligrosa. En la boda de mi primo le dijo al novio que el traje le quedaba «como a un pingüino con prisa». Todo el mundo se quedó de piedra. Pero también es la primera en echar una mano: cuando perdí el trabajo, apareció en casa con una olla de lentejas y me dijo que me pusiera las pilas. Dio en el clavo. Está hasta las narices de que la llamen cotilla. «Yo no meto las narices», protesta, «es que me lo cuentan todo». Claro: nadie se atreve a no contárselo.", "Ma tante Pilar est un moulin à paroles et ne mâche pas ses mots, une combinaison dangereuse. Au mariage de mon cousin, elle a dit au marié que son costume lui allait « comme à un pingouin pressé ». Tout le monde est resté pétrifié. Mais c'est aussi la première à donner un coup de main : quand j'ai perdu mon travail, elle a débarqué chez moi avec une marmite de lentilles et m'a dit de me secouer. Elle a tapé dans le mille. Elle en a par-dessus la tête qu'on la traite de commère. « Moi, je ne fourre pas mon nez partout, proteste-t-elle, c'est qu'on me raconte tout. » Évidemment : personne n'ose ne pas tout lui raconter.", `Qu'a dit Pilar au marié ? | Que son costume lui allait mal | Qu'il était beau | Qu'il était en retard
Qu'a-t-elle apporté au narrateur ? | Des lentilles | De l'argent | Un travail
Pourquoi lui raconte-t-on tout ? | Personne n'ose faire autrement | Elle paie bien | Elle est discrète`),
    }),
    lecon("bar-3", "Animaux et bêtises", "hay gato encerrado", {
      n: [
        note("La ferme des expressions : <b>hay gato encerrado</b> (il y a anguille sous roche), <b>ser un lince</b> (être une lumière), <b>pagar el pato</b> (payer les pots cassés), <b>estar como una cabra</b> (être fou), <b>por si las moscas</b> (au cas où).", "Llevo paraguas, por si las moscas.", "Je prends un parapluie, au cas où.",
          q("« Hay gato encerrado » :", "Il y a anguille sous roche | Le chat est dans la cave | Il y a un cric"),
          t("Siempre pago yo el ___.", "C'est toujours moi qui paie les pots cassés.", "pato")),
        note("Comparer pour rire : <b>más listo que el hambre</b> (malin comme un singe), <b>más viejo que Matusalén</b>, <b>más pesado que una vaca en brazos</b> (lourd comme… une vache dans les bras !). La formule : <b>más… que…</b> + image absurde.", "Es más listo que el hambre.", "Il est malin comme un singe.",
          q("« Más pesado que una vaca en brazos » décrit :", "quelqu'un de très lourd, collant | un fermier | un sac de voyage"),
          q("« Está como una cabra » :", "Il est complètement fou | Il est agile | Il sent mauvais")),
      ],
      mots: `gato encerrado | anguille sous roche | Aquí hay gato encerrado. | Il y a anguille sous roche ici.
pagar el pato | payer les pots cassés | Me tocó pagar el pato. | C'est moi qui ai payé les pots cassés.
como una cabra | complètement fou | Mi abuela está como una cabra. | Ma grand-mère est complètement folle.
por si las moscas | au cas où | Llámalo por si las moscas. | Appelle-le, au cas où.
lince | lynx ; personne vive | No es un lince, la verdad. | Ce n'est pas une lumière, à vrai dire.
matar el gusanillo | calmer une petite faim | Comí nueces para matar el gusanillo. | J'ai mangé des noix pour calmer ma petite faim.
piel de gallina | chair de poule | Se me puso la piel de gallina. | J'ai eu la chair de poule.
oveja negra | mouton noir | Es la oveja negra de la familia. | C'est le mouton noir de la famille.
mosquita muerta | sainte-nitouche | Parece una mosquita muerta. | On dirait une sainte-nitouche.
tener memoria de pez | avoir une mémoire de poisson rouge | Es malo tener memoria de pez. | C'est pénible d'avoir une mémoire de poisson rouge.
lágrimas de cocodrilo | larmes de crocodile | Son lágrimas de cocodrilo. | Ce sont des larmes de crocodile.
a paso de tortuga | à pas de tortue | Vamos a paso de tortuga. | On avance à pas de tortue.
boca del lobo | gueule du loup | Se metió en la boca del lobo. | Il s'est jeté dans la gueule du loup.
el burro grande | (« ande o no ande ») le plus gros, coûte que coûte | Siempre elige el burro grande. | Il choisit toujours le plus gros, coûte que coûte.
a caballo regalado | à cheval donné | A caballo regalado no le mires el diente. | À cheval donné, on ne regarde pas les dents.
estar pez en | être nul en | Admite estar pez en historia. | Il avoue être nul en histoire.`,
      d: dial("Le cadeau suspect", 1.44, "A=elena,B=hugo", `A | Pablo ha fregado los platos, ha barrido y me ha traído flores. | Pablo a fait la vaisselle, il a balayé et il m'a apporté des fleurs.
B | Aquí hay gato encerrado. | Il y a anguille sous roche.
A | Eso pensé yo. He mirado debajo de la cama, por si las moscas. | C'est ce que je me suis dit. J'ai regardé sous le lit, au cas où.
B | ¿Y? | Et ?
A | Una cabra. | Une chèvre.
B | ¿Quieres decir que está como una cabra? | Tu veux dire qu'il est fou ?
A | No, hijo, no. Una cabra. Se llama Manolo. | Non, mon petit, non. Une chèvre. Elle s'appelle Manolo.`, `Qu'y avait-il sous le lit ? | Une vraie chèvre | Un chat | Un cadeau
Pourquoi Hugo se trompe-t-il ? | Il pense à l'expression | Il entend mal | Il connaît Manolo`),
    }),
    lecon("bar-4", "Les proverbes", "más vale pájaro en mano", {
      r: redac("Le proverbe", 60, "Choisis un proverbe espagnol et raconte un moment de ta vie qui lui donne raison… ou tort.", [
      ["Cite le proverbe", "\\b(refran|proverbio|dice[n]?|dicho)\\b", "Mi abuela siempre decía un refrán."],
      ["Raconte un moment précis", "\\b(una vez|hace \\w+ anos?|cuando|un dia)\\b", "Hace unos años perdí un tren."],
      ["Relie l'histoire au proverbe", "\\b(por eso|asi que|gracias a|de no haber|si no hubiera|si hubiera)\\b", "Si no hubiera perdido aquel tren, no la habría conocido."],
      ["Donne ton avis aujourd'hui", "\\b(ahora|hoy|desde entonces|sigo|reconozco|creo)\\b", "Hoy reconozco que tenía razón."]],
      "Mi abuela repetía siempre el mismo refrán: no hay mal que por bien no venga. A mí me parecía una frase para consolar a los niños. Hace unos años perdí el último tren a Sevilla y tuve que pasar la noche en la estación. Allí, junto a la máquina de café, una desconocida me prestó su manta. Hablamos hasta el amanecer. Si no hubiera perdido aquel tren, nunca la habría conocido. Hoy vivimos juntos y reconozco que mi abuela tenía razón.",
      "Ma grand-mère répétait toujours le même proverbe : à quelque chose malheur est bon. Cela me semblait une phrase pour consoler les enfants. Il y a quelques années, j'ai raté le dernier train pour Séville et j'ai dû passer la nuit à la gare. Là, près de la machine à café, une inconnue m'a prêté sa couverture. Nous avons parlé jusqu'à l'aube. Si je n'avais pas raté ce train, je ne l'aurais jamais connue. Aujourd'hui, nous vivons ensemble et je reconnais que ma grand-mère avait raison."),
      n: [
        note("On dit souvent <b>seulement le début</b> d'un proverbe : <b>A quien madruga…</b> (Dios le ayuda : le monde appartient à ceux qui se lèvent tôt), <b>Más vale pájaro en mano…</b> (que ciento volando : un tiens vaut mieux…). À l'autre de finir dans sa tête !", "Ya sabes: a quien madruga…", "Tu connais : le monde appartient à ceux…",
          q("Complète : Más vale pájaro en mano…", "que ciento volando | que gato en casa | que Dios le ayuda"),
          q("Complète : A quien madruga…", "Dios le ayuda | nadie lo ve | el sol le quema")),
        note("Des équivalents français : <b>Ojos que no ven, corazón que no siente</b> (loin des yeux…), <b>De tal palo, tal astilla</b> (tel père, tel fils), <b>No es oro todo lo que reluce</b> (tout ce qui brille…), <b>En boca cerrada no entran moscas</b> (le silence est d'or).", "De tal palo, tal astilla.", "Tel père, tel fils.",
          q("On te conseille de te taire :", "En boca cerrada no entran moscas. | De tal palo, tal astilla. | A quien madruga, Dios le ayuda."),
          t("No es ___ todo lo que reluce.", "Tout ce qui brille n'est pas or.", "oro")),
      ],
      mots: `pájaro en mano | (un « tiens ») | Más vale pájaro en mano que ciento volando. | Un tiens vaut mieux que deux tu l'auras.
madrugar | se lever tôt | Odio madrugar. | Je déteste me lever tôt.
de tal palo | tel père (tel fils) | De tal palo, tal astilla. | Tel père, tel fils.
relucir | briller | No es oro todo lo que puede relucir. | Tout ce qui peut briller n'est pas or.
en boca cerrada | (le silence est d'or) | En boca cerrada no entran moscas. | Le silence est d'or.
ojos que no ven | loin des yeux | Ojos que no ven, corazón que no siente. | Loin des yeux, loin du cœur.
quien mucho abarca | qui trop embrasse | Quien mucho abarca, poco aprieta. | Qui trop embrasse mal étreint.
no hay mal que | à quelque chose (malheur est bon) | No hay mal que por bien no venga. | À quelque chose malheur est bon.
del dicho al hecho | du dire au faire | Del dicho al hecho hay un trecho. | Il y a loin de la coupe aux lèvres.
perro ladrador | chien qui aboie | Perro ladrador, poco mordedor. | Chien qui aboie ne mord pas.
a lo hecho, pecho | ce qui est fait est fait | A lo hecho, pecho, y adelante. | Ce qui est fait est fait, et on avance.
zapatero, a tus zapatos | à chacun son métier | Zapatero, a tus zapatos, dice mi abuela. | À chacun son métier, dit ma grand-mère.
sabiduría | sagesse | Es sabiduría popular. | C'est de la sagesse populaire.
moraleja | morale (d'une histoire) | ¿Cuál es la moraleja? | Quelle est la morale ?
al pan, pan | (appeler) un chat un chat | Al pan, pan y al vino, vino. | Il faut appeler un chat un chat.
dicho popular | dicton | Es solo un dicho popular. | Ce n'est qu'un dicton.`,
      l: lect("Grand-père et les proverbes", "Mi abuelo nunca daba consejos: daba refranes. Si me levantaba tarde: «A quien madruga…». Si quería tres trabajos a la vez: «Quien mucho abarca…». Nunca los terminaba; decía que un refrán entero es para turistas. El día que dejé la carrera, esperé el peor de todos. Me miró largo rato y no dijo nada. En boca cerrada no entran moscas, pensé. Al final se levantó, me sirvió un vino y dijo: «No hay mal que…». Abrí mi bar seis meses después. Tenía razón, y sigo sin saber si lo sabía o si simplemente no recordaba el final.", "Mon grand-père ne donnait jamais de conseils : il donnait des proverbes. Si je me levais tard : « À qui se lève tôt… ». Si je voulais trois boulots à la fois : « Qui trop embrasse… ». Il ne les finissait jamais ; il disait qu'un proverbe entier, c'est pour les touristes. Le jour où j'ai arrêté mes études, je m'attendais au pire de tous. Il m'a regardée longuement et n'a rien dit. Le silence est d'or, ai-je pensé. À la fin, il s'est levé, m'a servi un verre de vin et a dit : « À quelque chose… ». J'ai ouvert mon bar six mois plus tard. Il avait raison, et je ne sais toujours pas s'il le savait ou si simplement il ne se souvenait plus de la fin.", `Pourquoi ne finissait-il pas ses proverbes ? | C'est pour les touristes, disait-il | Il était pressé | Il parlait français
Quel est le sens du dernier proverbe ? | Un malheur peut mener à du bon | Il faut se lever tôt | Il faut se taire
Quel doute reste-t-il à la fin ? | S'il avait simplement oublié la suite | S'il aimait le vin | Si le bar marche`),
    }),
    lecon("bar-5", "L'argent et la chance", "tirar la casa por la ventana", {
      n: [
        note("Les images de l'argent : <b>tirar la casa por la ventana</b> = faire des folies, <b>estar forrado</b> = être plein aux as, <b>ser un agarrado</b> = être radin, <b>pagar a escote</b> = payer chacun sa part.", "Para la boda tiraron la casa por la ventana.", "Pour le mariage, ils ont fait des folies.",
          q("« Pagamos a escote » :", "On paie chacun sa part | On ne paie pas | On paie par carte"),
          t("Tiraron la casa por la ___.", "Ils ont fait des folies.", "ventana")),
        note("Et celles de la chance : <b>tocarle a uno el gordo</b> = gagner le gros lot, <b>tener buena estrella</b> = être né sous une bonne étoile, <b>de chiripa</b> = par pur coup de bol. Attention : <b>me ha tocado</b> veut dire « je l'ai gagné » ou « c'est tombé sur moi ».", "Aprobé de chiripa.", "J'ai réussi par pur coup de bol.",
          q("« Me ha tocado fregar » :", "C'est tombé sur moi de faire la vaisselle | J'ai touché la vaisselle | J'ai gagné une éponge"),
          t("Acertó ___ chiripa.", "Il a trouvé par pur coup de bol.", "de")),
      ],
      mots: `tirar la casa por la ventana | faire des folies | Hoy toca tirar la casa por la ventana. | Aujourd'hui, on fait des folies.
estar forrado | être plein aux as | Debe de estar forrado. | Il doit être plein aux as.
agarrado | radin (fam.) | Mi primo es muy agarrado. | Mon cousin est très radin.
a escote | chacun sa part | Siempre pagamos a escote. | On paie toujours chacun sa part.
el gordo | le gros lot | Sueña con que le toque el gordo. | Il rêve de gagner le gros lot.
buena estrella | bonne étoile | Nació con buena estrella. | Il est né sous une bonne étoile.
de chiripa | par coup de bol | Lo encontré de chiripa. | Je l'ai trouvé par coup de bol.
de gorra | à l'œil, gratis | Siempre come de gorra. | Il mange toujours à l'œil.
por un tubo | à foison (fam.) | Tiene problemas por un tubo. | Il a des problèmes à la pelle.
a tocateja | comptant, rubis sur l'ongle | Pagó la casa a tocateja. | Il a payé la maison comptant.
salir caro | coûter cher | El error le puede salir caro. | L'erreur peut lui coûter cher.
estar pelado | être fauché | Es normal estar pelado a fin de mes. | C'est normal d'être fauché à la fin du mois.
racha | série, passe | Pasa por una mala racha. | Il traverse une mauvaise passe.
gafe | porte-poisse | No lo invites, es gafe. | Ne l'invite pas, il porte la poisse.
hucha | tirelire | Rompió la hucha. | Il a cassé sa tirelire.
propina generosa | pourboire généreux | Dejó una propina generosa. | Il a laissé un pourboire généreux.`,
      l: lect("Le billet de loterie", "En mi oficina jugamos a la lotería todos los años, a escote. Todos menos Ramiro, que es un agarrado. «Eso nunca toca», repite. El año pasado, ni corto ni perezoso, el jefe le pagó su parte, veinte euros, sin decirle nada. Y tocó. No el gordo, pero sí lo bastante para tirar la casa por la ventana. Cuando Ramiro nos vio brindar, se puso blanco como la pared. El jefe dejó pasar una hora larguísima antes de enseñarle el papel con su nombre. Lloró, nos abrazó a todos y prometió una cena. Han pasado once meses. Seguimos esperando la cena. Algunos milagros, por lo visto, tienen límites.", "À mon bureau, nous jouons à la loterie tous les ans, chacun sa part. Tous sauf Ramiro, qui est un radin. « Ça ne tombe jamais », répète-t-il. L'an dernier, sans hésiter, le chef a payé sa part, vingt euros, sans rien lui dire. Et on a gagné. Pas le gros lot, mais assez pour faire des folies. Quand Ramiro nous a vus trinquer, il est devenu blanc comme un linge. Le chef a laissé passer une très longue heure avant de lui montrer le papier avec son nom. Il a pleuré, nous a tous embrassés et a promis un dîner. Onze mois ont passé. Nous attendons toujours le dîner. Certains miracles, apparemment, ont des limites.", `Pourquoi Ramiro a-t-il gagné ? | Le chef avait payé sa part | Il avait joué en secret | Il a volé le billet
Pourquoi le chef a-t-il attendu une heure ? | Pour le faire mariner | Il avait perdu le papier | Il était en réunion
Que montre la fin ? | Ramiro est toujours radin | Le dîner était très bon | Ramiro est parti`),
    }),
  ],
  mission: { titre: "Mission : le concours de proverbes", lieu: "El Bar de los Refranes", role: "sert et arbitre le concours", lignes: [
    dit("Primera ronda. Yo empiezo y tú terminas: «Más vale pájaro en mano…»", "Premier tour. Je commence, tu finis : « Más vale pájaro en mano… »"),
    choix(["…que ciento volando.", "¡Punto para ti!", "Un point pour toi !"], ["!…que gato encerrado.", "Has mezclado dos animales.", "Más vale pájaro en mano que ciento volando."]),
    dit("Ese señor lleva una hora hablando. ¿Cómo lo describes?", "Ce monsieur parle depuis une heure. Comment le décris-tu ?"),
    choix(["Habla por los codos.", "¡Exacto! Y no ha pedido nada.", "Exactement ! Et il n'a rien commandé."], ["!Habla por las rodillas.", "¡Ja, ja! Más abajo no.", "Hablar por los codos : par les coudes !"]),
    dit("Diego invita a todos. ¡Diego, que nunca paga!", "Diego invite tout le monde. Diego, qui ne paie jamais !"),
    libre("Réagis avec une expression", "(gato encerrado|cabra|moscas|leche|cara|flip|raro|no me digas|clavo|calabaza)", "Aquí hay gato encerrado.", "Seguro. Mira cómo busca la cartera.", "Sûrement. Regarde-le chercher son portefeuille."),
    dit("El camarero nuevo canta esta noche. Está nervioso.", "Le nouveau serveur chante ce soir. Il est nerveux."),
    choix(["Está como un flan, el pobre.", "Dale un aplauso.", "Applaudis-le."], ["!Está como una cabra, el pobre.", "¿Loco? No, solo nervioso.", "Como una cabra = fou. Trac : como un flan."]),
    dit("Ha roto seis vasos. ¿Qué le dices para animarlo?", "Il a cassé six verres. Que lui dis-tu pour l'encourager ?"),
    choix(["No hay mal que por bien no venga.", "Se ha reído. ¡Bien!", "Il a ri. Bien !"], ["A lo hecho, pecho.", "Directo, pero sabio.", "Direct, mais sage."], ["!De tal palo, tal astilla.", "¿Conoces a su padre?", "Celui-ci veut dire « tel père, tel fils »."]),
    dit("Última ronda: dime tu expresión favorita y qué significa.", "Dernier tour : dis-moi ton expression préférée et ce qu'elle veut dire."),
    libre("Écris une expression et explique-la", "\\S+ \\S+ \\S+ \\S+", "«Ser pan comido» significa que algo es muy fácil.", "¡Has ganado! Esta ronda la pago yo, que no es de Diego.", "Tu as gagné ! Cette tournée, c'est moi qui la paie, pas Diego."),
  ] },
});

// ───────────────────────────── 5. LA RADIO ─────────────────────────────
window.QUARTIERS_C1.push({
  id: "podcast", nom: "Radio Estudio", situation: "Les podcasts, l'écoute longue", niveau: "C1", guide: "mateo", dessin: "podcast", couleur: "#3f6fd0",
  bonjour: ["Estamos en el aire en tres, dos, uno…", "J'anime une émission la nuit. À la radio, pas d'image pour t'aider : on s'entraîne à suivre une voix, un raisonnement, une digression."],
  lecons: [
    lecon("podcast-1", "Suivre une émission", "como decíamos antes…", {
      n: [
        note("Les panneaux de signalisation de l'oral : <b>por cierto</b> (au fait), <b>volviendo a…</b> (pour revenir à), <b>a lo que iba</b> (j'en étais où : bref), <b>hablando de…</b> (en parlant de), <b>dejémoslo ahí</b> (restons-en là). Ils annoncent les virages.", "A lo que iba: no fue culpa suya.", "Bref, je disais : ce n'était pas sa faute.",
          q("Il revient à son sujet après une digression :", "A lo que iba… | Por cierto… | Dejémoslo ahí."),
          q("« Por cierto » annonce :", "une parenthèse | une certitude | une conclusion")),
        note("L'impératif avec « nous » : <b>hablemos</b> (parlons), <b>empecemos</b>, <b>dejémoslo</b> (laissons-le). Il vient du subjonctif, le pronom se colle derrière et l'accent apparaît : dejemos + lo → <b>dejémoslo</b>.", "Hablemos claro.", "Parlons clairement.",
          t("___ por el principio. (empezar, nosotros)", "Commençons par le début.", "empecemos"),
          q("« Asseyons-nous » :", "sentémonos | sentemosnos | nos sentemos")),
      ],
      mots: `en el aire | en direct, à l'antenne | Estamos en el aire. | On est à l'antenne.
oyente | auditeur | Nos llama un oyente de Cádiz. | Un auditeur de Cadix nous appelle.
locutor | animateur radio | El locutor tiene una voz grave. | L'animateur a une voix grave.
emisora | station de radio | Es una emisora pequeña. | C'est une petite station.
por cierto | au fait | Por cierto, ¿has comido? | Au fait, tu as mangé ?
a lo que iba | bref, j'en étais là | A lo que iba: me mudé. | Bref : j'ai déménagé.
hablando de | en parlant de | Hablando de Diego, ¿dónde está? | En parlant de Diego, où est-il ?
digresión | digression | Perdón por la digresión. | Pardon pour la digression.
invitado de honor | invité d'honneur | Es el invitado de honor. | C'est l'invité d'honneur.
en profundidad | en profondeur | Lo estudió en profundidad. | Il l'a étudié en profondeur.
abordar | aborder | Quiero abordar otro tema. | Je veux aborder un autre sujet.
hilo | fil | He perdido el hilo. | J'ai perdu le fil.
cabina | cabine, studio | La cabina es muy pequeña. | La cabine est très petite.
grabación | enregistrement | La grabación tiene ruido. | L'enregistrement a du bruit.
auriculares | casque, écouteurs | Ponte los auriculares. | Mets ton casque.
audiencia | audience | La audiencia sube de noche. | L'audience monte la nuit.`,
      d: dial("L'invité qui digresse", 1.44, "A=mateo,B=javier", `A | Hoy nos acompaña Javier, experto en relojes. ¿Por dónde empezamos? | Aujourd'hui, Javier est avec nous, expert en montres. Par où commence-t-on ?
B | Empecemos por mi abuelo. Por cierto, hacía unas croquetas… | Commençons par mon grand-père. Au fait, il faisait des croquettes…
A | Ya. ¿Y los relojes? | D'accord. Et les montres ?
B | A eso voy. Las croquetas necesitan tiempo. | J'y viens. Les croquettes demandent du temps.
A | Entiendo. Tiempo, relojes… | Je vois. Du temps, des montres…
B | No, no: bechamel. Hablando de leche, mi vecina… | Non, non : de la béchamel. En parlant de lait, ma voisine…
A | Queridos oyentes, volvemos después de la música. | Chers auditeurs, on revient après la musique.`, `Que devait raconter Javier ? | Son métier : les montres | Une recette | La vie de sa voisine
Pourquoi Mateo lance-t-il la musique ? | L'invité n'en finit pas de digresser | L'émission est finie | Il y a une panne`),
    }),
    lecon("podcast-2", "Raconter une vie", "habría de volver", {
      n: [
        note("Le récit radio joue avec les temps. Le <b>présent historique</b> : <b>en 1936 estalla la guerra</b>. Le futur du destin : <b>nunca volverá a verla</b>, ou <b>habría de volver</b> (il allait revenir, un jour).", "En 1939 cruza la frontera a pie.", "En 1939, il traverse la frontière à pied.",
          q("« Nunca volvería a verla » :", "Il n'allait plus jamais la revoir | Il ne voudrait pas la voir | Il la voyait toujours"),
          t("En 1975 ___ el dictador. (morir, présent)", "En 1975 meurt le dictateur.", "muere")),
        note("<b>Al</b> + infinitif = en faisant, quand : <b>al llegar</b> (en arrivant), <b>al ver la carta</b>. <b>Tras</b> + nom ou infinitif = après. <b>Nada más</b> + infinitif = à peine, dès : <b>nada más llegar</b>.", "Nada más verlo, lo reconocí.", "Dès que je l'ai vu, je l'ai reconnu.",
          t("___ abrir la puerta, vi la carta. (en ouvrant)", "En ouvrant la porte, j'ai vu la lettre.", "al"),
          q("« Dès son arrivée » :", "nada más llegar | nada menos llegar | más nada que llegar")),
      ],
      mots: `biografía | biographie | Escribió la biografía de su madre. | Il a écrit la biographie de sa mère.
infancia | enfance | Tuvo una infancia feliz. | Il a eu une enfance heureuse.
juventud | jeunesse | En su juventud viajó mucho. | Dans sa jeunesse, il a beaucoup voyagé.
vejez | vieillesse | La vejez tiene su encanto. | La vieillesse a son charme.
exilio | exil | Vivió en el exilio. | Il a vécu en exil.
dictadura | dictature | Fue durante la dictadura. | C'était pendant la dictature.
guerra civil | guerre civile | La guerra civil empezó en 1936. | La guerre civile a commencé en 1936.
frontera | frontière | Cruzó la frontera a pie. | Il a traversé la frontière à pied.
estallar | éclater | La guerra iba a estallar. | La guerre allait éclater.
al amparo de | à l'abri de | Escapó al amparo de la noche. | Il s'est échappé à la faveur de la nuit.
nada más llegar | dès l'arrivée | Nada más llegar, se durmió. | À peine arrivé, il s'est endormi.
tras | après, derrière | Tras la cena, cantaron. | Après le dîner, ils ont chanté.
época | époque | Era otra época. | C'était une autre époque.
refugiado | réfugié | Llegó como refugiado. | Il est arrivé comme réfugié.
raíz | racine | Hay que ir a la raíz del problema. | Il faut aller à la racine du problème.
añorar | avoir la nostalgie de | Suele añorar su pueblo. | Il a souvent la nostalgie de son village.`,
      l: lect("La valise de Teresa", "En febrero de 1939, Teresa tiene once años y una maleta de cartón. Cruza la frontera francesa a pie, entre miles de personas, de la mano de su madre. Nada más llegar, las separan. Pasa dos años en casa de una familia de Toulouse que habla una lengua que no entiende. Habría de volver a España una sola vez, en 1976, tras la muerte del dictador. Al llegar a su calle, no reconoció nada, salvo el olor del pan. «Me quedé allí, delante de la panadería, como una niña», contó después. Nunca se sintió del todo francesa ni del todo española. «Tengo dos raíces», decía, «y la maleta todavía la guardo, por si las moscas».", "En février 1939, Teresa a onze ans et une valise en carton. Elle traverse la frontière française à pied, parmi des milliers de personnes, en tenant la main de sa mère. À peine arrivées, on les sépare. Elle passe deux ans chez une famille de Toulouse qui parle une langue qu'elle ne comprend pas. Elle ne devait revenir en Espagne qu'une seule fois, en 1976, après la mort du dictateur. En arrivant dans sa rue, elle n'a rien reconnu, sauf l'odeur du pain. « Je suis restée là, devant la boulangerie, comme une enfant », a-t-elle raconté plus tard. Elle ne s'est jamais sentie tout à fait française ni tout à fait espagnole. « J'ai deux racines, disait-elle, et la valise, je la garde encore, au cas où. »", `Quel âge a Teresa en 1939 ? | Onze ans | Deux ans | Seize ans
Que reconnaît-elle en 1976 ? | L'odeur du pain | Sa maison | Sa mère
Que révèle la dernière phrase ? | L'exil ne l'a jamais quittée | Elle aime voyager | Elle veut vendre la valise`),
    }),
    lecon("podcast-3", "Vulgariser", "dicho de otro modo", {
      r: redac("Expliquer simplement", 60, "Explique une chose compliquée (ton métier, un appareil, une science) à quelqu'un qui n'y connaît rien.", [
      ["Pose une question pour accrocher", "\\b(alguna vez|te has preguntado|sabes|imagina\\w*|por que)\\b", "¿Te has preguntado alguna vez por qué el cielo es azul?"],
      ["Utilise une image du quotidien", "\\b(como si|es como|parecid[oa] a|imagina\\w*|igual que)\\b", "Imagina una cocina llena de gente."],
      ["Reformule", "\\b(es decir|o sea|dicho de otro modo|en otras palabras|en pocas palabras)\\b", "Es decir, la luz se divide."],
      ["Donne l'essentiel à retenir", "\\b(lo importante|en resumen|quedate con|al fin y al cabo|en definitiva)\\b", "Lo importante es esto."]],
      "¿Te has preguntado alguna vez cómo encuentra tu móvil el camino a casa? Imagina que estás perdido en una plaza y que tres amigos te gritan desde lejos. Si sabes a qué distancia está cada uno, puedes calcular dónde estás tú. Los satélites hacen lo mismo que esos amigos: envían la hora sin parar. Es decir, el teléfono compara relojes, no mapas. Lo importante es que nadie te sigue desde el cielo: eres tú quien escucha.",
      "T'es-tu déjà demandé comment ton portable trouve le chemin de la maison ? Imagine que tu es perdu sur une place et que trois amis te crient quelque chose de loin. Si tu sais à quelle distance est chacun, tu peux calculer où tu es. Les satellites font comme ces amis : ils envoient l'heure sans arrêt. Autrement dit, le téléphone compare des horloges, pas des cartes. L'important, c'est que personne ne te suit depuis le ciel : c'est toi qui écoutes."),
      n: [
        note("Expliquer simplement : <b>dicho de otro modo</b> (autrement dit), <b>es como si</b> + subjonctif imparfait (c'est comme si), <b>pongamos que</b> (mettons que), <b>a grandes rasgos</b> (dans les grandes lignes), <b>viene a ser</b> (ça revient à).", "Es como si buscaras una aguja en un pajar.", "C'est comme si tu cherchais une aiguille dans une botte de foin.",
          t("Es como si ___ magia. (ser)", "C'est comme si c'était de la magie.", "fuera"),
          q("« Dans les grandes lignes » :", "a grandes rasgos | en grandes líneas de metro | a lo grande")),
        note("Comparer des évolutions : <b>cuanto más… , más…</b> (plus… plus…) : <b>cuanto más lo pienso, menos lo entiendo</b>. Pour l'avenir, subjonctif : <b>cuanto más estudies, mejor hablarás</b>.", "Cuanto más leo, más dudo.", "Plus je lis, plus je doute.",
          t("___ más duermo, más cansado estoy.", "Plus je dors, plus je suis fatigué.", "cuanto"),
          q("Avenir : Cuanto antes ___, mejor.", "vengas | vienes | vendrás")),
      ],
      mots: `dicho de otro modo | autrement dit | Dicho de otro modo, no sabemos nada. | Autrement dit, nous ne savons rien.
a grandes rasgos | dans les grandes lignes | Te lo cuento a grandes rasgos. | Je te le raconte dans les grandes lignes.
divulgación | vulgarisation | Es un libro de divulgación. | C'est un livre de vulgarisation.
hipótesis | hypothèse | Solo es una hipótesis. | Ce n'est qu'une hypothèse.
teoría | théorie | En teoría, funciona. | En théorie, ça marche.
demostrar | démontrer, prouver | Es difícil de demostrar. | C'est difficile à démontrer.
descubrimiento | découverte | Fue un descubrimiento casual. | Ce fut une découverte fortuite.
universo | univers | El universo se expande. | L'univers s'étend.
gravedad | gravité | La gravedad no perdona. | La gravité ne pardonne pas.
partícula | particule | Buscan una partícula nueva. | Ils cherchent une nouvelle particule.
célula | cellule | Cada célula tiene su función. | Chaque cellule a sa fonction.
aguja en un pajar | aiguille dans une botte de foin | Es buscar una aguja en un pajar. | C'est chercher une aiguille dans une botte de foin.
en la práctica | dans la pratique | En la práctica, es otra cosa. | Dans la pratique, c'est autre chose.
complejo | complexe | El asunto es complejo. | L'affaire est complexe.
asombroso | stupéfiant | El resultado es asombroso. | Le résultat est stupéfiant.
a simple vista | à l'œil nu | No se ve a simple vista. | Ça ne se voit pas à l'œil nu.`,
      d: dial("Pourquoi le temps passe plus vite", 1.44, "A=mateo,B=marta", `A | ¿Por qué el tiempo pasa más rápido cuanto más mayores somos? | Pourquoi le temps passe-t-il plus vite plus on vieillit ?
B | Hay varias hipótesis. Una dice que el cerebro guarda sobre todo lo nuevo. | Il y a plusieurs hypothèses. L'une dit que le cerveau garde surtout ce qui est nouveau.
A | Dicho de otro modo, si todos los días son iguales… | Autrement dit, si tous les jours se ressemblent…
B | Es como si vivieras uno solo. | C'est comme si tu n'en vivais qu'un seul.
A | ¿Y cómo se alarga la vida, entonces? | Et comment allonge-t-on la vie, alors ?
B | Cambiando de camino. Aprendiendo un idioma, por ejemplo. | En changeant de chemin. En apprenant une langue, par exemple.
A | Queridos oyentes, ya lo saben: estudiar da años. | Chers auditeurs, vous le savez : étudier ajoute des années.`, `Que garde surtout le cerveau ? | Ce qui est nouveau | Ce qui se répète | Ce qui fait peur
Quel conseil donne Marta ? | Changer ses habitudes | Dormir plus | Regarder l'heure moins souvent`),
    }),
    lecon("podcast-4", "Interviewer", "si no es indiscreción", {
      n: [
        note("Questions délicates : <b>si no es indiscreción</b> (si ce n'est pas indiscret), <b>¿hasta qué punto…?</b> (jusqu'à quel point), <b>¿qué le llevó a…?</b> (qu'est-ce qui vous a amené à), <b>permítame que insista</b> (permettez-moi d'insister).", "¿Qué le llevó a escribir este libro?", "Qu'est-ce qui vous a amené à écrire ce livre ?",
          t("¿Qué le llevó ___ dejarlo todo?", "Qu'est-ce qui vous a poussé à tout quitter ?", "a"),
          q("« Jusqu'à quel point » :", "¿hasta qué punto? | ¿a qué punto final? | ¿hasta dónde punto?")),
        note("Répondre sans répondre : <b>prefiero no entrar en detalles</b>, <b>depende de cómo se mire</b> (ça dépend du point de vue), <b>quién sabe</b>, <b>me alegro de que me haga esa pregunta</b> (le grand classique pour gagner du temps).", "Depende de cómo se mire.", "Tout dépend du point de vue.",
          q("Phrase pour gagner du temps :", "Me alegro de que me haga esa pregunta. | Sí. | No."),
          t("Prefiero no ___ en detalles.", "Je préfère ne pas entrer dans les détails.", "entrar")),
      ],
      mots: `indiscreción | indiscrétion | Perdone la indiscreción. | Pardonnez mon indiscrétion.
hasta qué punto | jusqu'à quel point | No sé hasta qué punto es verdad. | Je ne sais pas jusqu'à quel point c'est vrai.
insistir | insister | Permítame insistir. | Permettez-moi d'insister.
evitar la pregunta | éluder la question | Intentó evitar la pregunta. | Il a essayé d'éluder la question.
detalle | détail | No entró en detalle. | Il n'est pas entré dans le détail.
sinceridad | sincérité | Agradezco su sinceridad. | J'apprécie votre sincérité.
inspiración | inspiration | La inspiración llega de noche. | L'inspiration vient la nuit.
influir en | influencer | Puede influir en el resultado. | Ça peut influencer le résultat.
tropiezo | faux pas, revers | Aprendí de cada tropiezo. | J'ai appris de chaque revers.
arrepentimiento | regret, repentir | No siento ningún arrepentimiento. | Je n'éprouve aucun regret.
vocación | vocation | Descubrió su vocación tarde. | Il a découvert sa vocation tard.
anécdota | anecdote | Cuente una anécdota. | Racontez une anecdote.
trayecto | trajet | El trayecto se hizo corto. | Le trajet a paru court.
fama | célébrité, réputation | La fama dura poco. | La célébrité dure peu.
depende de cómo se mire | question de point de vue | Todo depende de cómo se mire. | Tout est question de point de vue.
a estas alturas | au point où j'en suis | A estas alturas, ya nada me asusta. | Au point où j'en suis, plus rien ne me fait peur.`,
      d: dial("L'interview de Diego", 1.46, "A=mateo,B=diego", `A | Diego, ¿qué te llevó a cruzar Portugal buscando un atajo? | Diego, qu'est-ce qui t'a poussé à traverser le Portugal en cherchant un raccourci ?
B | Me alegro de que me hagas esa pregunta. | Je suis content que tu me poses cette question.
A | …¿Y la respuesta? | …Et la réponse ?
B | Depende de cómo se mire el mapa. | Ça dépend de la façon dont on regarde la carte.
A | Permíteme que insista: ¿lo mirabas al revés? | Permets-moi d'insister : tu la regardais à l'envers ?
B | Prefiero no entrar en detalles. | Je préfère ne pas entrer dans les détails.
A | Si no es indiscreción, ¿te arrepientes? | Si ce n'est pas indiscret, tu regrettes ?
B | En absoluto. Allí conocí el mejor pastel de mi vida. | Pas du tout. C'est là que j'ai rencontré le meilleur gâteau de ma vie.`, `Comment Diego regardait-il sûrement la carte ? | À l'envers | Sur son téléphone | Avec une loupe
Quelle technique utilise-t-il d'abord ? | Il gagne du temps | Il s'énerve | Il dit la vérité`),
    }),
    lecon("podcast-5", "Parler sans filet", "¿por dónde iba?", {
      n: [
        note("À l'oral, on <b>gagne du temps</b> : <b>a ver</b>, <b>pues eso</b>, <b>digamos</b>, <b>cómo te diría yo</b>, <b>es que</b>… On se <b>reprend</b> : <b>quiero decir</b>, <b>bueno, no, mejor dicho</b>. Et si on se perd : <b>¿por dónde iba?</b> = j'en étais où ?", "Perdona, ¿por dónde iba?", "Pardon, j'en étais où ?",
          q("Tu as perdu le fil :", "¿Por dónde iba? | ¿Adónde voy? | ¿Dónde fui?"),
          t("Es, ¿cómo te ___ yo?, un poco raro. (dire)", "C'est, comment te dire, un peu bizarre.", "diría")),
        note("Les phrases orales mettent <b>le sujet d'abord, tout seul</b> : <b>yo, el café, ni probarlo</b> ; <b>mi hermano, lo de madrugar lo lleva fatal</b>. À l'écrit ce serait une faute ; au micro, c'est vivant.", "A mí, lo de madrugar, fatal.", "Moi, me lever tôt, c'est l'horreur.",
          q("« Lo de Marta, ni idea » :", "L'histoire de Marta, aucune idée | Marta n'a pas d'idée | L'idée est de Marta"),
          t("Yo, ___ de cocinar, regular.", "Moi, la cuisine, bof.", "lo")),
      ],
      mots: `muletilla | tic de langage | Su muletilla es «¿sabes?». | Son tic de langage : « tu vois ? ».
perder el hilo | perdre le fil | Es fácil perder el hilo. | C'est facile de perdre le fil.
retomar el hilo | reprendre le fil | Déjame retomar el hilo. | Laisse-moi reprendre le fil.
de carrerilla | d'une traite, par cœur | Lo dijo de carrerilla. | Il l'a dit d'une traite.
sin guion | sans texte préparé | Graban el programa sin guion. | Ils enregistrent l'émission sans texte.
titubeo | hésitation | Se notó un ligero titubeo. | On a senti une légère hésitation.
sintonía | indicatif musical | Me encanta la sintonía del programa. | J'adore le générique de l'émission.
cuña publicitaria | spot publicitaire | Hay una cuña publicitaria cada hora. | Il y a un spot publicitaire toutes les heures.
micrófono abierto | micro ouvert | Habló con el micrófono abierto. | Il a parlé avec le micro ouvert.
gallo en la voz | couac, fausse note | Le salió un gallo en la voz. | Sa voix a fait un couac.
carraspear | se racler la gorge | Empezó a carraspear. | Il s'est mis à se racler la gorge.
afónico | aphone | Me he quedado afónico. | Je suis devenu aphone.
trabalenguas | virelangue | Este trabalenguas es dificilísimo. | Ce virelangue est très difficile.
gesticular | gesticuler | No para de gesticular. | Il n'arrête pas de gesticuler.
espontáneo | spontané | Fue un aplauso espontáneo. | Ce furent des applaudissements spontanés.
pues eso | voilà, c'est ça | Pues eso, que no vino. | Voilà, il n'est pas venu.`,
      d: dial("Le fil perdu", 1.3, "A=elena,B=hugo", `A | Bienvenidos. Hoy, sin guion y sin red. | Bienvenue. Aujourd'hui, sans texte et sans filet.
B | A ver, yo quería hablar de… ¿cómo os diría yo?… del silencio. | Alors, je voulais parler… comment vous dire… du silence.
A | Muy buen tema para un pódcast. | Très bon sujet pour un podcast.
B | Pues eso, que hablamos demasiado. Mi vecino, por ejemplo… | Voilà, on parle trop. Mon voisin, par exemple…
A | Hugo, llevas cuatro minutos con tu vecino. | Hugo, ça fait quatre minutes que tu parles de ton voisin.
B | Perdón. ¿Por dónde iba? | Pardon. J'en étais où ?
A | Por el silencio. | Au silence.
B | Exacto. Hay que saber callarse. Bueno, no, mejor dicho: hay que saber escuchar. | Exactement. Il faut savoir se taire. Enfin non, plutôt : il faut savoir écouter.
A | Te escucho. | Je t'écoute.
B | Eh… pues… | Euh… eh bien…
A | Se le ha ido el hilo otra vez. Ponemos una canción. | Il a encore perdu le fil. On met une chanson.`, `Quel est le paradoxe ? | Il parle sans fin du silence | Il n'aime pas la radio | Il déteste son voisin
Comment se corrige-t-il ? | Avec « mejor dicho » | Avec « por cierto » | Avec « sin embargo »
Que se passe-t-il à la fin ? | Il perd encore le fil | Il chante | Il s'en va fâché`),
    }),
  ],
  mission: { titre: "Mission : l'émission de minuit", lieu: "Radio Estudio, cabina 2", role: "te passe le micro en direct", lignes: [
    dit("Estamos en el aire. ¡Saluda a los oyentes!", "On est à l'antenne. Salue les auditeurs !"),
    libre("Ouvre l'émission", "(buenas|hola|bienvenid|queridos|oyentes|saludo)", "Buenas noches, queridos oyentes. Bienvenidos.", "Qué voz. Se nota que has nacido para esto.", "Quelle voix. Tu es né pour ça, ça se sent."),
    dit("Tu invitada escribió su primera novela a los setenta años. Pregúntale algo.", "Ton invitée a écrit son premier roman à soixante-dix ans. Pose-lui une question."),
    choix(["¿Qué la llevó a escribir tan tarde?", "Elena: «Antes tenía que trabajar, hijo».", "Elena : « Avant, il fallait que je travaille, mon petit »."], ["!¿Por qué es usted tan vieja?", "…Música, por favor.", "Aïe. ¿Qué la llevó a… ? est bien plus élégant."]),
    dit("Se ha ido por las ramas: ahora habla de su gato.", "Elle s'est égarée : maintenant elle parle de son chat."),
    choix(["Volviendo a su novela, ¿de qué trata?", "Muy elegante.", "Très élégant."], ["Hablando de gatos, ¿sale alguno en la novela?", "¡Genial! El gato es el asesino.", "Génial ! Le chat est l'assassin."], ["!Dejémoslo ahí. Adiós.", "¡Pero si quedan veinte minutos!", "« Dejémoslo ahí » termine l'entretien. Pour recentrer : volviendo a…"]),
    dit("Un oyente no ha entendido la palabra «exilio». Explícasela.", "Un auditeur n'a pas compris le mot « exilio ». Explique-le-lui."),
    libre("Explique simplement (Es como si…, Dicho de otro modo…)", "(es |como si|dicho|cuando|vivir|irse|pais|lejos)", "Es cuando tienes que dejar tu país y no puedes volver.", "Claro y sencillo.", "Clair et simple."),
    dit("Te preguntan cuánto ganas. ¿Qué contestas?", "On te demande combien tu gagnes. Que réponds-tu ?"),
    choix(["Prefiero no entrar en detalles.", "Un profesional.", "Un vrai pro."], ["Me alegro de que me haga esa pregunta. ¡Música!", "¡Ja! Aprendes rápido.", "Ha ! Tu apprends vite."], ["!Prefiero no entrar por detalles.", "¿Por dónde?", "Entrar en detalles."]),
    dit("Queda un minuto. Despide el programa.", "Il reste une minute. Conclus l'émission."),
    choix(["Dejémoslo aquí por hoy. Gracias por escucharnos.", "Y… fuera. ¡Bravo!", "Et… coupé. Bravo !"], ["!Dejemos lo aquí por hoy. Gracias por escuchar nos.", "Se oye raro.", "Le pronom se colle : dejémoslo, escucharnos."]),
  ] },
});

// ───────────────────────────── 6. LE STUDIO TV ─────────────────────────────
window.QUARTIERS_C1.push({
  id: "studio", nom: "El Plató 1", situation: "Une série sans sous-titres", niveau: "C1", guide: "hugo", dessin: "studio", couleur: "#4a3aa8",
  bonjour: ["¡Silencio, se rueda!", "Le grand moment : une mini-série en quatre épisodes, « La casa de las gaviotas ». Écoute d'abord sans lire, puis affiche le texte. Rythme de vraie série."],
  lecons: [
    lecon("studio-1", "Épisode 1 : La carta", "capítulo uno", {
      n: [
        note("À vitesse réelle, l'espagnol colle les mots : <b>¿Qué has hecho?</b> → « quéasecho », <b>va a hablar</b> → « vablar ». Ne cherche pas chaque mot : attrape le <b>verbe</b> et le <b>nom</b>, devine le reste.", "¿Cómo ha entrado aquí?", "Comment est-il entré ici ?",
          q("« Vablar » à l'oral, c'est :", "va a hablar | habló | volar"),
          q("La bonne stratégie d'écoute :", "attraper les mots forts | traduire chaque mot | attendre la fin")),
        note("Les insinuations d'une dispute familiale : <b>no es lo que parece</b> (ce n'est pas ce que tu crois), <b>¿con qué derecho…?</b> (de quel droit), <b>a estas alturas</b> (au point où on en est), <b>deberías haberlo pensado antes</b>.", "No es lo que parece.", "Ce n'est pas ce que tu crois.",
          q("Le classique, pris sur le fait :", "No es lo que parece. | Con mucho gusto. | Que aproveche."),
          t("Deberías ___ pensado antes. (l'avoir)", "Tu aurais dû y penser avant.", "haberlo")),
      ],
      mots: `mansión | manoir | Era una mansión abandonada. | C'était un manoir abandonné.
heredar | hériter | Va a heredar la casa. | Elle va hériter de la maison.
heredero | héritier | No hay ningún heredero. | Il n'y a aucun héritier.
notario | notaire | El notario leyó la carta. | Le notaire a lu la lettre.
testamento | testament | Cambió el testamento. | Il a changé son testament.
cláusula | clause | Hay una cláusula secreta. | Il y a une clause secrète.
acantilado | falaise | Hay una casa en el acantilado. | Il y a une maison sur la falaise.
sótano | sous-sol, cave | Nadie baja al sótano. | Personne ne descend à la cave.
candado | cadenas | El candado está roto. | Le cadenas est cassé.
crujir | grincer, craquer | La madera empezó a crujir. | Le bois a commencé à craquer.
susurrar | chuchoter | La oí susurrar algo. | Je l'ai entendue chuchoter quelque chose.
siniestro | sinistre | El lugar es siniestro. | L'endroit est sinistre.
sospecha | soupçon | Solo es una sospecha. | Ce n'est qu'un soupçon.
paradero | endroit où l'on se trouve | Se desconoce su paradero. | On ignore où il se trouve.
no es lo que parece | ce n'est pas ce que tu crois | Te juro que no es lo que parece. | Je te jure que ce n'est pas ce que tu crois.
a solas | seul à seul | Quiero hablar contigo a solas. | Je veux te parler seul à seul.`,
      d: dial("La casa de las gaviotas, 1", 1.46, "A=marta,B=pablo,C=javier", `A | Papá nos ha dejado la casa del acantilado. A los dos. | Papa nous a laissé la maison de la falaise. À tous les deux.
B | ¿A los dos? Pero si no me hablaba desde hacía diez años. | À tous les deux ? Mais il ne me parlait plus depuis dix ans.
C | Hay una condición. No podrán venderla hasta que bajen al sótano. | Il y a une condition. Vous ne pourrez pas la vendre avant d'être descendus à la cave.
A | ¿Qué hay en el sótano, señor notario? | Qu'y a-t-il à la cave, monsieur le notaire ?
C | Lo ignoro. La carta solo dice: «Que vayan juntos, o que no vayan». | Je l'ignore. La lettre dit seulement : « Qu'ils y aillent ensemble, ou pas du tout ».
B | Típico de él. Hasta muerto da órdenes. | Typique. Même mort, il donne des ordres.
A | Dame la llave, Pablo. | Donne-moi la clé, Pablo.
B | ¿Qué llave? Yo pensaba que la tenías tú. | Quelle clé ? Je croyais que c'était toi qui l'avais.`, `Quelle est la condition de l'héritage ? | Descendre ensemble à la cave | Se marier | Vendre la maison
Quelle était la relation de Pablo avec son père ? | Ils ne se parlaient plus | Ils étaient très proches | Ils travaillaient ensemble
Quel est le problème final ? | Personne n'a la clé | La maison a brûlé | Le notaire a disparu`),
    }),
    lecon("studio-2", "Épisode 2 : El sótano", "capítulo dos", {
      n: [
        note("Dans la peur, les phrases se cassent : <b>¿Has oído eso?</b>, <b>¡Ni respires!</b>, <b>Como me caiga, te mato</b>. Ce <b>como</b> + subjonctif = une menace : « si jamais… ».", "Como sea otra broma, me voy.", "Si c'est encore une blague, je m'en vais.",
          q("« Como llegues tarde, me voy » :", "Si jamais tu arrives tard, je pars | Comme tu arrives tard | Tu arrives comme moi"),
          t("Como se lo ___, te mato. (decir, tú)", "Si jamais tu le lui dis, je te tue.", "digas")),
        note("Les diminutifs et augmentatifs changent le sentiment : <b>cajita</b> (petite boîte, mignonne), <b>cajón</b> (tiroir !), <b>casucha</b> (bicoque), <b>portazo</b> (claquement de porte), <b>puñetazo</b> (coup de poing). <b>-azo</b> = un coup de…", "Salió dando un portazo.", "Il est sorti en claquant la porte.",
          q("« Un portazo » :", "une porte claquée | une petite porte | un portier"),
          q("« Una casucha » :", "une bicoque | une petite maison mignonne | un château")),
      ],
      mots: `oscuridad | obscurité | Me da miedo la oscuridad. | J'ai peur de l'obscurité.
linterna | lampe de poche | La linterna no funciona. | La lampe de poche ne marche pas.
escalón | marche (escalier) | Cuidado con el último escalón. | Attention à la dernière marche.
moho | moisissure | Huele a moho. | Ça sent le moisi.
telaraña | toile d'araignée | Hay una telaraña enorme. | Il y a une énorme toile d'araignée.
baúl | malle | Encontraron un baúl. | Ils ont trouvé une malle.
cajón | tiroir | Mira en el cajón. | Regarde dans le tiroir.
portazo | porte claquée | Se oyó un portazo. | On a entendu une porte claquer.
rincón | recoin | Está en un rincón. | C'est dans un recoin.
cinta | bande, ruban, cassette | Es una cinta muy antigua. | C'est une très vieille cassette.
escalofrío | frisson | Sentí un escalofrío. | J'ai eu un frisson.
atreverse | oser | No quiere atreverse a entrar. | Il ne veut pas se risquer à entrer.
temblar | trembler | Deja de temblar. | Arrête de trembler.
a oscuras | dans le noir | Nos quedamos a oscuras. | On s'est retrouvés dans le noir.
de golpe | d'un coup | La puerta se cerró de golpe. | La porte s'est fermée d'un coup.
encerrado | enfermé | Estuvo encerrado una noche. | Il est resté enfermé une nuit.`,
      d: dial("La casa de las gaviotas, 2", 1.48, "A=marta,B=pablo", `A | Alumbra aquí. No, aquí. Eso es tu pie. | Éclaire ici. Non, ici. Ça, c'est ton pied.
B | Como haya ratas, me voy. | Si jamais il y a des rats, je m'en vais.
A | Mira, un baúl. Tiene nuestros nombres. | Regarde, une malle. Il y a nos noms dessus.
B | Ábrelo tú. A mí nunca me escribió. | Ouvre-la, toi. Moi, il ne m'a jamais écrit.
A | Pablo… Son cartas. Cientos. Todas para ti, y sin enviar. | Pablo… Ce sont des lettres. Des centaines. Toutes pour toi, et jamais envoyées.
B | ¿Qué ha sido ese portazo? | C'était quoi, cette porte qui a claqué ?
A | La puerta. Estamos encerrados. | La porte. On est enfermés.
B | Pues… supongo que tenemos tiempo para leer. | Eh bien… je suppose qu'on a le temps de lire.`, `Que contient la malle ? | Des lettres jamais envoyées | De l'argent | Des jouets
À qui étaient-elles destinées ? | À Pablo | À Marta | Au notaire
Que se passe-t-il à la fin ? | Ils sont enfermés | Ils s'enfuient | Ils se disputent`),
    }),
    lecon("studio-3", "Épisode 3 : La cinta", "capítulo tres", {
      n: [
        note("Regret à l'espagnole : <b>ojalá</b> + <b>hubiera</b> + participe = si seulement… : <b>ojalá te hubiera llamado</b> (si seulement je t'avais appelé). Avec le présent du subjonctif, c'est un espoir ; avec hubiera, c'est trop tard.", "Ojalá lo hubiera sabido antes.", "Si seulement je l'avais su avant.",
          q("Regret du passé :", "Ojalá hubiera venido. | Ojalá venga. | Ojalá viene."),
          t("Ojalá te lo ___ dicho. (yo)", "Si seulement je te l'avais dit.", "hubiera", "hubiese")),
        note("L'autre subjonctif imparfait : <b>-se</b> au lieu de <b>-ra</b>. <b>Hubiese = hubiera</b>, <b>fuese = fuera</b>, <b>tuviese = tuviera</b>. Même sens ; tu le liras et l'entendras souvent.", "Si pudiese, volvería.", "Si je pouvais, je reviendrais.",
          q("« Tuviese » équivaut à :", "tuviera | tuvo | tendría"),
          q("« Fuese » équivaut à :", "fuera | fue | sería")),
      ],
      mots: `orgullo | fierté, orgueil | El orgullo lo perdió. | L'orgueil l'a perdu.
orgulloso | fier | Estoy orgulloso de ti. | Je suis fier de toi.
perdonar | pardonner | Nunca es tarde para perdonar. | Il n'est jamais trop tard pour pardonner.
cobarde | lâche | Fui un cobarde. | J'ai été un lâche.
valentía | courage | Hace falta valentía. | Il faut du courage.
rencor | rancune | No te guardo rencor. | Je ne te garde pas rancune.
remordimiento | remords | Vive con ese remordimiento. | Il vit avec ce remords.
silencio | silence | El silencio duró diez años. | Le silence a duré dix ans.
reproche | reproche | Lo dijo sin ningún reproche. | Il l'a dit sans aucun reproche.
hacer las paces | se réconcilier | Querían hacer las paces. | Ils voulaient se réconcilier.
echar en cara | jeter à la figure, reprocher | No me lo vuelvas a echar en cara. | Ne me le reproche plus.
estar en paz | être en paix, être quittes | Por fin podía estar en paz. | Il pouvait enfin être en paix.
despedida | adieu | Fue una despedida triste. | Ce furent de tristes adieux.
apreciar | apprécier, distinguer | Lo supo apreciar tarde. | Il a su l'apprécier trop tard.
quebrarse | se briser | Sintió su voz quebrarse. | Il a senti sa voix se briser.
demasiado tarde | trop tard | Llegó demasiado tarde. | Il est arrivé trop tard.`,
      d: dial("La casa de las gaviotas, 3", 1.48, "A=javier,B=pablo,C=marta", `A | «Hijo, si estás oyendo esta cinta, es que he sido un cobarde hasta el final». | « Mon fils, si tu entends cette cassette, c'est que j'ai été lâche jusqu'au bout. »
B | Es su voz. | C'est sa voix.
A | «Ojalá te hubiera llamado aquel domingo. Cogí el teléfono veinte veces». | « Si seulement je t'avais appelé ce dimanche-là. J'ai décroché le téléphone vingt fois. »
C | Pablo, ¿estás bien? | Pablo, ça va ?
A | «Decíamos que la guitarra no era un oficio. No: eso lo decía yo. Y me equivocaba». | « On disait que la guitare n'était pas un métier. Non : ça, c'est moi qui le disais. Et je me trompais. »
B | Diez años, Marta. Diez años sin hablarnos por una guitarra. | Dix ans, Marta. Dix ans sans se parler à cause d'une guitare.
A | «En el rincón hay una caja. Es tuya. Y la llave está encima de la puerta, como siempre». | « Dans le recoin, il y a une boîte. Elle est à toi. Et la clé est au-dessus de la porte, comme toujours. »`, `Pourquoi s'étaient-ils fâchés ? | À cause de la guitare | Pour de l'argent | À cause de Marta
Que regrette le père ? | De ne pas avoir appelé | D'avoir vendu la maison | D'avoir trop travaillé
Où est la clé ? | Au-dessus de la porte | Dans la boîte | Chez le notaire`),
    }),
    lecon("studio-4", "Épisode 4 : El final", "capítulo final", {
      r: redac("La scène finale", 65, "Écris la dernière scène d'une série : un lieu, deux personnages, un secret révélé.", [
      ["Plante le décor", "\\b(noche|dia|interior|exterior|llueve|estacion|cocina|puerto|calle|casa|playa)\\b", "Es de noche y llueve en el puerto."],
      ["Fais parler un personnage", "\\b(dice|pregunta|responde|contesta|susurra|murmura|grita)\\b", "Ella pregunta sin mirarlo."],
      ["Révèle un secret", "\\b(secreto|la verdad|en realidad|nunca te (dije|conte)|siempre (lo )?(supe|he sabido))\\b", "En realidad, yo escribí la carta."],
      ["Termine sur une image", "\\b(se apaga|se aleja|cierra|silencio|la puerta|la luz|desaparece|sonrie)\\b", "La luz del faro se apaga."]],
      "Es de noche y llueve en el puerto. Clara espera bajo un paraguas roto. Llega su hermano, con la misma maleta de hace diez años. Ella pregunta, sin mirarlo, por qué ha vuelto. Él tarda en contestar. En realidad, nunca se fue: alquiló una habitación frente a la casa y la vio crecer desde la ventana. Clara no grita. Le da el paraguas y se aleja despacio bajo la lluvia. Detrás de ella, él sonríe por primera vez. La luz del faro se apaga.",
      "Il fait nuit et il pleut sur le port. Clara attend sous un parapluie cassé. Son frère arrive, avec la même valise qu'il y a dix ans. Elle demande, sans le regarder, pourquoi il est revenu. Il met du temps à répondre. En réalité, il n'est jamais parti : il a loué une chambre en face de la maison et l'a vue grandir depuis la fenêtre. Clara ne crie pas. Elle lui donne le parapluie et s'éloigne lentement sous la pluie. Derrière elle, il sourit pour la première fois. La lumière du phare s'éteint."),
      n: [
        note("La fin ouverte joue sur les temps : <b>quién nos iba a decir que…</b> (qui aurait cru que), <b>al fin y al cabo</b>, <b>lo que tenga que ser, será</b> (advienne que pourra). <b>Pase lo que pase</b> = quoi qu'il arrive.", "Pase lo que pase, estaré aquí.", "Quoi qu'il arrive, je serai là.",
          t("Pase lo que ___.", "Quoi qu'il arrive.", "pase"),
          q("« Quoi que tu dises » :", "digas lo que digas | dices lo que dices | qué que digas")),
        note("La formule double au subjonctif marche avec tout : <b>sea quien sea</b> (qui que ce soit), <b>sea como sea</b> (quoi qu'il en soit), <b>vayas donde vayas</b> (où que tu ailles), <b>cueste lo que cueste</b> (coûte que coûte).", "Vayas donde vayas, llámame.", "Où que tu ailles, appelle-moi.",
          q("« Coûte que coûte » :", "cueste lo que cueste | cuesta que cuesta | costar por costar"),
          t("Sea quien ___, no abras.", "Qui que ce soit, n'ouvre pas.", "sea")),
      ],
      mots: `pase lo que pase | quoi qu'il arrive | Pase lo que pase, no te vayas. | Quoi qu'il arrive, ne pars pas.
sea como sea | quoi qu'il en soit | Sea como sea, hay que decidir. | Quoi qu'il en soit, il faut décider.
sea quien sea | qui que ce soit | Sea quien sea, dile que no estoy. | Qui que ce soit, dis que je ne suis pas là.
cueste lo que cueste | coûte que coûte | Lo haré, cueste lo que cueste. | Je le ferai, coûte que coûte.
vayas donde vayas | où que tu ailles | Vayas donde vayas, te seguiré. | Où que tu ailles, je te suivrai.
oleaje | houle, vagues | El oleaje golpea la roca. | Les vagues frappent le rocher.
horizonte | horizon | Miraba el horizonte. | Il regardait l'horizon.
brisa | brise | Entraba una brisa suave. | Une douce brise entrait.
amanecer | lever du jour | Llegaron al amanecer. | Ils sont arrivés au lever du jour.
melodía | mélodie | Tocó una melodía antigua. | Il a joué une vieille mélodie.
afinar | accorder (instrument) | Tengo que afinar la guitarra. | Je dois accorder la guitare.
cuerda | corde | Se rompió una cuerda. | Une corde s'est cassée.
emprender | entreprendre | Van a emprender un viaje. | Ils vont entreprendre un voyage.
restaurar | restaurer (rénover) | Quieren restaurar el faro. | Ils veulent restaurer le phare.
quién iba a decir | qui aurait cru | ¿Quién iba a decir que volverías? | Qui aurait cru que tu reviendrais ?
punto final | point final | Es el punto final de la historia. | C'est le point final de l'histoire.`,
      d: dial("La casa de las gaviotas, final", 1.5, "A=marta,B=pablo,C=javier", `A | ¿Y bien? ¿Qué hay en la caja? | Alors ? Qu'y a-t-il dans la boîte ?
B | Una guitarra. La que me tiró por la ventana. La arregló. | Une guitare. Celle qu'il m'avait jetée par la fenêtre. Il l'a réparée.
C | Señores, tengo un comprador. Paga lo que pidan. | Madame, monsieur, j'ai un acheteur. Il paie ce que vous demanderez.
A | Tú decides, Pablo. Decidas lo que decidas, estoy contigo. | C'est toi qui décides, Pablo. Quoi que tu décides, je suis avec toi.
B | Dígale que no se vende. | Dites-lui qu'elle n'est pas à vendre.
C | ¿Y qué van a hacer con una casa llena de gaviotas? | Et qu'allez-vous faire d'une maison pleine de mouettes ?
B | Una escuela de música. Ellas ya desafinan. | Une école de musique. Elles, elles chantent déjà faux.
A | Quién nos iba a decir que papá tenía sentido del humor. | Qui aurait cru que papa avait le sens de l'humour.`, `Que contient la boîte ? | La guitare réparée | De l'argent | Une lettre
Que vont-ils faire de la maison ? | Une école de musique | La vendre | La démolir
Que montre la réparation de la guitare ? | Le père regrettait son geste | Il voulait la vendre | Il jouait en secret`),
    }),
    lecon("studio-5", "Hors-série : La fiesta", "capítulo especial", {
      n: [
        note("Dans une série, les gens <b>ne finissent pas leurs phrases</b> : <b>Como te pille…</b> (si je t'attrape…), <b>Si tú supieras…</b> (si tu savais…), <b>Con lo que yo he hecho…</b> (après tout ce que j'ai fait…). C'est à toi de deviner la suite.", "Si tú supieras…", "Si tu savais…",
          q("« Como se entere tu madre… » veut dire :", "Ça va barder si elle l'apprend | Ta mère le sait déjà | Comme ta mère"),
          t("Con ___ que yo he hecho por ti…", "Après tout ce que j'ai fait pour toi…", "lo")),
        note("Les petits mots qui changent tout : <b>¿a que sí?</b> = pas vrai ?, <b>¿a que no?</b> = chiche !, <b>¡anda ya!</b> = arrête tes bêtises, <b>¡qué va!</b> = pas du tout, <b>¡menos mal!</b> = ouf.", "¡Anda ya, no me lo creo!", "Arrête tes bêtises, je n'y crois pas !",
          q("« ¿A que no te atreves? » :", "Chiche ! Tu n'oseras pas | Tu n'as pas osé ? | Où vas-tu ?"),
          q("On te raconte une histoire incroyable :", "¡Anda ya! | ¡Menos mal! | ¡Andando!")),
      ],
      mots: `brindis | toast | Propongo un brindis. | Je propose un toast.
reencuentro | retrouvailles | Fue un reencuentro emotivo. | Ce furent des retrouvailles émouvantes.
serpentina | serpentin | Tenía una serpentina en el pelo. | Elle avait un serpentin dans les cheveux.
disfraz | déguisement | Su disfraz era de fantasma. | Il était déguisé en fantôme.
máscara | masque | Nadie se quitó la máscara. | Personne n'a enlevé son masque.
anfitrión | hôte | El anfitrión no aparecía. | L'hôte n'apparaissait pas.
colarse en la fiesta | s'incruster à la fête | Logró colarse en la fiesta. | Il a réussi à s'incruster à la fête.
de incógnito | incognito | Vino de incógnito. | Il est venu incognito.
nota anónima | mot anonyme | Había una nota anónima en la copa. | Il y avait un mot anonyme dans la coupe.
sobresalto | sursaut | Me desperté con un sobresalto. | Je me suis réveillé en sursaut.
malicia | malice | Sonrió con malicia. | Elle a souri avec malice.
farsa | farce, mascarade | Todo era una farsa. | Tout était une mascarade.
delatarse | se trahir | Acabó por delatarse solo. | Il a fini par se trahir tout seul.
cuchicheo | chuchotement | Se oía un cuchicheo. | On entendait un chuchotement.
anda ya | arrête tes bêtises | Anda ya, eso no es verdad. | Arrête tes bêtises, ce n'est pas vrai.
a que sí | pas vrai ? | Es precioso, ¿a que sí? | C'est magnifique, pas vrai ?`,
      d: dial("La fiesta de máscaras", 1.32, "A=marta,B=javier,C=elena", `A | Alguien de esta sala no ha sido invitado. | Quelqu'un dans cette pièce n'a pas été invité.
B | ¡Anda ya! Con las máscaras, ¿cómo lo sabes? | Arrête ! Avec les masques, comment tu le sais ?
A | He contado las copas. Somos trece y yo invité a doce. | J'ai compté les coupes. On est treize et j'en ai invité douze.
C | A lo mejor contaste mal. | Tu as peut-être mal compté.
A | Yo no cuento mal. Y además, esta nota… | Je ne compte pas mal. Et puis, ce mot…
B | ¿Qué dice? | Qu'est-ce qu'il dit ?
A | «Si tú supieras…». Nada más. | « Si tu savais… ». Rien d'autre.
C | Qué escalofrío. ¿Y esa letra? | Ça fait froid dans le dos. Et cette écriture ?
B | Es bonita, ¿a que sí? La erre me salió… | Elle est belle, pas vrai ? Mon « r » est…
A | ¿Te salió, Javier? | Ton « r », Javier ?
B | Como se entere mi agente de que me he delatado así… | Si mon agent apprend que je me suis trahi comme ça…`, `Comment Marta sait-elle qu'il y a un intrus ? | Elle a compté les coupes | Elle a vu son visage | On l'a prévenue
Qui a écrit le mot ? | Javier | Elena | Un inconnu
Comment se trahit-il ? | Il parle de « son » r | Il enlève son masque | Il s'enfuit`),
    }),
  ],
  mission: { titre: "Mission : boss final, tu entres dans la série", lieu: "El Plató 1", role: "dirige la scène, casque sur la tête", lignes: [
    dit("Eres el hermano que nadie conocía. Llamas a la puerta. ¡Acción!", "Tu es le frère que personne ne connaissait. Tu frappes à la porte. Action !"),
    choix(["Sé que esto es extraño, pero también soy su hijo.", "Marta: «¿Con qué derecho vienes ahora?»", "Marta : « De quel droit viens-tu maintenant ? »"], ["!Sepa que esto es extraño, pero también soy su hija y su hijo.", "¡Corten! ¿Cuántos sois?", "Reste simple : Sé que… soy su hijo."]),
    dit("Contéstale. Estás dolido, pero tranquilo.", "Réponds-lui. Tu es blessé, mais calme."),
    libre("Réponds à « ¿Con qué derecho? »", "\\S+ \\S+ \\S+", "Con el mismo que vosotros. Él me escribió.", "¡Eso es! Qué fuerza.", "C'est ça ! Quelle force."),
    dit("Pablo duda de ti. Enséñale la prueba.", "Pablo doute de toi. Montre-lui la preuve."),
    choix(["No es lo que parece. Mira esta carta.", "Pablo la lee… y se queda de piedra.", "Pablo la lit… et reste pétrifié."], ["Como no me creas, me voy para siempre.", "¡Uy, qué amenaza!", "Oh, quelle menace !"], ["!Como no me crees, me voy a siempre.", "¿A siempre?", "Menace : como + subjonctif, como no me creas… para siempre."]),
    dit("Ahora el arrepentimiento. Piensa en tu padre.", "Maintenant le regret. Pense à ton père."),
    choix(["Ojalá lo hubiera conocido antes.", "Se me ha puesto la piel de gallina.", "J'en ai la chair de poule."], ["!Ojalá lo conozca antes.", "Pero si ya ha muerto…", "Trop tard = ojalá + hubiera + participe."]),
    dit("Marta te ofrece quedarte. ¿Qué dices?", "Marta te propose de rester. Que dis-tu ?"),
    choix(["Pase lo que pase, estaré a vuestro lado.", "¡Abrazo! ¡Gaviotas! ¡Música!", "Embrassade ! Mouettes ! Musique !"], ["!Pasa lo que pasa, estaré a vuestro lado.", "Casi perfecto…", "Quoi qu'il arrive : pase lo que pase."]),
    dit("Última frase de la serie. Es tuya. ¡Acción!", "La dernière phrase de la série. Elle est à toi. Action !"),
    libre("Écris la réplique finale", "\\S+ \\S+ \\S+", "Al fin y al cabo, las gaviotas siempre vuelven a casa.", "…Corten. Has visto una serie entera sin subtítulos. Y ahora sales en ella.", "…Coupez. Tu as suivi une série entière sans sous-titres. Et maintenant, tu joues dedans."),
  ] },
});
})();
