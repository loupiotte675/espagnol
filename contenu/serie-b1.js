// Série « Radio Faro », saison 1 (B1). Format décrit dans outils/suite.mjs.
//   scenes : { lieu: "espagnol | français", lignes: une réplique par ligne « voix | espagnol | français » }.
(window.SERIE ||= {}).B1 = [
{ titre: "La primera noche", fr: "La première nuit", allure: 1.05, voix: "D=diego, M=marta, J=javier, E=elena, A=ana, F=farero",
  resume: "Diego commence comme assistant dans une petite radio de nuit, installée dans un phare. Tout va bien jusqu'à l'appel de 2 h 40.",
  scenes: [
{ lieu: "Un faro, junto al mar. Las doce menos diez de la noche. | Un phare, au bord de la mer. Minuit moins dix.", lignes: `
D | ¿Hola? ¿Es aquí Radio Faro? | Bonsoir ? C'est bien ici, Radio Faro ?
J | Depende. ¿Traes pizza? | Ça dépend. Tu apportes une pizza ?
D | No. Soy Diego, el nuevo ayudante. Empiezo hoy. | Non. Je suis Diego, le nouvel assistant. Je commence aujourd'hui.
J | Qué pena. Yo soy Javier, el técnico. No toques los botones rojos. | Dommage. Moi, c'est Javier, le technicien. Ne touche pas aux boutons rouges.
D | ¿Y los verdes? | Et les verts ?
J | Los verdes tampoco. | Les verts non plus.
M | ¡Javier, deja al chico en paz! Hola, Diego. Soy Marta. Presento el programa. ¿Sabes hacer café? | Javier, laisse ce garçon tranquille ! Bonsoir, Diego. Je suis Marta. Je présente l'émission. Tu sais faire du café ?
D | Sí, claro. | Oui, bien sûr.
M | Entonces ya eres el más importante del equipo. | Alors tu es déjà le plus important de l'équipe.` },
{ lieu: "En el estudio. Las doce en punto. | Au studio. Minuit pile.", lignes: `
M | Buenas noches, bienvenidos a La noche abierta. Si no puedes dormir, llámanos. | Bonsoir, bienvenue dans La nuit ouverte. Si tu ne peux pas dormir, appelle-nous.
A | Hola, Marta. Me llamo Ana y conduzco un taxi. Esta noche he encontrado un gato en el asiento de atrás. | Bonsoir, Marta. Je m'appelle Ana et je conduis un taxi. Cette nuit, j'ai trouvé un chat sur le siège arrière.
M | ¿Y qué has hecho? | Et qu'est-ce que tu as fait ?
A | Nada. Le he preguntado adónde iba. | Rien. Je lui ai demandé où il allait.
M | ¿Y te ha contestado? | Et il t'a répondu ?
A | Ha bajado en el mercado de pescado. Sin pagar. | Il est descendu au marché aux poissons. Sans payer.` },
{ lieu: "Las tres menos veinte. Suena el teléfono. | Trois heures moins vingt. Le téléphone sonne.", lignes: `
D | Radio Faro, buenas noches. ¿Quién llama? | Radio Faro, bonsoir. Qui est à l'appareil ?
F | Dígale a Marta que se va a ir la luz. A las tres y diez. | Dites à Marta que l'électricité va couper. À trois heures dix.
D | ¿Perdón? ¿Cómo se llama usted? | Pardon ? Comment vous appelez-vous ?
F | Me llaman el Farero. Buenas noches. | On m'appelle le Gardien du phare. Bonsoir.
D | Ha colgado. Era un hombre mayor. Dice que se va a ir la luz. | Il a raccroché. C'était un homme âgé. Il dit que l'électricité va couper.
M | Será una broma. Siempre hay algún gracioso. | C'est sûrement une blague. Il y a toujours un petit malin.` },
{ lieu: "Las tres y diez. | Trois heures dix.", lignes: `
M | Y ahora, una canción para los que trabajan de noche. Ella se llama… ¿Javier? ¿Qué pasa? | Et maintenant, une chanson pour ceux qui travaillent la nuit. Elle s'appelle… Javier ? Qu'est-ce qui se passe ?
J | ¡Se ha ido la luz en todo el pueblo! | L'électricité a coupé dans tout le village !
D | Son las tres y diez. Exactamente. | Il est trois heures dix. Exactement.
M | Diego, ¿qué más dijo ese hombre? | Diego, qu'est-ce que cet homme a dit d'autre ?
D | Nada más. Solo su nombre. | Rien d'autre. Seulement son nom.
J | En este faro no hay farero desde hace treinta años. | Dans ce phare, il n'y a plus de gardien depuis trente ans.` },
],
questions: `Où se trouve la radio ? | Dans un phare | Dans un marché | Dans un hôtel
Que fait Diego à la radio ? | Il est le nouvel assistant | Il présente l'émission | Il livre des pizzas
Qui Ana a-t-elle trouvé dans son taxi ? | Un chat | Un enfant | Un touriste
Qu'annonce l'homme au téléphone ? | Une coupure de courant à 3 h 10 | Une tempête | Un voleur
Pourquoi le nom de l'homme est-il étrange ? | Il n'y a plus de gardien depuis trente ans | C'est le nom de Javier | C'est une chanson`,
mots: `faro | phare | Trabajo en un faro. | Je travaille dans un phare.
ayudante | assistant | Soy el nuevo ayudante. | Je suis le nouvel assistant.
equipo | équipe | Somos un equipo pequeño. | Nous sommes une petite équipe.
broma | blague | Será una broma. | C'est sûrement une blague.
ha colgado | (il) a raccroché | El hombre ha colgado. | L'homme a raccroché.` },

{ titre: "La cinta", fr: "La cassette", allure: 1.08, voix: "D=diego, M=marta, J=javier, E=elena, F=farero",
  resume: "Dans les archives du phare, Diego trouve une vieille cassette. Il reconnaît tout de suite la voix.",
  scenes: [
{ lieu: "El archivo de la radio, en el sótano. Las once de la noche. | Les archives de la radio, au sous-sol. Onze heures du soir.", lignes: `
D | ¿Qué hay en todas estas cajas? | Qu'est-ce qu'il y a dans toutes ces boîtes ?
J | Cintas viejas. Antes de la radio, aquí trabajaba el servicio de socorro del mar. | De vieilles cassettes. Avant la radio, c'était le service de secours en mer qui travaillait ici.
D | Mira esta: "Noviembre de 1988. No escuchar". | Regarde celle-ci : « Novembre 1988. Ne pas écouter ».
J | Si pone "no escuchar", hay que escucharla. Es la ley. | S'il est écrit « ne pas écouter », il faut l'écouter. C'est la loi.` },
{ lieu: "En el estudio, delante de una máquina antigua. | Au studio, devant une vieille machine.", lignes: `
F | Aquí faro de San Telmo. Golondrina, ¿me recibe? Golondrina, conteste. | Ici le phare de San Telmo. Golondrina, vous me recevez ? Golondrina, répondez.
D | ¡Es él! ¡Es la voz del teléfono! | C'est lui ! C'est la voix du téléphone !
M | No puede ser. Esa cinta tiene más años que tú. | Ce n'est pas possible. Cette cassette est plus vieille que toi.
D | Más joven, pero es la misma. Escucha cómo dice "conteste". | Plus jeune, mais c'est la même. Écoute comment il dit « répondez ».
J | Tiene razón, Marta. Yo trabajo con voces. Es el mismo hombre. | Il a raison, Marta. Moi, je travaille avec les voix. C'est le même homme.
M | ¿Y qué es la Golondrina? | Et c'est quoi, la Golondrina ?
E | Un barco. Se hundió aquella noche. | Un bateau. Il a coulé cette nuit-là.
M | ¡Elena! No te hemos oído entrar. | Elena ! On ne t'a pas entendue entrer.
E | Vengo a limpiar, como todas las noches. Apagad eso, por favor. | Je viens faire le ménage, comme toutes les nuits. Éteignez ça, s'il vous plaît.` },
{ lieu: "Un rato después, en la escalera del faro. | Un peu plus tard, dans l'escalier du phare.", lignes: `
D | Elena, ¿usted conocía a ese hombre? | Elena, vous connaissiez cet homme ?
E | En un pueblo pequeño todos nos conocemos. | Dans un petit village, tout le monde se connaît.
D | ¿Sigue vivo? | Il est toujours vivant ?
E | Hay preguntas que se hacen de día, muchacho. Es tarde. | Il y a des questions qui se posent le jour, mon garçon. Il est tard.` },
{ lieu: "Las tres de la madrugada, en directo. | Trois heures du matin, en direct.", lignes: `
M | Tenemos una llamada. Buenas noches, ¿con quién hablo? | Nous avons un appel. Bonsoir, qui est à l'appareil ?
F | Habéis abierto la caja. | Vous avez ouvert la boîte.
M | ¿Quién es usted? ¿Cómo lo sabe? | Qui êtes-vous ? Comment le savez-vous ?
F | Mañana habrá mucha niebla. Que no salga ningún barco antes de las nueve. Por favor. | Demain, il y aura beaucoup de brouillard. Qu'aucun bateau ne sorte avant neuf heures. S'il vous plaît.
M | Ha colgado otra vez. Javier, ¿puedes saber de dónde llama? | Il a encore raccroché. Javier, tu peux savoir d'où il appelle ?
J | Dame una semana. Y mucho café. | Donne-moi une semaine. Et beaucoup de café.` },
],
questions: `Qui travaillait dans le phare avant la radio ? | Le service de secours en mer | La police | Un hôtel
Qu'est-ce que la Golondrina ? | Un bateau qui a coulé | Une chanson | La fille d'Elena
Comment réagit Elena ? | Elle demande d'éteindre la cassette | Elle rit | Elle appelle la police
Quel conseil donne le Farero ? | Qu'aucun bateau ne sorte avant neuf heures | De fermer la radio | De jeter les cassettes
Que va chercher Javier ? | D'où viennent les appels | Une autre cassette | Le propriétaire du phare`,
mots: `cinta | cassette, bande ; ruban | Encontró una cinta vieja. | Il a trouvé une vieille cassette.
se hundió | (il) a coulé | El barco se hundió. | Le bateau a coulé.
socorro | secours | El barco pidió socorro. | Le bateau a demandé du secours.
niebla | brouillard | Mañana habrá mucha niebla. | Demain il y aura beaucoup de brouillard.
madrugada | petit matin, nuit avancée | Son las tres de la madrugada. | Il est trois heures du matin.` },
];
