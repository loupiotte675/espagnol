// Packs de mots (Révision), B1 : 20 mots par thème, chacun dans une phrase.
// Une ligne par mot : espagnol | français | phrase | traduction. Contrôlé par outils/suite.mjs (20 mots par pack, aucun doublon avec les leçons ni les histoires).
(window.PACKS ||= {}).B1 = [
{ titre: "Le caractère", icone: "gens", mots: `tacaño | radin | Es muy tacaño con el dinero. | Il est très radin avec l'argent.
testarudo | têtu | Mi hijo es muy testarudo. | Mon fils est très têtu.
cariñosa | affectueuse | Mi abuela es muy cariñosa. | Ma grand-mère est très affectueuse.
trabajador | travailleur | Es un chico trabajador. | C'est un garçon travailleur.
vago | paresseux | No seas tan vago. | Ne sois pas si paresseux.
torpemente | maladroitement | Bailó torpemente. | Il a dansé maladroitement.
despistado | étourdi, tête en l'air | Soy muy despistado. | Je suis très étourdi.
cotillear | faire des commérages | Le encanta cotillear. | Elle adore faire des commérages.
maduro | mûr | Es maduro para su edad. | Il est mûr pour son âge.
sensato | raisonnable, sensé | Fue un consejo sensato. | Ce fut un conseil sensé.
loco | fou | ¿Estás loco? | Tu es fou ?
humilde | humble, modeste | Es famoso, pero humilde. | Il est célèbre, mais humble.
grosero | grossier, malpoli | El cliente fue grosero. | Le client a été malpoli.
atrevido | audacieux, osé | Es un plan atrevido. | C'est un plan audacieux.
desconfiado | méfiant | Mi gato es desconfiado. | Mon chat est méfiant.
ambicioso | ambitieux | Es un proyecto ambicioso. | C'est un projet ambitieux.
celosamente | jalousement | Guarda celosamente su secreto. | Il garde jalousement son secret.
comprensivo | compréhensif | Mi jefe es comprensivo. | Mon chef est compréhensif.
travieso | coquin, espiègle | ¡Qué niño más travieso! | Quel enfant coquin !
cabezota | tête de mule | Eres un cabezota. | Tu es une tête de mule.` },
{ titre: "La santé", icone: "sante", mots: `enfermarse | tomber malade | No quiere enfermarse. | Elle ne veut pas tomber malade.
curar | guérir, soigner | Esto va a curar la herida. | Ça va soigner la blessure.
gripe fuerte | grosse grippe | Tengo una gripe fuerte. | J'ai une grosse grippe.
estornudar | éternuer | No paro de estornudar. | Je n'arrête pas d'éternuer.
mareo | vertige, nausée | Sentí un mareo. | J'ai eu un vertige.
inyección | piqûre | No me gusta la inyección. | Je n'aime pas la piqûre.
operación | opération | La operación salió bien. | L'opération s'est bien passée.
cirujano | chirurgien | El cirujano habló con la familia. | Le chirurgien a parlé à la famille.
muletas | béquilles | Ando con muletas. | Je marche avec des béquilles.
yeso | plâtre | Le pusieron yeso en la pierna. | On lui a mis un plâtre à la jambe.
análisis | analyse, prise de sang | Mañana tengo un análisis. | Demain, j'ai une prise de sang.
tensión | tension | Tiene la tensión alta. | Il a une tension élevée.
infección | infection | Es una infección leve. | C'est une infection légère.
contagioso | contagieux | ¿Es contagioso? | C'est contagieux ?
recuperarse | se remettre | Necesita tiempo para recuperarse. | Il a besoin de temps pour se remettre.
desmayarse | s'évanouir | Casi va a desmayarse. | Elle va presque s'évanouir.
sano y salvo | sain et sauf | Llegó sano y salvo. | Il est arrivé sain et sauf.
embarazada | enceinte | Mi hermana está embarazada. | Ma sœur est enceinte.
parto | accouchement | El parto duró seis horas. | L'accouchement a duré six heures.
silla de ruedas | fauteuil roulant | Va en silla de ruedas. | Il est en fauteuil roulant.` },
{ titre: "L'argent", icone: "argent", mots: `riqueza | richesse | La riqueza no lo es todo. | La richesse ne fait pas tout.
pobreza | pauvreté | La pobreza aumenta. | La pauvreté augmente.
pobre | pauvre | Nació en una familia pobre. | Il est né dans une famille pauvre.
billetes | billets | Solo tengo billetes de cincuenta. | Je n'ai que des billets de cinquante.
a plazos | en plusieurs fois | Lo compré a plazos. | Je l'ai acheté en plusieurs fois.
hipoteca | crédit immobilier | Todavía pago la hipoteca. | Je rembourse encore mon crédit immobilier.
interés | intérêt | El interés ha subido. | Le taux d'intérêt a monté.
deber dinero | devoir de l'argent | No me gusta deber dinero. | Je n'aime pas devoir de l'argent.
prestado | prêté, emprunté | Es un coche prestado. | C'est une voiture prêtée.
ganancia | gain, bénéfice | La ganancia fue pequeña. | Le gain a été petit.
pérdida | perte | Es una pérdida de tiempo. | C'est une perte de temps.
gratuito | gratuit | El museo es gratuito. | Le musée est gratuit.
ganga | bonne affaire | Este abrigo es una ganga. | Ce manteau est une bonne affaire.
malgastar | gaspiller | No quiero malgastar agua. | Je ne veux pas gaspiller l'eau.
arruinado | ruiné | Está arruinado. | Il est ruiné.
apostar | parier | No me gusta apostar. | Je n'aime pas parier.
lotería | loterie | Le tocó la lotería. | Il a gagné à la loterie.
bolsillos vacíos | poches vides | Volví con los bolsillos vacíos. | Je suis revenu les poches vides.
tesoro | trésor | Encontraron un tesoro. | Ils ont trouvé un trésor.
joyas | bijoux | Robaron las joyas. | On a volé les bijoux.` },
{ titre: "La nature en danger", icone: "nature", mots: `calentamiento | réchauffement | El calentamiento es un problema. | Le réchauffement est un problème.
inundación | inondation | La inundación cortó la carretera. | L'inondation a coupé la route.
terremoto | tremblement de terre | El terremoto duró diez segundos. | Le tremblement de terre a duré dix secondes.
volcán | volcan | El volcán sigue activo. | Le volcan est toujours actif.
huracán | ouragan | Se acerca un huracán. | Un ouragan approche.
ballena | baleine | Vimos una ballena. | On a vu une baleine.
tiburón | requin | El tiburón no atacó. | Le requin n'a pas attaqué.
pulpo | poulpe | El pulpo cambia de color. | Le poulpe change de couleur.
águila | aigle | El águila vuela muy alto. | L'aigle vole très haut.
búho | hibou | Se oye un búho. | On entend un hibou.
ardilla | écureuil | Una ardilla cruzó el camino. | Un écureuil a traversé le chemin.
zorro | renard | El zorro robó una gallina. | Le renard a volé une poule.
ciervo | cerf | Vi un ciervo en la niebla. | J'ai vu un cerf dans le brouillard.
murciélago | chauve-souris | El murciélago duerme de día. | La chauve-souris dort le jour.
hormiga | fourmi | La hormiga lleva una hoja. | La fourmi porte une feuille.
nido | nid | Hay un nido en el árbol. | Il y a un nid dans l'arbre.
cosecha | récolte | La cosecha fue buena. | La récolte a été bonne.
trigo | blé | Un campo de trigo. | Un champ de blé.
sembrar | semer | En marzo hay que sembrar. | En mars, il faut semer.
regar | arroser | ¿Puedes regar las plantas? | Tu peux arroser les plantes ?` },
{ titre: "Relier ses idées", icone: "bulle", mots: `por ejemplo | par exemple | Me gusta la fruta, por ejemplo, la piña. | J'aime les fruits, par exemple l'ananas.
mientras tanto | pendant ce temps | Mientras tanto, pon la mesa. | Pendant ce temps, mets la table.
en realidad | en réalité | En realidad, no lo sé. | En réalité, je ne sais pas.
de hecho | en fait, d'ailleurs | De hecho, ya lo conocía. | D'ailleurs, je le connaissais déjà.
sobre todo | surtout | Me gusta, sobre todo, el final. | J'aime surtout la fin.
al menos | au moins | Quédate al menos una hora. | Reste au moins une heure.
por supuesto | bien sûr | Por supuesto que puedes venir. | Bien sûr que tu peux venir.
a partir de | à partir de | Abren a partir de mañana. | Ils ouvrent à partir de demain.
excepto | sauf | Abre todos los días, excepto el lunes. | Ça ouvre tous les jours, sauf le lundi.
incluso | même (y compris) | Incluso los niños lo saben. | Même les enfants le savent.
en general | en général | En general, duermo bien. | En général, je dors bien.
por desgracia | malheureusement | Por desgracia, perdimos. | Malheureusement, on a perdu.
además de | en plus de | Además de caro, es feo. | En plus d'être cher, c'est laid.
gracias a | grâce à | Lo encontré gracias a ti. | Je l'ai trouvé grâce à toi.
por otro lado | d'un autre côté | Por otro lado, está lejos. | D'un autre côté, c'est loin.
en conclusión | en conclusion | En conclusión, no vamos. | En conclusion, on n'y va pas.
desde que | depuis que | Duermo mejor desde que vivo aquí. | Je dors mieux depuis que je vis ici.
en fin | enfin, bref | En fin, eso es todo. | Bref, c'est tout.
o sea que | autrement dit | ¿O sea que no vienes? | Autrement dit, tu ne viens pas ?
desde luego | bien sûr, assurément | Desde luego, tienes suerte. | Tu as vraiment de la chance.` },
{ titre: "Verbes à prépositions", icone: "action", mots: `pensar en | penser à | No dejo de pensar en ella. | Je n'arrête pas de penser à elle.
depender de | dépendre de | No quiero depender de nadie. | Je ne veux dépendre de personne.
acordarse de | se souvenir de | No puede acordarse de todo. | Il ne peut pas se souvenir de tout.
olvidarse de | oublier (de) | Es fácil olvidarse de comer. | C'est facile d'oublier de manger.
volver a | faire de nouveau | Voy a volver a llamar. | Je vais rappeler.
acabar de | venir de (faire) | Dice acabar de llegar. | Il dit qu'il vient d'arriver.
ponerse a | se mettre à | Va a ponerse a llorar. | Il va se mettre à pleurer.
tener ganas de | avoir envie de | Es normal tener ganas de dormir. | C'est normal d'avoir envie de dormir.
tener en cuenta | tenir compte de | Hay que tener en cuenta el precio. | Il faut tenir compte du prix.
hacerse daño | se faire mal | Puede hacerse daño. | Il peut se faire mal.
dar igual | être égal | A mí me va a dar igual. | Moi, ça va m'être égal.
dar un paseo | faire une promenade | Vamos a dar un paseo. | On va faire une promenade.
tener sentido | avoir du sens | Eso no puede tener sentido. | Ça ne peut pas avoir de sens.
valer para | servir à, être fait pour | Yo no creo valer para esto. | Je ne crois pas être fait pour ça.
valerse de | se servir de | Tuvo que valerse de un bastón. | Il a dû s'aider d'une canne.
estar a punto de | être sur le point de | Debe de estar a punto de llegar. | Il doit être sur le point d'arriver.
salir bien | bien se passer | Todo va a salir bien. | Tout va bien se passer.
negarse a | refuser de | Hizo bien en negarse a firmar. | Il a bien fait de refuser de signer.
despedirse de | dire au revoir à | Se fue sin despedirse de nadie. | Il est parti sans dire au revoir à personne.
cansarse de | se lasser de | Es fácil cansarse de esperar. | On se lasse vite d'attendre.` },
{ titre: "Autour des livres et des arts", icone: "film", mots: `poema | poème | Escribió un poema de amor. | Il a écrit un poème d'amour.
poeta | poète | Es un poeta andaluz. | C'est un poète andalou.
poesía | poésie | Leo poesía por la noche. | Je lis de la poésie le soir.
novelista | romancier | Es una novelista mexicana. | C'est une romancière mexicaine.
cuento corto | nouvelle courte | Leí un cuento corto. | J'ai lu une nouvelle courte.
biografías | biographies | Le gustan las biografías. | Il aime les biographies.
teatro | théâtre | Vamos al teatro el jueves. | On va au théâtre jeudi.
obra de arte | œuvre d'art | Es una obra de arte. | C'est une œuvre d'art.
escultura | sculpture | La escultura es de madera. | La sculpture est en bois.
galería | galerie | La galería abre por la tarde. | La galerie ouvre l'après-midi.
pintor | peintre | Velázquez fue un gran pintor. | Vélasquez fut un grand peintre.
pincel | pinceau | Limpia el pincel con agua. | Nettoie le pinceau à l'eau.
retrato | portrait | Es un retrato del rey. | C'est un portrait du roi.
marco dorado | cadre doré | El cuadro tiene un marco dorado. | Le tableau a un cadre doré.
orquesta | orchestre | La orquesta está lista. | L'orchestre est prêt.
director de orquesta | chef d'orchestre | El director de orquesta es joven. | Le chef d'orchestre est jeune.
ópera | opéra | Nunca he visto una ópera. | Je n'ai jamais vu d'opéra.
letra de la canción | paroles de la chanson | No entiendo la letra de la canción. | Je ne comprends pas les paroles de la chanson.
grabar | enregistrer | Van a grabar un disco. | Ils vont enregistrer un disque.
disco | disque | Es mi disco favorito. | C'est mon disque préféré.` },
{ titre: "Police et secours", icone: "loi", mots: `policías | policiers | Llegaron dos policías. | Deux policiers sont arrivés.
comisario | commissaire | El comisario hace preguntas. | Le commissaire pose des questions.
esposas | menottes ; épouses | Le pusieron las esposas. | On lui a mis les menottes.
prisión | prison | Pasó un año en prisión. | Il a passé un an en prison.
preso | prisonnier | El preso escribe cartas. | Le prisonnier écrit des lettres.
celda | cellule (de prison) | La celda es pequeña. | La cellule est petite.
escapar | s'échapper | Consiguió escapar por la ventana. | Il a réussi à s'échapper par la fenêtre.
perseguir | poursuivre | Tuvieron que perseguir al ladrón. | Ils ont dû poursuivre le voleur.
atrapar | attraper | No pudieron atrapar al gato. | Ils n'ont pas pu attraper le chat.
disparar | tirer (avec une arme) | Nadie tuvo que disparar. | Personne n'a eu à tirer.
disparo | coup de feu | Se oyó un disparo. | On a entendu un coup de feu.
pistola | pistolet | La pistola era falsa. | Le pistolet était faux.
bala | balle (d'arme) | Encontraron una bala. | On a trouvé une balle.
matar | tuer | Dice que no quería matar a nadie. | Il dit qu'il ne voulait tuer personne.
asesinato | meurtre | Es la historia de un asesinato. | C'est l'histoire d'un meurtre.
rescate | sauvetage ; rançon | El rescate duró toda la noche. | Le sauvetage a duré toute la nuit.
rescatar | sauver, secourir | Lograron rescatar al niño. | Ils ont réussi à secourir l'enfant.
salvar | sauver | El médico pudo salvar su vida. | Le médecin a pu sauver sa vie.
ahogarse | se noyer | Estuvo a punto de ahogarse. | Il a failli se noyer.
extintor | extincteur | El extintor está en la pared. | L'extincteur est au mur.` },
{ titre: "Outils et matières", icone: "techno", mots: `sierra | scie ; chaîne de montagnes | Corta la madera con la sierra. | Il coupe le bois avec la scie.
llave inglesa | clé à molette | Pásame la llave inglesa. | Passe-moi la clé à molette.
alicates | pince | Los alicates están en la caja. | La pince est dans la boîte.
brocha | gros pinceau | Pinta con una brocha. | Il peint avec un gros pinceau.
cubo | seau ; cube | Llena el cubo de agua. | Remplis le seau d'eau.
cadena | chaîne | La cadena de la bici se rompió. | La chaîne du vélo a cassé.
alambre | fil de fer | Lo ató con alambre. | Il l'a attaché avec du fil de fer.
ladrillo | brique | Una casa de ladrillo. | Une maison en brique.
cemento | ciment | El cemento está fresco. | Le ciment est frais.
acero | acier | Un cuchillo de acero. | Un couteau en acier.
oro | or | Un reloj de oro. | Une montre en or.
cobre | cuivre | Un cable de cobre. | Un câble en cuivre.
goma elástica | élastique | Cierra la bolsa con una goma elástica. | Ferme le sac avec un élastique.
cartón | carton | Una caja de cartón. | Une boîte en carton.
tela | tissu | La tela es muy fina. | Le tissu est très fin.
aguja | aiguille | Necesito aguja e hilo. | J'ai besoin d'une aiguille et de fil.
coser | coudre | Mi abuelo sabe coser. | Mon grand-père sait coudre.
medir | mesurer | Hay que medir la puerta. | Il faut mesurer la porte.
atar | attacher | No sabe atar sus zapatos. | Il ne sait pas attacher ses chaussures.
arreglado | réparé ; arrangé | El grifo ya está arreglado. | Le robinet est réparé.` },
{ titre: "La vie en société", icone: "monde", mots: `igualdad | égalité | Luchan por la igualdad. | Ils luttent pour l'égalité.
paz | paix | Queremos paz. | Nous voulons la paix.
guerra | guerre | La guerra terminó en 1939. | La guerre s'est terminée en 1939.
ejército | armée | El ejército ayudó al pueblo. | L'armée a aidé le village.
ley nueva | nouvelle loi | Es una ley nueva. | C'est une nouvelle loi.
presidente | président | El presidente habla esta noche. | Le président parle ce soir.
rey | roi | El rey vive en un palacio. | Le roi vit dans un palais.
reina | reine | La reina llevaba un vestido azul. | La reine portait une robe bleue.
palacio | palais | El palacio está abierto al público. | Le palais est ouvert au public.
manifestante | manifestant | Un manifestante gritaba. | Un manifestant criait.
huelguista | gréviste | El huelguista habla con la prensa. | Le gréviste parle à la presse.
desempleo | chômage | El desempleo baja. | Le chômage baisse.
inmigrante | immigré | Su padre era inmigrante. | Son père était immigré.
vecindario | voisinage | Es un vecindario tranquilo. | C'est un voisinage tranquille.
pueblos | villages ; peuples | Los pueblos se vacían. | Les villages se vident.
religión | religion | No hablamos de religión. | On ne parle pas de religion.
rezar | prier | Mi abuela va a rezar. | Ma grand-mère va prier.
pecado | péché | No es un pecado. | Ce n'est pas un péché.
costumbre antigua | vieille coutume | Es una costumbre antigua. | C'est une vieille coutume.
fiesta mayor | grande fête du village | En agosto es la fiesta mayor. | En août, c'est la grande fête du village.` },
];
