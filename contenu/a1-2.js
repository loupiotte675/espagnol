// Villasol (A1), 2/3 : le supermarché, la rue. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre } = window.EC;

// ───────────────────────────── 4. LE SUPERMARCHÉ ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "supermarche", nom: "El Supermercado La Huerta", situation: "Faire les courses, quantités, trouver un produit", niveau: "A1", guide: "carmen", dessin: "supermarche", couleur: "#2e9e5b",
  lecons: [
    lecon("super-1", "Fruits et légumes", "manzanas, necesito", {
      n: [
        note("Le pluriel est tout simple. Le mot finit par une voyelle ? Ajoute <b>-s</b> : manzana → manzana<b>s</b>. Par une consonne ? Ajoute <b>-es</b> : limón → limon<b>es</b>, melón → melon<b>es</b> (l'accent disparaît, l'oreille n'en a plus besoin).", "dos manzanas y tres limones", "deux pommes et trois citrons",
          t("Quiero dos ___ (limón).", "Je veux deux citrons.", "limones"),
          q("Le pluriel de « tomate » :", "tomates | tomatos | tomatees")),
        note("<b>Necesito</b> = j'ai besoin de. Et pas de petit mot « de » derrière : <b>necesito patatas</b>. C'est encore un verbe en -ar : necesit<b>o</b>, necesit<b>as</b>, necesit<b>a</b>.", "Necesito dos limones.", "J'ai besoin de deux citrons.",
          e("J'ai besoin de tomates.", "Necesito tomates | Necesito unos tomates", "Necesito…"),
          q("Complète : ¿Qué ___ tú?", "necesitas | necesito | necesita")),
      ],
      mots: `manzana | pomme | Una manzana roja. | Une pomme rouge.
plátano | banane | Este plátano es de Canarias. | Cette banane vient des Canaries.
limón | citron | Té con limón, por favor. | Un thé au citron, s'il vous plaît.
fresa | fraise | Un helado de fresa. | Une glace à la fraise.
uvas | raisin | Quiero uvas verdes. | Je veux du raisin blanc.
melón | melon | El melón está muy dulce. | Le melon est très sucré.
tomate | tomate | El tomate está muy rojo. | La tomate est très rouge.
patata | pomme de terre | La patata está caliente. | La pomme de terre est chaude.
zanahoria | carotte | La zanahoria es naranja. | La carotte est orange.
cebolla | oignon | Necesito una cebolla. | J'ai besoin d'un oignon.
lechuga | salade (laitue) | La lechuga es muy verde. | La salade est très verte.
pimiento | poivron | Un pimiento rojo, por favor. | Un poivron rouge, s'il vous plaît.
ajo | ail | No me gusta el ajo. | Je n'aime pas l'ail.
fruta | fruit, les fruits | Como fruta todos los días. | Je mange des fruits tous les jours.
verdura | légumes | La verdura está aquí. | Les légumes sont ici.
fresco | frais | El pescado está fresco. | Le poisson est frais.
necesito | j'ai besoin de | Necesito patatas y cebollas. | J'ai besoin de pommes de terre et d'oignons.`,
      d: dial("La liste de Pablo", 1.02, "A=carmen,B=pablo", `B | ¡Hola! Necesito tomates y cebollas. | Bonjour ! J'ai besoin de tomates et d'oignons.
A | La verdura está aquí. ¿Algo más? | Les légumes sont ici. Autre chose ?
B | Sí, fruta. ¿Las fresas están frescas? | Oui, des fruits. Les fraises sont fraîches ?
A | Muy frescas, pero el melón es más barato hoy. | Très fraîches, mais le melon est moins cher aujourd'hui.
B | Vale, un melón. Y dos limones. | D'accord, un melon. Et deux citrons.`, `Quels légumes veut Pablo ? | Des tomates et des oignons | Des carottes | Des pommes de terre
Pourquoi prend-il un melon ? | Il est moins cher aujourd'hui | Il n'aime pas les fraises | Il n'y a plus de fraises`),
    }),
    lecon("super-2", "Au rayon frais", "como, bebo, compro", {
      n: [
        note("Deuxième groupe de verbes : ceux en <b>-er</b>, comme <b>comer</b> (manger). Com<b>o</b>, com<b>es</b>, com<b>e</b>, com<b>emos</b>, com<b>éis</b>, com<b>en</b>. Compare avec les verbes en -ar : on remplace juste le a par un e !", "Como carne, pero Ana no come carne.", "Je mange de la viande, mais Ana ne mange pas de viande.",
          t("Tú ___ mucho pan. (comer)", "Tu manges beaucoup de pain.", "comes"),
          q("Complète : Ellos ___ agua. (beber)", "beben | bebe | beban")),
        note("« Du, de la, des » n'existe pas en espagnol : on ne met <b>rien</b>. <b>Quiero arroz</b> = je veux du riz. <b>No tengo leche</b> = je n'ai pas de lait. Moins de mots, moins de soucis !", "Compro arroz, carne y huevos.", "J'achète du riz, de la viande et des œufs.",
          q("« Je mange du fromage » :", "Como queso. | Como del queso. | Como de queso."),
          e("Je veux du riz.", "Quiero arroz | Yo quiero arroz", "Quiero…")),
      ],
      mots: `carne | viande | No como carne. | Je ne mange pas de viande.
pollo | poulet | Me gusta el pollo asado. | J'aime le poulet rôti.
pescado | poisson | El pescado es del día. | Le poisson est du jour.
jamón | jambon | Un bocadillo de jamón, por favor. | Un sandwich au jambon, s'il vous plaît.
chorizo | chorizo | El chorizo es picante. | Le chorizo est épicé.
yogur | yaourt | Quiero un yogur de fresa. | Je veux un yaourt à la fraise.
arroz | riz | La paella lleva arroz. | Dans la paella, il y a du riz.
pasta | pâtes | Los niños comen pasta. | Les enfants mangent des pâtes.
harina | farine | Necesito harina para la tarta. | J'ai besoin de farine pour le gâteau.
aceite | huile | Pan con aceite y sal. | Du pain avec de l'huile et du sel.
sal | sel | La sopa no tiene sal. | La soupe n'a pas de sel.
miel | miel | Me gusta el té con miel. | J'aime le thé au miel.
comer | manger | Quiero comer pescado. | Je veux manger du poisson.
beber | boire | ¿Qué quieres beber? | Qu'est-ce que tu veux boire ?
como | je mange | Como pescado los viernes. | Je mange du poisson le vendredi.
bebo | je bois | Bebo mucha agua. | Je bois beaucoup d'eau.
nunca | jamais | Nunca como carne. | Je ne mange jamais de viande.`,
      d: dial("Au rayon boucherie", 1.02, "A=carmen,B=elena", `B | Buenos días. ¿Tiene pollo? | Bonjour. Vous avez du poulet ?
A | Lo siento, hoy no hay pollo. El pescado está muy fresco. | Désolée, il n'y a pas de poulet aujourd'hui. Le poisson est très frais.
B | Vale, compro pescado. ¿Y jamón? | D'accord, j'achète du poisson. Et du jambon ?
A | Sí, claro. ¿Usted come mucho jamón? | Oui, bien sûr. Vous mangez beaucoup de jambon ?
B | ¡Todos los días! | Tous les jours !`, `Qu'est-ce qui manque aujourd'hui ? | Le poulet | Le poisson | Le jambon
Que mange Elena tous les jours ? | Du jambon | Du poisson | Du riz`),
    }),
    lecon("super-3", "Les quantités", "un kilo de, ¿cuántos?", {
      n: [
        note("Comme en français, on met <b>de</b> entre la quantité et le produit : <b>un kilo de patatas</b>, <b>una botella de agua</b>. Et « un demi-kilo » se dit <b>medio kilo</b>, sans « un ».", "medio kilo de queso", "un demi-kilo de fromage",
          t("Una botella ___ leche.", "Une bouteille de lait.", "de"),
          e("un kilo de pommes", "un kilo de manzanas", "un kilo de…")),
        note("« Combien » s'accorde avec ce qu'on compte : <b>¿Cuántos huevos?</b> (masculin), <b>¿Cuántas botellas?</b> (féminin). Et si ça ne se compte pas : <b>¿Cuánto arroz?</b>, <b>¿Cuánta leche?</b>", "¿Cuántas manzanas quieres?", "Combien de pommes veux-tu ?",
          q("Complète : ¿___ naranjas quieres?", "Cuántas | Cuántos | Cuánto"),
          q("Complète : ¿___ huevos necesitas?", "Cuántos | Cuántas | Cuánta")),
      ],
      mots: `kilo | kilo | Un kilo de naranjas. | Un kilo d'oranges.
medio | demi | Medio kilo de tomates. | Un demi-kilo de tomates.
litro | litre | Un litro de leche. | Un litre de lait.
botella | bouteille | Una botella de agua. | Une bouteille d'eau.
paquete | paquet | Un paquete de arroz. | Un paquet de riz.
lata | boîte de conserve, canette | Una lata de atún. | Une boîte de thon.
bote | pot, bocal | Un bote de miel. | Un pot de miel.
trozo | morceau | Un trozo de queso. | Un morceau de fromage.
docena | douzaine | Una docena de huevos. | Une douzaine d'œufs.
¿cuántos? | combien de ? (masculin) | ¿Cuántos huevos necesitas? | De combien d'œufs as-tu besoin ?
¿cuántas? | combien de ? (féminin) | ¿Cuántas botellas quieres? | Combien de bouteilles veux-tu ?
bastante | assez | Tenemos bastante pan. | On a assez de pain.
nada | rien | No quiero nada más. | Je ne veux rien d'autre.
todo | tout | ¿Es todo, señora? | C'est tout, madame ?
lista | liste | Tengo la lista de la compra. | J'ai la liste de courses.
receta | recette | Es la receta de mi abuela. | C'est la recette de ma grand-mère.`,
      d: dial("Une tortilla pour Marta", 1.02, "A=diego,B=marta", `B | Hoy hago una tortilla. | Aujourd'hui, je fais une tortilla.
A | ¡Qué bien! ¿Qué necesitas? | Super ! De quoi as-tu besoin ?
B | Un kilo de patatas, una cebolla y huevos. | Un kilo de pommes de terre, un oignon et des œufs.
A | ¿Cuántos huevos? | Combien d'œufs ?
B | Seis. Y una botella de aceite. | Six. Et une bouteille d'huile.`, `Que prépare Marta ? | Une tortilla | Un gâteau | Une paella
Combien d'œufs lui faut-il ? | Six | Une douzaine | Sept`),
      l: lect("La liste de courses", "Lista de la compra. Una docena de huevos. Dos litros de leche. Un paquete de arroz. Medio kilo de fresas. Una botella de agua. ¡No necesito pan!", "Liste de courses. Une douzaine d'œufs. Deux litres de lait. Un paquet de riz. Un demi-kilo de fraises. Une bouteille d'eau. Je n'ai pas besoin de pain !", `Combien de lait faut-il acheter ? | Deux litres | Un litre | Un demi-litre
Que ne faut-il pas acheter ? | Du pain | Du riz | Des œufs`),
    }),
    lecon("super-4", "Trouver un produit", "al lado de, entre, ¿dónde están?", {
      n: [
        note("Un lieu = <b>estar</b>, tu te souviens ? Le voici en entier : <b>estoy, estás, está, estamos, estáis, están</b>. Une chose : ¿Dónde <b>está</b> el pan? Plusieurs : ¿Dónde <b>están</b> los huevos?", "¿Dónde están los huevos? Están en el pasillo dos.", "Où sont les œufs ? Ils sont dans l'allée deux.",
          q("Complète : ¿Dónde ___ las patatas?", "están | está | son"),
          t("El arroz ___ en el pasillo cuatro.", "Le riz est dans l'allée quatre.", "está")),
        note("Pour situer : <b>al lado de</b> (à côté de), <b>delante de</b> (devant), <b>detrás de</b> (derrière), <b>entre</b> (entre). Attention à la contraction : de + el = <b>del</b>. Comme « de + le = du » en français !", "La miel está al lado del café.", "Le miel est à côté du café.",
          q("Complète : Está al lado ___ pan.", "del | de el | de la"),
          o("Le lait est à côté des œufs.", "La leche está al lado de los huevos.", "del")),
      ],
      mots: `supermercado | supermarché | El supermercado abre a las nueve. | Le supermarché ouvre à neuf heures.
pasillo | allée, couloir | Está en el pasillo tres. | C'est dans l'allée trois.
al lado de | à côté de | El pan está al lado de la leche. | Le pain est à côté du lait.
delante de | devant | Estoy delante de la caja. | Je suis devant la caisse.
detrás de | derrière | El queso está detrás de ti. | Le fromage est derrière toi.
entre | entre | Está entre el arroz y la pasta. | C'est entre le riz et les pâtes.
encima de | sur, au-dessus de | El tique está encima de la mesa. | Le ticket est sur la table.
debajo de | sous, au-dessous de | El gato está debajo de la mesa. | Le chat est sous la table.
arriba | en haut | La miel está arriba. | Le miel est en haut.
abajo | en bas | El agua está abajo. | L'eau est en bas.
estoy | je suis (quelque part) | Estoy en el supermercado. | Je suis au supermarché.
están | ils sont (quelque part) | Los huevos están aquí. | Les œufs sont ici.
en | dans, à, sur | La leche está en la mesa. | Le lait est sur la table.
puerta | porte | La puerta está abierta. | La porte est ouverte.
jabón | savon | ¿Dónde está el jabón? | Où est le savon ?
papel | papier | Necesito papel, por favor. | J'ai besoin de papier, s'il vous plaît.`,
      d: dial("Où est le miel ?", 1.02, "A=carmen,B=javier", `B | Perdón, ¿dónde está la miel? | Pardon, où est le miel ?
A | Está en el pasillo cinco, al lado del café. | Il est dans l'allée cinq, à côté du café.
B | ¿Arriba o abajo? | En haut ou en bas ?
A | Arriba, entre el azúcar y el té. | En haut, entre le sucre et le thé.
B | ¡Ah, sí! Muchas gracias. | Ah, oui ! Merci beaucoup.`, `Dans quelle allée est le miel ? | La cinq | La trois | La quatre
Il est entre… | le sucre et le thé | le café et le pain | le riz et les pâtes`),
    }),
    lecon("super-5", "À la caisse", "tú ou usted, ¿quiere bolsa?", {
      n: [
        note("Pour vouvoyer une personne, on dit <b>usted</b>, et le verbe se met à la forme de <b>il/elle</b> : ¿Quiere una bolsa? (Voulez-vous un sac ?). C'est comme demander « Madame veut-elle un sac ? ». En Espagne, on tutoie vite, mais à la caisse ou à l'hôtel, tu entendras usted.", "¿Usted tiene la tarjeta del supermercado?", "Vous avez la carte du supermarché ?",
          q("Lequel vouvoie ?", "¿Quiere una bolsa? | ¿Quieres una bolsa? | ¿Quiero una bolsa?"),
          t("¿Usted ___ una bolsa? (querer)", "Vous voulez un sac ?", "quiere")),
        note("<b>Querer</b> (vouloir) a une petite surprise : le e devient <b>ie</b> quand on appuie dessus. Qu<b>ie</b>ro, qu<b>ie</b>res, qu<b>ie</b>re, queremos, queréis, qu<b>ie</b>ren. Nous et vous restent sages.", "Nosotros queremos dos bolsas.", "Nous voulons deux sacs.",
          q("Complète : Nosotros ___ pagar.", "queremos | quieremos | quieren"),
          e("Tu veux un sac ? (sac de courses)", "¿Quieres una bolsa? | ¿Tú quieres una bolsa?", "¿Quieres una…")),
      ],
      mots: `caja | caisse, boîte | La caja está al lado de la puerta. | La caisse est à côté de la porte.
bolsa | sac (de courses) | ¿Quiere una bolsa? | Voulez-vous un sac ?
usted | vous (une personne, poli) | ¿Usted es la señora López? | Vous êtes madame López ?
quieres | tu veux | ¿Quieres pagar ahora? | Tu veux payer maintenant ?
cola | file d'attente | Hay mucha cola hoy. | Il y a beaucoup de queue aujourd'hui.
cambio | monnaie rendue | Aquí tiene su cambio. | Voici votre monnaie.
total | total | El total son doce euros. | Le total est de douze euros.
oferta | promotion | Las fresas están en oferta. | Les fraises sont en promotion.
cesta | panier | Mi cesta está llena. | Mon panier est plein.
carro | chariot | Necesito un carro grande. | J'ai besoin d'un grand chariot.
lleno | plein | El carro está lleno. | Le chariot est plein.
vacío | vide | El bote está vacío. | Le pot est vide.
abierto | ouvert | El supermercado está abierto. | Le supermarché est ouvert.
cerrado | fermé | Hoy está cerrado. | Aujourd'hui, c'est fermé.
ayuda | aide | ¿Necesita ayuda, señora? | Vous avez besoin d'aide, madame ?
también | aussi | Yo también quiero una bolsa. | Moi aussi, je veux un sac.`,
      d: dial("À la caisse", 1.02, "A=carmen,B=elena", `A | Buenas tardes. ¿Quiere una bolsa? | Bonjour. Vous voulez un sac ?
B | No, gracias, tengo una. | Non merci, j'en ai un.
A | Son veintidós euros. ¿Con tarjeta? | Ça fait vingt-deux euros. Par carte ?
B | No, en efectivo. Aquí tiene treinta. | Non, en espèces. Voici trente.
A | Y ocho de cambio. ¡Buen fin de semana! | Et huit de monnaie. Bon week-end !
B | ¡Igualmente! | Vous de même !`, `Elena veut-elle un sac ? | Non, elle en a un | Oui, un grand | Oui, deux
Combien de monnaie reçoit-elle ? | 8 € | 22 € | 30 €`),
    }),
  ],
  mission: { titre: "Mission : les courses du week-end", lieu: "Supermercado La Huerta", lignes: [
    dit("¡Hola otra vez! ¿Necesitas ayuda?", "Re-bonjour ! Tu as besoin d'aide ?"),
    choix(["Sí, ¿dónde están los huevos?", "En el pasillo dos, al lado de la leche.", "Dans l'allée deux, à côté du lait."], ["!Sí, ¿dónde son los huevos?", "¿Dónde… están?", "Pour un lieu, on utilise estar : ¿dónde están?"], ["!Sí, soy huevos.", "¿Eres huevos?", "Soy = je suis. Demande plutôt : ¿dónde están los huevos?"]),
    dit("¿Cuántos huevos necesitas?", "De combien d'œufs as-tu besoin ?"),
    choix(["Una docena, por favor.", "Doce huevos, perfecto.", "Douze œufs, parfait."], ["!Una botella de huevos.", "¿Una botella? ¡Ja, ja!", "On ne met pas les œufs en bouteille ! Douze œufs : una docena."], ["!Medio huevo.", "¿Medio huevo?", "Medio = la moitié. Difficile à emballer !"]),
    dit("¿Qué más necesitas?", "De quoi d'autre as-tu besoin ?"),
    libre("Dis ce dont tu as besoin (Necesito… + un aliment)", "(necesito|quiero|quisiera|busco) \\S+", "Necesito arroz.", "Muy bien, está aquí al lado.", "Très bien, c'est juste à côté."),
    dit("Las fresas están en oferta. ¿Quieres?", "Les fraises sont en promotion. Tu en veux ?"),
    choix(["Sí, medio kilo, por favor.", "¡Están muy dulces!", "Elles sont très sucrées !"], ["No, gracias, no me gustan.", "¡Vaya! Vale.", "Mince ! D'accord."], ["!Sí, me gusto las fresas.", "¿Te gustas?", "Me gusto = je me plais ! Pour les fraises (pluriel) : me gustan."]),
    dit("Son catorce euros. ¿Quieres una bolsa?", "Ça fait quatorze euros. Tu veux un sac ?"),
    choix(["No, tengo una. Aquí tienes.", "¡Gracias!", "Merci !"], ["Sí, una bolsa, por favor.", "Aquí tienes.", "Voilà."], ["!No, estoy una.", "¿Estás una?", "« J'en ai un » = tengo una. Estoy = je suis."]),
    dit("¡Buen fin de semana!", "Bon week-end !"),
    choix(["¡Igualmente, Carmen!", "¡Adiós!", "Au revoir !"], ["!¡Buenos días!", "¿Buenos días?", "Pour partir et rendre la pareille : ¡Igualmente! (toi aussi)."]),
  ] },
});

// ───────────────────────────── 5. LA RUE ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "rue", nom: "La Calle Mayor", situation: "La ville, demander son chemin, les transports", niveau: "A1", guide: "hugo", dessin: "rue", couleur: "#e2557a",
  lecons: [
    lecon("rue-1", "La ville", "hay un banco, hay dos plazas", {
      n: [
        note("<b>Hay</b> = il y a. Un seul mot, qui ne change jamais : <b>hay un banco</b>, <b>hay dos bancos</b>. On le prononce « aï », comme quand on se cogne !", "En mi calle hay un banco y dos cafés.", "Dans ma rue, il y a une banque et deux cafés.",
          t("En la plaza ___ una farmacia.", "Sur la place, il y a une pharmacie.", "hay"),
          e("Il y a un parc.", "Hay un parque", "Hay…")),
        note("<b>Hay</b> ou <b>está</b> ? Quand tu découvres quelque chose (un, une, deux…) : hay. Quand tu sais déjà de quoi tu parles (le, la, mon…) : está. <b>¿Hay un banco aquí?</b> mais <b>¿Dónde está el banco?</b>", "Hay un hotel. El hotel está en la plaza.", "Il y a un hôtel. L'hôtel est sur la place.",
          q("Complète : ¿Dónde ___ la farmacia?", "está | hay | es"),
          q("Complète : ¿___ un cajero cerca?", "Hay | Está | Es")),
      ],
      mots: `ciudad | ville | Villasol es una ciudad pequeña. | Villasol est une petite ville.
calle | rue | Vivo en esta calle. | J'habite dans cette rue.
plaza | place | El café está en la plaza. | Le café est sur la place.
hay | il y a | Hay un parque muy bonito. | Il y a un très joli parc.
banco | banque, banc | El banco abre a las nueve. | La banque ouvre à neuf heures.
farmacia | pharmacie | Hay una farmacia aquí. | Il y a une pharmacie ici.
parque | parc | El niño está en el parque. | L'enfant est au parc.
museo | musée | El museo es gratis hoy. | Le musée est gratuit aujourd'hui.
iglesia | église | La iglesia es muy antigua. | L'église est très ancienne.
escuela | école | La escuela está cerrada. | L'école est fermée.
playa | plage | Hay una playa muy grande. | Il y a une très grande plage.
mercado | marché | El mercado es los sábados. | Le marché, c'est le samedi.
edificio | bâtiment | Es un edificio nuevo. | C'est un bâtiment neuf.
puente | pont | Hay un puente en el río. | Il y a un pont sur le fleuve.
cajero | distributeur de billets | ¿Hay un cajero aquí? | Il y a un distributeur ici ?
antiguo | ancien | Es un puente antiguo. | C'est un vieux pont.`,
      d: dial("Nouvelle en ville", 1.03, "A=hugo,B=marta", `B | ¡Hola! Soy nueva aquí. ¿Hay un supermercado? | Salut ! Je suis nouvelle ici. Il y a un supermarché ?
A | Sí, hay uno en la plaza. | Oui, il y en a un sur la place.
B | ¿Y un banco? | Et une banque ?
A | Hay dos en la Calle Mayor. | Il y en a deux dans la Calle Mayor.
B | ¡Qué bien! ¿Y hay una playa? | Super ! Et il y a une plage ?
A | No, pero hay un parque muy grande. | Non, mais il y a un très grand parc.`, `Combien de banques y a-t-il ? | Deux | Une | Aucune
Qu'est-ce qu'il n'y a pas ? | Une plage | Un parc | Un supermarché`),
    }),
    lecon("rue-2", "Demander son chemin", "sigue recto, gira a la derecha", {
      n: [
        note("Pour guider quelqu'un, on donne des ordres gentils : <b>sigue</b> (continue), <b>gira</b> (tourne), <b>cruza</b> (traverse), <b>toma</b> (prends). Avec les verbes en -ar, c'est facile : girar → <b>gira</b>. Un truc : la même forme que « il tourne ».", "Sigue recto y gira a la izquierda.", "Continue tout droit et tourne à gauche.",
          q("« Tourne à droite » :", "Gira a la derecha. | Gira a la izquierda. | Sigue recto."),
          o("Traverse la rue.", "Cruza la calle.", "gira")),
        note("Pour demander ton chemin : <b>¿Cómo llego a…?</b> (comment j'arrive à… ?). Et a + el = <b>al</b>, comme « à + le = au » : ¿Cómo llego <b>al</b> museo? Mais : a <b>la</b> playa.", "Perdona, ¿cómo llego al museo?", "Excuse-moi, comment je vais au musée ?",
          q("Complète : ¿Cómo llego ___ hotel?", "al | a el | a la"),
          t("¿Cómo llego a ___ estación?", "Comment je vais à la gare ?", "la")),
      ],
      mots: `perdona | excuse-moi | Perdona, ¿dónde está el banco? | Excuse-moi, où est la banque ?
¿cómo llego a…? | comment je vais à… ? | ¿Cómo llego a la estación? | Comment je vais à la gare ?
recto | tout droit | Sigue recto, por favor. | Continue tout droit, s'il te plaît.
derecha | droite | Gira a la derecha. | Tourne à droite.
izquierda | gauche | El hotel está a la izquierda. | L'hôtel est à gauche.
sigue | continue | Sigue hasta la plaza. | Continue jusqu'à la place.
gira | tourne | Gira en la segunda calle. | Tourne à la deuxième rue.
cruza | traverse | Cruza el puente. | Traverse le pont.
toma | prends, tiens | Toma la primera calle. | Prends la première rue.
esquina | coin (de rue) | El café está en la esquina. | Le café est au coin.
semáforo | feu (tricolore) | Gira en el semáforo. | Tourne au feu.
hasta | jusqu'à | Sigue recto hasta el parque. | Continue tout droit jusqu'au parc.
cerca | près | El museo está muy cerca. | Le musée est tout près.
lejos | loin | La playa está lejos. | La plage est loin.
enfrente de | en face de | Está enfrente de la iglesia. | C'est en face de l'église.
mapa | plan, carte | ¿Tienes un mapa? | Tu as un plan ?
perdido | perdu | Estoy perdido, ¿me ayudas? | Je suis perdu, tu m'aides ?`,
      d: dial("Perdu dans la ville", 1.03, "A=hugo,B=pablo", `B | Perdona, estoy perdido. ¿Cómo llego al museo? | Excuse-moi, je suis perdu. Comment je vais au musée ?
A | Sigue recto hasta el semáforo. | Continue tout droit jusqu'au feu.
B | Vale, recto… | D'accord, tout droit…
A | Luego gira a la izquierda. El museo está enfrente de la iglesia. | Ensuite, tourne à gauche. Le musée est en face de l'église.
B | ¿Está lejos? | C'est loin ?
A | No, está muy cerca: cinco minutos. | Non, c'est tout près : cinq minutes.`, `Où tourner au feu ? | À gauche | À droite | Tout droit
Le musée est en face… | de l'église | du parc | de la gare`),
    }),
    lecon("rue-3", "Les transports", "voy en autobús", {
      n: [
        note("<b>Ir</b> (aller) est très irrégulier, mais très court : <b>voy, vas, va, vamos, vais, van</b>. Regarde bien : va, vas, vais… tu les connais déjà en français !", "Voy al trabajo y Ana va a la escuela.", "Je vais au travail et Ana va à l'école.",
          t("Yo ___ a la playa. (ir)", "Je vais à la plage.", "voy"),
          q("Complète : Nosotros ___ al cine.", "vamos | van | voy")),
        note("Pour le moyen de transport, on utilise <b>en</b> : <b>en autobús</b>, <b>en metro</b>, <b>en bici</b>. Une seule exception : <b>a pie</b> (à pied).", "Voy en metro, pero Hugo va a pie.", "Je vais en métro, mais Hugo va à pied.",
          q("« À pied » se dit :", "a pie | en pie | con pie"),
          e("Je vais en bus.", "Voy en autobús | Voy en bus | Yo voy en autobús", "Voy en…")),
      ],
      mots: `autobús | bus | El autobús llega a las ocho. | Le bus arrive à huit heures.
metro | métro | Voy en metro al trabajo. | Je vais au travail en métro.
taxi | taxi | Necesito un taxi, por favor. | J'ai besoin d'un taxi, s'il vous plaît.
coche | voiture | Mi coche es rojo. | Ma voiture est rouge.
bici | vélo | Voy a la escuela en bici. | Je vais à l'école à vélo.
avión | avion | El avión sale a las seis. | L'avion part à six heures.
barco | bateau | Vamos en barco a Ibiza. | On va à Ibiza en bateau.
a pie | à pied | Voy a pie al parque. | Je vais au parc à pied.
voy | je vais | Voy a la estación. | Je vais à la gare.
vas | tu vas | ¿Adónde vas? | Où vas-tu ?
va | il va, elle va | Ana va en coche. | Ana y va en voiture.
vamos | nous allons, allons-y | ¡Vamos a la playa! | Allons à la plage !
parada | arrêt | La parada está en la esquina. | L'arrêt est au coin de la rue.
línea | ligne | Toma la línea tres. | Prends la ligne trois.
rápido | rapide | El metro es más rápido. | Le métro est plus rapide.
lento | lent | El autobús es muy lento. | Le bus est très lent.
trabajo | travail, je travaille | Mi trabajo está lejos. | Mon travail est loin.`,
      d: dial("Bus ou métro ?", 1.03, "A=hugo,B=diego", `B | Voy al aeropuerto. ¿Hay un autobús? | Je vais à l'aéroport. Il y a un bus ?
A | Sí, pero es muy lento. El metro es más rápido. | Oui, mais il est très lent. Le métro est plus rapide.
B | ¿Qué línea? | Quelle ligne ?
A | La línea cuatro. La parada está en la plaza. | La ligne quatre. L'arrêt est sur la place.
B | ¿Vamos a pie? | On y va à pied ?
A | ¡Sí, está cerca! | Oui, c'est tout près !`, `Quel est le plus rapide ? | Le métro | Le bus | Le taxi
Quelle ligne faut-il prendre ? | La 4 | La 14 | La 2`),
    }),
    lecon("rue-4", "Où tu habites ?", "vivo, vives, vive", {
      n: [
        note("Troisième et dernier groupe : les verbes en <b>-ir</b>, comme <b>vivir</b> (vivre, habiter). Viv<b>o</b>, viv<b>es</b>, viv<b>e</b>, viv<b>imos</b>, viv<b>ís</b>, viv<b>en</b>. Presque pareil que comer : seuls nous et vous changent.", "Vivo en Villasol y Marta vive en Sevilla.", "J'habite à Villasol et Marta habite à Séville.",
          t("¿Dónde ___ tú? (vivir)", "Où habites-tu ?", "vives"),
          q("Complète : Pablo ___ en Madrid.", "vive | vivo | viven")),
        note("Les adjectifs s'accordent, comme les couleurs : une rue tranquille = una calle tranquil<b>a</b>, un quartier tranquille = un barrio tranquil<b>o</b>. Ceux qui finissent par -e ne bougent pas : grande, importante.", "Es un barrio tranquilo y una casa pequeña.", "C'est un quartier tranquille et une petite maison.",
          q("Complète : una casa ___", "bonita | bonito | bonitos"),
          o("Ma maison est petite.", "Mi casa es pequeña.", "pequeño")),
      ],
      mots: `vivo | j'habite, je vis | Vivo en Francia. | J'habite en France.
vives | tu habites | ¿Dónde vives? | Où habites-tu ?
vive | il habite, elle habite | Ana vive en la plaza. | Ana habite sur la place.
casa | maison | Mi casa es blanca. | Ma maison est blanche.
piso | appartement, étage | Vivo en un piso pequeño. | J'habite dans un petit appartement.
barrio | quartier | Es un barrio tranquilo. | C'est un quartier tranquille.
vecino | voisin | Mi vecino es simpático. | Mon voisin est sympa.
pueblo | village | Es un pueblo muy bonito. | C'est un très joli village.
centro | centre | Vivo en el centro. | J'habite dans le centre.
campo | campagne | Mi abuela vive en el campo. | Ma grand-mère vit à la campagne.
mar | mer | La casa está cerca del mar. | La maison est près de la mer.
montaña | montagne | Me gusta la montaña. | J'aime la montagne.
tranquilo | tranquille, calme | El campo es tranquilo. | La campagne est calme.
ruido | bruit | Hay mucho ruido aquí. | Il y a beaucoup de bruit ici.
familia | famille | Vivo con mi familia. | J'habite avec ma famille.
dirección | adresse | ¿Cuál es tu dirección? | Quelle est ton adresse ?`,
      d: dial("Entre voisins", 1.03, "A=hugo,B=ana", `A | ¡Hola! ¿Vives aquí? | Salut ! Tu habites ici ?
B | Sí, vivo en ese edificio, con mi familia. | Oui, j'habite dans cet immeuble, avec ma famille.
A | ¿Te gusta el barrio? | Le quartier te plaît ?
B | Sí, es muy tranquilo. ¿Y tú, dónde vives? | Oui, il est très calme. Et toi, où habites-tu ?
A | En el centro. Hay mucho ruido, ¡pero me encanta! | Dans le centre. Il y a beaucoup de bruit, mais j'adore !`, `Avec qui vit Ana ? | Avec sa famille | Seule | Avec Hugo
Comment est le quartier de Hugo ? | Bruyant | Calme | Loin du centre`),
      l: lect("Le message de Marta", "¡Hola, Hugo! Ahora vivo en Villasol. Mi piso es pequeño, pero está en el centro. Mi calle es muy bonita y hay un café en la esquina. Mi vecino es muy simpático, ¡y su gato también! Un beso, Marta.", "Salut Hugo ! Maintenant, j'habite à Villasol. Mon appartement est petit, mais il est dans le centre. Ma rue est très jolie et il y a un café au coin. Mon voisin est très sympa, et son chat aussi ! Bises, Marta.", `Comment est l'appartement de Marta ? | Petit | Grand | Cher
Qu'y a-t-il au coin de sa rue ? | Un café | Une banque | Un parc`),
    }),
    lecon("rue-5", "Panneaux et consignes", "puedes, se puede, prohibido", {
      n: [
        note("<b>Poder</b> (pouvoir) change son o en <b>ue</b> : p<b>ue</b>do, p<b>ue</b>des, p<b>ue</b>de, podemos, podéis, p<b>ue</b>den. Et pour parler en général (« on peut »), on dit <b>se puede</b> : ¿Se puede entrar?", "No se puede aparcar aquí.", "On ne peut pas se garer ici.",
          q("Complète : ¿Tú ___ venir?", "puedes | podes | puedo"),
          t("No se ___ fumar.", "On ne peut pas fumer.", "puede")),
        note("Pour dire qu'il faut : <b>tengo que</b> + verbe (je dois). C'est « avoir à faire » : <b>Tengo que esperar</b> = je dois attendre. Pour tout le monde : <b>hay que</b> (il faut).", "Hay que esperar aquí.", "Il faut attendre ici.",
          o("Je dois acheter un billet.", "Tengo que comprar un billete.", "hay"),
          q("« Il faut payer » :", "Hay que pagar. | Hay pagar. | Es que pagar.")),
      ],
      mots: `puedes | tu peux | Puedes entrar gratis. | Tu peux entrer gratuitement.
se puede | on peut | ¿Se puede entrar? | On peut entrer ?
prohibido | interdit | Está prohibido fumar. | Il est interdit de fumer.
entrar | entrer | No puedes entrar ahora. | Tu ne peux pas entrer maintenant.
salir | sortir | Quiero salir de aquí. | Je veux sortir d'ici.
entrada | entrée | La entrada es por allí. | L'entrée est par là.
fumar | fumer | Aquí no se puede fumar. | Ici, on ne peut pas fumer.
esperar | attendre | Tengo que esperar el autobús. | Je dois attendre le bus.
aparcar | se garer | No se puede aparcar en la plaza. | On ne peut pas se garer sur la place.
tengo que | je dois | Tengo que ir al banco. | Je dois aller à la banque.
hay que | il faut | Hay que cruzar la calle. | Il faut traverser la rue.
foto | photo | ¿Puedo hacer una foto? | Je peux prendre une photo ?
servicio | toilettes, service | ¿Dónde está el servicio? | Où sont les toilettes ?
cuidado | attention, prudence | ¡Cuidado con el coche! | Attention à la voiture !
libre | libre | ¿Está libre este asiento? | Cette place est libre ?
peligro | danger | ¡Peligro, no entrar! | Danger, ne pas entrer !`,
      d: dial("Devant le musée", 1.03, "A=hugo,B=javier", `B | ¿Está abierto el museo? | Le musée est ouvert ?
A | Sí, está abierto hasta las ocho. | Oui, il est ouvert jusqu'à huit heures.
B | ¿Se puede hacer fotos? | On peut prendre des photos ?
A | Sí, pero hay que comprar la entrada allí. | Oui, mais il faut acheter l'entrée là-bas.
B | ¡Y no se puede fumar, claro! | Et on ne peut pas fumer, bien sûr !`, `Jusqu'à quelle heure est ouvert le musée ? | 20 h | 18 h | 14 h
Que faut-il faire ? | Acheter l'entrée | Laisser l'appareil photo | Attendre demain`),
    }),
  ],
  mission: { titre: "Mission : retrouver le Café del Sol", lieu: "Au coin de la Calle Mayor", lignes: [
    dit("¡Hola! ¿Estás perdido?", "Salut ! Tu es perdu ?"),
    choix(["Sí. ¿Cómo llego al Café del Sol?", "¡Fácil! No está lejos.", "Facile ! Ce n'est pas loin."], ["!Sí, soy un café.", "¿Eres un café?", "Soy = je suis. Pour ton chemin : ¿Cómo llego a…?"], ["!Sí. ¿Cómo llego a el café?", "Al café, ¿no?", "a + el = al : ¿Cómo llego al café?"]),
    dit("Sigue recto y gira a la izquierda en el semáforo.", "Continue tout droit et tourne à gauche au feu."),
    choix(["Recto, y luego a la izquierda. ¡Vale!", "¡Exacto!", "Exactement !"], ["!¿A la derecha en el semáforo?", "¡No, a la izquierda!", "Izquierda = gauche. Derecha = droite."]),
    dit("Luego cruza la plaza. El café está enfrente de la iglesia.", "Ensuite, traverse la place. Le café est en face de l'église."),
    libre("Le café est en face de quoi ? Écris le mot en espagnol", "^((esta )?enfrente de )?(la )?iglesia$", "la iglesia", "¡Muy bien, la iglesia!", "Très bien, l'église !"),
    dit("¿Vas a pie o en autobús?", "Tu y vas à pied ou en bus ?"),
    choix(["Voy a pie, está cerca.", "¡Buena idea!", "Bonne idée !"], ["Voy en autobús.", "Vale, la parada está allí.", "D'accord, l'arrêt est là-bas."], ["!Voy en avión.", "¿En avión? ¡Son cinco minutos!", "Avión = avion. Un peu trop pour cinq minutes de route !"]),
    dit("¿Vives aquí, en Villasol?", "Tu habites ici, à Villasol ?"),
    libre("Dis où tu habites (Vivo en…)", "(vivo|vivimos) en \\S+|soy de \\S+", "Vivo en Lyon.", "¡Qué bonito!", "Que c'est joli !"),
    dit("¡Suerte! Y un café para mí, por favor.", "Bonne chance ! Et un café pour moi, s'il te plaît."),
    choix(["¡Claro! Muchas gracias, Hugo.", "¡De nada, hasta luego!", "De rien, à plus tard !"], ["!Perdona, está prohibido.", "¿Prohibido? ¡Ja, ja!", "Prohibido = interdit. Un café avec Hugo, c'est permis ! Dis : ¡Claro!"]),
  ] },
});
})();
