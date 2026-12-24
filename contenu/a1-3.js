// Villasol (A1), 3/3 : l'hôtel, le restaurant, le parc. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre } = window.EC;

// ───────────────────────────── 6. L'HÔTEL ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "hotel", nom: "El Hotel Bellavista", situation: "Réserver, la chambre, régler un problème", niveau: "A1", guide: "mateo", dessin: "hotel", couleur: "#c2873a",
  bonjour: ["¡Bienvenido al Hotel Bellavista!", "Le soir, je troque ma casquette de gare contre les clés de l'hôtel. On va réserver ta chambre."],
  lecons: [
    lecon("hotel-1", "Réserver une chambre", "quiero reservar", {
      n: [
        note("Deux verbes qui se suivent ? Le premier se conjugue, le second reste à l'infinitif, comme en français : <b>quiero reservar</b> (je veux réserver), <b>quisiera pagar</b> (je voudrais payer). Et rien entre les deux.", "Quisiera reservar una habitación doble.", "Je voudrais réserver une chambre double.",
          q("Complète : Quiero ___ una habitación.", "reservar | reservo | a reservar"),
          o("Je voudrais réserver une chambre.", "Quisiera reservar una habitación.", "reservo")),
        note("Pour la date, on dit simplement <b>el</b> + le nombre : <b>el cinco de mayo</b>. Pour une période : <b>del</b> lunes <b>al</b> miércoles (du lundi au mercredi). Et <b>para dos noches</b> = pour deux nuits.", "Del lunes al miércoles, dos noches.", "Du lundi au mercredi, deux nuits.",
          t("Del lunes ___ jueves.", "Du lundi au jeudi.", "al"),
          e("pour trois nuits", "para tres noches", "para…")),
      ],
      mots: `hotel | hôtel | El hotel está en la plaza. | L'hôtel est sur la place.
reservar | réserver | Quisiera reservar una mesa. | Je voudrais réserver une table.
reserva | réservation | Tengo una reserva para hoy. | J'ai une réservation pour aujourd'hui.
habitación | chambre | La habitación es muy bonita. | La chambre est très jolie.
individual | simple (une personne) | Una habitación individual, por favor. | Une chambre simple, s'il vous plaît.
doble | double | Queremos una habitación doble. | Nous voulons une chambre double.
persona | personne | Es para una persona. | C'est pour une personne.
nombre | nom, prénom | ¿A qué nombre, por favor? | À quel nom, s'il vous plaît ?
apellido | nom de famille | Mi apellido es Martín. | Mon nom de famille est Martin.
teléfono | téléphone | ¿Cuál es tu número de teléfono? | Quel est ton numéro de téléphone ?
pasaporte | passeport | Aquí tiene mi pasaporte. | Voici mon passeport.
llave | clé | Aquí está su llave. | Voici votre clé.
recepción | réception, accueil | La recepción está abajo. | La réception est en bas.
quedarse | rester | Ana quiere quedarse tres noches. | Ana veut rester trois nuits.
incluido | compris, inclus | El desayuno está incluido. | Le petit-déjeuner est compris.
completo | complet | El hotel está completo hoy. | L'hôtel est complet aujourd'hui.`,
      d: dial("Au téléphone avec l'hôtel", 1.04, "A=mateo,B=ana", `A | Hotel Bellavista, ¿dígame? | Hôtel Bellavista, j'écoute ?
B | Buenas tardes. Quisiera reservar una habitación. | Bonjour. Je voudrais réserver une chambre.
A | ¿Para cuántas personas? | Pour combien de personnes ?
B | Para dos, del viernes al domingo. | Pour deux, du vendredi au dimanche.
A | Son ochenta euros la noche, con desayuno incluido. | C'est quatre-vingts euros la nuit, petit-déjeuner compris.
B | Perfecto. A nombre de Ana García. | Parfait. Au nom d'Ana García.`, `Pour combien de nuits réserve Ana ? | Deux | Trois | Une
Le petit-déjeuner est… | compris | en supplément | à midi`),
    }),
    lecon("hotel-2", "Dans la chambre", "en el tercer piso", {
      n: [
        note("Les rangs : <b>primero</b> (1er), <b>segundo</b>, <b>tercero</b>, <b>cuarto</b>, <b>quinto</b>. Primero et tercero perdent leur o devant un nom masculin : <b>el primer piso</b>, <b>el tercer piso</b>. Comme uno → un !", "Su habitación está en el tercer piso.", "Votre chambre est au troisième étage.",
          q("« Le premier étage » :", "el primer piso | el primero piso | el uno piso"),
          t("Está en el ___ piso. (2)", "C'est au deuxième étage.", "segundo")),
        note("Les questions avec hay : <b>¿Hay wifi?</b> (il y a le wifi ?). Pas besoin de « est-ce que », ni de changer l'ordre : la voix monte, et les ¿? font le travail.", "¿Hay toallas en el baño?", "Il y a des serviettes dans la salle de bains ?",
          o("Il y a une fenêtre dans la chambre ?", "¿Hay una ventana en la habitación?", "está"),
          e("Il y a le wifi ?", "¿Hay wifi? | ¿Hay wifi aquí?", "¿Hay…")),
      ],
      mots: `cama | lit | La cama es muy grande. | Le lit est très grand.
baño | salle de bains | El baño está a la derecha. | La salle de bains est à droite.
ducha | douche | Hay una ducha en el baño. | Il y a une douche dans la salle de bains.
toalla | serviette (de bain) | Necesito otra toalla. | J'ai besoin d'une autre serviette.
ventana | fenêtre | ¿Puedo abrir la ventana? | Je peux ouvrir la fenêtre ?
mesa | table | El libro está en la mesa. | Le livre est sur la table.
silla | chaise | Hay una silla y una mesa. | Il y a une chaise et une table.
lámpara | lampe | La lámpara está al lado de la cama. | La lampe est à côté du lit.
almohada | oreiller | Quisiera otra almohada. | Je voudrais un autre oreiller.
televisión | télévision | No veo mucho la televisión. | Je ne regarde pas beaucoup la télévision.
wifi | wifi | ¿Hay wifi en la habitación? | Il y a le wifi dans la chambre ?
contraseña | mot de passe | ¿Cuál es la contraseña del wifi? | Quel est le mot de passe du wifi ?
ascensor | ascenseur | El ascensor está allí. | L'ascenseur est là-bas.
primero | premier | Vivo en el primero. | J'habite au premier.
segundo | deuxième | El baño del segundo piso. | La salle de bains du deuxième étage.
tercero | troisième | El tercero es mi piso. | Le troisième est mon étage.
vista | vue | La habitación tiene vista al mar. | La chambre a vue sur la mer.`,
      d: dial("La clé de la chambre", 1.04, "A=mateo,B=elena", `A | Aquí tiene la llave: habitación treinta y dos. | Voici la clé : chambre trente-deux.
B | ¿En qué piso está? | À quel étage est-elle ?
A | En el tercero. El ascensor está a la izquierda. | Au troisième. L'ascenseur est à gauche.
B | ¿Hay wifi? | Il y a le wifi ?
A | Sí, la contraseña está en la mesa. | Oui, le mot de passe est sur la table.
B | ¿Y tiene vista al mar? | Et elle a vue sur la mer ?
A | No, señora, ¡pero tiene vista al parque! | Non, madame, mais elle a vue sur le parc !`, `À quel étage est la chambre ? | Au troisième | Au deuxième | Au premier
Quelle vue a-t-elle ? | Le parc | La mer | La place`),
    }),
    lecon("hotel-3", "Les services de l'hôtel", "de ocho a diez, me levanto", {
      n: [
        note("Pour les horaires : <b>de</b> ocho <b>a</b> diez (de huit à dix). Pour les moments : <b>por la mañana</b> (le matin), <b>por la tarde</b>, <b>por la noche</b>. Mais avec l'heure précise, on dit <b>de la</b> : a las ocho <b>de la</b> mañana.", "El desayuno es de ocho a diez de la mañana.", "Le petit-déjeuner est de huit à dix heures du matin.",
          q("« À huit heures du matin » :", "a las ocho de la mañana | a las ocho por la mañana | en las ocho mañana"),
          t("La piscina abre ___ nueve a siete.", "La piscine ouvre de neuf à sept.", "de")),
        note("Certains verbes se font « à soi-même », comme en français : <b>me levanto</b> (je me lève), <b>te levantas</b>, <b>se levanta</b>. Me, te, se : tu les connais déjà ! À l'infinitif, le se se colle à la fin : levantar<b>se</b>.", "Me levanto a las siete y me ducho.", "Je me lève à sept heures et je me douche.",
          t("Yo ___ levanto a las ocho.", "Je me lève à huit heures.", "me"),
          q("Complète : Pablo ___ acuesta a las once.", "se | me | te")),
      ],
      mots: `piscina | piscine | La piscina está abierta. | La piscine est ouverte.
gimnasio | salle de sport | El gimnasio es gratis. | La salle de sport est gratuite.
aparcamiento | parking | El hotel tiene aparcamiento. | L'hôtel a un parking.
abre | il ouvre | La piscina abre a las diez. | La piscine ouvre à dix heures.
cierra | il ferme | El bar cierra a las doce. | Le bar ferme à minuit.
por la mañana | le matin | Desayuno por la mañana. | Je petit-déjeune le matin.
por la noche | le soir, la nuit | El bar abre por la noche. | Le bar ouvre le soir.
me levanto | je me lève | Me levanto a las siete. | Je me lève à sept heures.
me ducho | je me douche | Me ducho por la noche. | Je me douche le soir.
me acuesto | je me couche | Me acuesto a las once. | Je me couche à onze heures.
dormir | dormir | Quiero dormir ocho horas. | Je veux dormir huit heures.
temprano | tôt | Me levanto muy temprano. | Je me lève très tôt.
siempre | toujours | Siempre desayuno en el hotel. | Je petit-déjeune toujours à l'hôtel.
a veces | parfois | A veces voy a la piscina. | Parfois, je vais à la piscine.
después | après, ensuite | Desayuno y después salgo. | Je petit-déjeune et ensuite je sors.
antes | avant | Me ducho antes. | Je me douche avant.`,
      d: dial("Les infos de Mateo", 1.04, "A=mateo,B=diego", `B | ¿A qué hora es el desayuno? | À quelle heure est le petit-déjeuner ?
A | De siete a diez, en el primer piso. | De sept à dix, au premier étage.
B | Yo siempre me levanto a las nueve. | Moi, je me lève toujours à neuf heures.
A | ¡Perfecto! Y la piscina abre a las once. | Parfait ! Et la piscine ouvre à onze heures.
B | ¿Hasta qué hora? | Jusqu'à quelle heure ?
A | Cierra a las ocho de la tarde. | Elle ferme à huit heures du soir.`, `Où est le petit-déjeuner ? | Au premier étage | Au bord de la piscine | Au troisième étage
À quelle heure ferme la piscine ? | 20 h | 11 h | 22 h`),
      l: lect("L'affiche de l'ascenseur", "Hotel Bellavista. Desayuno: de siete a diez, primer piso. Piscina: de once a ocho. Gimnasio: abierto todo el día. Bar: abre a las seis de la tarde. Los lunes, el bar está cerrado.", "Hôtel Bellavista. Petit-déjeuner : de sept à dix, premier étage. Piscine : de onze à huit. Salle de sport : ouverte toute la journée. Bar : ouvre à six heures du soir. Le lundi, le bar est fermé.", `Qu'est-ce qui est ouvert toute la journée ? | La salle de sport | La piscine | Le bar
Quand le bar est-il fermé ? | Le lundi | Le dimanche | Le soir`),
    }),
    lecon("hotel-4", "Il y a un problème", "no funciona, está sucio", {
      n: [
        note("Pour signaler un problème : <b>no funciona</b> (ça ne marche pas). La douche ne marche pas : <b>la ducha no funciona</b>. Plusieurs choses ? <b>No funcionan</b>. Commence par <b>Perdone, hay un problema</b> et tout le monde t'écoute. Attention : <b>un</b> problema, masculin malgré le -a !", "Perdone, la televisión no funciona.", "Excusez-moi, la télévision ne marche pas.",
          q("Les lampes ne marchent pas :", "Las lámparas no funcionan. | Las lámparas no funciona. | Las lámparas funcionan no."),
          e("La douche ne marche pas.", "La ducha no funciona", "La ducha no…")),
        note("<b>Ser ou estar ?</b> Ser = ce qu'on est, la carte d'identité : la habitación <b>es</b> grande. Estar = l'état du moment, la photo d'aujourd'hui : la habitación <b>está</b> sucia (elle est sale, mais ça se nettoie !). Fatigué, malade, content : toujours estar.", "Soy simpático, pero hoy estoy cansado.", "Je suis sympa, mais aujourd'hui je suis fatigué.",
          q("Complète : Hoy ___ cansado.", "estoy | soy | eres"),
          q("Complète : El hotel ___ grande.", "es | está | hay"),
          t("El baño ___ sucio.", "La salle de bains est sale.", "está")),
      ],
      mots: `problema | problème | Hay un problema en la habitación. | Il y a un problème dans la chambre.
no funciona | ça ne marche pas | La ducha no funciona. | La douche ne marche pas.
roto | cassé | El ascensor está roto. | L'ascenseur est cassé.
sucio | sale | El baño está sucio. | La salle de bains est sale.
limpio | propre | Aquí todo está limpio. | Ici, tout est propre.
falta | il manque | Falta una almohada. | Il manque un oreiller.
luz | lumière | La luz no funciona. | La lumière ne marche pas.
aire acondicionado | climatisation | ¿Hay aire acondicionado? | Il y a la climatisation ?
calefacción | chauffage | La calefacción está rota. | Le chauffage est cassé.
cansado | fatigué | Hoy estoy muy cansado. | Aujourd'hui, je suis très fatigué.
enfermo | malade | Pablo está enfermo. | Pablo est malade.
contento | content | Estoy muy contento aquí. | Je suis très content ici.
lo siento | je suis désolé | Lo siento mucho, señora. | Je suis vraiment désolé, madame.
ayudar | aider | ¿Me puede ayudar? | Vous pouvez m'aider ?
llamar | appeler | Tengo que llamar al hotel. | Je dois appeler l'hôtel.
enseguida | tout de suite | Voy enseguida, señor. | J'arrive tout de suite, monsieur.`,
      d: dial("La douche froide", 1.04, "A=mateo,B=javier", `B | Perdone, hay un problema en mi habitación. | Excusez-moi, il y a un problème dans ma chambre.
A | Lo siento, señor. ¿Qué pasa? | Je suis désolé, monsieur. Que se passe-t-il ?
B | El agua de la ducha está fría. ¡Muy fría! | L'eau de la douche est froide. Très froide !
A | ¿Funciona la calefacción? | Le chauffage marche ?
B | No, no funciona. | Non, il ne marche pas.
A | Voy enseguida. Y el desayuno de mañana es gratis. | J'arrive tout de suite. Et le petit-déjeuner de demain est gratuit.`, `Quel est le problème ? | L'eau est froide | L'eau est trop chaude | Il manque une serviette
Qu'offre Mateo ? | Le petit-déjeuner | La nuit | Une autre chambre`),
    }),
    lecon("hotel-5", "Mes affaires", "mi, tu, su, nuestro", {
      n: [
        note("<b>Mi</b> (mon, ma), <b>tu</b> (ton, ta), <b>su</b> (son, sa… et votre, en vouvoyant). Pas de masculin ni de féminin, seulement un -s au pluriel : <b>mis</b> llaves, <b>tus</b> llaves, <b>sus</b> llaves.", "Mi maleta y mis gafas.", "Ma valise et mes lunettes.",
          q("« Mes clés » :", "mis llaves | mi llaves | mías llaves"),
          t("¿Es ___ teléfono? (à toi)", "C'est ton téléphone ?", "tu")),
        note("« Notre » s'accorde, lui : <b>nuestro</b> hotel, <b>nuestra</b> habitación. Et pour demander à qui c'est : <b>¿De quién es?</b> Réponse : <b>Es de Pablo</b> (c'est à Pablo).", "¿De quién es esta maleta? Es de Marta.", "À qui est cette valise ? Elle est à Marta.",
          o("À qui est ce téléphone ?", "¿De quién es este teléfono?", "está"),
          q("Complète : ___ habitación es la doce.", "Nuestra | Nuestro | Nuestros")),
      ],
      mots: `mi | mon, ma | Mi habitación es la diez. | Ma chambre est la dix.
tu | ton, ta | ¿Es tu maleta? | C'est ta valise ?
su | son, sa, votre | Su reserva está aquí. | Votre réservation est ici.
nuestro | notre | Nuestro hotel es pequeño. | Notre hôtel est petit.
¿de quién es? | c'est à qui ? | ¿De quién es este abrigo? | À qui est ce manteau ?
móvil | téléphone portable | ¿Dónde está mi móvil? | Où est mon portable ?
cargador | chargeur | Necesito un cargador. | J'ai besoin d'un chargeur.
gafas | lunettes | No veo sin mis gafas. | Je ne vois rien sans mes lunettes.
reloj | montre, horloge | Mi reloj es muy antiguo. | Ma montre est très ancienne.
cartera | portefeuille | La cartera está en la mesa. | Le portefeuille est sur la table.
paraguas | parapluie | Toma mi paraguas. | Prends mon parapluie.
libro | livre | Es un libro muy bueno. | C'est un très bon livre.
cosa | chose | Tengo que comprar una cosa. | Je dois acheter une chose.
ropa | vêtements | Mi ropa está en la maleta. | Mes vêtements sont dans la valise.
encontrar | trouver | No puedo encontrar mis llaves. | Je ne peux pas trouver mes clés.
olvidar | oublier | No quiero olvidar nada. | Je ne veux rien oublier.`,
      d: dial("Le portable oublié", 1.04, "A=mateo,B=pablo", `B | ¡Hola! No encuentro mi móvil. | Bonjour ! Je ne trouve pas mon portable.
A | ¿De qué color es? | De quelle couleur est-il ?
B | Es negro, con una foto de mi gato. | Il est noir, avec une photo de mon chat.
A | ¿Es este? Estaba en el ascensor. | C'est celui-ci ? Il était dans l'ascenseur.
B | ¡Sí, es mi móvil! ¡Muchas gracias! | Oui, c'est mon portable ! Merci beaucoup !
A | De nada. ¿Y de quién es este paraguas? | De rien. Et à qui est ce parapluie ?`, `Qu'a perdu Pablo ? | Son portable | Son chat | Son parapluie
Où était-il ? | Dans l'ascenseur | Dans la chambre | À la piscine`),
    }),
  ],
  mission: { titre: "Mission : une nuit à l'hôtel", lieu: "Réception de l'Hotel Bellavista", role: "le soir, il tient la réception", lignes: [
    dit("Buenas noches. ¿Tiene una reserva?", "Bonsoir. Vous avez une réservation ?"),
    choix(["Sí, tengo una reserva para dos noches.", "Muy bien.", "Très bien."], ["!Sí, soy una reserva.", "¿Es usted una reserva?", "Avoir = tener : tengo una reserva."], ["!Sí, estoy cansado.", "Pobre… pero, ¿la reserva?", "Tu as dit que tu es fatigué. Il demande ta réservation : tengo una reserva."]),
    dit("¿A qué nombre?", "À quel nom ?"),
    libre("Donne ton nom (A nombre de…)", "\\S+", "A nombre de Léo Martin.", "Perfecto, aquí está.", "Parfait, la voilà."),
    dit("Habitación veinticinco, en el segundo piso. Aquí tiene la llave.", "Chambre vingt-cinq, au deuxième étage. Voici la clé."),
    choix(["Gracias. ¿A qué hora es el desayuno?", "De siete a diez.", "De sept à dix."], ["Gracias. ¿Hay wifi?", "Sí, la contraseña está en la mesa.", "Oui, le mot de passe est sur la table."], ["!Gracias. ¿Dónde es wifi?", "¿Perdón?", "Pour savoir s'il y en a : ¿Hay wifi?"]),
    dit("¿Dígame? Aquí la recepción.", "Allô ? Ici la réception."),
    choix(["Perdone, la ducha no funciona.", "¡Lo siento mucho!", "Je suis vraiment désolé !"], ["!Perdone, la ducha es enferma.", "¿Enferma?", "Une douche n'est pas malade ! Dis : no funciona."], ["!Perdone, no tengo ducha hoy.", "¿No quiere ducha?", "On croit que tu ne te laves pas ! Pour une panne : la ducha no funciona."]),
    dit("Voy enseguida. ¿Necesita algo más?", "J'arrive tout de suite. Il vous faut autre chose ?"),
    libre("Demande quelque chose pour ta chambre (Necesito… ou Quisiera…)", "(necesito|quisiera|quiero|falta) \\S+", "Necesito otra toalla.", "Claro, ahora mismo.", "Bien sûr, tout de suite."),
    dit("¡Buenas noches y felices sueños!", "Bonne nuit et fais de beaux rêves !"),
    choix(["Muchas gracias, buenas noches.", "¡Hasta mañana!", "À demain !"], ["!Buenos días, Mateo.", "¡Son las once de la noche!", "Il est onze heures du soir : buenas noches !"]),
  ] },
});

// ───────────────────────────── 7. LE RESTAURANT ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "restaurant", nom: "La Cazuela", situation: "La carte, commander, l'addition", niveau: "A1", guide: "lucia", dessin: "restaurant", couleur: "#d9702a",
  bonjour: ["¡Buenas noches! Hoy cocina mi abuela.", "Le soir, je sers au restaurant de ma famille. En Espagne, on dîne tard : 21 h, c'est tôt !"],
  lecons: [
    lecon("resto-1", "La carte", "de primero, de segundo", {
      n: [
        note("Au déjeuner, beaucoup de restaurants ont un <b>menú del día</b> : un prix fixe avec <b>un primero</b> (entrée), <b>un segundo</b> (plat), <b>un postre</b> (dessert), le pain et la boisson. Attention au faux ami : <b>el menú</b>, c'est la formule ; la carte avec tous les plats, c'est <b>la carta</b>.", "¿Me trae la carta, por favor?", "Vous m'apportez la carte, s'il vous plaît ?",
          q("Tu veux voir tous les plats. Tu demandes :", "la carta | la cuenta | el postre"),
          t("De ___, quiero sopa. (en entrée)", "En entrée, je veux de la soupe.", "primero")),
        note("<b>¿Qué lleva…?</b> = qu'est-ce qu'il y a dedans ? Tu connais llevar (porter un vêtement) : un plat « porte » ses ingrédients. Très utile si tu es allergique ou difficile !", "¿Qué lleva la paella? Lleva arroz y marisco.", "Qu'y a-t-il dans la paella ? Il y a du riz et des fruits de mer.",
          o("Qu'y a-t-il dans la salade ?", "¿Qué lleva la ensalada?", "tiene"),
          q("« La sopa lleva ajo » :", "Il y a de l'ail dans la soupe | La soupe est servie | Il porte la soupe")),
      ],
      mots: `restaurante | restaurant | El restaurante está lleno. | Le restaurant est plein.
carta | carte (des plats) | La carta, por favor. | La carte, s'il vous plaît.
menú del día | formule du jour | El menú del día cuesta doce euros. | La formule du jour coûte douze euros.
plato | plat, assiette | Es mi plato favorito. | C'est mon plat préféré.
postre | dessert | ¿Qué hay de postre? | Qu'est-ce qu'il y a comme dessert ?
bebida | boisson | La bebida está incluida. | La boisson est comprise.
ensalada | salade (le plat) | Una ensalada de tomate. | Une salade de tomates.
sopa | soupe | La sopa está caliente. | La soupe est chaude.
tortilla | omelette espagnole | Me encanta la tortilla. | J'adore la tortilla.
paella | paella | La paella es para dos personas. | La paella est pour deux personnes.
marisco | fruits de mer | La paella lleva marisco. | Dans la paella, il y a des fruits de mer.
gambas | crevettes | Las gambas llevan ajo. | Dans les crevettes, il y a de l'ail.
aceitunas | olives | Unas aceitunas, por favor. | Des olives, s'il vous plaît.
helado | glace | Quiero un helado de limón. | Je veux une glace au citron.
flan | flan | El flan es de la casa. | Le flan est fait maison.
¿qué lleva…? | qu'est-ce qu'il y a dans… ? | ¿Qué lleva la ensalada? | Qu'est-ce qu'il y a dans la salade ?`,
      d: dial("Que choisir ?", 1.05, "A=lucia,B=diego", `A | Aquí tienes la carta. | Voici la carte.
B | Gracias. ¿Qué hay de primero? | Merci. Qu'y a-t-il en entrée ?
A | Hay sopa y ensalada. | Il y a de la soupe et de la salade.
B | ¿Qué lleva la ensalada? | Qu'y a-t-il dans la salade ?
A | Lleva tomate, cebolla y aceitunas. | Il y a de la tomate, de l'oignon et des olives.
B | Mmm, no me gustan las aceitunas. ¡Quiero la sopa! | Hmm, je n'aime pas les olives. Je veux la soupe !`, `Que choisit Diego ? | La soupe | La salade | La tortilla
Qu'est-ce qu'il n'aime pas ? | Les olives | Les tomates | L'oignon`),
      l: lect("La carte de La Cazuela", "La Cazuela. Menú del día: doce euros. De primero: sopa de pescado o ensalada. De segundo: paella, tortilla o pollo con patatas. De postre: flan o helado. Pan y bebida incluidos.", "La Cazuela. Formule du jour : douze euros. En entrée : soupe de poisson ou salade. En plat : paella, tortilla ou poulet-pommes de terre. En dessert : flan ou glace. Pain et boisson compris.", `Combien coûte la formule ? | Douze euros | Deux euros | Dix euros
Que peut-on prendre en dessert ? | Un flan | Un gâteau | Un fruit`),
    }),
    lecon("resto-2", "Commander", "para mí, ¿qué me recomienda?", {
      n: [
        note("<b>Para mí</b> = pour moi. <b>Para mí, la paella.</b> Simple et naturel ! Après para, moi et toi deviennent <b>mí</b> et <b>ti</b>. Et avec « avec », surprise : <b>conmigo</b> (avec moi), <b>contigo</b> (avec toi).", "Para mí, el pescado. ¿Y para ti?", "Pour moi, le poisson. Et pour toi ?",
          t("Para ___, la sopa. (moi)", "Pour moi, la soupe.", "mí"),
          q("« Avec moi » se dit :", "conmigo | con mí | con yo")),
        note("Pour demander à qui sert : <b>¿Me trae…?</b> (vous m'apportez… ?). Et si tu hésites : <b>¿Qué me recomienda?</b> (que me conseillez-vous ?). Le petit <b>me</b> se met devant le verbe, comme en français.", "¿Me trae un tenedor, por favor?", "Vous m'apportez une fourchette, s'il vous plaît ?",
          o("Vous m'apportez du pain, s'il vous plaît ?", "¿Me trae pan, por favor?", "trago"),
          e("Pour moi, la tortilla.", "Para mí, la tortilla | Para mí la tortilla", "Para mí…")),
      ],
      mots: `para mí | pour moi | Para mí, la paella. | Pour moi, la paella.
para ti | pour toi | Tengo un regalo para ti. | J'ai un cadeau pour toi.
¿me trae…? | vous m'apportez… ? | ¿Me trae la carta? | Vous m'apportez la carte ?
¿qué me recomienda? | que me conseillez-vous ? | ¿Qué me recomienda de postre? | Que me conseillez-vous en dessert ?
tenedor | fourchette | No tengo tenedor. | Je n'ai pas de fourchette.
cuchillo | couteau | El cuchillo está a la derecha. | Le couteau est à droite.
cuchara | cuillère | Necesito una cuchara para la sopa. | J'ai besoin d'une cuillère pour la soupe.
servilleta | serviette (de table) | ¿Me trae una servilleta? | Vous m'apportez une serviette ?
vino | vin | Me gusta el vino tinto. | J'aime le vin rouge.
copa | verre à pied | Una copa de vino, por favor. | Un verre de vin, s'il vous plaît.
refresco | soda | Un refresco de naranja, por favor. | Un soda à l'orange, s'il vous plaît.
patatas fritas | frites | El pollo con patatas fritas. | Le poulet-frites.
salsa | sauce | Con salsa de tomate, por favor. | Avec de la sauce tomate, s'il vous plaît.
compartir | partager | Vamos a compartir la paella. | On va partager la paella.
tapas | tapas, petites portions | Queremos unas tapas para compartir. | On veut des tapas à partager.
conmigo | avec moi | ¿Quieres comer conmigo? | Tu veux manger avec moi ?`,
      d: dial("Une table pour deux", 1.05, "A=lucia,B=marta,C=pablo", `A | ¿Qué queréis? | Qu'est-ce que vous voulez ?
B | Para mí, el pescado. | Pour moi, le poisson.
C | ¿Qué me recomiendas? | Qu'est-ce que tu me conseilles ?
A | La paella. ¡Es la receta de mi abuela! | La paella. C'est la recette de ma grand-mère !
C | Vale, para mí la paella. | D'accord, pour moi la paella.
A | ¿Y de beber? | Et à boire ?
B | Agua para mí, y un refresco para él. | De l'eau pour moi, et un soda pour lui.`, `Que mange Pablo ? | La paella | Le poisson | Le poulet
Que boit Marta ? | De l'eau | Un soda | Du vin`),
    }),
    lecon("resto-3", "C'est délicieux !", "tengo hambre, está rico", {
      n: [
        note("Comme en français, on <b>a</b> faim et soif : <b>tengo hambre</b>, <b>tengo sed</b>. Mais aussi : <b>tengo calor</b> (j'ai chaud), <b>tengo frío</b>, <b>tengo sueño</b> (j'ai sommeil), et l'âge : <b>tengo treinta años</b>. Pour insister, c'est <b>mucho</b>, pas muy : tengo <b>mucha</b> hambre.", "Tengo mucha hambre y un poco de sed.", "J'ai très faim et un peu soif.",
          q("« J'ai très faim » :", "Tengo mucha hambre. | Tengo muy hambre. | Soy mucha hambre."),
          t("Tengo ___, quiero agua.", "J'ai soif, je veux de l'eau.", "sed")),
        note("Un plat qu'on goûte, c'est l'instant présent, donc <b>estar</b> : <b>está rico</b> (c'est bon), <b>está salado</b> (c'est salé). Et pour t'exclamer : <b>¡Qué rico!</b> Qué + adjectif, et voilà : ¡Qué bonito!, ¡Qué caro!", "¡Qué rico! La sopa está buenísima.", "Que c'est bon ! La soupe est délicieuse.",
          q("La soupe a trop de sel :", "Está salada. | Está dulce. | Está fría."),
          e("Que c'est bon ! (un plat)", "¡Qué rico! | ¡Qué rica! | ¡Qué bueno!", "¡Qué…")),
      ],
      mots: `tengo hambre | j'ai faim | Tengo hambre, ¿comemos? | J'ai faim, on mange ?
tengo sed | j'ai soif | Tengo sed, quiero agua. | J'ai soif, je veux de l'eau.
tengo sueño | j'ai sommeil | Es tarde y tengo sueño. | Il est tard et j'ai sommeil.
rico | délicieux, riche | El flan está muy rico. | Le flan est délicieux.
¡qué rico! | que c'est bon ! | Mmm, ¡qué rico! | Hmm, que c'est bon !
bueno | bon | Es un restaurante muy bueno. | C'est un très bon restaurant.
malo | mauvais | El café no es malo. | Le café n'est pas mauvais.
dulce | sucré, doux | El postre está muy dulce. | Le dessert est très sucré.
salado | salé | El pescado está salado. | Le poisson est salé.
picante | piquant, épicé | ¿La salsa es picante? | La sauce est piquante ?
asado | rôti | Para mí, el pollo asado. | Pour moi, le poulet rôti.
a la plancha | grillé (à la plaque) | Gambas a la plancha, por favor. | Des crevettes grillées, s'il vous plaît.
cena | dîner | La cena es a las nueve. | Le dîner est à neuf heures.
cocina | cuisine | La cocina española es muy buena. | La cuisine espagnole est très bonne.
probar | goûter, essayer | Quiero probar la tortilla. | Je veux goûter la tortilla.
bien | bien | Se come muy bien aquí. | On mange très bien ici.`,
      d: dial("Alors, c'est bon ?", 1.05, "A=lucia,B=elena", `A | ¿Qué tal la comida? | Comment est le repas ?
B | ¡Está muy rica! Las gambas están perfectas. | C'est délicieux ! Les crevettes sont parfaites.
A | ¿Y la sopa? | Et la soupe ?
B | Un poco salada… y ahora tengo mucha sed. | Un peu salée… et maintenant j'ai très soif.
A | ¡Uy, lo siento! Voy a por agua. | Oh, désolée ! Je vais chercher de l'eau.
B | Gracias. ¡Y quiero probar el flan! | Merci. Et je veux goûter le flan !`, `Quel plat est trop salé ? | La soupe | Les crevettes | Le flan
Que veut-elle goûter ensuite ? | Le flan | La paella | Une glace`),
    }),
    lecon("resto-4", "L'addition", "la cuenta, por favor", {
      n: [
        note("La phrase à connaître par cœur : <b>La cuenta, por favor.</b> Au bar, on demande aussi <b>¿Cuánto es?</b> (combien ça fait ?). Et si tu invites, tu dis fièrement : <b>¡Invito yo!</b> En Espagne, on se bat souvent pour payer !", "La cuenta, por favor. ¡Invito yo!", "L'addition, s'il vous plaît. C'est moi qui invite !",
          e("L'addition, s'il vous plaît.", "La cuenta, por favor | La cuenta por favor", "La cuenta…"),
          q("« Invito yo » veut dire :", "C'est moi qui paie | Je suis invité | On partage")),
        note("Pour remplacer un objet : <b>lo</b> (le), <b>la</b> (la), <b>los</b>, <b>las</b> (les). Ils se mettent devant le verbe, comme en français : <b>Lo quiero</b> (je le veux), <b>La pago yo</b> (c'est moi qui la paie).", "¿La cuenta? La pago yo.", "L'addition ? C'est moi qui la paie.",
          q("Le flan ? Je le veux ! →", "¡Lo quiero! | ¡La quiero! | ¡Quiero lo!"),
          t("¿Las gambas? ___ quiero.", "Les crevettes ? Je les veux.", "las")),
      ],
      mots: `cuenta | addition | La cuenta, por favor. | L'addition, s'il vous plaît.
¿cuánto es? | combien ça fait ? | Perdona, ¿cuánto es? | Excuse-moi, ça fait combien ?
invito yo | c'est moi qui invite | ¡No, no, invito yo! | Non, non, c'est moi qui invite !
propina | pourboire | La propina es para el camarero. | Le pourboire est pour le serveur.
juntos | ensemble | Pagamos todo juntos. | On paie tout ensemble.
separado | séparé | Por separado, por favor. | Séparément, s'il vous plaît.
error | erreur | Hay un error en la cuenta. | Il y a une erreur dans l'addition.
servir | servir | ¿Puede servir el postre? | Vous pouvez servir le dessert ?
aceptar | accepter | No puedo aceptar tu dinero. | Je ne peux pas accepter ton argent.
billete de veinte | billet de vingt | Solo tengo un billete de veinte. | Je n'ai qu'un billet de vingt.
de acuerdo | d'accord | De acuerdo, pago yo. | D'accord, je paie.
otra vez | encore une fois | ¡Otra vez en La Cazuela! | Encore une fois à La Cazuela !
primera vez | première fois | Es mi primera vez aquí. | C'est ma première fois ici.
volver | revenir | Queremos volver mañana. | On veut revenir demain.
seguro | sûr | ¿Estás seguro? | Tu es sûr ?
yo no | pas moi | ¿Tienes hambre? Yo no. | Tu as faim ? Pas moi.`,
      d: dial("On partage ?", 1.05, "A=lucia,B=javier,C=elena", `B | ¡Perdona! La cuenta, por favor. | Excuse-moi ! L'addition, s'il te plaît.
A | Aquí tenéis. ¿Juntos o por separado? | Voilà. Ensemble ou séparément ?
B | Juntos. ¡Invito yo! | Ensemble. C'est moi qui invite !
C | ¿Seguro? Son cuarenta euros. | Tu es sûr ? Ça fait quarante euros.
B | Seguro. Mañana pagas tú. | Sûr. Demain, c'est toi qui paies.
C | De acuerdo, ¡gracias! | D'accord, merci !`, `Qui paie ce soir ? | Javier | Elena | Ils partagent
Combien ça coûte ? | 40 € | 14 € | 4 €`),
    }),
    lecon("resto-5", "Réserver une table", "somos cuatro, ¿cómo se escribe?", {
      n: [
        note("Pour dire « nous sommes quatre », on utilise ser : <b>somos cuatro</b>. Au téléphone, on répond <b>¿Dígame?</b> ou <b>¿Sí?</b>. Et pour réserver : <b>una mesa para cuatro personas</b>.", "Una mesa para cuatro, a las nueve.", "Une table pour quatre, à neuf heures.",
          t("___ cinco personas.", "Nous sommes cinq personnes.", "somos"),
          o("Une table pour deux, s'il vous plaît.", "Una mesa para dos, por favor.", "somos")),
        note("Pour épeler : <b>¿Cómo se escribe?</b> (comment ça s'écrit ?). Trois lettres qui surprennent : <b>j</b> = jota (un raclement de gorge), <b>ñ</b> = eñe (« gn »), <b>h</b> = hache (toujours muette). Et <b>g</b> devant e, i se prononce comme la jota : Gérard deviendra « Jérard » !", "Se escribe con jota.", "Ça s'écrit avec un j.",
          q("Comment se prononce « mañana » ?", "magnana | manana | mayana"),
          q("Quelle lettre ne se prononce jamais ?", "h | j | ñ")),
      ],
      mots: `¿dígame? | allô ? j'écoute | La Cazuela, ¿dígame? | La Cazuela, j'écoute ?
¿cómo se escribe? | comment ça s'écrit ? | ¿Cómo se escribe tu nombre? | Comment s'écrit ton prénom ?
letra | lettre (de l'alphabet) | La letra ñ es española. | La lettre ñ est espagnole.
escribir | écrire | ¿Puedes escribir tu nombre? | Tu peux écrire ton nom ?
leer | lire | Me gusta leer la carta. | J'aime lire la carte.
repetir | répéter | ¿Puede repetir, por favor? | Vous pouvez répéter, s'il vous plaît ?
más despacio | plus lentement | Más despacio, por favor. | Plus lentement, s'il vous plaît.
no entiendo | je ne comprends pas | Perdón, no entiendo. | Pardon, je ne comprends pas.
terraza | terrasse | Una mesa en la terraza. | Une table en terrasse.
dentro | à l'intérieur | Preferimos comer dentro. | On préfère manger à l'intérieur.
fuera | dehors | Hace calor fuera. | Il fait chaud dehors.
esta noche | ce soir | ¿Cenamos juntos esta noche? | On dîne ensemble ce soir ?
cumpleaños | anniversaire | ¡Feliz cumpleaños, Ana! | Joyeux anniversaire, Ana !
fiesta | fête | La fiesta es el sábado. | La fête est samedi.
niños | enfants | Somos dos y tres niños. | Nous sommes deux, et trois enfants.
hasta pronto | à bientôt | Gracias y hasta pronto. | Merci et à bientôt.`,
      d: dial("¿La Cazuela, dígame?", 1.05, "A=lucia,B=javier", `A | La Cazuela, ¿dígame? | La Cazuela, j'écoute ?
B | Buenas tardes. Quisiera una mesa para esta noche. | Bonjour. Je voudrais une table pour ce soir.
A | ¿Cuántos sois? | Vous êtes combien ?
B | Somos seis. Es el cumpleaños de mi hija. | Nous sommes six. C'est l'anniversaire de ma fille.
A | ¡Qué bien! ¿Dentro o en la terraza? | Super ! À l'intérieur ou en terrasse ?
B | En la terraza, a las nueve y media. | En terrasse, à neuf heures et demie.
A | Perfecto. ¡Hasta pronto! | Parfait. À bientôt !`, `Pour combien de personnes ? | Six | Sept | Deux
À quelle heure ? | 21 h 30 | 21 h | 22 h 30`),
    }),
  ],
  mission: { titre: "Mission : dîner à La Cazuela", lieu: "Restaurant La Cazuela", role: "fait le service du soir à La Cazuela", lignes: [
    dit("¡Buenas noches! ¿Cuántos sois?", "Bonsoir ! Vous êtes combien ?"),
    choix(["Somos dos.", "Muy bien, una mesa para dos.", "Très bien, une table pour deux."], ["Una persona, por favor.", "Muy bien, una mesa para uno.", "Très bien, une table pour un."], ["!Son las dos.", "¡No, son las nueve!", "Son las dos = il est deux heures. Nous sommes deux : somos dos."]),
    dit("¿Dentro o en la terraza?", "À l'intérieur ou en terrasse ?"),
    choix(["En la terraza, por favor.", "¡Buena idea, hace calor!", "Bonne idée, il fait chaud !"], ["Dentro, por favor.", "Vale, por aquí.", "D'accord, par ici."], ["!En el andén.", "¿En el andén? ¡Eso es la estación!", "Andén = quai de gare. La terrasse, c'est la terraza."]),
    dit("Aquí tienes la carta. ¿Qué quieres?", "Voici la carte. Qu'est-ce que tu veux ?"),
    choix(["¿Qué me recomiendas?", "¡La paella de mi abuela!", "La paella de ma grand-mère !"], ["Para mí, la paella.", "¡La especialidad de la casa!", "La spécialité de la maison !"], ["!Quiero la cuenta.", "¿Ya? ¡Pero si no has comido!", "La cuenta = l'addition. Trop tôt ! La carte, c'est la carta."]),
    dit("¿Y de beber?", "Et à boire ?"),
    libre("Commande une boisson", "(agua|vino|cerveza|refresco|zumo|cafe|te|leche|copa)", "Una botella de agua, por favor.", "¡Marchando!", "Ça arrive !"),
    dit("¿Qué tal la paella?", "Comment est la paella ?"),
    choix(["¡Está muy rica!", "¡Gracias! Mi abuela está contenta.", "Merci ! Ma grand-mère est contente."], ["!¡Estoy muy rico!", "¡Ja, ja! ¿Tú estás rico?", "Estoy muy rico = je suis délicieux ! La paella : está muy rica."]),
    dit("¿Quieres postre?", "Tu veux un dessert ?"),
    choix(["No, gracias. La cuenta, por favor.", "Son dieciocho euros.", "Ça fait dix-huit euros."], ["Sí, un flan. Y la cuenta, por favor.", "¡El flan es gratis para ti!", "Le flan est gratuit pour toi !"], ["!No, gracias. La cuchara, por favor.", "¿Una cuchara? ¿Para qué?", "Cuchara = cuillère. L'addition, c'est la cuenta."]),
    dit("¡Hasta pronto!", "À bientôt !"),
    choix(["¡Gracias, todo muy rico!", "¡Vuelve cuando quieras!", "Reviens quand tu veux !"], ["!¡Tengo hambre!", "¿Otra vez?", "Tu viens de manger ! Dis plutôt : ¡Gracias, hasta pronto!"]),
  ] },
});

// ───────────────────────────── 8. LE PARC ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "meteo", nom: "El Quiosco del Parque", situation: "La météo, les saisons, papoter", niveau: "A1", guide: "hugo", dessin: "meteo", couleur: "#1f9d9a",
  lecons: [
    lecon("meteo-1", "Le temps qu'il fait", "hace sol, llueve", {
      n: [
        note("Pour la météo, on utilise <b>hacer</b> (faire), comme en français : <b>hace sol</b>, <b>hace calor</b>, <b>hace frío</b>, <b>hace viento</b>. Mais <b>llueve</b> (il pleut) et <b>nieva</b> (il neige) sont des verbes à eux tout seuls.", "Hoy hace sol, pero hace viento.", "Aujourd'hui, il fait beau, mais il y a du vent.",
          q("« Il fait chaud » :", "Hace calor. | Es calor. | Está calor."),
          t("___ mucho frío hoy.", "Il fait très froid aujourd'hui.", "hace")),
        note("<b>Muy</b> ou <b>mucho</b> ? Muy (très) se met devant un adjectif : muy bonito. Mucho (beaucoup) se met devant un nom ou après un verbe : <b>mucho calor</b>, <b>llueve mucho</b>. En espagnol, on dit donc « il fait beaucoup chaud » !", "Hace mucho calor y el agua está muy fría.", "Il fait très chaud et l'eau est très froide.",
          q("Complète : Hace ___ sol.", "mucho | muy | mucha"),
          q("Complète : El parque es ___ bonito.", "muy | mucho | mucha")),
      ],
      mots: `tiempo | temps (météo et durée) | ¿Qué tiempo hace? | Quel temps fait-il ?
sol | soleil | Hoy hace mucho sol. | Aujourd'hui, il y a beaucoup de soleil.
calor | chaleur, chaud | Tengo calor, quiero agua. | J'ai chaud, je veux de l'eau.
viento | vent | Hace viento en la playa. | Il y a du vent à la plage.
lluvia | pluie | No me gusta la lluvia. | Je n'aime pas la pluie.
llueve | il pleut | Llueve mucho en Galicia. | Il pleut beaucoup en Galice.
nieve | neige | Hay nieve en la montaña. | Il y a de la neige en montagne.
nieva | il neige | Nieva en Granada hoy. | Il neige à Grenade aujourd'hui.
nube | nuage | Hay una nube muy grande. | Il y a un très gros nuage.
nublado | nuageux | El cielo está nublado. | Le ciel est nuageux.
cielo | ciel | El cielo está azul. | Le ciel est bleu.
tormenta | orage | ¡Cuidado, hay tormenta! | Attention, il y a de l'orage !
niebla | brouillard | No veo nada con la niebla. | Je ne vois rien avec le brouillard.
hace buen tiempo | il fait beau | Hoy hace buen tiempo. | Aujourd'hui, il fait beau.
hace mal tiempo | il fait mauvais | En casa, porque hace mal tiempo. | À la maison, parce qu'il fait mauvais.
porque | parce que | Llevo abrigo porque hace frío. | Je porte un manteau parce qu'il fait froid.`,
      d: dial("Au téléphone avec Diego", 1.06, "A=hugo,B=diego", `A | ¡Hola, Diego! ¿Qué tiempo hace en Bilbao? | Salut Diego ! Quel temps fait-il à Bilbao ?
B | Llueve, como siempre. ¿Y en Villasol? | Il pleut, comme toujours. Et à Villasol ?
A | Aquí hace mucho sol. | Ici, il y a beaucoup de soleil.
B | ¿Hace calor? | Il fait chaud ?
A | Sí, treinta grados. ¡Estoy en el parque! | Oui, trente degrés. Je suis au parc !
B | ¡Qué suerte! | Quelle chance !`, `Quel temps fait-il à Bilbao ? | Il pleut | Il fait beau | Il neige
Où est Hugo ? | Au parc | À la plage | Chez lui`),
    }),
    lecon("meteo-2", "Saisons et mois", "en verano, en mayo", {
      n: [
        note("Les mois et les saisons s'écrivent <b>sans majuscule</b>, et on met <b>en</b> devant : <b>en verano</b>, <b>en mayo</b>. Regarde comme les mois ressemblent au français : enero, febrero, marzo…", "En agosto hace mucho calor en España.", "En août, il fait très chaud en Espagne.",
          t("___ invierno hace frío.", "En hiver, il fait froid.", "en"),
          q("Quel mois est en été ?", "agosto | enero | abril")),
        note("Pour comparer : <b>más… que</b> (plus que), <b>menos… que</b> (moins que). Et « préféré » : <b>favorito</b>, qui s'accorde : mi estación <b>favorita</b>. <b>Prefiero</b> = je préfère.", "Prefiero el verano. Es más bonito que el invierno.", "Je préfère l'été. C'est plus beau que l'hiver.",
          t("Julio es ___ caluroso que marzo.", "Juillet est plus chaud que mars.", "más"),
          o("Je préfère le printemps.", "Prefiero la primavera.", "favorita")),
      ],
      mots: `primavera | printemps | En primavera hay flores. | Au printemps, il y a des fleurs.
verano | été | En verano vamos a la playa. | En été, on va à la plage.
otoño | automne | El otoño es muy bonito. | L'automne est très beau.
invierno | hiver | En invierno hace frío. | En hiver, il fait froid.
mes | mois | Enero es el primer mes. | Janvier est le premier mois.
año | an, année | El año tiene doce meses. | L'année a douze mois.
enero | janvier | En enero nieva mucho. | En janvier, il neige beaucoup.
febrero | février | Febrero es un mes corto. | Février est un mois court.
marzo | mars | En marzo hace viento. | En mars, il y a du vent.
abril | avril | En abril llueve mucho. | En avril, il pleut beaucoup.
mayo | mai | Mi cumpleaños es en mayo. | Mon anniversaire est en mai.
junio | juin | La escuela cierra en junio. | L'école ferme en juin.
julio | juillet | Nos vamos en julio. | On part en juillet.
agosto | août | Agosto es muy caluroso. | Août est très chaud.
septiembre | septembre | Las clases empiezan en septiembre. | Les cours commencent en septembre.
octubre | octobre | Octubre me gusta mucho. | J'aime beaucoup octobre.
noviembre | novembre | En noviembre hay niebla. | En novembre, il y a du brouillard.
diciembre | décembre | La Navidad es en diciembre. | Noël est en décembre.
prefiero | je préfère | Prefiero el sol. | Je préfère le soleil.`,
      d: dial("Ta saison préférée ?", 1.06, "A=hugo,B=marta", `A | ¿Cuál es tu estación favorita? | Quelle est ta saison préférée ?
B | El otoño. Me encantan los colores. | L'automne. J'adore les couleurs.
A | Yo prefiero el verano, por la playa. | Moi, je préfère l'été, pour la plage.
B | ¡Hace demasiado calor en agosto! | Il fait trop chaud en août !
A | ¿Y cuándo es tu cumpleaños? | Et c'est quand, ton anniversaire ?
B | El dos de octubre. ¡En otoño, claro! | Le deux octobre. En automne, bien sûr !`, `Quelle saison préfère Marta ? | L'automne | L'été | Le printemps
Quand est son anniversaire ? | Le 2 octobre | Le 12 octobre | Le 2 août`),
    }),
    lecon("meteo-3", "La météo de demain", "va a llover", {
      n: [
        note("Pour parler du futur, prends <b>ir + a + verbe</b> : <b>voy a comer</b> (je vais manger), <b>va a llover</b> (il va pleuvoir). C'est le même truc qu'en français, avec un petit <b>a</b> en plus. Ne l'oublie pas !", "Mañana va a hacer sol.", "Demain, il va faire beau.",
          t("Mañana va ___ llover.", "Demain, il va pleuvoir.", "a"),
          q("« Je vais dormir » :", "Voy a dormir. | Voy dormir. | Va a dormir.")),
        note("<b>Si</b> = si, <b>cuando</b> = quand. Avec ça, tu fais de vraies phrases : <b>Si llueve, voy al museo.</b> Attention : <b>sí</b> avec accent = oui, <b>si</b> sans accent = si. L'accent change tout !", "Si hace sol, vamos al parque.", "S'il fait beau, on va au parc.",
          q("Complète : ___ llueve, me quedo en casa.", "Si | Sí | Es", "Sans accent : si = « si »."),
          o("S'il pleut, on va au musée.", "Si llueve, vamos al museo.", "sí")),
      ],
      mots: `voy a | je vais (faire) | Voy a llamar a Marta. | Je vais appeler Marta.
va a llover | il va pleuvoir | Mañana va a llover. | Demain, il va pleuvoir.
grado | degré | Hace un grado, ¡qué frío! | Il fait un degré, quel froid !
temperatura | température | La temperatura es muy alta. | La température est très élevée.
alto | haut, grand | El edificio es muy alto. | Le bâtiment est très haut.
bajo | bas, petit | El precio es muy bajo. | Le prix est très bas.
norte | nord | En el norte llueve más. | Dans le nord, il pleut plus.
sur | sud | En el sur hace calor. | Dans le sud, il fait chaud.
este fin de semana | ce week-end | ¿Qué haces este fin de semana? | Tu fais quoi ce week-end ?
si | si | Si llueve, no salgo. | S'il pleut, je ne sors pas.
cuando | quand | Cuando hace sol, voy a pie. | Quand il fait beau, j'y vais à pied.
quizás | peut-être | Quizás va a nevar. | Il va peut-être neiger.
ver | voir, regarder | Voy a ver el tiempo. | Je vais regarder la météo.
hacer | faire | ¿Qué vas a hacer mañana? | Que vas-tu faire demain ?
plan | projet, plan | ¿Tienes un plan para hoy? | Tu as un projet pour aujourd'hui ?
idea | idée | ¡Es una idea genial! | C'est une idée géniale !`,
      d: dial("Le bulletin météo", 1.06, "A=hugo,B=pablo", `A | Buenos días. Hoy, en el sur, hace sol: treinta grados. | Bonjour. Aujourd'hui, dans le sud, il fait beau : trente degrés.
B | ¡Qué bien! ¿Y en el norte? | Super ! Et dans le nord ?
A | En el norte va a llover por la tarde. | Dans le nord, il va pleuvoir l'après-midi.
B | ¿Y mañana? | Et demain ?
A | Mañana va a hacer frío, con diez grados. | Demain, il va faire froid, avec dix degrés.
B | Entonces hoy voy a ir al parque. | Alors, aujourd'hui, je vais aller au parc.`, `Où va-t-il pleuvoir ? | Dans le nord | Dans le sud | Partout
Quelle température demain ? | 10 degrés | 30 degrés | 2 degrés`),
      l: lect("La météo du week-end", "El tiempo de este fin de semana. El sábado hace sol en toda España, con veinticinco grados. El domingo por la mañana hay nubes. Por la tarde va a llover en el norte. ¡Si vas a Bilbao, toma tu paraguas!", "La météo de ce week-end. Samedi, il fait beau dans toute l'Espagne, avec vingt-cinq degrés. Dimanche matin, il y a des nuages. L'après-midi, il va pleuvoir dans le nord. Si tu vas à Bilbao, prends ton parapluie !", `Quel temps samedi ? | Du soleil | De la pluie | Des nuages
Où faut-il un parapluie ? | À Bilbao | À Séville | À Madrid`),
    }),
    lecon("meteo-4", "Qu'est-ce que tu fais ?", "estoy leyendo", {
      n: [
        note("Pour ce que tu fais <b>là, maintenant</b> : <b>estar</b> + un verbe en <b>-ando</b> (pour les -ar) ou <b>-iendo</b> (pour les -er et -ir). Hablar → <b>estoy hablando</b> (je suis en train de parler). Comer → <b>estoy comiendo</b>.", "¿Qué estás haciendo? Estoy cocinando.", "Qu'est-ce que tu fais ? Je suis en train de cuisiner.",
          t("Estoy ___ una manzana. (comer)", "Je suis en train de manger une pomme.", "comiendo"),
          q("Complète : Ana está ___ con su madre.", "hablando | hablar | habliendo")),
        note("Pour les sports et les jeux : <b>jugar al</b> + jeu : <b>juego al fútbol</b> (jugar change son u en <b>ue</b>). Pour la musique, c'est un autre verbe, <b>tocar</b> (toucher) : <b>toco la guitarra</b>.", "Juego al tenis y toco el piano.", "Je joue au tennis et je joue du piano.",
          q("Complète : ___ la guitarra.", "Toco | Juego | Juego a"),
          e("Je joue au football.", "Juego al fútbol | Yo juego al fútbol", "Juego al…")),
      ],
      mots: `estoy leyendo | je suis en train de lire | Estoy leyendo un libro. | Je lis un livre, là.
estás haciendo | tu es en train de faire | ¿Qué estás haciendo? | Qu'est-ce que tu fais, là ?
juego | je joue | Juego con mi hermano. | Je joue avec mon frère.
fútbol | football | El fútbol es el domingo. | Le foot, c'est le dimanche.
tenis | tennis | Marta juega al tenis. | Marta joue au tennis.
nadar | nager | Me gusta nadar en el mar. | J'aime nager dans la mer.
correr | courir | Voy a correr por la mañana. | Je vais courir le matin.
bailar | danser | ¿Quieres bailar conmigo? | Tu veux danser avec moi ?
cantar | chanter | Me gusta cantar en la ducha. | J'aime chanter sous la douche.
música | musique | Escucho música todos los días. | J'écoute de la musique tous les jours.
escuchar | écouter | Quiero escuchar la radio. | Je veux écouter la radio.
guitarra | guitare | Pablo toca la guitarra. | Pablo joue de la guitare.
película | film | Es una película española. | C'est un film espagnol.
serie | série | Estoy viendo una serie. | Je regarde une série.
pasear | se promener | Vamos a pasear por el parque. | On va se promener dans le parc.
perro | chien | Mi perro es muy grande. | Mon chien est très grand.
gato | chat | El gato está durmiendo. | Le chat dort.`,
      d: dial("Un dimanche de pluie", 1.06, "A=hugo,B=ana", `A | ¡Hola, Ana! ¿Qué estás haciendo? | Salut Ana ! Qu'est-ce que tu fais ?
B | Estoy viendo una serie. ¿Y tú? | Je regarde une série. Et toi ?
A | Estoy cocinando. Está lloviendo y no puedo correr. | Je cuisine. Il pleut et je ne peux pas courir.
B | ¿Quieres venir? El gato está durmiendo y yo estoy sola. | Tu veux venir ? Le chat dort et je suis seule.
A | ¡Vale! Voy con una tortilla. | D'accord ! J'arrive avec une tortilla.`, `Que fait Ana ? | Elle regarde une série | Elle cuisine | Elle dort
Pourquoi Hugo ne court pas ? | Il pleut | Il est fatigué | Il a mal`),
    }),
    lecon("meteo-5", "Papoter", "¿qué tal?, ¿verdad?", {
      n: [
        note("<b>¿Qué tal?</b> = ça va ? Le passe-partout espagnol. Tu réponds : <b>Muy bien</b>, <b>Bien</b>, <b>Regular</b> (bof), <b>Fatal</b> (très mal). Et tu renvoies la balle : <b>¿Y tú?</b> Autre question : <b>¿Cómo estás?</b>, avec estar, parce que c'est l'humeur du jour.", "¿Qué tal? Muy bien, ¿y tú?", "Ça va ? Très bien, et toi ?",
          q("« Regular » veut dire :", "Bof, moyen | Très bien | Régulièrement"),
          t("¿Cómo ___? (tú)", "Comment vas-tu ?", "estás")),
        note("Pour faire réagir l'autre, ajoute <b>¿verdad?</b> ou <b>¿no?</b> à la fin : c'est notre « n'est-ce pas ? ». Et pour être d'accord : <b>a mí también</b> (moi aussi, avec gustar), <b>yo también</b> (moi aussi, le reste).", "Hace calor, ¿verdad? Sí, ¡mucho!", "Il fait chaud, n'est-ce pas ? Oui, très !",
          o("Il fait beau, n'est-ce pas ?", "Hace buen tiempo, ¿verdad?", "también"),
          q("« Me gusta el parque. » Tu es d'accord :", "A mí también. | Yo tampoco. | De nada.")),
      ],
      mots: `¿qué tal? | ça va ? | ¡Hola! ¿Qué tal? | Salut ! Ça va ?
¿cómo estás? | comment vas-tu ? | Buenos días, ¿cómo estás? | Bonjour, comment vas-tu ?
regular | bof, moyen | Hoy estoy regular. | Aujourd'hui, ça va moyen.
fatal | très mal | He dormido fatal. | J'ai très mal dormi.
¿verdad? | n'est-ce pas ? | Hace frío, ¿verdad? | Il fait froid, n'est-ce pas ?
a mí también | moi aussi (ça me plaît) | ¿Te gusta? A mí también. | Ça te plaît ? Moi aussi.
qué pena | quel dommage | ¡Qué pena, está cerrado! | Quel dommage, c'est fermé !
qué suerte | quelle chance | ¡Qué suerte, hace sol! | Quelle chance, il fait beau !
hermano | frère | Tengo un hermano pequeño. | J'ai un petit frère.
hermana | sœur | Mi hermana vive en Madrid. | Ma sœur vit à Madrid.
hijo | fils | Mi hijo tiene seis años. | Mon fils a six ans.
hija | fille (de quelqu'un) | Su hija es médica. | Sa fille est médecin.
madre | mère | Mi madre se llama Rosa. | Ma mère s'appelle Rosa.
padre | père | Mi padre trabaja en un banco. | Mon père travaille dans une banque.
abuela | grand-mère | Mi abuela tiene ochenta años. | Ma grand-mère a quatre-vingts ans.
novio | petit ami, fiancé | Su novio es francés. | Son petit ami est français.
cuídate | prends soin de toi | Adiós, ¡cuídate! | Au revoir, prends soin de toi !`,
      d: dial("À l'arrêt de bus", 1.06, "A=elena,B=hugo", `A | ¡Hola, Hugo! ¿Qué tal? | Salut Hugo ! Ça va ?
B | Muy bien, señora Elena. ¿Y usted? | Très bien, madame Elena. Et vous ?
A | Regular, estoy un poco cansada. Hace frío, ¿verdad? | Bof, je suis un peu fatiguée. Il fait froid, n'est-ce pas ?
B | Sí, mucho. ¿Y su hija? | Oui, très. Et votre fille ?
A | Está en Sevilla. ¡Allí hace sol! | Elle est à Séville. Là-bas, il fait beau !
B | ¡Qué suerte! Mire, el autobús. ¡Cuídese! | Quelle chance ! Regardez, le bus. Prenez soin de vous !`, `Comment va Elena ? | Bof, elle est fatiguée | Très bien | Elle est malade
Où est sa fille ? | À Séville | À Madrid | Dans le bus`),
    }),
  ],
  mission: { titre: "Mission : papoter avec Hugo", lieu: "Le kiosque du parc", lignes: [
    dit("¡Hola! ¿Qué tal?", "Salut ! Ça va ?"),
    choix(["Muy bien, ¿y tú?", "¡Fenomenal!", "En pleine forme !"], ["Regular, estoy cansado.", "¡Ánimo! Hoy hace sol.", "Courage ! Il fait beau aujourd'hui."], ["!Soy muy bien.", "¿Eres muy bien?", "L'humeur du jour, c'est estar : estoy muy bien."]),
    dit("Hace muy buen tiempo, ¿verdad?", "Il fait très beau, n'est-ce pas ?"),
    choix(["Sí, ¡hace mucho calor!", "¡Treinta grados!", "Trente degrés !"], ["!Sí, es mucho calor.", "Hace, hace…", "Pour la météo : hace calor, pas es calor."], ["!No, hace verdad.", "¿Hace verdad?", "¿Verdad? = n'est-ce pas ? Réponds juste : sí, hace calor."]),
    dit("¿Cuál es tu estación favorita?", "Quelle est ta saison préférée ?"),
    libre("Réponds avec une saison en espagnol", "(primavera|verano|otono|invierno)", "Prefiero el verano.", "¡A mí también me gusta!", "Moi aussi, j'aime bien !"),
    dit("¿Qué vas a hacer este fin de semana?", "Que vas-tu faire ce week-end ?"),
    libre("Dis un projet (Voy a… + verbe)", "(voy|vamos) a \\S+", "Voy a ir al cine.", "¡Qué buen plan!", "Quel bon programme !"),
    dit("Yo voy a jugar al fútbol. Si llueve, voy al museo.", "Moi, je vais jouer au foot. S'il pleut, je vais au musée."),
    choix(["¿Puedo ir contigo?", "¡Claro que sí!", "Bien sûr que oui !"], ["!¿Puedo ir con tú?", "Contigo, ¿no?", "Avec toi = contigo."]),
    dit("¡Mira, mi perro está comiendo tu bocadillo!", "Regarde, mon chien est en train de manger ton sandwich !"),
    choix(["¡Oh, no! ¡Tengo hambre!", "¡Lo siento! Te invito a un helado.", "Désolé ! Je t'offre une glace."], ["!¡Qué rico, tu perro!", "¿Mi perro? ¡No se come!", "Tu viens de dire que son chien est délicieux !"]),
    dit("Bueno, me voy. ¡Hasta mañana!", "Bon, j'y vais. À demain !"),
    choix(["¡Hasta mañana, cuídate!", "¡Tú también!", "Toi aussi !"], ["!¡Hasta ayer!", "¿Ayer? ¡Ja, ja!", "Ayer = hier. À demain : hasta mañana."]),
  ] },
});
})();
