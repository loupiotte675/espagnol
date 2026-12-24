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
];
