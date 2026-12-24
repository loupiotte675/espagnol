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
{ titre: "Penser et comprendre", icone: "ecole", mots: `comprensión | compréhension | Gracias por su comprensión. | Merci de votre compréhension.
pensamiento | pensée | Fue mi primer pensamiento. | Ce fut ma première pensée.
conocimiento | connaissance | El conocimiento es poder. | La connaissance, c'est le pouvoir.
conciencia | conscience | Tengo la conciencia tranquila. | J'ai la conscience tranquille.
consciente | conscient | Soy consciente del riesgo. | Je suis conscient du risque.
reflexionar | réfléchir | Necesito tiempo para reflexionar. | J'ai besoin de temps pour réfléchir.
concluir | conclure | Podemos concluir que es falso. | On peut conclure que c'est faux.
considerar | considérer, envisager | Hay que considerar otra opción. | Il faut envisager une autre option.
suposición | supposition | Es solo una suposición. | Ce n'est qu'une supposition.
certeza | certitude | No tengo ninguna certeza. | Je n'ai aucune certitude.
lógico | logique | Es lógico que esté cansado. | C'est logique qu'il soit fatigué.
lógica | logique (la) | Su lógica es extraña. | Sa logique est étrange.
evidente | évident | Es evidente que miente. | Il est évident qu'il ment.
creencia | croyance | Es una creencia popular. | C'est une croyance populaire.
perspectiva | perspective | Míralo desde otra perspectiva. | Regarde-le sous un autre angle.
enseñanza | enseignement | La enseñanza pública es gratuita. | L'enseignement public est gratuit.
analizar | analyser | Vamos a analizar el problema. | On va analyser le problème.
interpretar | interpréter | Cada uno lo puede interpretar a su manera. | Chacun peut l'interpréter à sa façon.
ignorar | ignorer | No debes ignorar el aviso. | Tu ne dois pas ignorer l'avertissement.
ignorante | ignorant | Me siento ignorante en ese tema. | Je me sens ignorant sur ce sujet.` },
{ titre: "Réussir et échouer", icone: "sport", mots: `esforzado | courageux, appliqué | Es un alumno esforzado. | C'est un élève appliqué.
alcanzar | atteindre | Quiero alcanzar mi objetivo. | Je veux atteindre mon objectif.
superación | dépassement de soi | Es un ejemplo de superación. | C'est un exemple de dépassement de soi.
progreso | progrès | Has hecho un gran progreso. | Tu as fait un grand progrès.
progresar | progresser | Hablando vas a progresar. | En parlant, tu vas progresser.
obstáculo | obstacle | Siempre hay un obstáculo. | Il y a toujours un obstacle.
dificultad | difficulté | Lo hizo sin dificultad. | Il l'a fait sans difficulté.
facilidad | facilité | Aprende con facilidad. | Il apprend avec facilité.
talento | talent | Tiene talento para la música. | Il a du talent pour la musique.
genio | génie, caractère | Eres un genio. | Tu es un génie.
experto | expert | Es experto en vinos. | Il est expert en vins.
principiante | débutant | Soy principiante en yoga. | Je suis débutant en yoga.
capacidad | capacité | Tiene capacidad para mandar. | Il a la capacité de diriger.
capaz | capable | Soy capaz de hacerlo. | Je suis capable de le faire.
incapaz | incapable | Es incapaz de mentir. | Il est incapable de mentir.
rendirse | abandonner, se rendre | No hay que rendirse. | Il ne faut pas abandonner.
perdedor | perdant | Nadie quiere ser el perdedor. | Personne ne veut être le perdant.
rival | rival | Es mi mayor rival. | C'est mon plus grand rival.
competir | concourir, rivaliser | No quiero competir contigo. | Je ne veux pas rivaliser avec toi.
competición | compétition | La competición es el sábado. | La compétition est samedi.` },
{ titre: "Changer les choses", icone: "eclair", mots: `transformar | transformer | Quieren transformar la plaza. | Ils veulent transformer la place.
modificar | modifier | Tuve que modificar la reserva. | J'ai dû modifier la réservation.
ajustar | ajuster, régler | Hay que ajustar el espejo. | Il faut régler le miroir.
corregir | corriger | ¿Puedes corregir mi texto? | Tu peux corriger mon texte ?
adaptar | adapter | Hay que adaptar el horario. | Il faut adapter l'horaire.
ampliar | agrandir, élargir | Van a ampliar el aeropuerto. | Ils vont agrandir l'aéroport.
ampliación | agrandissement | La ampliación costó mucho. | L'agrandissement a coûté cher.
acelerar | accélérer | No debes acelerar en la curva. | Tu ne dois pas accélérer dans le virage.
detenerse | s'arrêter | El tren va a detenerse. | Le train va s'arrêter.
retirar | retirer | Hay que retirar la denuncia. | Il faut retirer la plainte.
añadido | ajout | Es un añadido reciente. | C'est un ajout récent.
agregar | ajouter | Puedes agregar un poco de sal. | Tu peux ajouter un peu de sel.
quitar importancia | minimiser | Quiso quitar importancia al problema. | Il a voulu minimiser le problème.
separación | séparation | La separación fue difícil. | La séparation a été difficile.
unión | union | La unión hace la fuerza. | L'union fait la force.
mezcla | mélange | Es una mezcla de culturas. | C'est un mélange de cultures.
evolución | évolution | La evolución es positiva. | L'évolution est positive.
renovación | rénovation, renouvellement | La renovación duró un año. | La rénovation a duré un an.
sustitución | remplacement | Trabajo aquí por una sustitución. | Je travaille ici pour un remplacement.
intercambio | échange | Hice un intercambio en Irlanda. | J'ai fait un échange en Irlande.` },
{ titre: "Au travail", icone: "travail", mots: `negocio | affaire, commerce | Su negocio va bien. | Son affaire marche bien.
cooperación | coopération | Gracias por su cooperación. | Merci de votre coopération.
producción | production | La producción ha subido. | La production a augmenté.
producir | produire | La fábrica va a producir menos. | L'usine va produire moins.
fabricar | fabriquer | Es caro fabricar aquí. | C'est cher de fabriquer ici.
industria | industrie | Trabaja en la industria del vino. | Il travaille dans l'industrie du vin.
industrial | industriel | Es una zona industrial. | C'est une zone industrielle.
labor | travail, tâche | Hacen una gran labor. | Ils font un grand travail.
eficiente | efficace | Es una empleada eficiente. | C'est une employée efficace.
eficacia | efficacité | Me sorprende su eficacia. | Son efficacité me surprend.
supervisor | superviseur | El supervisor revisa todo. | Le superviseur vérifie tout.
supervisar | superviser | Tengo que supervisar las obras. | Je dois superviser les travaux.
ejecutivo | cadre, exécutif | Es un ejecutivo joven. | C'est un jeune cadre.
colaborar | collaborer | Queremos colaborar con ustedes. | Nous voulons collaborer avec vous.
colaboración | collaboration | Fue una bonita colaboración. | Ce fut une belle collaboration.
corporación | grande entreprise | Trabaja para una corporación. | Il travaille pour une grande entreprise.
planificar | planifier | Hay que planificar la semana. | Il faut planifier la semaine.
estrategia | stratégie | Necesitamos otra estrategia. | Il nous faut une autre stratégie.
método | méthode | Es un método muy sencillo. | C'est une méthode très simple.
procedimiento | procédure | El procedimiento es largo. | La procédure est longue.` },
{ titre: "Justice et délits", icone: "loi", mots: `justicia | justice | Pedimos justicia. | Nous demandons justice.
inocencia | innocence | Nadie cree en su inocencia. | Personne ne croit en son innocence.
culpabilidad | culpabilité | No hay pruebas de su culpabilidad. | Il n'y a pas de preuves de sa culpabilité.
acusación | accusation | Es una acusación grave. | C'est une accusation grave.
condena | condamnation, peine | Cumplió su condena. | Il a purgé sa peine.
castigo | punition | El castigo fue duro. | La punition a été dure.
homicidio | homicide | Investigan un homicidio. | On enquête sur un homicide.
homicida | meurtrier | El homicida huyó. | Le meurtrier s'est enfui.
arrestar | arrêter | Van a arrestar al ladrón. | On va arrêter le voleur.
interrogatorio | interrogatoire | El interrogatorio duró tres horas. | L'interrogatoire a duré trois heures.
delincuente | délinquant | El delincuente es muy joven. | Le délinquant est très jeune.
fugitivo | fugitif | Buscan al fugitivo. | On recherche le fugitif.
secuestrar | enlever, séquestrer | Intentaron secuestrar al empresario. | Ils ont essayé d'enlever l'homme d'affaires.
secuestrador | ravisseur | El secuestrador pidió dinero. | Le ravisseur a demandé de l'argent.
evidencia | preuve, évidence | No hay evidencia clara. | Il n'y a pas de preuve claire.
identificar | identifier | Tienen que identificar al hombre. | Ils doivent identifier l'homme.
identidad | identité | Ocultó su identidad. | Il a caché son identité.
detención | arrestation, détention | La detención fue tranquila. | L'arrestation s'est faite dans le calme.
corrupción | corruption | La corrupción es un problema. | La corruption est un problème.
corrupto | corrompu | Era un político corrupto. | C'était un politicien corrompu.` },
{ titre: "Le pays et la politique", icone: "loi", mots: `nación | nation | Habló a la nación. | Il a parlé à la nation.
patria | patrie | Volvió a su patria. | Il est retourné dans sa patrie.
ministro | ministre | El ministro llegó tarde. | Le ministre est arrivé en retard.
ministerio | ministère | El ministerio está cerrado. | Le ministère est fermé.
senador | sénateur | El senador votó que no. | Le sénateur a voté non.
senado | sénat | El Senado aprobó la ley. | Le Sénat a approuvé la loi.
parlamento | parlement | El Parlamento discute la ley. | Le Parlement discute la loi.
congreso | congrès | El congreso es en Valencia. | Le congrès est à Valence.
congresista | membre du Congrès | La congresista dimitió. | La députée a démissionné.
embajada | ambassade | Perdí el pasaporte y fui a la embajada. | J'ai perdu mon passeport et je suis allé à l'ambassade.
embajador | ambassadeur | Cenó con el embajador. | Il a dîné avec l'ambassadeur.
gobernador | gouverneur | El gobernador visitó la isla. | Le gouverneur a visité l'île.
gobernar | gouverner | Es difícil gobernar. | C'est difficile de gouverner.
democracia | démocratie | La democracia es frágil. | La démocratie est fragile.
república | république | Francia es una república. | La France est une république.
monarquía | monarchie | España es una monarquía. | L'Espagne est une monarchie.
majestad | majesté | Su Majestad saludó al público. | Sa Majesté a salué le public.
constitución | constitution | La Constitución es de 1978. | La Constitution date de 1978.
votación | vote, scrutin | La votación fue secreta. | Le vote a été secret.
voto | vote, voix | Mi voto es secreto. | Mon vote est secret.` },
{ titre: "Guerre et paix", icone: "loi", mots: `tropa | troupe | La tropa descansa. | La troupe se repose.
comandante | commandant | El comandante dio la orden. | Le commandant a donné l'ordre.
coronel | colonel | El coronel está jubilado. | Le colonel est à la retraite.
sargento | sergent | El sargento grita mucho. | Le sergent crie beaucoup.
teniente | lieutenant | El teniente firmó el informe. | Le lieutenant a signé le rapport.
almirante | amiral | El almirante dirige la flota. | L'amiral dirige la flotte.
flota | flotte | La flota salió del puerto. | La flotte a quitté le port.
tanque | char, réservoir | Vieron pasar un tanque. | Ils ont vu passer un char.
cañón | canon | El cañón es del siglo XVIII. | Le canon est du XVIIIe siècle.
misil | missile | Lanzaron un misil. | Ils ont lancé un missile.
bombardeo | bombardement | El bombardeo destruyó la escuela. | Le bombardement a détruit l'école.
invasión | invasion | Fue una invasión rápida. | Ce fut une invasion rapide.
conquista | conquête | Estudio la conquista de América. | J'étudie la conquête de l'Amérique.
conquistar | conquérir | Quería conquistar el mundo. | Il voulait conquérir le monde.
derrotar | vaincre | Consiguieron derrotar al enemigo. | Ils ont réussi à vaincre l'ennemi.
rebelión | rébellion | La rebelión empezó en el norte. | La rébellion a commencé dans le nord.
revolución | révolution | Fue una revolución pacífica. | Ce fut une révolution pacifique.
pacífico | pacifique | Es un pueblo pacífico. | C'est un peuple pacifique.
conflicto | conflit | El conflicto dura diez años. | Le conflit dure depuis dix ans.
cuartel | caserne | Vive cerca del cuartel. | Il vit près de la caserne.` },
{ titre: "Sciences et monde", icone: "techno", mots: `tecnología | technologie | La tecnología avanza rápido. | La technologie avance vite.
electricidad | électricité | No hay electricidad en la isla. | Il n'y a pas d'électricité sur l'île.
eléctrico | électrique | Tengo un patinete eléctrico. | J'ai une trottinette électrique.
petróleo | pétrole | El petróleo contamina. | Le pétrole pollue.
gas | gaz | Huele a gas. | Ça sent le gaz.
nuclear | nucléaire | Hay una central nuclear cerca. | Il y a une centrale nucléaire près d'ici.
combustible | carburant | El avión lleva poco combustible. | L'avion a peu de carburant.
mecanismo | mécanisme | El mecanismo está roto. | Le mécanisme est cassé.
generador | générateur | El hospital tiene un generador. | L'hôpital a un générateur.
robot | robot | El robot limpia la piscina. | Le robot nettoie la piscine.
láser | laser | Me operaron con láser. | On m'a opéré au laser.
evolucionar | évoluer | La especie va a evolucionar. | L'espèce va évoluer.
dimensión | dimension | Es un problema de otra dimensión. | C'est un problème d'une autre dimension.
volumen | volume | Baja el volumen, por favor. | Baisse le volume, s'il te plaît.
lanzamiento | lancement | El lanzamiento es mañana. | Le lancement est demain.
radiación | radiation | La radiación es peligrosa. | La radiation est dangereuse.
carbono | carbone | Reduce tu huella de carbono. | Réduis ton empreinte carbone.
ingeniería | ingénierie | Estudia ingeniería. | Il étudie l'ingénierie.
frecuencia | fréquence | ¿Con qué frecuencia vienes? | À quelle fréquence viens-tu ?
energía solar | énergie solaire | La casa usa energía solar. | La maison utilise l'énergie solaire.` },
{ titre: "La vie en ligne", icone: "techno", mots: `plataforma | plateforme | Es una plataforma de vídeos. | C'est une plateforme de vidéos.
perfil | profil | Mira su perfil. | Regarde son profil.
acceso | accès | No tengo acceso a la cuenta. | Je n'ai pas accès au compte.
acceder | accéder | No puedo acceder a mi correo. | Je ne peux pas accéder à ma messagerie.
configuración | configuration, réglages | Abre la configuración. | Ouvre les réglages.
configurar | configurer | Tengo que configurar el móvil. | Je dois configurer le portable.
instalar | installer | Hay que instalar la aplicación. | Il faut installer l'application.
instalación | installation | La instalación es gratuita. | L'installation est gratuite.
descargable | téléchargeable | Es un documento descargable. | C'est un document téléchargeable.
publicar | publier | Voy a publicar la foto. | Je vais publier la photo.
bandeja de entrada | boîte de réception | Mi bandeja de entrada está llena. | Ma boîte de réception est pleine.
programación | programmation | Estudio programación. | J'étudie la programmation.
programar | programmer | Aprendo a programar. | J'apprends à programmer.
informática | informatique | Trabaja en informática. | Il travaille dans l'informatique.
digital | numérique | Prefiero el libro digital. | Je préfère le livre numérique.
virtual | virtuel | Fue una reunión virtual. | Ce fut une réunion virtuelle.
memoria externa | disque externe | Guárdalo en una memoria externa. | Garde-le sur un disque externe.
influencia | influence | Tiene mucha influencia. | Il a beaucoup d'influence.
conectado | connecté | Estás siempre conectado. | Tu es toujours connecté.
archivo adjunto | pièce jointe | Abre el archivo adjunto. | Ouvre la pièce jointe.` },
{ titre: "Relations", icone: "coeur", mots: `amistoso | amical | Fue un partido amistoso. | Ce fut un match amical.
convivencia | vie en commun | La convivencia no es fácil. | La vie en commun n'est pas facile.
convivir | vivre ensemble | Es difícil convivir con él. | C'est difficile de vivre avec lui.
ruptura | rupture | La ruptura fue triste. | La rupture a été triste.
fidelidad | fidélité | La fidelidad es importante. | La fidélité est importante.
infiel | infidèle | Su marido fue infiel. | Son mari a été infidèle.
cariñosamente | affectueusement | Me saludó cariñosamente. | Il m'a salué affectueusement.
apoyar | soutenir | Mi familia me va a apoyar. | Ma famille va me soutenir.
consolar | consoler | Intenté consolar a mi hermana. | J'ai essayé de consoler ma sœur.
reconciliación | réconciliation | Hubo una reconciliación. | Il y a eu une réconciliation.
adoptar | adopter | Quieren adoptar un niño. | Ils veulent adopter un enfant.
adopción | adoption | La adopción duró dos años. | L'adoption a duré deux ans.
criar | élever (enfants, animaux) | Es difícil criar a tres hijos. | C'est difficile d'élever trois enfants.
descendiente | descendant | Es descendiente de italianos. | C'est un descendant d'Italiens.
hospitalidad | hospitalité | Gracias por su hospitalidad. | Merci pour votre hospitalité.
amabilidad | gentillesse | Agradezco su amabilidad. | J'apprécie votre gentillesse.
cortesía | courtoisie | Es una norma de cortesía. | C'est une règle de courtoisie.
respetuoso | respectueux | Es muy respetuoso con todos. | Il est très respectueux envers tous.
confidencial | confidentiel | Es un documento confidencial. | C'est un document confidentiel.
engaño | tromperie | Fue un engaño. | Ce fut une tromperie.` },
{ titre: "Le mouvement", icone: "sport", mots: `atravesar | traverser | Hay que atravesar el bosque. | Il faut traverser la forêt.
escalar | escalader | Quiere escalar la montaña. | Il veut escalader la montagne.
girarse | se retourner | Al girarse, lo vio. | En se retournant, elle l'a vu.
marcharse | s'en aller | Quiere marcharse ya. | Il veut s'en aller maintenant.
alejarse | s'éloigner | El barco empezó a alejarse. | Le bateau a commencé à s'éloigner.
acercarse | s'approcher | No conviene acercarse al borde. | Il vaut mieux ne pas s'approcher du bord.
retroceder | reculer | Hay que retroceder un paso. | Il faut reculer d'un pas.
hundirse | couler, s'enfoncer | El barco va a hundirse. | Le bateau va couler.
flotar | flotter | Es fácil flotar en el mar. | C'est facile de flotter dans la mer.
bucear | plonger, faire de la plongée | Aprendí a bucear en Cuba. | J'ai appris à plonger à Cuba.
patinar | patiner, glisser | Vamos a patinar sobre hielo. | On va patiner sur la glace.
remar | ramer | Me cansé de remar. | Je me suis lassé de ramer.
galope | galop | El caballo salió al galope. | Le cheval est parti au galop.
paso atrás | pas en arrière | Da un paso atrás. | Fais un pas en arrière.
salto | saut | Fue un salto enorme. | Ce fut un saut énorme.
vuelta | tour, retour | Vamos a dar una vuelta. | On va faire un tour.
caída | chute | La caída no fue grave. | La chute n'a pas été grave.
persecución | poursuite | Hubo una persecución de coches. | Il y a eu une course-poursuite.
velozmente | à toute vitesse | Pasó velozmente. | Il est passé à toute vitesse.
movimiento | mouvement | Haz un movimiento lento. | Fais un mouvement lent.` },
{ titre: "Matières et outils", icone: "maison", mots: `bronce | bronze | Ganó la medalla de bronce. | Il a gagné la médaille de bronze.
tejido | tissu | Es un tejido muy suave. | C'est un tissu très doux.
soga | corde | Ataron el barco con una soga. | Ils ont attaché le bateau avec une corde.
gancho | crochet | Cuelga la bolsa del gancho. | Accroche le sac au crochet.
palanca | levier | Empuja la palanca. | Pousse le levier.
rampa | rampe | Hay una rampa para sillas de ruedas. | Il y a une rampe pour fauteuils roulants.
barril | tonneau, baril | El vino está en el barril. | Le vin est dans le tonneau.
contenedor | conteneur, benne | Tíralo en el contenedor verde. | Jette-le dans la benne verte.
cápsula | capsule | La cápsula volvió a la Tierra. | La capsule est revenue sur Terre.
tablero | tableau, plateau de jeu | El tablero es de madera. | Le plateau est en bois.
borde | bord | No te sientes en el borde. | Ne t'assieds pas sur le bord.
bloque | bloc | Es un bloque de hielo. | C'est un bloc de glace.
placa | plaque | Hay una placa en la fachada. | Il y a une plaque sur la façade.
fachada | façade | Van a pintar la fachada. | On va peindre la façade.
estructura | structure | La estructura es de metal. | La structure est en métal.
metal | métal | El metal está caliente. | Le métal est chaud.
metálico | métallique | Oí un ruido metálico. | J'ai entendu un bruit métallique.
sólido | solide | Es un puente sólido. | C'est un pont solide.
transparente | transparent | El agua es transparente. | L'eau est transparente.
artificial | artificiel | Es una luz artificial. | C'est une lumière artificielle.` },
{ titre: "Santé, un peu plus loin", icone: "sante", mots: `diagnóstico | diagnostic | Esperamos el diagnóstico. | On attend le diagnostic.
síntoma | symptôme | La tos es un síntoma. | La toux est un symptôme.
epidemia | épidémie | Fue una epidemia mundial. | Ce fut une épidémie mondiale.
hemorragia | hémorragie | Pararon la hemorragia. | On a arrêté l'hémorragie.
trauma | traumatisme | Fue un trauma para él. | Ce fut un traumatisme pour lui.
depresión | dépression | Superó una depresión. | Il a surmonté une dépression.
deprimido | déprimé | Está deprimido desde enero. | Il est déprimé depuis janvier.
adicción | addiction | El móvil puede ser una adicción. | Le portable peut être une addiction.
adicto | accro, toxicomane | Soy adicto al café. | Je suis accro au café.
fumador | fumeur | Mi padre era fumador. | Mon père était fumeur.
vitamina | vitamine | La naranja tiene vitamina C. | L'orange contient de la vitamine C.
medicación | traitement, médicaments | Olvidó la medicación. | Il a oublié ses médicaments.
enfermería | infirmerie | Estudia enfermería. | Il étudie pour être infirmier.
terapeuta | thérapeute | Mi terapeuta me ayuda. | Mon thérapeute m'aide.
masaje | massage | Necesito un masaje. | J'ai besoin d'un massage.
curación | guérison | La curación fue lenta. | La guérison a été lente.
recuperación | rétablissement, récupération | Te deseo una pronta recuperación. | Je te souhaite un prompt rétablissement.
muela | molaire | Me duele una muela. | J'ai mal à une dent.
úlcera | ulcère | Tiene una úlcera de estómago. | Il a un ulcère à l'estomac.
vientre | ventre | Le duele el vientre. | Il a mal au ventre.` },
{ titre: "Culture", icone: "film", mots: `cultural | culturel | Es un centro cultural. | C'est un centre culturel.
cultura | culture | Me interesa la cultura maya. | La culture maya m'intéresse.
trilogía | trilogie | Leí toda la trilogía. | J'ai lu toute la trilogie.
saga | saga | Es la mejor saga. | C'est la meilleure saga.
cómic | bande dessinée | Leo un cómic. | Je lis une BD.
lector | lecteur | Es un gran lector. | C'est un grand lecteur.
publicación | publication | La publicación es mensual. | La publication est mensuelle.
edición | édition | Es la primera edición. | C'est la première édition.
editor | éditeur | El editor pidió cambios. | L'éditeur a demandé des changements.
autor | auteur | No conozco al autor. | Je ne connais pas l'auteur.
escultor | sculpteur | El escultor trabaja la piedra. | Le sculpteur travaille la pierre.
arquitectura | architecture | Me gusta la arquitectura árabe. | J'aime l'architecture arabe.
monumento | monument | Es el monumento más visitado. | C'est le monument le plus visité.
exhibición | exhibition, démonstration | Fue una exhibición de baile. | Ce fut une démonstration de danse.
himno | hymne | Cantaron el himno. | Ils ont chanté l'hymne.
tango | tango | Aprende a bailar tango. | Il apprend à danser le tango.
rock | rock | Escucha rock español. | Il écoute du rock espagnol.
ritmo | rythme | Me gusta el ritmo. | J'aime le rythme.
musical | musical, comédie musicale | Vimos un musical en Madrid. | On a vu une comédie musicale à Madrid.
instrumento | instrument | ¿Tocas algún instrumento? | Tu joues d'un instrument ?` },
{ titre: "Manger dehors, manger bien", icone: "repas", mots: `nutrición | nutrition | Estudia nutrición. | Il étudie la nutrition.
vegetariano | végétarien | Soy vegetariano desde joven. | Je suis végétarien depuis ma jeunesse.
vegano | végétalien, vegan | ¿Hay algún plato vegano? | Il y a un plat vegan ?
calorías | calories | Tiene muchas calorías. | Il y a beaucoup de calories.
calabacín | courgette | Hago crema de calabacín. | Je fais un velouté de courgettes.
berenjena | aubergine | La berenjena está rellena. | L'aubergine est farcie.
coliflor | chou-fleur | No me gusta la coliflor. | Je n'aime pas le chou-fleur.
alcachofa | artichaut | Una alcachofa a la plancha. | Un artichaut à la plancha.
perejil | persil | Pon un poco de perejil. | Mets un peu de persil.
canela | cannelle | El arroz con leche lleva canela. | Le riz au lait contient de la cannelle.
azafrán | safran | La paella lleva azafrán. | La paella contient du safran.
mejillón | moule | Un mejillón al vapor. | Une moule à la vapeur.
calamar | calmar | El calamar está tierno. | Le calmar est tendre.
bacalao | morue | Mi abuela hace bacalao. | Ma grand-mère fait de la morue.
sardina | sardine | Asamos cada sardina en la playa. | On grille chaque sardine sur la plage.
lomo | échine, longe | Un bocadillo de lomo. | Un sandwich au lomo.
chuleta | côtelette | Una chuleta con patatas. | Une côtelette avec des pommes de terre.
pechuga | blanc (de volaille) | Pechuga de pollo a la plancha. | Blanc de poulet grillé.
panceta | poitrine de porc | La panceta es muy grasa. | La poitrine de porc est très grasse.
turrón | touron, nougat | En Navidad comemos turrón. | À Noël, on mange du touron.` },
{ titre: "Mots à tout dire", icone: "etoile", mots: `circunstancia | circonstance | Depende de la circunstancia. | Ça dépend de la circonstance.
función | fonction | ¿Cuál es su función? | Quelle est sa fonction ?
proceso | processus | Es un proceso lento. | C'est un processus lent.
desafortunado | malheureux, malencontreux | Fue un comentario desafortunado. | Ce fut une remarque malencontreuse.
impacto | impact | Tuvo un gran impacto. | Ça a eu un grand impact.
efecto | effet | El efecto dura una hora. | L'effet dure une heure.
detalladamente | en détail | Lo explicó detalladamente. | Il l'a expliqué en détail.
conjunto | ensemble | Es un conjunto de ideas. | C'est un ensemble d'idées.
categoría | catégorie | Es de otra categoría. | C'est d'une autre catégorie.
clase media | classe moyenne | Es un barrio de clase media. | C'est un quartier de classe moyenne.
escala | échelle, escale | El vuelo hace escala en Lisboa. | Le vol fait escale à Lisbonne.
límite de edad | limite d'âge | No hay límite de edad. | Il n'y a pas de limite d'âge.
fase | phase | Es la última fase. | C'est la dernière phase.
etapa | étape | Es una nueva etapa. | C'est une nouvelle étape.
intento | tentative | Fue un buen intento. | C'était un bon essai.
lista de espera | liste d'attente | Estoy en lista de espera. | Je suis sur liste d'attente.
variedad | variété | Hay una gran variedad. | Il y a une grande variété.
existencia | existence | Dudo de su existencia. | Je doute de son existence.
existir | exister | Eso no puede existir. | Ça ne peut pas exister.
ausente | absent | Hoy está ausente. | Il est absent aujourd'hui.` },
{ titre: "Qualités et défauts", icone: "gens", mots: `honestidad | honnêteté | Aprecio tu honestidad. | J'apprécie ton honnêteté.
coraje | courage, rage | Tuvo coraje para decirlo. | Il a eu le courage de le dire.
generosidad | générosité | Es conocido por su generosidad. | Il est connu pour sa générosité.
modesto | modeste | Es un hombre modesto. | C'est un homme modeste.
arrogante | arrogant | Parece arrogante, pero es tímido. | Il a l'air arrogant, mais il est timide.
cruel | cruel | Fue una broma cruel. | Ce fut une blague cruelle.
crueldad | cruauté | No entiendo tanta crueldad. | Je ne comprends pas tant de cruauté.
maldad | méchanceté | Lo hizo sin maldad. | Il l'a fait sans méchanceté.
hipócrita | hypocrite | No seas hipócrita. | Ne sois pas hypocrite.
hostil | hostile | El público era hostil. | Le public était hostile.
noble | noble | Fue un gesto noble. | Ce fut un geste noble.
decente | décent, honnête | Es una persona decente. | C'est une personne honnête.
estable | stable | Quiero una vida estable. | Je veux une vie stable.
creativo | créatif | Es un niño muy creativo. | C'est un enfant très créatif.
creatividad | créativité | La creatividad se aprende. | La créativité s'apprend.
apasionado | passionné | Es un lector apasionado. | C'est un lecteur passionné.
fascinante | fascinant | Es un tema fascinante. | C'est un sujet fascinant.
espantoso | épouvantable | Hacía un frío espantoso. | Il faisait un froid épouvantable.
extraordinario | extraordinaire | Es un hombre extraordinario. | C'est un homme extraordinaire.
ridículo | ridicule | Ese sombrero es ridículo. | Ce chapeau est ridicule.` },
{ titre: "Voyages et aventures", icone: "monde", mots: `aventurero | aventurier | Mi abuelo era un aventurero. | Mon grand-père était un aventurier.
explorar | explorer | Queremos explorar la cueva. | On veut explorer la grotte.
explorador | explorateur | El explorador se perdió. | L'explorateur s'est perdu.
campamento | campement, camp | El campamento está junto al río. | Le camp est près de la rivière.
naufragio | naufrage | Sobrevivió a un naufragio. | Il a survécu à un naufrage.
tribu | tribu | La tribu vive en la selva. | La tribu vit dans la jungle.
colonia | colonie, eau de Cologne | La isla era una colonia. | L'île était une colonie.
nómada | nomade | Llevan una vida nómada. | Ils mènent une vie nomade.
altitud | altitude | Volamos a gran altitud. | On vole à haute altitude.
altura | hauteur | Me da miedo la altura. | J'ai peur du vide.
distancia | distance | ¿Qué distancia hay? | Quelle est la distance ?
longitud | longueur | Mide dos metros de longitud. | Ça mesure deux mètres de long.
profundidad | profondeur | Bajaron a gran profundidad. | Ils sont descendus à grande profondeur.
zona | zone | Es una zona tranquila. | C'est une zone calme.
región | région | Es una región de vinos. | C'est une région de vins.
distrito | arrondissement, district | Vivo en el distrito dos. | J'habite dans le deuxième arrondissement.
internacional | international | Es un aeropuerto internacional. | C'est un aéroport international.
nacional | national | Es un parque nacional. | C'est un parc national.
local | local | Pruebe el vino local. | Goûtez le vin local.
rumbo | cap, direction | El barco cambió de rumbo. | Le bateau a changé de cap.` },
{ titre: "Naître, vivre, vieillir", icone: "temps", mots: `crianza | éducation (des enfants) | La crianza es cosa de dos. | Élever les enfants, c'est l'affaire de deux personnes.
adolescencia | adolescence | Fue una adolescencia difícil. | Ce fut une adolescence difficile.
madurez | maturité | Muestra mucha madurez. | Il montre beaucoup de maturité.
envejecer | vieillir | Me da igual envejecer. | Ça m'est égal de vieillir.
rejuvenecer | rajeunir | El viaje la hizo rejuvenecer. | Le voyage l'a fait rajeunir.
viudo | veuf | Es viudo desde hace un año. | Il est veuf depuis un an.
viuda | veuve | La viuda vendió la casa. | La veuve a vendu la maison.
difunto | défunt | Era el reloj de su difunto padre. | C'était la montre de son défunt père.
entierro | enterrement | Fuimos al entierro. | On est allés à l'enterrement.
funeral | funérailles | El funeral es el martes. | Les funérailles ont lieu mardi.
suicidio | suicide | Hablan de prevención del suicidio. | Ils parlent de prévention du suicide.
mortal | mortel | Fue un accidente mortal. | Ce fut un accident mortel.
bautizo | baptême | Mañana es el bautizo. | Demain, c'est le baptême.
comunión | communion | Mi prima hace la comunión. | Ma cousine fait sa communion.
luna de miel | lune de miel | Van de luna de miel a Bali. | Ils vont en lune de miel à Bali.
prometido | fiancé, promis | Te presento a mi prometido. | Je te présente mon fiancé.
mayoría de edad | majorité (18 ans) | Llegó a la mayoría de edad. | Il a atteint la majorité.
menor de edad | mineur | Es menor de edad. | Il est mineur.
infantil | enfantin, pour enfants | Es un libro infantil. | C'est un livre pour enfants.
juvenil | juvénile, pour ados | Lee novela juvenil. | Il lit des romans pour ados.` },
{ titre: "Bien fait, mal fait", icone: "eclair", mots: `hermoso | beau, superbe | Es un lugar hermoso. | C'est un endroit superbe.
brillante | brillant | Tuvo una idea brillante. | Il a eu une idée brillante.
fabuloso | fabuleux | El hotel era fabuloso. | L'hôtel était fabuleux.
espléndido | splendide | Hace un día espléndido. | Il fait une journée splendide.
magnífico | magnifique | El concierto fue magnífico. | Le concert a été magnifique.
auténtico | authentique | Es un plato auténtico. | C'est un plat authentique.
miserable | misérable | Me sentí miserable. | Je me suis senti misérable.
razonable | raisonnable | El precio es razonable. | Le prix est raisonnable.
habitual | habituel | Es su mesa habitual. | C'est sa table habituelle.
usual | habituel, courant | Es un error muy usual. | C'est une erreur très courante.
anormal | anormal | Hace un calor anormal. | Il fait une chaleur anormale.
doloroso | douloureux | Es un recuerdo doloroso. | C'est un souvenir douloureux.
delicado | délicat | Es un tema delicado. | C'est un sujet délicat.
violento | violent | La película tiene un final violento. | Le film a une fin violente.
brutal | brutal, énorme | El golpe fue brutal. | Le choc a été brutal.
trágico | tragique | Tiene un final trágico. | Ça finit de façon tragique.
dramático | dramatique | No seas tan dramático. | Ne sois pas si dramatique.
irónico | ironique | Lo dijo en tono irónico. | Il l'a dit d'un ton ironique.
positivo | positif | Hay que ser positivo. | Il faut être positif.
distinto | différent | Cada caso es distinto. | Chaque cas est différent.` },
{ titre: "Des noms en -ción", icone: "ecole", mots: `protección | protection | Lleva casco como protección. | Il porte un casque pour se protéger.
intención | intention | No era mi intención. | Ce n'était pas mon intention.
posición | position | Cambia de posición. | Change de position.
creación | création | Es su última creación. | C'est sa dernière création.
preparación | préparation | La preparación es rápida. | La préparation est rapide.
selección | sélection | Ganó la selección española. | L'équipe d'Espagne a gagné.
suspensión | suspension | Anunciaron la suspensión del partido. | On a annoncé la suspension du match.
corrección | correction | Hice la corrección del examen. | J'ai fait la correction de l'examen.
inspección | inspection | Hoy hay inspección. | Aujourd'hui, il y a une inspection.
autorización | autorisation | Necesito una autorización. | J'ai besoin d'une autorisation.
petición | demande, pétition | Aceptaron mi petición. | Ils ont accepté ma demande.
recomendación | recommandation | Gracias por la recomendación. | Merci pour la recommandation.
federación | fédération | La federación multó al club. | La fédération a mis une amende au club.
fundación | fondation | Trabaja en una fundación. | Il travaille dans une fondation.
definición | définition | Busca la definición. | Cherche la définition.
orientación | orientation | No tengo sentido de la orientación. | Je n'ai pas le sens de l'orientation.
iluminación | éclairage | La iluminación es suave. | L'éclairage est doux.
civilización | civilisation | Es una civilización antigua. | C'est une civilisation ancienne.
imitación | imitation | No es cuero, es imitación. | Ce n'est pas du cuir, c'est une imitation.
revelación | révélation | Fue una revelación para mí. | Ce fut une révélation pour moi.` },
{ titre: "Des noms en -dad et -eza", icone: "ecole", mots: `humanidad | humanité | Es un problema de la humanidad. | C'est un problème de l'humanité.
actividad | activité | Es una actividad para niños. | C'est une activité pour enfants.
dignidad | dignité | Perdió con dignidad. | Il a perdu avec dignité.
debilidad | faiblesse | El queso es mi debilidad. | Le fromage, c'est mon point faible.
normalidad | normalité | Todo volvió a la normalidad. | Tout est revenu à la normale.
intimidad | intimité | Respeta su intimidad. | Respecte son intimité.
sensibilidad | sensibilité | Tiene mucha sensibilidad. | Il a beaucoup de sensibilité.
belleza | beauté | Me gusta la belleza del campo. | J'aime la beauté de la campagne.
claridad | clarté | Habla con claridad. | Parle clairement.
perfección | perfection | Buscas la perfección. | Tu cherches la perfection.
privilegio | privilège | Es un privilegio estar aquí. | C'est un privilège d'être ici.
sufrimiento | souffrance | Fueron años de sufrimiento. | Ce furent des années de souffrance.
comportamiento | comportement | No entiendo su comportamiento. | Je ne comprends pas son comportement.
miseria | misère | Vivían en la miseria. | Ils vivaient dans la misère.
gloria | gloire | Busca la gloria. | Il cherche la gloire.
furia | fureur | Gritó con furia. | Il cria avec fureur.
dulzura | douceur | Le habló con dulzura. | Elle lui parla avec douceur.
disciplina | discipline | Falta disciplina en clase. | Il manque de discipline en classe.
estupidez | bêtise | Fue una estupidez. | C'était une bêtise.
diseño | design, conception | Me gusta el diseño de la silla. | J'aime le design de la chaise.` },
{ titre: "Des verbes qui servent partout", icone: "action", mots: `resultar | s'avérer, se révéler | Puede resultar difícil. | Ça peut se révéler difficile.
asistir | assister | Voy a asistir a la reunión. | Je vais assister à la réunion.
establecer | établir | Hay que establecer unas normas. | Il faut établir des règles.
iniciar | commencer | Vamos a iniciar el viaje. | Nous allons commencer le voyage.
dirigir | diriger | No es fácil dirigir un hotel. | Ce n'est pas facile de diriger un hôtel.
representar | représenter | Va a representar a su país. | Elle va représenter son pays.
examinar | examiner | El médico la va a examinar. | Le médecin va l'examiner.
acompañar | accompagner | ¿Te puedo acompañar? | Je peux t'accompagner ?
alejar | éloigner | Quiero alejar al perro. | Je veux éloigner le chien.
anotar | noter | Voy a anotar tu número. | Je vais noter ton numéro.
escoger | choisir | Puedes escoger el color. | Tu peux choisir la couleur.
atraer | attirer | La luz puede atraer mosquitos. | La lumière peut attirer les moustiques.
resistir | résister | No pude resistir. | Je n'ai pas pu résister.
morder | mordre | El perro te puede morder. | Le chien peut te mordre.
proceder | procéder | ¿Cómo debemos proceder? | Comment devons-nous procéder ?
operar | opérer | Lo van a operar mañana. | On va l'opérer demain.
planear | projeter, prévoir | Hay que planear las vacaciones. | Il faut prévoir les vacances.
sacrificar | sacrifier | No quiero sacrificar mi tiempo. | Je ne veux pas sacrifier mon temps.
derribar | abattre, démolir | Van a derribar el edificio. | Ils vont démolir l'immeuble.
apuñalar | poignarder | Lo quisieron apuñalar. | On a voulu le poignarder.` },
{ titre: "Un peu de tout", icone: "etoile", mots: `creído | prétentieux | Es un poco creído. | Il est un peu prétentieux.
fiarse | faire confiance | No sabe de quién fiarse. | Il ne sait pas à qui faire confiance.
valer la pena | valoir la peine | Puede valer la pena. | Ça peut valoir la peine.
extinción | extinction | Es una especie en peligro de extinción. | C'est une espèce en voie d'extinction.
energía | énergie | La energía es cara. | L'énergie coûte cher.
aun así | malgré tout | Llovía; aun así, salimos. | Il pleuvait ; malgré tout, on est sortis.
taquillera | guichetière | La taquillera vende las entradas. | La guichetière vend les billets.
humareda | nuage de fumée | Se veía una humareda. | On voyait un nuage de fumée.
salida de emergencia | sortie de secours | ¿Dónde está la salida de emergencia? | Où est la sortie de secours ?
engranaje | engrenage | El engranaje está gastado. | L'engrenage est usé.
donar | donner, faire un don | Quiero donar sangre. | Je veux donner mon sang.
ayuda mutua | entraide | Vivimos de la ayuda mutua. | On vit de l'entraide.
sociedad civil | société civile | La sociedad civil protesta. | La société civile proteste.
imaginario | imaginaire | Tiene un amigo imaginario. | Il a un ami imaginaire.
intelectual | intellectuel | Es un trabajo intelectual. | C'est un travail intellectuel.
intuición | intuition | Confía en tu intuición. | Fais confiance à ton intuition.
récord | record | Batió el récord del mundo. | Il a battu le record du monde.
ranking | classement | Está primero en el ranking. | Il est premier au classement.
ventajoso | avantageux | Es un acuerdo ventajoso. | C'est un accord avantageux.
intercambiar | échanger | Vamos a intercambiar los números. | On va échanger nos numéros.` },
{ titre: "Un peu de tout (2)", icone: "etoile", mots: `inversión | investissement | Es una buena inversión. | C'est un bon investissement.
reconstruir | reconstruire | Van a reconstruir el puente. | Ils vont reconstruire le pont.
demora | retard, délai | Perdonen la demora. | Excusez le retard.
iniciativa | initiative | Tiene mucha iniciativa. | Il a beaucoup d'initiative.
asesor | conseiller | Es asesor del ministro. | Il est conseiller du ministre.
consejero | conseiller | El consejero no está de acuerdo. | Le conseiller n'est pas d'accord.
estafador | escroc | El estafador parecía simpático. | L'escroc avait l'air sympathique.
contrabando | contrebande | Vendían tabaco de contrabando. | Ils vendaient du tabac de contrebande.
testificar | témoigner | No quiere testificar. | Il ne veut pas témoigner.
autoridad | autorité | Respeta la autoridad. | Respecte l'autorité.
independencia | indépendance | Celebran la independencia. | Ils fêtent l'indépendance.
independiente | indépendant | Quiero ser independiente. | Je veux être indépendant.
provincia | province | Vive en la provincia de Cádiz. | Il vit dans la province de Cadix.
munición | munitions | Se quedaron sin munición. | Ils se sont retrouvés sans munitions.
fusil | fusil | El soldado limpia el fusil. | Le soldat nettoie le fusil.
veterano | vétéran | Es un veterano de guerra. | C'est un vétéran de guerre.
submarino | sous-marin | El submarino bajó cien metros. | Le sous-marin est descendu à cent mètres.
fortaleza | forteresse, force | Visitamos la fortaleza. | On a visité la forteresse.
fósil | fossile | Encontró un fósil en la playa. | Il a trouvé un fossile sur la plage.
dinosaurio | dinosaure | El niño sabe todo de cada dinosaurio. | L'enfant sait tout de chaque dinosaure.` },
{ titre: "Un peu de tout (3)", icone: "etoile", mots: `filtro | filtre | La foto lleva un filtro. | La photo a un filtre.
transmisión | transmission, diffusion | La transmisión es en directo. | La diffusion est en direct.
decepcionar | décevoir | No quiero decepcionar a mis padres. | Je ne veux pas décevoir mes parents.
romance | romance, idylle | Tuvieron un romance de verano. | Ils ont eu une idylle d'été.
seducir | séduire | Quería seducir a todos. | Il voulait séduire tout le monde.
movilidad | mobilité | Perdió la movilidad del brazo. | Il a perdu la mobilité du bras.
inmóvil | immobile | El gato seguía inmóvil. | Le chat restait immobile.
patada | coup de pied | Dio una patada a la puerta. | Il a donné un coup de pied dans la porte.
puñetazo | coup de poing | Le dio un puñetazo. | Il lui a donné un coup de poing.
empujón | bousculade, poussée | Me dio un empujón. | Il m'a bousculé.
aplastado | écrasé | El sombrero quedó aplastado. | Le chapeau a fini écrasé.
bisagra | charnière | La bisagra hace ruido. | La charnière fait du bruit.
martillazo | coup de marteau | Se dio un martillazo en el dedo. | Il s'est donné un coup de marteau sur le doigt.
lija | papier de verre | Pasa la lija por la madera. | Passe le papier de verre sur le bois.
vena | veine | No encuentran la vena. | On ne trouve pas la veine.
arteria | artère | La arteria está bloqueada. | L'artère est bouchée.
discapacidad | handicap | Tiene una discapacidad. | Il a un handicap.
análisis de sangre | prise de sang | Me hice un análisis de sangre. | J'ai fait une prise de sang.
clásico | classique | Es un clásico del cine. | C'est un classique du cinéma.
ficción | fiction | Es una obra de ficción. | C'est une œuvre de fiction.` },
{ titre: "Un peu de tout (4)", icone: "etoile", mots: `mito | mythe | Es solo un mito. | Ce n'est qu'un mythe.
almíbar | sirop (sucre) | Melocotón en almíbar. | Pêches au sirop.
aperitivo | apéritif | Tomamos el aperitivo a la una. | On prend l'apéritif à une heure.
ración | portion, assiette à partager | Una ración de calamares. | Une assiette de calamars.
degustación | dégustation | Es un menú de degustación. | C'est un menu dégustation.
sobras | restes | Cenamos las sobras. | On a mangé les restes.
caducado | périmé | El yogur está caducado. | Le yaourt est périmé.
congelado | surgelé, gelé | Compro pescado congelado. | J'achète du poisson surgelé.
presente | présent | Vive en el presente. | Vis dans le présent.
actual | actuel | Es el modelo actual. | C'est le modèle actuel.
reciente | récent | Es una foto reciente. | C'est une photo récente.
eternidad | éternité | Esperé una eternidad. | J'ai attendu une éternité.
infinito | infini | El universo es infinito. | L'univers est infini.
enormemente | énormément | Me ayudó enormemente. | Il m'a énormément aidé.
patético | pathétique, lamentable | Fue un final patético. | Ce fut une fin lamentable.
asqueroso | dégoûtant | El baño estaba asqueroso. | Les toilettes étaient dégoûtantes.
glorioso | glorieux | Fue un día glorioso. | Ce fut un jour glorieux.
intenso | intense | Fue un año intenso. | Ce fut une année intense.
peculiar | particulier, singulier | Tiene un humor peculiar. | Il a un humour particulier.
cabezón | têtu, grosse tête | No seas cabezón. | Ne sois pas têtu.` },
];
