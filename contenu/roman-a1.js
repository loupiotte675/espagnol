// Roman « El tren de medianoche », partie 1 (A1). Format décrit dans outils/suite.mjs, plan dans SUITE.md.
//   Un paragraphe espagnol, puis « = » et sa traduction. Une ligne qui commence par « > » : le panneau de la gare.
//   mots : espagnol | français | phrase | traduction. questions : « question | bonne | mauvaise | mauvaise ».
(window.ROMAN ||= {}).A1 = [
{ titre: "La llave", fr: "La clé", texte: `
Me llamo Leo Vidal. Tengo treinta y cuatro años. Vivo en Lyon y soy relojero. Mi vida es tranquila.
= Je m'appelle Leo Vidal. J'ai trente-quatre ans. J'habite à Lyon et je suis horloger. Ma vie est tranquille.

Trabajo solo, en una tienda pequeña. Hay relojes en las paredes, en las mesas y en el suelo. Me gusta el ruido de los relojes. Es como la lluvia.
= Je travaille seul, dans une petite boutique. Il y a des horloges sur les murs, sur les tables et par terre. J'aime le bruit des horloges. C'est comme la pluie.

Hoy es lunes. Llega una carta de España. Dentro hay una llave grande y vieja, y un papel. "Su tío Anselmo está muerto", dice el papel. "Usted tiene ahora su casa."
= Aujourd'hui, c'est lundi. Une lettre arrive d'Espagne. Dedans, il y a une grande et vieille clé, et un papier. « Votre oncle Anselmo est mort », dit le papier. « Vous avez maintenant sa maison. »

No conozco a mi tío. Mi madre nunca habla de él. Pero miro la llave, y la llave está fría. Muy fría.
= Je ne connais pas mon oncle. Ma mère ne parle jamais de lui. Mais je regarde la clé, et la clé est froide. Très froide.

El viernes tomo un tren, después un autobús, y después otro autobús. El pueblo se llama Valdeluna. Está en la montaña, muy lejos de todo.
= Le vendredi, je prends un train, puis un bus, et puis un autre bus. Le village s'appelle Valdeluna. Il est dans la montagne, très loin de tout.

Busco la casa de mi tío. Pero no es una casa. Es una estación de tren.
= Je cherche la maison de mon oncle. Mais ce n'est pas une maison. C'est une gare.

La puerta está cerrada. Las ventanas están sucias. No hay luz y no hay gente. En la pared hay un reloj enorme. El reloj está parado: son las doce menos un minuto.
= La porte est fermée. Les fenêtres sont sales. Il n'y a pas de lumière et il n'y a personne. Sur le mur, il y a une horloge énorme. L'horloge est arrêtée : il est minuit moins une.

Abro la puerta con la llave. Entro. Huele a polvo y a café. Y entonces veo una luz verde. Es un panel, encima de mi cabeza.
= J'ouvre la porte avec la clé. J'entre. Ça sent la poussière et le café. Et alors je vois une lumière verte. C'est un panneau, au-dessus de ma tête.

> ESTACIÓN DE VALDELUNA
> PRÓXIMO TREN: 00:00
= Gare de Valdeluna. Prochain train : 00 h 00.

Es imposible. Miro las vías. Hay flores y árboles pequeños en las vías. Aquí no pasa un tren desde hace treinta años.
= C'est impossible. Je regarde les voies. Il y a des fleurs et de petits arbres sur les voies. Aucun train ne passe ici depuis trente ans.`,
mots: `relojero | horloger | Soy relojero en Lyon. | Je suis horloger à Lyon.
suelo | sol | El reloj está en el suelo. | L'horloge est par terre.
polvo | poussière | Hay polvo en la mesa. | Il y a de la poussière sur la table.
parado | arrêté | El reloj está parado. | L'horloge est arrêtée.
vías | voies (de train) | Hay flores en las vías. | Il y a des fleurs sur les voies.`,
questions: `Quel est le métier de Leo ? | Horloger | Chef de gare | Facteur
Quelle est la « maison » de son oncle ? | Une gare fermée | Un hôtel | Un moulin
Que dit le panneau vert ? | Un train arrive à minuit | La gare est fermée | Il n'y a plus de train` },

{ titre: "El pueblo", fr: "Le village", texte: `
Tengo hambre. Son las ocho y la estación está oscura. Cierro la puerta y camino hasta el pueblo.
= J'ai faim. Il est huit heures et la gare est sombre. Je ferme la porte et je marche jusqu'au village.

Valdeluna es muy pequeño. Hay una plaza, una iglesia, una fuente y un bar. El bar se llama Casa Amparo. Dentro hay luz y hay gente.
= Valdeluna est tout petit. Il y a une place, une église, une fontaine et un bar. Le bar s'appelle Casa Amparo. Dedans, il y a de la lumière et du monde.

Entro. Todos dejan de hablar. Cinco hombres y dos mujeres me miran.
= J'entre. Tous s'arrêtent de parler. Cinq hommes et deux femmes me regardent.

"Buenas noches", digo. "Buenas", dice la camarera. Es una mujer mayor, con el pelo blanco. "¿Qué quiere?"
= « Bonsoir », je dis. « Bonsoir », dit la serveuse. C'est une femme âgée, aux cheveux blancs. « Que voulez-vous ? »

"Una tortilla y un vaso de agua, por favor." La mujer trae la comida. La tortilla está caliente y muy buena.
= « Une omelette et un verre d'eau, s'il vous plaît. » La femme apporte le repas. L'omelette est chaude et très bonne.

"¿Es usted turista?", pregunta. "No. Soy el sobrino de Anselmo. Tengo la llave de la estación."
= « Vous êtes touriste ? » demande-t-elle. « Non. Je suis le neveu d'Anselmo. J'ai la clé de la gare. »

Un vaso cae al suelo. Nadie habla. Un hombre con corbata se levanta, paga y sale. Es el alcalde.
= Un verre tombe par terre. Personne ne parle. Un homme en cravate se lève, paie et sort. C'est le maire.

"Usted no puede dormir allí", dice Amparo. Su voz es baja. "¿Por qué?", pregunto. Ella mira la ventana. "Porque hace mucho frío", dice. Pero no es verdad. Lo veo en sus ojos.
= « Vous ne pouvez pas dormir là-bas », dit Amparo. Sa voix est basse. « Pourquoi ? » je demande. Elle regarde la fenêtre. « Parce qu'il fait très froid », dit-elle. Mais ce n'est pas vrai. Je le vois dans ses yeux.

Salgo del bar. En la plaza hay una niña con una bicicleta roja. Tiene diez años, más o menos. Me espera.
= Je sors du bar. Sur la place, il y a une petite fille avec un vélo rouge. Elle a dix ans, plus ou moins. Elle m'attend.

"Me llamo Nora", dice. "¿Tú vas a arreglar el reloj?" "¿Qué reloj?" "El reloj de la estación. Sin reloj, el tren no para."
= « Je m'appelle Nora », dit-elle. « C'est toi qui vas réparer l'horloge ? » « Quelle horloge ? » « L'horloge de la gare. Sans horloge, le train ne s'arrête pas. »

"Nora, aquí no hay trenes." La niña sonríe. "Sí hay", dice. "Yo lo oigo todas las noches."
= « Nora, il n'y a pas de trains ici. » La petite sourit. « Si, il y en a », dit-elle. « Moi, je l'entends toutes les nuits. »`,
mots: `fuente | fontaine | Hay una fuente en la plaza. | Il y a une fontaine sur la place.
sobrino | neveu | Soy el sobrino de Anselmo. | Je suis le neveu d'Anselmo.
alcalde | maire | El alcalde lleva corbata. | Le maire porte une cravate.
arreglar | réparer | Voy a arreglar el reloj. | Je vais réparer l'horloge.
oigo | j'entends | Oigo el tren por la noche. | J'entends le train la nuit.`,
questions: `Que se passe-t-il quand Leo parle d'Anselmo ? | Tout le monde se tait | Tout le monde rit | On lui offre un café
Qui sort du bar ? | Le maire | La serveuse | Nora
Que dit Nora ? | Elle entend le train toutes les nuits | La gare est belle | Son vélo est cassé` },

{ titre: "El reloj", fr: "L'horloge", texte: `
Duermo en la estación, en la cama de mi tío. La cama es dura, pero tengo tres mantas. Por la noche no oigo nada. Solo el viento.
= Je dors à la gare, dans le lit de mon oncle. Le lit est dur, mais j'ai trois couvertures. La nuit, je n'entends rien. Seulement le vent.

Por la mañana hago café y miro el reloj grande. Soy relojero. Un reloj parado me pone triste.
= Le matin, je fais du café et je regarde la grande horloge. Je suis horloger. Une horloge arrêtée me rend triste.

Subo por una escalera estrecha. Detrás del reloj hay una habitación pequeña. Hay ruedas de metal, grandes y pequeñas. Todo está limpio. ¡Qué raro! La estación está sucia, pero el reloj no.
= Je monte par un escalier étroit. Derrière l'horloge, il y a une petite pièce. Il y a des roues en métal, grandes et petites. Tout est propre. Comme c'est bizarre ! La gare est sale, mais pas l'horloge.

Miro todas las ruedas, una por una. Son veintitrés. Pero veo un sitio vacío. Falta una rueda. Es una rueda muy pequeña, como una moneda.
= Je regarde toutes les roues, une par une. Il y en a vingt-trois. Mais je vois une place vide. Il manque une roue. C'est une toute petite roue, comme une pièce de monnaie.

Busco en la mesa. Busco en los cajones. Busco debajo de la cama. Nada.
= Je cherche sur la table. Je cherche dans les tiroirs. Je cherche sous le lit. Rien.

A las doce viene Nora con pan y queso. "¿Dónde está el abrigo de tu tío?", pregunta. "Él siempre pone las cosas importantes en su abrigo."
= À midi, Nora vient avec du pain et du fromage. « Où est le manteau de ton oncle ? » demande-t-elle. « Il met toujours les choses importantes dans son manteau. »

El abrigo está detrás de la puerta. Es negro y muy largo. En el bolsillo izquierdo hay un cuaderno. En el bolsillo derecho hay una rueda pequeña.
= Le manteau est derrière la porte. Il est noir et très long. Dans la poche gauche, il y a un carnet. Dans la poche droite, il y a une petite roue.

"¡Es esta!", digo. Nora salta de alegría. Subimos la escalera juntos.
= « C'est celle-là ! » je dis. Nora saute de joie. Nous montons l'escalier ensemble.

Pongo la rueda en su sitio. Espero. Un segundo, dos segundos, tres segundos.
= Je mets la roue à sa place. J'attends. Une seconde, deux secondes, trois secondes.

Tic. Tac. Tic. Tac.
= Tic. Tac. Tic. Tac.

El reloj grande anda otra vez. Y abajo, en la estación, suena una campana. Bajamos corriendo. El panel verde tiene palabras nuevas.
= La grande horloge marche de nouveau. Et en bas, dans la gare, une cloche sonne. Nous descendons en courant. Le panneau vert a de nouveaux mots.

> GRACIAS, LEO.
> EL TREN VA A PARAR.
= Merci, Leo. Le train va s'arrêter.`,
mots: `mantas | couvertures | Tengo tres mantas en la cama. | J'ai trois couvertures sur le lit.
rueda | roue | Falta una rueda pequeña. | Il manque une petite roue.
cajones | tiroirs | Busco en los cajones. | Je cherche dans les tiroirs.
bolsillo | poche | La llave está en el bolsillo. | La clé est dans la poche.
campana | cloche | La campana suena a las doce. | La cloche sonne à midi.`,
questions: `Pourquoi l'horloge ne marche-t-elle pas ? | Il manque une petite roue | Elle est trop sale | Elle est cassée en deux
Où est la petite roue ? | Dans la poche du manteau | Sous le lit | Dans un tiroir
Que dit le panneau à la fin ? | Le train va s'arrêter | Le train est en retard | La gare est fermée` },

{ titre: "Las doce", fr: "Minuit", texte: `
Son las once y media de la noche. Nora está en su casa, en la cama. O eso creo yo.
= Il est onze heures et demie du soir. Nora est chez elle, au lit. Enfin, c'est ce que je crois.

Estoy en el andén, con el abrigo de mi tío. Hace mucho frío. La luna está grande y blanca. Las flores de las vías no se mueven.
= Je suis sur le quai, avec le manteau de mon oncle. Il fait très froid. La lune est grande et blanche. Les fleurs des voies ne bougent pas.

"Es una tontería", pienso. "No va a venir ningún tren." Pero no me voy.
= « C'est une bêtise », je pense. « Aucun train ne va venir. » Mais je ne m'en vais pas.

Las doce menos diez. Las doce menos cinco. Oigo mi corazón. También oigo una bicicleta. "¿Nora? ¿Qué haces aquí?" "Yo quiero verlo también", dice.
= Minuit moins dix. Minuit moins cinq. J'entends mon cœur. J'entends aussi un vélo. « Nora ? Qu'est-ce que tu fais ici ? » « Moi aussi, je veux le voir », dit-elle.

Las doce menos un minuto. El viento para. No hay ruido. Los perros del pueblo no ladran.
= Minuit moins une. Le vent s'arrête. Il n'y a pas de bruit. Les chiens du village n'aboient pas.

Entonces el reloj da las doce. Una, dos, tres campanadas. Y veo una luz al final de las vías.
= Alors l'horloge sonne minuit. Un, deux, trois coups. Et je vois une lumière au bout des voies.

El tren llega despacio. Es antiguo, verde y negro. No hace humo. No toca las flores: pasa por encima, como un barco en el agua.
= Le train arrive lentement. Il est ancien, vert et noir. Il ne fait pas de fumée. Il ne touche pas les fleurs : il passe au-dessus, comme un bateau sur l'eau.

El tren para delante de nosotros. Nora me da la mano. Su mano está muy fría, y la mía también.
= Le train s'arrête devant nous. Nora me donne la main. Sa main est très froide, et la mienne aussi.

Una puerta se abre. Baja una mujer joven con un vestido amarillo y una maleta azul. Mira el reloj. Mira la estación. Me mira a mí.
= Une porte s'ouvre. Une jeune femme descend, avec une robe jaune et une valise bleue. Elle regarde l'horloge. Elle regarde la gare. Elle me regarde.

"Perdone", dice. "¿Esto es Madrid?" "No, señora. Esto es Valdeluna."
= « Excusez-moi », dit-elle. « C'est Madrid, ici ? » « Non, madame. Ici, c'est Valdeluna. »

La mujer se pone pálida. "No puede ser", dice. "Yo vivo en Valdeluna. Salgo de aquí esta noche, para ir a Madrid."
= La femme devient pâle. « Ce n'est pas possible », dit-elle. « J'habite à Valdeluna. Je pars d'ici cette nuit, pour aller à Madrid. »

Detrás de ella, la puerta se cierra. El tren se va sin hacer ruido. En el panel verde solo hay una línea.
= Derrière elle, la porte se ferme. Le train s'en va sans faire de bruit. Sur le panneau vert, il n'y a qu'une ligne.

> INÉS ROLDÁN. 30 AÑOS DE RETRASO.
= Inés Roldán. 30 ans de retard.`,
mots: `luna | lune | La luna está muy blanca. | La lune est très blanche.
tontería | bêtise | Es una tontería. | C'est une bêtise.
ladran | (ils) aboient | Los perros ladran por la noche. | Les chiens aboient la nuit.
humo | fumée | El tren no hace humo. | Le train ne fait pas de fumée.
pálida | pâle | La mujer está pálida. | La femme est pâle.`,
questions: `Qui vient sur le quai avec Leo ? | Nora | Amparo | Le maire
Où la femme à la valise voulait-elle aller ? | À Madrid | À Lyon | À Séville
Que comprend-on à la fin ? | Elle a trente ans de retard | Elle s'est trompée de jour | Elle a perdu sa valise` },
];
