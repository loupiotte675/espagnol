// Packs de mots (Révision), A1 : 20 mots par thème, chacun dans une phrase.
// Une ligne par mot : espagnol | français | phrase | traduction. Contrôlé par outils/suite.mjs (20 mots par pack, aucun doublon avec les leçons ni les histoires).
(window.PACKS ||= {}).A1 = [
{ titre: "Les animaux", icone: "animal", mots: `caballo | cheval | El caballo es muy alto. | Le cheval est très grand.
vaca | vache | La vaca come hierba. | La vache mange de l'herbe.
cerdo | cochon | El cerdo está sucio. | Le cochon est sale.
oveja | mouton, brebis | La oveja es blanca. | La brebis est blanche.
gallina | poule | La gallina pone huevos. | La poule pond des œufs.
conejo | lapin | El conejo come zanahorias. | Le lapin mange des carottes.
pájaro | oiseau | Hay un pájaro en el árbol. | Il y a un oiseau dans l'arbre.
pez | poisson (vivant) | El pez vive en el agua. | Le poisson vit dans l'eau.
león | lion | El león duerme mucho. | Le lion dort beaucoup.
elefante | éléphant | El elefante es enorme. | L'éléphant est énorme.
mono | singe | El mono come un plátano. | Le singe mange une banane.
oso | ours | El oso tiene hambre. | L'ours a faim.
lobo | loup | El lobo vive en el bosque. | Le loup vit dans la forêt.
serpiente | serpent | La serpiente es larga. | Le serpent est long.
pato | canard | El pato nada en el río. | Le canard nage dans la rivière.
abeja | abeille | La abeja hace miel. | L'abeille fait du miel.
mariposa | papillon | La mariposa es amarilla. | Le papillon est jaune.
mosca | mouche | Hay una mosca en la sopa. | Il y a une mouche dans la soupe.
burro | âne | El burro no quiere andar. | L'âne ne veut pas marcher.
tigre | tigre | El tigre es peligroso. | Le tigre est dangereux.` },
{ titre: "Des verbes pour tout dire", icone: "action", mots: `buscar | chercher | Voy a buscar mis llaves. | Je vais chercher mes clés.
quitar | enlever | Voy a quitar los platos. | Je vais enlever les assiettes.
empezar | commencer | Vamos a empezar ahora. | On va commencer maintenant.
terminar | finir | Quiero terminar el libro. | Je veux finir le livre.
preguntar | demander (poser une question) | Quiero preguntar algo. | Je veux demander quelque chose.
responder | répondre | No sé responder. | Je ne sais pas répondre.
sentir | sentir, ressentir | Puedo sentir el frío. | Je peux sentir le froid.
pensar | penser | Necesito pensar un poco. | J'ai besoin de réfléchir un peu.
creer | croire | No puedo creer eso. | Je ne peux pas croire ça.
llegar | arriver | Voy a llegar tarde. | Je vais arriver en retard.
mirar | regarder | Me gusta mirar el mar. | J'aime regarder la mer.
tocar | toucher, jouer (musique) | No puedes tocar esto. | Tu ne peux pas toucher ça.
cortar | couper | Voy a cortar el pan. | Je vais couper le pain.
coger | prendre, attraper | Voy a coger el metro. | Je vais prendre le métro.
dejar | laisser | Puedes dejar la maleta aquí. | Tu peux laisser la valise ici.
sentarse | s'asseoir | Ella quiere sentarse aquí. | Elle veut s'asseoir ici.
aprender | apprendre | Quiero aprender español. | Je veux apprendre l'espagnol.
usar | utiliser | ¿Puedo usar tu móvil? | Je peux utiliser ton portable ?
necesitar | avoir besoin de | Vas a necesitar un abrigo. | Tu vas avoir besoin d'un manteau.
crecer | grandir | Los niños van a crecer. | Les enfants vont grandir.` },
{ titre: "Les gens que j'aime", icone: "gens", mots: `hermanos | frères et sœurs | Tengo dos hermanos. | J'ai deux frères et sœurs.
padres | parents | Mis padres viven en Lyon. | Mes parents vivent à Lyon.
abuelo | grand-père | Mi abuelo tiene un huerto. | Mon grand-père a un potager.
abuelos | grands-parents | Mis abuelos son simpáticos. | Mes grands-parents sont sympas.
sobrina | nièce | Mi sobrina tiene tres años. | Ma nièce a trois ans.
prima | cousine | Mi prima vive en Madrid. | Ma cousine vit à Madrid.
novia | petite amie | Mi novia es española. | Ma copine est espagnole.
nieto | petit-fils | Es mi primer nieto. | C'est mon premier petit-fils.
nieta | petite-fille | Su nieta se llama Eva. | Sa petite-fille s'appelle Eva.
muchacho | garçon, jeune homme | El muchacho corre rápido. | Le garçon court vite.
muchacha | jeune fille | La muchacha canta bien. | La jeune fille chante bien.
chico | garçon, gars | Ese chico es mi amigo. | Ce garçon est mon ami.
chica | fille | La chica lee un libro. | La fille lit un livre.
niña | petite fille | La niña juega en la calle. | La petite fille joue dans la rue.
amiga | amie | Ana es mi mejor amiga. | Ana est ma meilleure amie.
compañera | collègue, camarade (femme) | Marta es mi compañera. | Marta est ma collègue.
adulto | adulte | Un adulto paga diez euros. | Un adulte paie dix euros.
gemelos | jumeaux | Los gemelos son iguales. | Les jumeaux sont pareils.
dueño | propriétaire, maître | ¿Quién es el dueño del perro? | Qui est le maître du chien ?
padrino | parrain | Mi padrino es muy alegre. | Mon parrain est très joyeux.` },
{ titre: "De la tête aux pieds", icone: "corps", mots: `ojos | yeux | Tiene los ojos verdes. | Elle a les yeux verts.
orejas | oreilles | El conejo tiene orejas largas. | Le lapin a de longues oreilles.
lengua | langue | La lengua es roja. | La langue est rouge.
labio | lèvre | Me duele el labio. | J'ai mal à la lèvre.
cuello | cou | La jirafa tiene el cuello largo. | La girafe a le cou long.
hombro | épaule | Me duele el hombro. | J'ai mal à l'épaule.
codo | coude | Tengo el codo en la mesa. | J'ai le coude sur la table.
uña | ongle | Tengo una uña rota. | J'ai un ongle cassé.
pecho | poitrine | Me duele el pecho. | J'ai mal à la poitrine.
barriga | ventre | El bebé tiene la barriga llena. | Le bébé a le ventre plein.
tobillo | cheville | Tengo el tobillo hinchado. | J'ai la cheville gonflée.
talón | talon | Me duele el talón. | J'ai mal au talon.
piel | peau | Tiene la piel suave. | Il a la peau douce.
hueso | os | El perro come un hueso. | Le chien mange un os.
corazón | cœur | Oigo mi corazón. | J'entends mon cœur.
pulmón | poumon | El pulmón está sano. | Le poumon est en bonne santé.
mejilla | joue | Un beso en la mejilla. | Un baiser sur la joue.
ceja | sourcil | Levanta una ceja. | Il lève un sourcil.
pestaña | cil ; onglet | Tengo una pestaña en el ojo. | J'ai un cil dans l'œil.
barbilla | menton | Tiene sopa en la barbilla. | Il a de la soupe sur le menton.` },
{ titre: "Dans mon assiette", icone: "repas", mots: `sandía | pastèque | En verano como sandía. | En été, je mange de la pastèque.
cereza | cerise | La cereza es roja. | La cerise est rouge.
melocotón | pêche | Quiero un melocotón maduro. | Je veux une pêche mûre.
piña | ananas | La piña es dulce. | L'ananas est sucré.
uva | raisin | Esta uva no tiene semillas. | Ce raisin n'a pas de pépins.
pepino | concombre | Corto un pepino. | Je coupe un concombre.
espinacas | épinards | No me gustan las espinacas. | Je n'aime pas les épinards.
champiñón | champignon de Paris | Hay un champiñón en la pizza. | Il y a un champignon sur la pizza.
maíz | maïs | Añade maíz a la ensalada. | Ajoute du maïs à la salade.
garbanzos | pois chiches | Los garbanzos están cocidos. | Les pois chiches sont cuits.
ternera | veau, bœuf | Un filete de ternera. | Un filet de veau.
cordero | agneau | Hoy comemos cordero. | Aujourd'hui, on mange de l'agneau.
salchicha | saucisse | El perro come una salchicha. | Le chien mange une saucisse.
mermelada | confiture | Pan con mermelada de fresa. | Du pain avec de la confiture de fraises.
bizcocho | gâteau (moelleux) | El bizcocho está en el horno. | Le gâteau est au four.
caramelo | bonbon ; caramel | El niño quiere un caramelo. | L'enfant veut un bonbon.
refrescos | sodas | No bebo refrescos. | Je ne bois pas de sodas.
hielo | glace, glaçons | Agua con hielo, por favor. | De l'eau avec des glaçons, s'il vous plaît.
pimienta | poivre | Falta pimienta. | Il manque du poivre.
vinagre | vinaigre | Aceite y vinagre. | De l'huile et du vinaigre.` },
{ titre: "À la maison", icone: "maison", mots: `tejado | toit | Hay un gato en el tejado. | Il y a un chat sur le toit.
cuarto | chambre, pièce | Mi cuarto es pequeño. | Ma chambre est petite.
comedores | salles à manger | El hotel tiene dos comedores. | L'hôtel a deux salles à manger.
garaje | garage | El coche está en el garaje. | La voiture est au garage.
estante | étagère, rayon | El libro está en el estante. | Le livre est sur l'étagère.
sábana | drap | La sábana está limpia. | Le drap est propre.
manta | couverture | Tengo frío, quiero una manta. | J'ai froid, je veux une couverture.
grifo | robinet | El grifo no cierra bien. | Le robinet ferme mal.
lavabo | lavabo ; toilettes | El lavabo está blanco. | Le lavabo est blanc.
cepillo | brosse | Busco mi cepillo de dientes. | Je cherche ma brosse à dents.
olla | marmite, casserole | La olla está caliente. | La casserole est chaude.
sartén | poêle | Pon la sartén al fuego. | Mets la poêle sur le feu.
platos | assiettes, plats | Los platos están sucios. | Les assiettes sont sales.
papelera | corbeille à papier | El papel va a la papelera. | Le papier va à la corbeille.
felpudo | paillasson | La llave está bajo el felpudo. | La clé est sous le paillasson.
ascensores | ascenseurs | Hay dos ascensores. | Il y a deux ascenseurs.
persiana | volet roulant, store | Baja la persiana. | Baisse le store.
cuna | berceau | El bebé duerme en la cuna. | Le bébé dort dans le berceau.
jarrón | vase | Hay flores en el jarrón. | Il y a des fleurs dans le vase.
escritorio | bureau (meuble) | Trabajo en mi escritorio. | Je travaille à mon bureau.` },
{ titre: "Décrire en un mot", icone: "couleur", mots: `gordo | gros | El gato está gordo. | Le chat est gros.
flaco | maigre | El perro está flaco. | Le chien est maigre.
delgada | mince (femme) | Mi hermana es delgada. | Ma sœur est mince.
bajito | petit (de taille) | Mi abuelo es bajito. | Mon grand-père est petit.
ancho | large | El río es muy ancho. | La rivière est très large.
estrecho | étroit | El pasillo es estrecho. | Le couloir est étroit.
redondo | rond | La mesa es redonda y el plato, redondo. | La table est ronde et l'assiette, ronde.
duro | dur | El pan está duro. | Le pain est dur.
mojado | mouillé | El suelo está mojado. | Le sol est mouillé.
seco | sec | El río está seco. | La rivière est à sec.
feo | laid, moche | Este edificio es feo. | Ce bâtiment est moche.
vieja | vieille | La casa es vieja. | La maison est vieille.
nueva | neuve, nouvelle | Tengo una bici nueva. | J'ai un vélo neuf.
llena | pleine | La botella está llena. | La bouteille est pleine.
fuertes | forts | Mis brazos son fuertes. | Mes bras sont forts.
listos | prêts ; malins | ¿Estáis listos? | Vous êtes prêts ?
morado | violet | Un jersey morado. | Un pull violet.
dorado | doré | Un anillo dorado. | Une bague dorée.
claros | clairs | Tiene los ojos claros. | Il a les yeux clairs.
bonita | jolie | ¡Qué casa tan bonita! | Quelle jolie maison !` },
{ titre: "Le temps qui passe", icone: "temps", mots: `reloj de pared | horloge murale | Hay un reloj de pared. | Il y a une horloge murale.
instante | instant | Espera un instante. | Attends un instant.
momento | moment | Un momento, por favor. | Un moment, s'il vous plaît.
mediodía | midi | Comemos al mediodía. | On mange à midi.
medianoche | minuit | Es medianoche. | Il est minuit.
calendario | calendrier | Miro el calendario. | Je regarde le calendrier.
pasado mañana | après-demain | Llego pasado mañana. | J'arrive après-demain.
todavía | encore, toujours | Todavía tengo hambre. | J'ai encore faim.
casi | presque | Son casi las tres. | Il est presque trois heures.
más tarde | plus tard | Te llamo más tarde. | Je t'appelle plus tard.
primer | premier (devant un nom) | Es mi primer día. | C'est mon premier jour.
último | dernier | Es el último tren. | C'est le dernier train.
siguiente | suivant | El siguiente, por favor. | Au suivant, s'il vous plaît.
cada día | chaque jour | Leo cada día. | Je lis chaque jour.
hace poco | il y a peu | Llegué hace poco. | Je suis arrivé il y a peu.
a la vez | en même temps | Hablan a la vez. | Ils parlent en même temps.
tarde o temprano | tôt ou tard | Tarde o temprano, vuelve. | Tôt ou tard, il revient.
al principio | au début | Al principio es difícil. | Au début, c'est difficile.
entonces sí | alors oui | ¿Mañana? Entonces sí. | Demain ? Alors oui.
hace un rato | il y a un moment | Comí hace un rato. | J'ai mangé il y a un moment.` },
{ titre: "Les petits mots", icone: "abc", mots: `porque sí | parce que c'est comme ça | ¿Por qué? Porque sí. | Pourquoi ? Parce que.
ni | ni | No tengo ni pan ni agua. | Je n'ai ni pain ni eau.
hacia | vers | Camino hacia el mar. | Je marche vers la mer.
contra | contre | La mesa está contra la pared. | La table est contre le mur.
debajo | en dessous | El gato está debajo. | Le chat est en dessous.
encima | dessus | El libro está encima. | Le livre est dessus.
delante | devant | El coche está delante. | La voiture est devant.
detrás | derrière | El jardín está detrás. | Le jardin est derrière.
alrededor | autour | Hay árboles alrededor. | Il y a des arbres autour.
tampoco | non plus | Yo tampoco. | Moi non plus.
así | ainsi, comme ça | Se hace así. | On fait comme ça.
demás | autres, reste | Los demás están fuera. | Les autres sont dehors.
varios | plusieurs | Tengo varios amigos. | J'ai plusieurs amis.
algún | un, quelque (devant un nom) | ¿Hay algún problema? | Il y a un problème ?
ningún | aucun (devant un nom) | No hay ningún problema. | Il n'y a aucun problème.
mismo | même | Tenemos el mismo coche. | On a la même voiture.
aquel | ce… là-bas | Mira aquel barco. | Regarde ce bateau, là-bas.
esos | ces | Esos zapatos son caros. | Ces chaussures sont chères.
mío | à moi, le mien | Este libro es mío. | Ce livre est à moi.
suyo | à lui, à elle, à vous | El coche es suyo. | La voiture est à lui.` },
{ titre: "Dehors", icone: "nature", mots: `estrella | étoile | Veo una estrella. | Je vois une étoile.
tierra | terre | La tierra está seca. | La terre est sèche.
hierba | herbe | La hierba es verde. | L'herbe est verte.
piedra | pierre | Hay una piedra en mi zapato. | Il y a une pierre dans ma chaussure.
lago | lac | Nadamos en el lago. | On nage dans le lac.
rosal | rosier | El rosal tiene flores. | Le rosier a des fleurs.
rama | branche | El pájaro está en la rama. | L'oiseau est sur la branche.
semilla | graine | Pongo una semilla en la tierra. | Je mets une graine dans la terre.
trueno | tonnerre | ¿Oyes el trueno? | Tu entends le tonnerre ?
rayo | éclair, rayon | He visto un rayo. | J'ai vu un éclair.
arcoíris | arc-en-ciel | ¡Mira el arcoíris! | Regarde l'arc-en-ciel !
fuego | feu | El fuego está caliente. | Le feu est chaud.
aire | air | Necesito aire. | J'ai besoin d'air.
desierto | désert | Hace calor en el desierto. | Il fait chaud dans le désert.
selva | jungle | El tigre vive en la selva. | Le tigre vit dans la jungle.
roca | rocher | Me siento en una roca. | Je m'assois sur un rocher.
cueva | grotte | La cueva está oscura. | La grotte est sombre.
cascada | cascade | La cascada es bonita. | La cascade est jolie.
sendero | sentier | El sendero sube. | Le sentier monte.
pino | pin | Hay un pino en el jardín. | Il y a un pin dans le jardin.` },
{ titre: "Je parle avec tout le monde", icone: "bulle", mots: `mamá | maman | Mi mamá está en casa. | Ma maman est à la maison.
papá | papa | Mi papá trabaja mucho. | Mon papa travaille beaucoup.
señorita | mademoiselle | Buenos días, señorita. | Bonjour, mademoiselle.
doctor | docteur | El doctor es amable. | Le docteur est gentil.
bienvenido | bienvenu | Bienvenido a mi casa. | Bienvenue chez moi.
edad | âge | ¿Qué edad tienes? | Quel âge as-tu ?
clase | classe, cours | La clase empieza a las nueve. | Le cours commence à neuf heures.
frase | phrase | Escribe una frase corta. | Écris une phrase courte.
todo el mundo | tout le monde | Todo el mundo habla. | Tout le monde parle.
sin problema | sans problème | Puedo venir sin problema. | Je peux venir sans problème.
qué bien | super, quelle chance | ¡Qué bien, mañana es fiesta! | Super, demain c'est férié !
por aquí | par ici | Pase por aquí, señora. | Passez par ici, madame.
buen viaje | bon voyage | ¡Buen viaje, Marta! | Bon voyage, Marta !
buena suerte | bonne chance | ¡Buena suerte con el examen! | Bonne chance pour l'examen !
bienvenida | bienvenue (à une femme) | Bienvenida a Madrid, Ana. | Bienvenue à Madrid, Ana.
apellidos | noms de famille | En España hay dos apellidos. | En Espagne, on a deux noms de famille.
oye | dis, hé | Oye, ¿tienes hora? | Dis, tu as l'heure ?
claro que sí | bien sûr que oui | ¡Claro que sí, ven! | Bien sûr que oui, viens !
saludar | saluer | Voy a saludar a tu madre. | Je vais saluer ta mère.
conversación | conversation | Es una conversación larga. | C'est une longue conversation.` },
{ titre: "Les pays et les gens", icone: "monde", mots: `italiano | italien | Mi amigo es italiano. | Mon ami est italien.
inglés | anglais | Hablo un poco de inglés. | Je parle un peu anglais.
alemán | allemand | El coche es alemán. | La voiture est allemande.
portugués | portugais | El chico es portugués. | Le garçon est portugais.
chino | chinois | El restaurante es chino. | Le restaurant est chinois.
japonés | japonais | Estudio japonés. | J'étudie le japonais.
mexicano | mexicain | Pablo es mexicano. | Pablo est mexicain.
argentino | argentin | El vino es argentino. | Le vin est argentin.
americano | américain | El actor es americano. | L'acteur est américain.
ruso | russe | Mi vecino es ruso. | Mon voisin est russe.
belga | belge | El chocolate es belga. | Le chocolat est belge.
suizo | suisse | El reloj es suizo. | La montre est suisse.
marroquí | marocain | Es un plato marroquí. | C'est un plat marocain.
europeo | européen | Es un país europeo. | C'est un pays européen.
inglaterra | Angleterre | Vive en Inglaterra. | Il vit en Angleterre.
alemania | Allemagne | Trabajo en Alemania. | Je travaille en Allemagne.
italia | Italie | Voy a Italia en junio. | Je vais en Italie en juin.
méxico | Mexique | México es muy grande. | Le Mexique est très grand.
europa | Europe | Viajo por Europa. | Je voyage en Europe.
américa | Amérique | El avión va a América. | L'avion va en Amérique.` },
{ titre: "À manger encore", icone: "repas", mots: `hamburguesa | hamburger | Quiero una hamburguesa. | Je veux un hamburger.
pizza | pizza | La pizza está caliente. | La pizza est chaude.
chocolate | chocolat | Me gusta el chocolate. | J'aime le chocolat.
pastel | gâteau | El pastel es de chocolate. | Le gâteau est au chocolat.
macarrones | macaronis | Los macarrones están buenos. | Les macaronis sont bons.
espaguetis | spaghettis | Como espaguetis con tomate. | Je mange des spaghettis à la tomate.
pera | poire | Esta pera es dulce. | Cette poire est sucrée.
mandarina | mandarine | Como una mandarina. | Je mange une mandarine.
zumo de naranja | jus d'orange | Bebo zumo de naranja. | Je bois du jus d'orange.
agua con gas | eau gazeuse | Quiero agua con gas. | Je veux de l'eau gazeuse.
infusión | tisane | Tomo una infusión por la noche. | Je prends une tisane le soir.
cereales | céréales | Desayuno cereales. | Je mange des céréales au petit déjeuner.
menú | menu | El menú cuesta diez euros. | Le menu coûte dix euros.
comida | nourriture, repas | La comida está lista. | Le repas est prêt.
almuerzo | déjeuner | El almuerzo es a las dos. | Le déjeuner est à deux heures.
nuez | noix | El pastel lleva nuez. | Le gâteau contient de la noix.
batido | milk-shake | Un batido de fresa, por favor. | Un milk-shake à la fraise, s'il vous plaît.
tocino | lard | La sopa lleva tocino. | La soupe contient du lard.
cangrejo | crabe | El cangrejo vive en el mar. | Le crabe vit dans la mer.
langosta | langouste | La langosta es cara. | La langouste est chère.` },
{ titre: "Bouger en ville", icone: "ville", mots: `moto | moto | Mi hermano tiene una moto. | Mon frère a une moto.
bicicleta | vélo | Voy en bicicleta al trabajo. | Je vais au travail à vélo.
camión | camion | El camión es muy grande. | Le camion est très grand.
tranvía | tramway | El tranvía pasa cada diez minutos. | Le tramway passe toutes les dix minutes.
camino | chemin | Este es el camino corto. | C'est le chemin court.
avenida | avenue | La avenida es larga. | L'avenue est longue.
sitio | endroit, place | Es un sitio bonito. | C'est un bel endroit.
lugar | lieu | Es mi lugar favorito. | C'est mon lieu préféré.
parada de autobús | arrêt de bus | La parada de autobús está aquí. | L'arrêt de bus est ici.
billete sencillo | aller simple | Un billete sencillo, por favor. | Un aller simple, s'il vous plaît.
centro comercial | centre commercial | Vamos al centro comercial. | On va au centre commercial.
cine | cinéma | El cine está cerca. | Le cinéma est près d'ici.
bar | bar | El bar abre a las ocho. | Le bar ouvre à huit heures.
entrada libre | entrée libre | El museo tiene entrada libre. | Le musée est en entrée libre.
todo recto | tout droit | Sigue todo recto. | Continue tout droit.
a la derecha | à droite | El hotel está a la derecha. | L'hôtel est à droite.
a la izquierda | à gauche | Gira a la izquierda. | Tourne à gauche.
girar | tourner | Hay que girar aquí. | Il faut tourner ici.
helicóptero | hélicoptère | Veo un helicóptero. | Je vois un hélicoptère.
furgón | fourgon | El furgón es blanco. | Le fourgon est blanc.` },
{ titre: "Dans la classe", icone: "ecole", mots: `goma de borrar | gomme | ¿Tienes una goma de borrar? | Tu as une gomme ?
estuche | trousse | El estuche está en la mochila. | La trousse est dans le sac à dos.
colegio | école, collège | El colegio está cerca. | L'école est près d'ici.
estudiar | étudier | Tengo que estudiar hoy. | Je dois étudier aujourd'hui.
enseñar | enseigner, montrer | Me gusta enseñar. | J'aime enseigner.
texto | texte | Leo un texto corto. | Je lis un texte court.
dibujo | dessin | El dibujo es bonito. | Le dessin est joli.
dibujar | dessiner | A mi hija le gusta dibujar. | Ma fille aime dessiner.
correcto | correct, juste | El número es correcto. | Le numéro est juste.
tiza | craie | La profesora escribe con tiza. | La professeure écrit à la craie.
ejemplo | exemple | Mira este ejemplo. | Regarde cet exemple.
vocal | voyelle | La a es una vocal. | Le a est une voyelle.
universidad | université | Mi hermana va a la universidad. | Ma sœur va à l'université.
practicar | pratiquer, s'entraîner | Hay que practicar cada día. | Il faut pratiquer chaque jour.
completar | compléter | Tienes que completar la frase. | Tu dois compléter la phrase.
alfabeto | alphabet | Aprendo el alfabeto. | J'apprends l'alphabet.
consonante | consonne | La be es una consonante. | Le b est une consonne.
lección | leçon | Es la primera lección. | C'est la première leçon.
círculo | cercle | Dibuja un círculo. | Dessine un cercle.
triángulo | triangle | El triángulo es rojo. | Le triangle est rouge.` },
{ titre: "Comment c'est ?", icone: "couleur", mots: `enorme | énorme | El perro es enorme. | Le chien est énorme.
diferente | différent | Este café es diferente. | Ce café est différent.
igual | pareil | Mi bolso es igual. | Mon sac est pareil.
importante | important | Es un día importante. | C'est un jour important.
interesante | intéressant | El libro es interesante. | Le livre est intéressant.
genial | génial | El concierto es genial. | Le concert est génial.
horrible | horrible | Hace un tiempo horrible. | Il fait un temps horrible.
fantástico | fantastique | Es un hotel fantástico. | C'est un hôtel fantastique.
excelente | excellent | El vino es excelente. | Le vin est excellent.
posible | possible | Mañana es posible. | Demain, c'est possible.
normal | normal | Es un día normal. | C'est un jour normal.
especial | spécial | Hoy es un día especial. | Aujourd'hui est un jour spécial.
profundo | profond | El río es profundo. | La rivière est profonde.
cuadrado | carré | El plato es cuadrado. | L'assiette est carrée.
rosado | rosé | Bebemos vino rosado. | On boit du vin rosé.
violeta | violet | El vestido es violeta. | La robe est violette.
típico | typique | Es un plato típico. | C'est un plat typique.
natural | naturel | El zumo es natural. | Le jus est naturel.
principal | principal | Es la calle principal. | C'est la rue principale.
delicioso | délicieux | El pastel está delicioso. | Le gâteau est délicieux.` },
{ titre: "Verbes de tous les jours", icone: "action", mots: `jugar | jouer | Los niños quieren jugar. | Les enfants veulent jouer.
trabajar | travailler | Tengo que trabajar el lunes. | Je dois travailler lundi.
vivir | vivre, habiter | Quiero vivir en España. | Je veux vivre en Espagne.
caminar | marcher | Me gusta caminar. | J'aime marcher.
decir | dire | No puedo decir nada. | Je ne peux rien dire.
hablar | parler | Quiero hablar español. | Je veux parler espagnol.
entender | comprendre | Quiero entender todo. | Je veux tout comprendre.
dar | donner | Te voy a dar un libro. | Je vais te donner un livre.
tener | avoir | Quiero tener un perro. | Je veux avoir un chien.
ser | être (identité) | Quiero ser médico. | Je veux être médecin.
estar | être (lieu, état) | Quiero estar en casa. | Je veux être à la maison.
ir | aller | Tengo que ir al banco. | Je dois aller à la banque.
venir | venir | ¿Puedes venir mañana? | Tu peux venir demain ?
saber | savoir | Quiero saber la verdad. | Je veux savoir la vérité.
poder | pouvoir | Me gusta poder elegir. | J'aime pouvoir choisir.
querer | vouloir, aimer | Hay que querer a la familia. | Il faut aimer sa famille.
gustar | plaire | Te va a gustar la casa. | La maison va te plaire.
sobrevivir | survivre | Quiero sobrevivir al lunes. | Je veux survivre au lundi.
mover | bouger, déplacer | Voy a mover la mesa. | Je vais déplacer la table.
llenar | remplir | Voy a llenar la botella. | Je vais remplir la bouteille.` },
{ titre: "Faire une phrase", icone: "abc", mots: `ustedes | vous (politesse, pluriel) | ¿Ustedes son franceses? | Vous êtes français ?
vosotros | vous (amis) | ¿Vosotros venís? | Vous venez ?
vosotras | vous (amies) | ¿Vosotras sois hermanas? | Vous êtes sœurs ?
nosotras | nous (femmes) | Nosotras comemos aquí. | Nous, on mange ici.
sus | ses, leurs | Son sus zapatos. | Ce sont ses chaussures.
nuestra | notre (féminin) | Es nuestra casa. | C'est notre maison.
vuestro | votre (à vous, amis) | ¿Es vuestro perro? | C'est votre chien ?
esta | cette, celle-ci | Me gusta esta calle. | J'aime cette rue.
eso | ça | ¿Qué es eso? | C'est quoi, ça ?
esto | ceci | ¿Cuánto cuesta esto? | Combien coûte ceci ?
aquella | cette… là-bas | Vivo en aquella casa. | J'habite dans cette maison là-bas.
cuál | lequel, quel | ¿Cuál es tu coche? | Quelle est ta voiture ?
quién | qui | ¿Quién es ella? | Qui est-elle ?
cuándo | quand ? | ¿Cuándo llega el tren? | Quand arrive le train ?
dónde | où ? | ¿Dónde vives? | Où habites-tu ?
por qué | pourquoi ? | ¿Por qué lloras? | Pourquoi pleures-tu ?
cuánto | combien ? | ¿Cuánto es? | C'est combien ?
ninguno | aucun | No tengo ninguno. | Je n'en ai aucun.
cualquiera | n'importe lequel | Elige uno cualquiera. | Choisis-en un, n'importe lequel.
adónde | où (vers) ? | ¿Adónde vas? | Où vas-tu ?` },
{ titre: "Les vêtements et les objets", icone: "habits", mots: `blusa | chemisier | La blusa es blanca. | Le chemisier est blanc.
pantalón corto | short | Llevo un pantalón corto. | Je porte un short.
ropa interior | sous-vêtements | Necesito ropa interior. | J'ai besoin de sous-vêtements.
medias | collants | Llevo medias negras. | Je porte des collants noirs.
monedero | porte-monnaie | El monedero está vacío. | Le porte-monnaie est vide.
perfume | parfum | Este perfume es caro. | Ce parfum est cher.
peine | peigne | El peine está en el baño. | Le peigne est dans la salle de bains.
juguete | jouet | El juguete es del niño. | Le jouet est au petit garçon.
máquina | machine | La máquina hace café. | La machine fait du café.
cámara | appareil photo | Tengo una cámara nueva. | J'ai un nouvel appareil photo.
radio | radio | Escucho la radio. | J'écoute la radio.
objeto | objet | Es un objeto antiguo. | C'est un objet ancien.
bata | robe de chambre, blouse | La bata está en el baño. | La robe de chambre est dans la salle de bains.
traje de baño | maillot de bain | Olvidé el traje de baño. | J'ai oublié le maillot de bain.
sostén | soutien-gorge | El sostén es blanco. | Le soutien-gorge est blanc.
chal | châle | Mi abuela lleva un chal. | Ma grand-mère porte un châle.
encendedor | briquet | No tengo encendedor. | Je n'ai pas de briquet.
cigarro | cigarette, cigare | Fuma un cigarro. | Il fume une cigarette.
manguera | tuyau d'arrosage | La manguera está en el jardín. | Le tuyau est dans le jardin.
muñeco | poupée, figurine | El muñeco es de tela. | La poupée est en tissu.` },
{ titre: "Le temps et les moments", icone: "temps", mots: `segundos | secondes | Espera diez segundos. | Attends dix secondes.
fin | fin | Es el fin de la película. | C'est la fin du film.
principio | début | Leo el principio del libro. | Je lis le début du livre.
navidad | Noël | La Navidad es en diciembre. | Noël est en décembre.
año nuevo | nouvel an | Feliz Año Nuevo. | Bonne année.
durante | pendant | Durmió durante la película. | Il a dormi pendant le film.
pasado | passé, dernier | El año pasado fui a Roma. | L'an dernier, je suis allé à Rome.
que viene | prochain | La semana que viene trabajo. | La semaine prochaine, je travaille.
de la mañana | du matin | Son las seis de la mañana. | Il est six heures du matin.
de la tarde | de l'après-midi | Son las cuatro de la tarde. | Il est quatre heures de l'après-midi.
de la noche | du soir | Son las diez de la noche. | Il est dix heures du soir.
en punto | pile | Son las dos en punto. | Il est deux heures pile.
día de fiesta | jour férié | Hoy es día de fiesta. | Aujourd'hui, c'est férié.
un momento | un moment | Un momento, por favor. | Un moment, s'il vous plaît.
jamás | jamais | Jamás como carne. | Je ne mange jamais de viande.
por fin | enfin | ¡Por fin llegas! | Te voilà enfin !
comienzo | commencement | Es el comienzo del verano. | C'est le commencement de l'été.
ocasión | occasion | Es una buena ocasión. | C'est une bonne occasion.
década | décennie | Fue la mejor década. | Ce fut la meilleure décennie.
aniversario | anniversaire (d'un événement) | Hoy es nuestro aniversario. | Aujourd'hui, c'est notre anniversaire (de mariage).` },
{ titre: "Le ciel et la nature", icone: "nature", mots: `pluma | plume | La pluma es blanca. | La plume est blanche.
océano | océan | El océano es azul. | L'océan est bleu.
luna llena | pleine lune | Hoy hay luna llena. | Ce soir, c'est la pleine lune.
buen tiempo | beau temps | Me gusta el buen tiempo. | J'aime le beau temps.
clima | climat | El clima es seco. | Le climat est sec.
cocodrilo | crocodile | El cocodrilo es verde. | Le crocodile est vert.
jirafa | girafe | La jirafa es muy alta. | La girafe est très grande.
cebra | zèbre | La cebra come hierba. | Le zèbre mange de l'herbe.
granja | ferme | Mis abuelos tienen una granja. | Mes grands-parents ont une ferme.
granero | grange | El granero es viejo. | La grange est vieille.
jungla | jungle | El mono vive en la jungla. | Le singe vit dans la jungle.
gorila | gorille | El gorila es muy fuerte. | Le gorille est très fort.
halcón | faucon | El halcón vuela muy alto. | Le faucon vole très haut.
paloma | pigeon, colombe | La paloma come pan. | Le pigeon mange du pain.
gusano | ver | Hay un gusano en la manzana. | Il y a un ver dans la pomme.
camello | chameau | El camello no bebe mucho. | Le chameau ne boit pas beaucoup.
cachorro | chiot, petit | El cachorro juega. | Le chiot joue.
mula | mule | La mula lleva las bolsas. | La mule porte les sacs.
toro | taureau | El toro es negro. | Le taureau est noir.
cabrito | chevreau | El cabrito bebe leche. | Le chevreau boit du lait.` },
{ titre: "Musique, jeux et fêtes", icone: "fete", mots: `acordeón | accordéon | Mi abuelo toca el acordeón. | Mon grand-père joue de l'accordéon.
grupo | groupe | Es mi grupo favorito. | C'est mon groupe préféré.
cantante | chanteur, chanteuse | El cantante es español. | Le chanteur est espagnol.
actor | acteur | El actor es guapo. | L'acteur est beau.
actriz | actrice | La actriz es famosa aquí. | L'actrice est connue ici.
favorito | préféré | Es mi color favorito. | C'est ma couleur préférée.
videojuego | jeu vidéo | Quiero un videojuego. | Je veux un jeu vidéo.
partida | partie (jeu) | Jugamos una partida. | On fait une partie.
bailarina | danseuse | La bailarina es alta. | La danseuse est grande.
flauta | flûte | Mi hijo toca la flauta. | Mon fils joue de la flûte.
tambor | tambour | El tambor hace ruido. | Le tambour fait du bruit.
feliz cumpleaños | joyeux anniversaire | ¡Feliz cumpleaños, papá! | Joyeux anniversaire, papa !
circo | cirque | Vamos al circo el sábado. | On va au cirque samedi.
ganador | gagnant | El ganador es Diego. | Le gagnant est Diego.
póquer | poker | Jugamos al póquer. | On joue au poker.
billar | billard | Hay un billar en el bar. | Il y a un billard dans le bar.
pascua | Pâques | En Pascua comemos chocolate. | À Pâques, on mange du chocolat.
carnaval | carnaval | El carnaval es en febrero. | Le carnaval est en février.
desfile | défilé | Vemos el desfile. | On regarde le défilé.
trompeta | trompette | Mi tío toca la trompeta. | Mon oncle joue de la trompette.` },
{ titre: "Mon corps va bien ou mal", icone: "corps", mots: `dolor de cabeza | mal de tête | Tengo dolor de cabeza. | J'ai mal à la tête.
cabello | cheveux | Su cabello es negro. | Ses cheveux sont noirs.
rostro | visage | Tiene un rostro bonito. | Elle a un joli visage.
paciente | patient | El paciente espera. | Le patient attend.
clínica | clinique | La clínica está cerca. | La clinique est près d'ici.
ambulancia | ambulance | Llama una ambulancia. | Appelle une ambulance.
peligroso | dangereux | Este río es peligroso. | Cette rivière est dangereuse.
sentado | assis | El niño está sentado. | L'enfant est assis.
de pie | debout | Estoy de pie. | Je suis debout.
acostado | couché | Mi hijo está acostado. | Mon fils est couché.
muerto de hambre | mort de faim | Estoy muerto de hambre. | Je suis mort de faim.
cintura | taille (du corps) | Me duele la cintura. | J'ai mal à la taille.
cadera | hanche | Me duele la cadera. | J'ai mal à la hanche.
pulgar | pouce | El pulgar es un dedo. | Le pouce est un doigt.
calvo | chauve | Mi padre es calvo. | Mon père est chauve.
ciego | aveugle | El perro es ciego. | Le chien est aveugle.
sordo | sourd | Mi abuelo está sordo. | Mon grand-père est sourd.
embarazo | grossesse | El embarazo va bien. | La grossesse se passe bien.
aspirina | aspirine | Tomo una aspirina. | Je prends une aspirine.
descalzo | pieds nus | El niño va descalzo. | L'enfant marche pieds nus.` },
{ titre: "Chez moi, pièce par pièce", icone: "maison", mots: `buhardilla | mansarde | Duermo en la buhardilla. | Je dors dans la mansarde.
apartamento | appartement | El apartamento es pequeño. | L'appartement est petit.
cuarto de baño | salle de bains | El cuarto de baño está ahí. | La salle de bains est là.
sala | salle, salon | La sala es grande. | La salle est grande.
tele | télé | La tele está encendida. | La télé est allumée.
televisor | téléviseur | El televisor es nuevo. | Le téléviseur est neuf.
bañera | baignoire | La bañera es blanca. | La baignoire est blanche.
papel higiénico | papier toilette | No hay papel higiénico. | Il n'y a pas de papier toilette.
número de teléfono | numéro de téléphone | ¿Cuál es tu número de teléfono? | Quel est ton numéro de téléphone ?
hogar | foyer | Hogar, dulce hogar. | Foyer, doux foyer.
ático | dernier étage, grenier | Vivo en un ático. | J'habite au dernier étage.
azotea | toit-terrasse | Cenamos en la azotea. | On dîne sur le toit-terrasse.
porche | porche, véranda | El perro duerme en el porche. | Le chien dort sous le porche.
inodoro | cuvette des toilettes | El inodoro está limpio. | La cuvette est propre.
microondas | micro-ondes | Caliento la sopa en el microondas. | Je chauffe la soupe au micro-ondes.
refrigerador | réfrigérateur | La leche está en el refrigerador. | Le lait est dans le réfrigérateur.
congelador | congélateur | El helado está en el congelador. | La glace est dans le congélateur.
tina | baignoire (Amérique) | En México, la bañera es la tina. | Au Mexique, la baignoire se dit « tina ».
jarra | carafe, pichet | Una jarra de agua, por favor. | Une carafe d'eau, s'il vous plaît.
tazón | bol | Tomo leche en un tazón. | Je bois du lait dans un bol.` },
{ titre: "Donner un ordre gentil", icone: "bulle", mots: `escucha | écoute | Escucha esta canción. | Écoute cette chanson.
mira | regarde | Mira la luna. | Regarde la lune.
espera | attends | Espera un minuto. | Attends une minute.
ven | viens | Ven a mi casa. | Viens chez moi.
dime | dis-moi | Dime tu nombre. | Dis-moi ton nom.
dame | donne-moi | Dame la mano. | Donne-moi la main.
come | mange | Come un poco más. | Mange un peu plus.
bebe | bois | Bebe agua. | Bois de l'eau.
habla | parle | Habla más bajo. | Parle moins fort.
entra | entre | Entra, la puerta está abierta. | Entre, la porte est ouverte.
corre | cours | Corre, el tren sale. | Cours, le train part.
lee | lis | Lee esta página. | Lis cette page.
escribe | écris | Escribe tu nombre aquí. | Écris ton nom ici.
repite | répète | Repite la palabra. | Répète le mot.
no te preocupes | ne t'inquiète pas | No te preocupes, está bien. | Ne t'inquiète pas, ça va.
perdóname | pardonne-moi | Perdóname, llego tarde. | Pardonne-moi, je suis en retard.
ayúdame | aide-moi | Ayúdame con la maleta. | Aide-moi avec la valise.
siéntate | assieds-toi | Siéntate a mi lado. | Assieds-toi à côté de moi.
llámame | appelle-moi | Llámame mañana. | Appelle-moi demain.
espérame | attends-moi | Espérame en la plaza. | Attends-moi sur la place.` },
{ titre: "Beaucoup, un peu, assez", icone: "etoile", mots: `suficiente | suffisant, assez | Tengo suficiente dinero. | J'ai assez d'argent.
más barato | moins cher, plus économique | Este es más barato. | Celui-ci est moins cher.
entero | entier | Me como el pastel entero. | Je mange le gâteau entier.
media hora | demi-heure | Llego en media hora. | J'arrive dans une demi-heure.
un par de | une paire de, deux ou trois | Tengo un par de libros. | J'ai deux ou trois livres.
ciento | cent (devant un nombre) | Son ciento veinte euros. | Ça fait cent vingt euros.
quinto | cinquième | Vivo en el quinto piso. | J'habite au cinquième étage.
sexto | sixième | Es el sexto día. | C'est le sixième jour.
único | unique, seul | Es mi único hijo. | C'est mon seul enfant.
resto | reste | El resto es para ti. | Le reste est pour toi.
par | paire | Quiero un par de zapatos. | Je veux une paire de chaussures.
completamente | complètement | Estoy completamente loco. | Je suis complètement fou.
totalmente | totalement | Es totalmente nuevo. | C'est totalement nouveau.
realmente | vraiment | Es realmente bueno. | C'est vraiment bon.
exactamente | exactement | Son exactamente las dos. | Il est exactement deux heures.
aproximadamente | environ | Cuesta aproximadamente cien euros. | Ça coûte environ cent euros.
perfectamente | parfaitement | Habla perfectamente español. | Il parle parfaitement espagnol.
triple | triple | Quiero un triple café. | Je veux un triple café.
séptimo | septième | Vivo en el séptimo piso. | J'habite au septième étage.
octavo | huitième | Es el octavo mes. | C'est le huitième mois.` },
{ titre: "Les gens et leur vie", icone: "gens", mots: `adolescente | adolescent | Mi hijo es adolescente. | Mon fils est adolescent.
anciano | vieil homme | El anciano camina despacio. | Le vieil homme marche lentement.
mejor amigo | meilleur ami | Pablo es mi mejor amigo. | Pablo est mon meilleur ami.
casado | marié | Mi hermano está casado. | Mon frère est marié.
divorciado | divorcé | Mi vecino está divorciado. | Mon voisin est divorcé.
escritor | écrivain | El escritor vive en Madrid. | L'écrivain vit à Madrid.
bailarín | danseur | El bailarín es muy bueno. | Le danseur est très bon.
soldado | soldat | El soldado lleva botas. | Le soldat porte des bottes.
ingeniero | ingénieur | Mi primo es ingeniero. | Mon cousin est ingénieur.
arquitecto | architecte | El arquitecto dibuja la casa. | L'architecte dessine la maison.
taxista | chauffeur de taxi | El taxista es simpático. | Le chauffeur de taxi est sympa.
vendedor | vendeur | El vendedor me ayuda. | Le vendeur m'aide.
amor | amour | El amor es bonito. | L'amour est beau.
matrimonio | mariage, couple marié | Es un matrimonio feliz. | C'est un couple heureux.
divorcio | divorce | El divorcio es en mayo. | Le divorce est en mai.
hermanito | petit frère | Mi hermanito tiene tres años. | Mon petit frère a trois ans.
madrastra | belle-mère (femme du père) | Mi madrastra es amable. | Ma belle-mère est gentille.
padrastro | beau-père (mari de la mère) | Mi padrastro cocina bien. | Mon beau-père cuisine bien.
pariente | parent (de la famille) | Es un pariente de mi padre. | C'est un parent de mon père.
niñera | nounou | La niñera llega a las ocho. | La nounou arrive à huit heures.` },
{ titre: "Au téléphone et sur l'écran", icone: "techno", mots: `internet | internet | No tengo internet en casa. | Je n'ai pas internet à la maison.
vídeo | vidéo | Miro un vídeo corto. | Je regarde une courte vidéo.
página web | page web | La página web es buena. | La page web est bien.
imagen | image | La imagen es bonita. | L'image est belle.
sonido | son | No hay sonido. | Il n'y a pas de son.
programa | programme, émission | Me gusta este programa. | J'aime cette émission.
periódico | journal | Leo el periódico. | Je lis le journal.
revista | revue, magazine | Compro una revista. | J'achète un magazine.
número equivocado | mauvais numéro | Es un número equivocado. | C'est un mauvais numéro.
conectar | connecter | No puedo conectar la tele. | Je n'arrive pas à connecter la télé.
canal | chaîne (télé) | Cambia de canal. | Change de chaîne.
documental | documentaire | Veo un documental de animales. | Je regarde un documentaire animalier.
dibujos animados | dessins animés | Los niños ven dibujos animados. | Les enfants regardent des dessins animés.
antena | antenne | La antena está en el tejado. | L'antenne est sur le toit.
teclas | touches | El piano tiene muchas teclas. | Le piano a beaucoup de touches.
micro | micro | Habla por el micro. | Parle dans le micro.
blog | blog | Escribo en mi blog. | J'écris sur mon blog.
tableta | tablette | Leo en la tableta. | Je lis sur la tablette.
sitio web | site web | Es un sitio web francés. | C'est un site web français.
la clave | le code, la clé | ¿Cuál es la clave del wifi? | Quel est le code du wifi ?` },
{ titre: "Un peu de tout", icone: "etoile", mots: `rana | grenouille | La rana es verde. | La grenouille est verte.
araña | araignée | Hay una araña en la pared. | Il y a une araignée sur le mur.
cuidar | prendre soin de | Voy a cuidar del gato. | Je vais m'occuper du chat.
reír | rire | Me gusta reír contigo. | J'aime rire avec toi.
bollo | brioche, viennoiserie | Un café y un bollo. | Un café et une brioche.
calabaza | citrouille | Sopa de calabaza. | De la soupe de citrouille.
almendra | amande | Hay una almendra en la tarta. | Il y a une amande sur le gâteau.
cortinas | rideaux | Las cortinas son azules. | Les rideaux sont bleus.
lenta | lente | La tortuga es lenta. | La tortue est lente.
suave | doux | El jersey es suave. | Le pull est doux.
rara | bizarre | ¡Qué cosa más rara! | Quelle chose bizarre !
solamente | seulement | Quiero solamente agua. | Je veux seulement de l'eau.
barca | barque | La barca es azul. | La barque est bleue.
presentarse | se présenter | Tiene que presentarse hoy. | Il doit se présenter aujourd'hui.
adelante | entrez, allez-y | Adelante, la puerta está abierta. | Entrez, la porte est ouverte.
áfrica | Afrique | El león vive en África. | Le lion vit en Afrique.
nacionalidad | nationalité | ¿Cuál es tu nacionalidad? | Quelle est ta nationalité ?
salmón | saumon | Como salmón con limón. | Je mange du saumon au citron.
mostaza | moutarde | No me gusta la mostaza. | Je n'aime pas la moutarde.
filete | steak | El filete está muy bueno. | Le steak est très bon.` },
];
