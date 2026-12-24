// Ciudad Cervantes (C2), 2/2 : l'université, le parlement, le belvédère. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;

// ───────────────────────────── 4. L'UNIVERSITÉ ─────────────────────────────
window.QUARTIERS_C2.push({
  id: "universidad", nom: "La Universidad", situation: "Penser, démontrer, écrire un essai", niveau: "C2", guide: "hugo", dessin: "universidad", couleur: "#2f4390",
  bonjour: ["Nunca es tarde: tengo clase a las ocho.", "Je me suis inscrit en philo à quarante ans. Ici, on construit des raisonnements serrés : thèse, objection, réponse. Et on évite les phrases creuses."],
  lecons: [
    lecon("universidad-1", "Poser une thèse", "cabría preguntarse si…", {
      n: [
        note("La prudence savante : <b>cabría preguntarse si</b> (on pourrait se demander si), <b>todo apunta a que</b> (tout porte à croire que), <b>no cabe duda de que</b> (il ne fait aucun doute que), <b>dista mucho de ser</b> (c'est loin d'être).", "El problema dista mucho de ser nuevo.", "Le problème est loin d'être nouveau.",
          t("Dista mucho ___ ser fácil.", "C'est loin d'être facile.", "de"),
          q("Affirmation la plus sûre :", "No cabe duda de que… | Cabría preguntarse si… | Todo apunta a que…")),
        note("Le <b>lo</b> abstrait : <b>lo importante</b> (l'important), <b>lo difícil que es</b> (combien c'est difficile), <b>lo de ayer</b> (l'histoire d'hier). <b>Lo</b> + adjectif accordé + <b>que</b> : <b>no sabes lo cansada que está</b>.", "Me sorprende lo rápido que aprende.", "Je suis surpris de voir comme il apprend vite.",
          q("« Tu ne sais pas comme elles sont belles » :", "No sabes lo bonitas que son. | No sabes lo bonito que son. | No sabes las bonitas que son."),
          t("Olvida ___ de ayer.", "Oublie l'histoire d'hier.", "lo")),
      ],
      mots: `cabría | il y aurait lieu de | Cabría añadir un ejemplo. | Il y aurait lieu d'ajouter un exemple.
apuntar a | indiquer, tendre vers | Todo parece apuntar a un error. | Tout semble indiquer une erreur.
distar de | être loin de | Parece distar de la verdad. | Ça semble loin de la vérité.
tesis | thèse | Defendió su tesis en junio. | Il a soutenu sa thèse en juin.
ensayo | essai (texte) ; répétition | Escribió un ensayo brillante. | Il a écrit un brillant essai.
premisa | prémisse | La premisa es falsa. | La prémisse est fausse.
razonamiento | raisonnement | Tu razonamiento es sólido. | Ton raisonnement est solide.
argumentar | argumenter | Aprende a argumentar. | Apprends à argumenter.
coherente | cohérent | Tu plan no es coherente. | Ton plan n'est pas cohérent.
ámbito | domaine, cadre | Es conocido en su ámbito. | Il est connu dans son domaine.
enfoque | approche, angle | Me gusta tu enfoque. | J'aime ton approche.
concepto | concept, notion | Es un concepto difícil. | C'est un concept difficile.
abstracto | abstrait | Resulta demasiado abstracto. | C'est trop abstrait.
concreto | concret, précis | Dame un caso concreto. | Donne-moi un cas concret.
hallarse | se trouver (soutenu) | El problema parece hallarse aquí. | Le problème semble se trouver ici.
erróneo | erroné | Es un dato erróneo. | C'est une donnée erronée.`,
      l: lect("Peut-on perdre son temps ?", "Decimos «perder el tiempo» como quien dice «perder las llaves», y cabría preguntarse si la comparación se sostiene. Las llaves perdidas están en algún lugar; el tiempo, en cambio, no se esconde bajo el sofá. Todo apunta a que la expresión supone una idea discutible: que el tiempo solo vale cuando produce algo. Pero ¿qué produce una tarde mirando el mar? Nada, y sin embargo la recordamos veinte años después, mientras hemos olvidado todas las reuniones de aquel año. Quizá lo difícil no sea aprovechar el tiempo, sino aceptar que, a ratos, la mejor manera de hacerlo consiste en malgastarlo.", "Nous disons « perdre son temps » comme on dit « perdre ses clés », et on pourrait se demander si la comparaison tient. Les clés perdues sont quelque part ; le temps, lui, ne se cache pas sous le canapé. Tout porte à croire que l'expression suppose une idée discutable : que le temps ne vaut que lorsqu'il produit quelque chose. Mais que produit un après-midi passé à regarder la mer ? Rien, et pourtant on s'en souvient vingt ans plus tard, alors qu'on a oublié toutes les réunions de cette année-là. Peut-être que le difficile n'est pas de profiter du temps, mais d'accepter que, par moments, la meilleure façon de le faire consiste à le gaspiller.", `Quelle idée l'auteur critique-t-il ? | Le temps ne vaut que s'il est productif | Les clés sont utiles | La mer est ennuyeuse
À quoi servent les réunions dans l'argument ? | À montrer ce qu'on oublie | À prouver leur utilité | À faire rire seulement
Quelle est la conclusion paradoxale ? | Gaspiller son temps peut être le meilleur usage | Il faut travailler plus | Le temps n'existe pas`),
    }),
    lecon("universidad-2", "Objecter, réfuter", "ahora bien…", {
      r: redac("Mini-essai", 80, "« Le silence est une forme de réponse. » Défends une thèse, écoute l'objection, réponds-lui.", [
      ["Pose ta thèse", "\\b(sostengo que|cabe afirmar|defiendo que|a mi juicio|mi tesis)\\b", "Sostengo que callar también es hablar."],
      ["Donne un exemple", "\\b(por ejemplo|pensemos en|basta (con )?(pensar|recordar)|baste)\\b", "Pensemos en un amigo que no contesta."],
      ["Présente l'objection", "\\b(se (me )?objetara|podria objetarse|se dira que|cabria objetar|hay quien)\\b", "Podría objetarse que el silencio es ambiguo."],
      ["Réponds-lui", "\\b(ahora bien|no obstante|con todo|sin embargo|lejos de)\\b", "Ahora bien, también lo son las palabras."],
      ["Conclus sans répéter", "\\b(en definitiva|en suma|de ahi que|en ultima instancia|por consiguiente)\\b", "De ahí que convenga aprender a escucharlo."]],
      "Sostengo que callar no equivale a no decir nada. Pensemos en un amigo que, tras una pregunta incómoda, mira por la ventana: su silencio nos informa mejor que muchas explicaciones. Podría objetarse que el silencio es ambiguo y que cada cual lo interpreta a su manera. Ahora bien, lo mismo ocurre con las palabras, que además tienen la ventaja de poder mentir. El silencio, en cambio, rara vez miente: a lo sumo, oculta. De ahí que convenga aprender a escucharlo, no como quien espera a que termine, sino como quien lee una frase escrita con tinta muy clara.",
      "Je soutiens que se taire n'équivaut pas à ne rien dire. Pensons à un ami qui, après une question gênante, regarde par la fenêtre : son silence nous renseigne mieux que bien des explications. On pourrait objecter que le silence est ambigu et que chacun l'interprète à sa manière. Or, il en va de même des mots, qui ont en outre l'avantage de pouvoir mentir. Le silence, en revanche, ment rarement : tout au plus, il cache. D'où l'intérêt d'apprendre à l'écouter, non comme on attend qu'il finisse, mais comme on lit une phrase écrite à l'encre très claire."),
      n: [
        note("Pivoter avec élégance : <b>ahora bien</b> (or, cela dit), <b>con todo</b> (malgré tout), <b>no obstante</b> (néanmoins), <b>bien mirado</b> (à bien y regarder), <b>antes bien</b> (bien plutôt). <b>Si bien</b> + indicatif (bien que).", "Si bien es breve, el texto convence.", "Bien que bref, le texte convainc.",
          q("« Néanmoins » :", "no obstante | por lo tanto | asimismo"),
          q("Si bien ___ razón, exagera.", "tiene | tenga | tuviera")),
        note("Concessions haut de gamme : <b>aun</b> + -ando (<b>aun sabiéndolo</b> : même en le sachant), <b>por más que</b>, <b>mal que le pese</b> (que ça lui plaise ou non), <b>así</b> + subjonctif (<b>así lo maten</b> : dût-on le tuer).", "Aun sabiendo la verdad, calló.", "Même en sachant la vérité, il s'est tu.",
          t("___ sabiéndolo, no dijo nada. (même)", "Même en le sachant, il n'a rien dit.", "aun"),
          q("« No lo dirá así lo maten » :", "Il ne le dira pas, dût-on le tuer | On l'a tué ainsi | Il parlera avant de mourir")),
      ],
      mots: `ahora bien | or, cela dit | Ahora bien, hay un problema. | Cela dit, il y a un problème.
no obstante | néanmoins | No obstante, seguimos. | Néanmoins, nous continuons.
con todo | malgré tout | Con todo, me gustó. | Malgré tout, ça m'a plu.
bien mirado | à bien y regarder | Bien mirado, tienes razón. | À bien y regarder, tu as raison.
mal que le pese | que ça lui plaise ou non | Vendrá, mal que le pese. | Il viendra, que ça lui plaise ou non.
objeción | objection | Tengo una objeción. | J'ai une objection.
falacia | sophisme | Eso es una falacia. | C'est un sophisme.
refutar | réfuter | Nadie lo pudo refutar. | Personne n'a pu le réfuter.
contundente | percutant, sans appel | Fue una respuesta contundente. | Ce fut une réponse sans appel.
endeble | fragile, faible | Es un argumento endeble. | C'est un argument fragile.
incurrir en | tomber dans (une erreur) | No quiero incurrir en ese error. | Je ne veux pas tomber dans cette erreur.
desmontar | démonter | Logró desmontar la teoría. | Il a réussi à démonter la théorie.
sesgado | biaisé | Es un estudio sesgado. | C'est une étude biaisée.
veraz | véridique | Es un testimonio veraz. | C'est un témoignage véridique.
discrepar | être en désaccord | Permítame discrepar. | Permettez-moi d'être en désaccord.
rebuscado | alambiqué | Su estilo es rebuscado. | Son style est alambiqué.`,
      d: dial("Le séminaire de Hugo", 1.48, "A=hugo,B=elena,C=diego", `A | Tesis: nadie puede bañarse dos veces en el mismo río. | Thèse : nul ne peut se baigner deux fois dans le même fleuve.
B | Ahora bien, yo me baño en el mismo desde 1958. | Cela dit, moi, je me baigne dans le même depuis 1958.
A | Mismo nombre, señora, no obstante, otra agua. | Même nom, madame, mais néanmoins une autre eau.
B | Bien mirado, yo tampoco soy la misma. Era rubia. | À bien y regarder, moi non plus, je ne suis plus la même. J'étais blonde.
A | ¡Eso es exactamente lo que decía Heráclito! | C'est exactement ce que disait Héraclite !
C | Yo discrepo: me he perdido dos veces en la misma calle. | Moi, je ne suis pas d'accord : je me suis perdu deux fois dans la même rue.
A | Ese argumento, Diego, me temo que es irrefutable. | Cet argument, Diego, je crains qu'il ne soit irréfutable.`, `Que montre Elena sans le vouloir ? | Qu'elle aussi a changé | Que la thèse est fausse | Que l'eau est froide
L'argument de Diego est surtout : | Comique | Philosophique | Agressif`),
    }),
    lecon("universidad-3", "Densité et précision", "habida cuenta de", {
      n: [
        note("Condenser : le participe en tête remplace une phrase. <b>Terminada la clase, salimos</b> (le cours fini, nous sortîmes) ; <b>dadas las circunstancias</b> (vu les circonstances) ; <b>habida cuenta de</b> (compte tenu de). Le participe s'accorde !", "Terminada la cena, brindaron.", "Le dîner terminé, ils ont trinqué.",
          q("___ las luces, empezó la película.", "Apagadas | Apagado | Apagando de"),
          t("Dadas ___ circunstancias, me quedo.", "Vu les circonstances, je reste.", "las")),
        note("Le <b>gérondif français n'est pas l'espagnol</b> : <b>una caja que contiene libros</b>, pas « conteniendo ». Et pas de gérondif pour une conséquence : « se cayó, rompiéndose la pierna después » est critiqué ; dis <b>se cayó y se rompió la pierna</b>.", "Busco un libro que trate de Goya.", "Je cherche un livre traitant de Goya.",
          q("« Une boîte contenant des lettres » :", "una caja que contiene cartas | una caja conteniendo cartas | una caja contenida de cartas"),
          q("« Un étudiant parlant russe » :", "un estudiante que habla ruso | un estudiante hablando ruso siempre | un estudiante hablado ruso")),
      ],
      mots: `habida cuenta de | compte tenu de | Habida cuenta de la hora, me voy. | Compte tenu de l'heure, je m'en vais.
dadas las circunstancias | vu les circonstances | Dadas las circunstancias, es normal. | Vu les circonstances, c'est normal.
en aras de | au nom de, dans l'intérêt de | Lo hizo en aras de la paz. | Il l'a fait dans l'intérêt de la paix.
a raíz de | à la suite de | A raíz de la crisis, cerraron. | À la suite de la crise, ils ont fermé.
con miras a | en vue de | Ahorra con miras a un viaje. | Il économise en vue d'un voyage.
en detrimento de | au détriment de | Crece en detrimento de la calidad. | Ça grandit au détriment de la qualité.
conciso | concis | Sé claro y conciso. | Sois clair et concis.
somero | sommaire | Hizo un análisis somero. | Il a fait une analyse sommaire.
exhaustivo | exhaustif | Es un estudio exhaustivo. | C'est une étude exhaustive.
minucioso | minutieux | Es un trabajo minucioso. | C'est un travail minutieux.
redundante | redondant | «Subir arriba» es redundante. | « Monter en haut » est redondant.
ambiguo | ambigu | El final es ambiguo. | La fin est ambiguë.
paradoja | paradoxe | Es una paradoja curiosa. | C'est un curieux paradoxe.
índole | nature, genre | Son problemas de otra índole. | Ce sont des problèmes d'une autre nature.
abarcar | embrasser, couvrir | Quiere abarcar demasiado. | Il veut trop embrasser.
hito | jalon, étape marquante | Fue un hito histórico. | Ce fut un jalon historique.`,
      l: lect("Rapport de recherche sur la sieste de Diego", "Habida cuenta de la escasez de estudios sobre el tema, nos propusimos observar a Diego R. durante treinta tardes. Terminada la comida, el sujeto se sienta «cinco minutos», expresión que, según nuestras mediciones, abarca entre cuarenta y ciento diez. A raíz de estos datos, cabe formular una hipótesis: el sofá altera el curso del tiempo. Un análisis más minucioso reveló, no obstante, un sesgo: el investigador encargado de vigilarlo también se dormía. Los resultados deben, pues, tomarse con cautela. Se recomienda ampliar la muestra, así como comprar otro sofá, exclusivamente en aras de la ciencia.", "Compte tenu de la rareté des études sur le sujet, nous nous sommes proposé d'observer Diego R. pendant trente après-midi. Le repas terminé, le sujet s'assoit « cinq minutes », expression qui, selon nos mesures, couvre entre quarante et cent dix. À la suite de ces données, on peut formuler une hypothèse : le canapé modifie le cours du temps. Une analyse plus minutieuse a révélé, néanmoins, un biais : le chercheur chargé de le surveiller s'endormait aussi. Les résultats doivent donc être pris avec prudence. Il est recommandé d'élargir l'échantillon, ainsi que d'acheter un autre canapé, exclusivement dans l'intérêt de la science.", `Combien de temps durent les « cinq minutes » ? | De 40 à 110 minutes | 5 minutes | Une heure exactement
Quel est le biais de l'étude ? | L'observateur dormait aussi | Diego le savait | Le canapé était neuf
Quel est le ton du texte ? | Parodie de style scientifique | Sérieux | En colère`),
    }),
    lecon("universidad-4", "La langue sur elle-même", "lo que las palabras callan", {
      n: [
        note("Ser ou estar, niveau expert : <b>ser listo</b> (malin) / <b>estar listo</b> (prêt) ; <b>ser rico</b> (riche) / <b>estar rico</b> (délicieux) ; <b>ser vivo</b> (vif) / <b>estar vivo</b> (vivant) ; <b>ser un aburrido</b> / <b>estar aburrido</b>. Et : <b>hoy estás muy guapo</b> (aujourd'hui !).", "Eres listo, pero no estás listo.", "Tu es malin, mais tu n'es pas prêt.",
          q("Le gâteau est délicieux :", "Está rico. | Es rico. | Hay rico."),
          q("« Estás muy elegante » insiste sur :", "aujourd'hui, ce soir | ton caractère | ta fortune")),
        note("Le subjonctif change le monde : <b>busco a un hombre que habla ruso</b> (je le connais) / <b>busco un hombre que hable ruso</b> (existe-t-il ?). <b>Aunque llueve</b> (il pleut) / <b>aunque llueva</b> (même s'il pleut).", "Aunque sea tarde, llámame.", "Même s'il est tard, appelle-moi.",
          q("Tu ne sais pas s'il existe : Busco un libro que ___ esto.", "explique | explica | explicará"),
          q("Il pleut en ce moment, tu sors : Aunque ___, salgo.", "llueve | lloviera | llovía")),
      ],
      mots: `lingüística | linguistique | Estudia lingüística. | Il étudie la linguistique.
etimología | étymologie | Busca la etimología. | Cherche l'étymologie.
préstamo lingüístico | emprunt (mot) | «Fútbol» es un préstamo lingüístico. | « Fútbol » est un emprunt.
dialecto | dialecte | Cada valle tiene su dialecto. | Chaque vallée a son dialecte.
gramática | grammaire | La gramática tiene su belleza. | La grammaire a sa beauté.
sintaxis | syntaxe | La sintaxis es compleja. | La syntaxe est complexe.
tilde | accent écrit | Falta la tilde. | Il manque l'accent.
diéresis | tréma | «Pingüino» lleva diéresis. | « Pingüino » porte un tréma.
coma | virgule ; coma | Una coma puede salvar una vida. | Une virgule peut sauver une vie.
punto y coma | point-virgule | Nadie usa ya el punto y coma. | Plus personne n'utilise le point-virgule.
comillas | guillemets | Ponlo entre comillas. | Mets-le entre guillemets.
traductor | traducteur | El traductor es también autor. | Le traducteur est aussi un auteur.
traicionero | traître | Es un verbo traicionero. | C'est un verbe traître.
matizable | à nuancer | Esa afirmación es matizable. | Cette affirmation est à nuancer.
inefable | indicible | Sintió una alegría inefable. | Il a ressenti une joie indicible.
en sentido figurado | au sens figuré | Lo dije en sentido figurado. | Je l'ai dit au sens figuré.`,
      d: dial("Sauvé par une virgule", 1.48, "A=mateo,B=hugo", `A | ¿Conoces la historia del rey y la coma? | Tu connais l'histoire du roi et de la virgule ?
B | Sorpréndeme. | Étonne-moi.
A | El rey escribe: «Perdón imposible, ejecutar al preso». | Le roi écrit : « Pardon impossible, exécuter le prisonnier ».
B | Mala suerte. | Pas de chance.
A | El mensajero mueve la coma: «Perdón, imposible ejecutar al preso». | Le messager déplace la virgule : « Pardon, impossible d'exécuter le prisonnier ».
B | O sea, que la gramática salva vidas. | Donc la grammaire sauve des vies.
A | Y las complica. «Vamos a comer, Diego» y «Vamos a comer Diego» no son la misma cena. | Et elle les complique. « On va manger, Diego » et « On va manger Diego », ce n'est pas le même dîner.`, `Qu'a fait le messager ? | Il a déplacé la virgule | Il a brûlé la lettre | Il a libéré le prisonnier lui-même
Quelle est la différence entre les deux dîners ? | Diego est invité, ou il est au menu | Le lieu change | L'heure change`),
    }),
    lecon("universidad-5", "Résumer sans trahir", "a juicio del autor", {
      n: [
        note("Rendre la pensée d'un autre sans la prendre à son compte : <b>a juicio del autor</b>, <b>según sostiene</b>, <b>a decir de</b>. Et choisir le verbe : <b>afirma</b> (neutre), <b>sostiene</b> (il défend), <b>pretende</b> (tu n'y crois pas), <b>demuestra</b> (tu y crois).", "A juicio del autor, la crisis era evitable.", "De l'avis de l'auteur, la crise était évitable.",
          q("Tu n'es pas convaincu par l'auteur :", "pretende que | demuestra que | prueba que"),
          t("A ___ del autor, no hay solución.", "De l'avis de l'auteur, il n'y a pas de solution.", "juicio")),
        note("Condenser : on remplace une phrase entière par un <b>nom</b> qui l'attrape. « Los precios subieron. <b>Dicha subida</b>… » ou « <b>este fenómeno</b>, <b>tal decisión</b>, <b>semejante postura</b>… » On évite ainsi de répéter.", "Tal decisión sorprendió a todos.", "Une telle décision surprit tout le monde.",
          t("Dimitió. ___ decisión sorprendió. (telle)", "Il démissionna. Une telle décision surprit.", "Tal", "Dicha", "Semejante"),
          q("« Los alumnos protestaron. … duró un mes. »", "Dicha protesta | El dicho alumno | Lo protestado")),
      ],
      mots: `síntesis | synthèse | Es una síntesis excelente. | C'est une excellente synthèse.
condensar | condenser | Hay que condensar cinco páginas en una. | Il faut condenser cinq pages en une.
parafrasear | paraphraser | Mejor parafrasear que copiar. | Mieux vaut paraphraser que copier.
bibliografía | bibliographie | Falta la bibliografía. | Il manque la bibliographie.
nota al pie | note de bas de page | Lo aclara una nota al pie. | Une note de bas de page l'explique.
corpus | corpus | El corpus incluye cien cartas. | Le corpus comprend cent lettres.
semejante | pareil, semblable | Nunca vi semejante error. | Je n'ai jamais vu une erreur pareille.
extrapolar | extrapoler | No conviene extrapolar los datos. | Il ne faut pas extrapoler les données.
inferir | inférer, déduire | De ahí podemos inferir la causa. | On peut en déduire la cause.
postulado | postulat | Parte de un postulado falso. | Il part d'un postulat faux.
corroborar | corroborer | Otro estudio puede corroborar la idea. | Une autre étude peut corroborer l'idée.
empírico | empirique | Falta un estudio empírico. | Il manque une étude empirique.
sucinto | succinct | Hizo un resumen sucinto. | Il fit un résumé succinct.
prolijo | prolixe | Su estilo es prolijo. | Son style est prolixe.
soslayado | esquivé, éludé | Es un problema soslayado por todos. | C'est un problème éludé par tous.
a juicio de | de l'avis de | A juicio de muchos, tiene razón. | De l'avis de beaucoup, il a raison.`,
      l: lect("Compte rendu d'un livre sur la lenteur", "En su último ensayo, la autora sostiene que la prisa no es una consecuencia de la vida moderna, sino su ideología. A su juicio, hemos confundido la velocidad con la importancia: quien no corre parece no tener nada que hacer. Dicha confusión explicaría, según ella, desde la comida rápida hasta los mensajes sin saludo. El argumento seduce, aunque se apoya en un corpus discutible, a saber, las quejas de sus propios amigos. Tampoco se detiene en quienes corren por necesidad, no por moda. Con todo, el libro cumple lo que promete. Lo terminé en cuatro meses; no recuerdo mejor homenaje a su tesis.", "Dans son dernier essai, l'autrice soutient que la hâte n'est pas une conséquence de la vie moderne, mais son idéologie. À son avis, nous avons confondu la vitesse et l'importance : qui ne court pas semble n'avoir rien à faire. Cette confusion expliquerait, selon elle, aussi bien la restauration rapide que les messages sans bonjour. L'argument séduit, bien qu'il s'appuie sur un corpus discutable, à savoir les plaintes de ses propres amis. Elle ne s'arrête pas non plus sur ceux qui courent par nécessité, et non par mode. Malgré tout, le livre tient sa promesse. Je l'ai fini en quatre mois ; je ne vois pas de meilleur hommage à sa thèse.", `Quelle est la thèse de l'autrice ? | La hâte est une idéologie | Il faut manger lentement | Les amis se plaignent trop
Quelle critique lui fait-on ? | Ses preuves sont fragiles | Le livre est trop court | Elle court trop
Quel est le trait final ? | Il a lu le livre très lentement | Il ne l'a pas fini | Il l'a lu en courant`),
    }),
  ],
  mission: { titre: "Mission : la soutenance", lieu: "Aula Magna", role: "préside le jury avec un grand sourire", lignes: [
    dit("Bienvenido. Su tesis: «Elogio de la pereza». Preséntela.", "Bienvenue. Votre thèse : « Éloge de la paresse ». Présentez-la."),
    choix(["Cabría preguntarse si descansar es perder el tiempo.", "Un inicio prudente y elegante.", "Un début prudent et élégant."], ["!Pues nada, que me mola dormir.", "Aquí se espera otro registro.", "Soutenance = soutenu : cabría preguntarse si…"]),
    dit("Una profesora objeta: «El trabajo dignifica».", "Une professeure objecte : « Le travail rend digne »."),
    choix(["Ahora bien, una cosa no quita la otra.", "Buena respuesta.", "Bonne réponse."], ["Si bien es cierto, la dignidad no depende del cansancio.", "¡Contundente!", "Percutant !"], ["!Si bien sea cierto, discrepo.", "Atención al modo…", "Si bien + indicatif : si bien es cierto."]),
    dit("Dé una prueba o un ejemplo.", "Donnez une preuve ou un exemple."),
    libre("Donne un exemple (Por ejemplo…, A raíz de…, Un estudio…)", "(ejemplo|estudio|raiz|caso|cuando|datos|segun|newton|muestra)", "Por ejemplo, muchas ideas nacen durante una siesta.", "El tribunal toma nota… y bosteza con respeto.", "Le jury prend note… et bâille avec respect."),
    dit("¿No es una falacia? Los perezosos siempre dicen eso.", "N'est-ce pas un sophisme ? Les paresseux disent toujours ça."),
    choix(["Aun siendo perezoso, un argumento puede ser válido.", "Refutada, profesora.", "Réfutée, professeure."], ["!Aún ser perezoso, puede ser válido.", "Falta algo.", "Même en étant : aun siendo."]),
    dit("Terminada la exposición, ¿cuál es su conclusión?", "L'exposé terminé, quelle est votre conclusion ?"),
    libre("Conclus en une phrase", "\\S+ \\S+ \\S+ \\S+", "Bien mirado, descansar es la forma más discreta de pensar.", "El tribunal se retira a deliberar… en el sofá.", "Le jury se retire pour délibérer… sur le canapé."),
    dit("Enhorabuena, doctor. ¿Unas palabras?", "Félicitations, docteur. Quelques mots ?"),
    choix(["No sabe lo contento que estoy.", "¡Sobresaliente!", "Mention très bien !"], ["!No sabe el contento que soy.", "Casi sobresaliente.", "Lo + adjectif + que ; et l'humeur du moment, c'est estar : lo contento que estoy."]),
  ] },
});

// ───────────────────────────── 5. LE PARLEMENT ─────────────────────────────
window.QUARTIERS_C2.push({
  id: "parlamento", nom: "El Parlamento", situation: "Discours et art de convaincre", niveau: "C2", guide: "carmen", dessin: "parlamento", couleur: "#8a2438",
  bonjour: ["Señorías, un poco de silencio, por favor.", "J'écris des discours pour les autres. Je t'apprends les ficelles : pour convaincre, et surtout pour ne plus te laisser avoir."],
  lecons: [
    lecon("parlamento-1", "Ouvrir un discours", "tengo el honor de…", {
      r: redac("Un discours", 75, "Tu inaugures quelque chose de tout petit (un banc, un arbre, une cafetière au bureau) avec un vrai grand discours.", [
      ["Interpelle ton public", "\\b(senoras|senores|amigos|amigas|vecinos|companeros|queridos)\\b", "Señoras y señores, vecinos y vecinas:"],
      ["Utilise un rythme en trois temps", "\\b(\\w+) (\\w+ ){0,6}\\1 (\\w+ ){0,6}\\1\\b", "Aquí descansaremos, aquí discutiremos, aquí nos perdonaremos."],
      ["Fais une fausse modestie ou une prétérition", "\\b(no voy a|no les hablare de|no dire que|no hace falta (que )?(recordar|recuerde|decir|diga)|permitanme)\\b", "No voy a recordar cuánto ha costado."],
      ["Lance un appel final", "\\b(que viva|viva|sentemonos|brindemos|cuidemoslo|adelante|les invito|hagamos)\\b", "¡Sentémonos!"]],
      "Queridos vecinos: Permítanme unas palabras, porque los grandes días no abundan. Hoy inauguramos un banco. No voy a recordar que tardó cuatro años, ni que costó tres reuniones y dos amistades. Prefiero hablar de lo que será. Aquí descansaremos, aquí discutiremos, aquí nos perdonaremos. Aquí se sentará quien espera y quien ya no espera a nadie. Hay monumentos que se miran; este, en cambio, nos sostiene. Y un pueblo, al fin y al cabo, no es más que eso: gente que se hace sitio. ¡Sentémonos!",
      "Chers voisins, permettez-moi quelques mots, car les grands jours sont rares. Aujourd'hui, nous inaugurons un banc. Je ne vais pas rappeler qu'il a mis quatre ans, ni qu'il a coûté trois réunions et deux amitiés. Je préfère parler de ce qu'il sera. Ici nous nous reposerons, ici nous nous disputerons, ici nous nous pardonnerons. Ici s'assiéra celui qui attend et celui qui n'attend plus personne. Il y a des monuments qu'on regarde ; celui-ci, en revanche, nous soutient. Et un village, au fond, n'est que cela : des gens qui se font de la place. Asseyons-nous !"),
      n: [
        note("Les ficelles de l'orateur : la <b>répétition</b> (anáfora : <b>por los que…, por los que…</b>), le <b>rythme en trois</b> (sangre, sudor y lágrimas), la <b>question sans réponse</b> (<b>¿acaso no merecemos más?</b>). <b>Acaso</b> = est-ce que par hasard.", "¿Acaso no lo sabíamos?", "Ne le savions-nous pas, au fond ?",
          q("« ¿Acaso… ? » introduit :", "une question rhétorique | une vraie demande | un ordre"),
          q("« Trabajo, trabajo y trabajo » joue sur :", "la répétition | l'ironie | la rime")),
        note("Le <b>nous</b> du pouvoir : <b>debemos</b>, <b>tenemos que</b> inclut le public. Le <b>se</b> impersonnel cache le responsable : <b>se han cometido errores</b> (des erreurs ont été commises… par qui ?). Écoute bien qui manque !", "Se han cometido errores.", "Des erreurs ont été commises.",
          q("Qui est responsable dans « se han cometido errores » ?", "on ne le dit pas, exprès | nous | le public"),
          q("Phrase la plus honnête :", "He cometido un error. | Se cometió un error. | Hubo errores.")),
      ],
      mots: `discurso | discours | Fue un discurso breve. | Ce fut un discours bref.
orador | orateur | Es un gran orador. | C'est un grand orateur.
oratoria | art oratoire | Da clases de oratoria. | Il donne des cours d'art oratoire.
acaso | par hasard, peut-être | ¿Acaso lo dudas? | En douterais-tu, par hasard ?
señorías | mesdames et messieurs les députés | Señorías, votemos. | Mesdames et messieurs les députés, votons.
diputado | député | El diputado se durmió. | Le député s'est endormi.
escaño | siège (de député) | Perdió su escaño. | Il a perdu son siège.
mayoría absoluta | majorité absolue | Ganó por mayoría absoluta. | Il a gagné à la majorité absolue.
minoría | minorité | Defiende a la minoría. | Il défend la minorité.
tribuna | tribune | Subió a la tribuna. | Il est monté à la tribune.
ciudadanía | citoyens, citoyenneté | La ciudadanía exige respuestas. | Les citoyens exigent des réponses.
arenga | harangue | Fue una arenga apasionada. | Ce fut une harangue passionnée.
persuadir | persuader | Lo quiso persuadir con datos. | Il a voulu le persuader avec des données.
promesa | promesse | Otra promesa vacía. | Encore une promesse vide.
elocuente | éloquent | Su silencio es elocuente. | Son silence est éloquent.
aplaudir | applaudir | El público no quiso aplaudir. | Le public n'a pas voulu applaudir.`,
      l: lect("Discours pour l'inauguration d'un banc", "Señorías, vecinas, vecinos: hoy no inauguramos una autopista, ni un estadio, ni un aeropuerto sin aviones. Hoy inauguramos un banco. ¿Acaso es poco? Por los que llegan cansados del trabajo, un banco. Por los que se enamoran sin dinero para un café, un banco. Por los que ya no pueden subir la cuesta de un tirón, un banco. Se han cometido errores en esta ciudad; yo mismo voté a favor de la fuente que no funciona. Pero sentarse juntos es el principio de toda democracia. Y ahora, si me lo permiten, voy a estrenarlo, porque llevo toda la mañana de pie.", "Mesdames et messieurs les élus, chères voisines, chers voisins : aujourd'hui, nous n'inaugurons pas une autoroute, ni un stade, ni un aéroport sans avions. Aujourd'hui, nous inaugurons un banc. Est-ce peu ? Pour ceux qui arrivent fatigués du travail, un banc. Pour ceux qui tombent amoureux sans argent pour un café, un banc. Pour ceux qui ne peuvent plus monter la côte d'une traite, un banc. Des erreurs ont été commises dans cette ville ; moi-même, j'ai voté pour la fontaine qui ne marche pas. Mais s'asseoir ensemble est le début de toute démocratie. Et maintenant, si vous me le permettez, je vais l'étrenner, car je suis debout depuis ce matin.", `Quelle figure structure le discours ? | La répétition de « por los que… un banco » | La rime | L'insulte
Quel aveu fait l'orateur ? | Il a voté pour la fontaine en panne | Il a volé le banc | Il n'aime pas la ville
Quel est l'effet de la dernière phrase ? | Humour et simplicité | Colère | Menace`),
    }),
    lecon("parlamento-2", "Décoder la langue de bois", "crecimiento negativo", {
      n: [
        note("L'<b>eufemismo</b> maquille : <b>crecimiento negativo</b> (récession), <b>reajuste de plantilla</b> (licenciements), <b>daños colaterales</b>, <b>flexibilizar</b> (moins protéger), <b>países en vías de desarrollo</b>. Réflexe : traduire en mots simples.", "Habrá un reajuste de plantilla.", "Il y aura un ajustement des effectifs (des licenciements).",
          q("« Crecimiento negativo » :", "ça baisse | ça monte lentement | c'est mauvais mais ça monte"),
          q("« Reajuste de plantilla » :", "des licenciements | un nouveau modèle | une réparation")),
        note("Répondre à côté : <b>eso no toca ahora</b> (ce n'est pas le moment), <b>y tú más</b> (et toi, c'est pire !), <b>no me consta</b> (pas à ma connaissance), <b>salirse por la tangente</b> (éluder). <b>No me consta</b> n'est pas « non »…", "No me consta.", "Pas à ma connaissance.",
          q("« No me consta » veut dire :", "je n'en ai pas connaissance (dit-il) | c'est faux | c'est constant"),
          q("L'argument « y tú más » consiste à :", "accuser l'autre au lieu de répondre | demander plus | remercier")),
      ],
      mots: `eufemismo | euphémisme | «Reajuste» es un eufemismo. | « Ajustement » est un euphémisme.
crecimiento negativo | croissance négative | Lo llaman crecimiento negativo. | Ils appellent ça croissance négative.
recorte | coupe (budgétaire) | Anunció otro recorte. | Il a annoncé une nouvelle coupe.
plantilla | effectifs, personnel | Redujeron la plantilla. | Ils ont réduit les effectifs.
me consta | je sais de source sûre | Me consta que lo intentó. | Je sais de source sûre qu'il a essayé.
tangente | tangente | Se salió por la tangente. | Il a éludé la question.
demagogia | démagogie | Eso es pura demagogia. | C'est de la pure démagogie.
populismo | populisme | Lo acusan de populismo. | On l'accuse de populisme.
cinismo | cynisme | ¡Qué cinismo! | Quel cynisme !
hipocresía | hypocrisie | No soporto la hipocresía. | Je ne supporte pas l'hypocrisie.
eludir | éluder | No puede eludir el tema. | Il ne peut pas éluder le sujet.
tergiversar | déformer (des propos) | No quiera tergiversar mis palabras. | N'essayez pas de déformer mes propos.
encubrir | couvrir, dissimuler | Trató de encubrir el error. | Il a essayé de dissimuler l'erreur.
transparencia | transparence | Pedimos transparencia. | Nous demandons de la transparence.
rendir cuentas | rendre des comptes | Tendrá que rendir cuentas. | Il devra rendre des comptes.
cortina de humo | écran de fumée | Es una cortina de humo. | C'est un écran de fumée.`,
      d: dial("Questions au conseiller", 1.5, "A=marta,B=javier", `A | Señor concejal, ¿ha cerrado usted la biblioteca? | Monsieur le conseiller, avez-vous fermé la bibliothèque ?
B | Hemos optimizado su horario de apertura. | Nous avons optimisé ses horaires d'ouverture.
A | ¿Cuántas horas abre? | Elle ouvre combien d'heures ?
B | Un número muy eficiente. | Un nombre très efficace.
A | ¿Cero? | Zéro ?
B | No me gustaría entrar en tecnicismos. | Je n'aimerais pas entrer dans des détails techniques.
A | ¿Es cierto que ahora hay allí una pastelería de su cuñado? | Est-il vrai qu'il y a maintenant à la place une pâtisserie de votre beau-frère ?
B | No me consta que sea una pastelería. Es más bien una panadería. | À ma connaissance, ce n'est pas une pâtisserie. C'est plutôt une boulangerie.`, `Que signifie « optimizado » ici ? | Fermée | Améliorée | Agrandie
Que confirme-t-il sans le vouloir ? | L'affaire avec son beau-frère | Le budget | L'ouverture du soir`),
    }),
    lecon("parlamento-3", "Négocier un accord", "tender puentes", {
      n: [
        note("Diplomatie : <b>tender puentes</b> (jeter des ponts), <b>ceder terreno</b>, <b>llegar a un punto muerto</b> (être dans l'impasse), <b>limar asperezas</b> (arrondir les angles), <b>dar el brazo a torcer</b> (céder, au négatif : <b>no da su brazo a torcer</b>).", "Hay que limar asperezas.", "Il faut arrondir les angles.",
          q("« No da su brazo a torcer » :", "Il ne cède jamais | Il s'est cassé le bras | Il aide toujours"),
          q("« Un punto muerto » :", "une impasse | un point final | un accord")),
        note("Proposer sans imposer : <b>¿qué le parecería si</b> + subj. imparfait…?, <b>no estaría de más</b> + infinitif (ça ne ferait pas de mal de), <b>siempre que</b> + subjonctif (du moment que), <b>a cambio de</b> (en échange de).", "No estaría de más escucharlos.", "Ça ne ferait pas de mal de les écouter.",
          q("¿Qué le parecería si lo ___?", "aplazáramos | aplazamos ayer | aplazaremos"),
          t("Acepto ___ cambio de un favor.", "J'accepte en échange d'un service.", "a")),
      ],
      mots: `tender puentes | jeter des ponts | Hay que tender puentes. | Il faut jeter des ponts.
limar asperezas | arrondir les angles | Cenaron para limar asperezas. | Ils ont dîné pour arrondir les angles.
punto muerto | impasse ; point mort | La negociación está en punto muerto. | La négociation est dans l'impasse.
torcer | tordre | No da su brazo a torcer. | Il ne cède jamais.
dilatar | faire traîner | Quieren dilatar la decisión. | Ils veulent faire traîner la décision.
a cambio de | en échange de | Lo hizo a cambio de nada. | Il l'a fait en échange de rien.
no estaría de más | ça ne ferait pas de mal | No estaría de más probar. | Ça ne ferait pas de mal d'essayer.
mediador | médiateur | Necesitamos un mediador. | Nous avons besoin d'un médiateur.
conciliar | concilier | Es difícil conciliar ambas ideas. | C'est difficile de concilier les deux idées.
consenso | consensus | Buscan un consenso. | Ils cherchent un consensus.
concesión | concession | Hizo una concesión. | Il a fait une concession.
alianza | alliance | Rompieron la alianza. | Ils ont rompu l'alliance.
tregua | trêve | Pidieron una tregua. | Ils ont demandé une trêve.
intransigente | intransigeant | No seas tan intransigente. | Ne sois pas si intransigeant.
zanjar | trancher, régler | Hay que zanjar el asunto. | Il faut régler l'affaire.
in extremis | in extremis | Firmaron in extremis. | Ils ont signé in extremis.`,
      l: lect("Le traité de la tortilla", "Tras cuarenta años de punto muerto, los partidarios de la tortilla con cebolla y los de la tortilla sin cebolla se reunieron anoche en terreno neutral: una pizzería. Los primeros no daban su brazo a torcer; los segundos amenazaban con levantarse de la mesa. A las tres de la madrugada, la mediadora, doña Elena, de ochenta y un años, propuso una salida: dos tortillas, a cambio de que nadie volviera a mencionar el chorizo. El acuerdo se firmó in extremis. «Hemos limado asperezas», declaró, limpiándose las manos. Fuentes cercanas a la cocina aseguran que ella, a escondidas, le puso cebolla a las dos.", "Après quarante ans d'impasse, les partisans de la tortilla à l'oignon et ceux de la tortilla sans oignon se sont réunis hier soir en terrain neutre : une pizzeria. Les premiers ne cédaient pas ; les seconds menaçaient de quitter la table. À trois heures du matin, la médiatrice, madame Elena, quatre-vingt-un ans, a proposé une issue : deux tortillas, à condition que personne ne reparle jamais du chorizo. L'accord a été signé in extremis. « Nous avons arrondi les angles », a-t-elle déclaré en s'essuyant les mains. Des sources proches de la cuisine assurent qu'en cachette, elle a mis de l'oignon dans les deux.", `Où a lieu la négociation ? | Dans une pizzeria | Au parlement | Chez Elena
Quelle contrepartie est exigée ? | Ne plus parler du chorizo | Payer le dîner | Interdire l'oignon
La médiatrice est-elle neutre ? | Non, elle a triché | Oui | On ne sait pas`),
    }),
    lecon("parlamento-4", "Le trait d'esprit", "una cosa es… y otra…", {
      n: [
        note("La pique élégante : <b>una cosa es… y otra muy distinta…</b> (une chose est de…, une autre de…), <b>dicho sea de paso</b> (soit dit en passant), <b>por no decir</b> (pour ne pas dire), <b>con el debido respeto</b> (sauf votre respect : attention, ça va piquer).", "Es prudente, por no decir cobarde.", "Il est prudent, pour ne pas dire lâche.",
          q("« Con el debido respeto… » annonce souvent :", "une critique | un cadeau | une excuse sincère"),
          t("Dicho ___ de paso, llega tarde.", "Soit dit en passant, il est en retard.", "sea")),
        note("La <b>litote</b> : dire moins pour dire plus. <b>No es precisamente un genio</b> (ce n'est pas exactement un génie), <b>no anda sobrado de tiempo</b>, <b>no es moco de pavo</b> (ce n'est pas rien, familier).", "No es precisamente barato.", "Ce n'est pas précisément donné.",
          q("« No es precisamente rápido » :", "il est lent | il est assez rapide | il est précis"),
          q("« Tres idiomas no es moco de pavo » :", "Trois langues, ce n'est pas rien | C'est dégoûtant | C'est très peu")),
      ],
      mots: `dicho sea de paso | soit dit en passant | Dicho sea de paso, es mi primo. | Soit dit en passant, c'est mon cousin.
por no decir | pour ne pas dire | Es difícil, por no decir imposible. | C'est difficile, pour ne pas dire impossible.
con el debido respeto | sauf votre respect | Con el debido respeto, se equivoca. | Sauf votre respect, vous vous trompez.
precisamente | justement, précisément | No es precisamente un santo. | Ce n'est pas précisément un saint.
moco de pavo | (ce n'est pas) rien | Eso no es moco de pavo. | Ce n'est pas rien.
réplica | réplique, riposte | Tiene derecho a réplica. | Il a un droit de réponse.
pulla | pique | Le lanzó una pulla. | Elle lui a lancé une pique.
sagaz | perspicace | Es una periodista sagaz. | C'est une journaliste perspicace.
mordaz | mordant, caustique | Tiene un humor mordaz. | Il a un humour mordant.
desliz | faux pas, écart | Fue un pequeño desliz. | Ce fut un petit faux pas.
altivo | hautain | Me miró altivo. | Il m'a regardé, hautain.
modestia | modestie | Dejemos la modestia aparte. | Laissons la modestie de côté.
adular | flatter | No me intentes adular. | N'essaie pas de me flatter.
halago | compliment, flatterie | Gracias por el halago. | Merci pour le compliment.
sonrojarse | rougir | Es incapaz de sonrojarse. | Il est incapable de rougir.
salida ingeniosa | bon mot | Siempre tiene una salida ingeniosa. | Il a toujours un bon mot.`,
      d: dial("Duel à la tribune", 1.5, "A=carmen,B=pablo,C=elena", `A | Con el debido respeto, su programa cabe en una servilleta. | Sauf votre respect, votre programme tient sur une serviette en papier.
B | Y el suyo, dicho sea de paso, ni con tres manteles se entiende. | Et le vôtre, soit dit en passant, même avec trois nappes on n'y comprend rien.
A | Una cosa es ser breve y otra muy distinta no tener nada que decir. | Une chose est d'être bref, une autre de n'avoir rien à dire.
B | Tiene razón. Y usted no es precisamente breve. | Vous avez raison. Et vous n'êtes pas précisément brève.
C | Señorías, llevan una hora. ¿Se vota o se cena? | Mesdames et messieurs, ça fait une heure. On vote ou on dîne ?
A | Propongo cenar. | Je propose de dîner.
B | Apoyo la moción. | J'appuie la motion.
C | Primer acuerdo de la legislatura. | Premier accord de la législature.`, `Que reproche Pablo à Carmen ? | D'être longue et confuse | D'être brève | De mentir
Sur quoi s'accordent-ils ? | Le dîner | Le budget | La loi`),
    }),
    lecon("parlamento-5", "Répondre sous le feu", "no me ha dejado terminar", {
      n: [
        note("Tenir tête sans crier : <b>Permítame que termine</b> (laissez-moi finir), <b>Con todos mis respetos</b>, <b>No ponga en mi boca palabras que no he dicho</b>. <b>Permitir que</b>, <b>dejar que</b> + subjonctif.", "No ponga en mi boca lo que no he dicho.", "Ne me faites pas dire ce que je n'ai pas dit.",
          t("Permítame que se lo ___. (explicar)", "Permettez-moi de vous l'expliquer.", "explique"),
          q("On déforme tes propos :", "No ponga palabras en mi boca. | Tiene usted buena boca. | Cierre la boca.")),
        note("Esquiver en élégance, ou repérer l'esquive : <b>Me alegra que me haga esa pregunta</b> (je gagne du temps), <b>Lo verdaderamente importante es…</b> (je change de sujet), <b>No me consta</b> (je ne suis pas au courant… officiellement).", "Me alegra que me haga esa pregunta.", "Je suis ravi que vous me posiez cette question.",
          q("« Lo verdaderamente importante es otra cosa » :", "Il esquive la question | Il répond franchement | Il s'excuse"),
          t("Me alegra que me ___ esa pregunta. (hacer, usted)", "Je suis ravi que vous me posiez la question.", "haga")),
      ],
      mots: `alusión | allusion, mise en cause | Pido la palabra por alusión personal. | Je demande la parole car j'ai été mis en cause.
contraataque | contre-attaque | Preparó un contraataque verbal. | Il prépara une contre-attaque verbale.
evasiva | réponse évasive | Respondió con otra evasiva. | Il répondit par une autre esquive.
comparecencia | audition, déclaration publique | La comparecencia duró dos horas. | L'audition dura deux heures.
bancada | travée, groupe de députés | Aplaudió toda la bancada. | Toute la travée applaudit.
hemiciclo | hémicycle | El hemiciclo estaba medio vacío. | L'hémicycle était à moitié vide.
abucheo | huées | Se oyó un largo abucheo. | On entendit de longues huées.
improperio | injure | Retiró el improperio. | Il retira l'injure.
intachable | irréprochable | Su conducta es intachable. | Sa conduite est irréprochable.
desfachatez | culot, effronterie | ¡Qué desfachatez! | Quel culot !
tergiversación | déformation des propos | Eso es una tergiversación. | C'est une déformation de mes propos.
cesión | concession, cession | No habrá ninguna cesión más. | Il n'y aura plus aucune concession.
bajeza | bassesse | Eso es una bajeza. | C'est une bassesse.
retractarse | se rétracter | No piensa retractarse. | Il n'a pas l'intention de se rétracter.
encararse con | affronter, tenir tête à | Se atrevió a encararse con el ministro. | Il osa tenir tête au ministre.
salvar los muebles | sauver les meubles | Solo intenta salvar los muebles. | Il essaie seulement de sauver les meubles.`,
      d: dial("Séance de questions", 1.3, "A=elena,B=javier", `A | Señor ministro, ¿dónde está el puente que prometió? | Monsieur le ministre, où est le pont que vous avez promis ?
B | Me alegra que me haga esa pregunta. | Je suis ravi que vous me posiez cette question.
A | Es la sexta vez que se la hago. | C'est la sixième fois que je vous la pose.
B | Lo verdaderamente importante es el río. | Ce qui importe vraiment, c'est la rivière.
A | El río ya estaba, señoría. | La rivière était déjà là, cher collègue.
B | Permítame que termine: gracias a este Gobierno, sigue estando. | Laissez-moi finir : grâce à ce gouvernement, elle y est toujours.
A | ¿Es usted consciente de su desfachatez? | Avez-vous conscience de votre culot ?
B | No me consta. | Je n'en ai pas connaissance.
A | Entonces, ¿habrá puente o no? | Alors, il y aura un pont, oui ou non ?
B | Habrá, sin ninguna duda, dos orillas. | Il y aura, sans aucun doute, deux rives.`, `Comment le ministre esquive-t-il ? | Il parle de la rivière | Il quitte la salle | Il accuse les travaux
De quoi se vante-t-il ? | D'une chose qu'il n'a pas faite | D'avoir fini le pont | D'avoir nagé
Que veut dire « habrá dos orillas » ? | Il n'y aura pas de pont | Il y aura deux ponts | Le pont est prêt`),
    }),
  ],
  mission: { titre: "Mission : ton discours", lieu: "Tribuna del Parlamento", role: "a écrit la moitié du discours, le reste est à toi", lignes: [
    dit("Trescientos escaños te miran. Abre con fuerza.", "Trois cents sièges te regardent. Ouvre avec force."),
    libre("Ouvre ton discours", "(senori|ciudadan|vecin|amig|honor|buen|hoy|querid)", "Señorías, hoy vengo a hablar de los que no tienen voz.", "Se ha hecho el silencio.", "Le silence s'est fait."),
    dit("Ahora, una pregunta retórica.", "Maintenant, une question rhétorique."),
    choix(["¿Acaso no merecen una biblioteca abierta?", "Alguien aplaude al fondo.", "Quelqu'un applaudit au fond."], ["!¿Merecen acaso qué hora es?", "Son las once, señoría.", "Ex. : ¿Acaso no merecen… ?"]),
    dit("Un diputado grita: «¡Y ustedes más!»", "Un député crie : « Et vous, c'est pire ! »"),
    choix(["Con el debido respeto, eso no es una respuesta.", "¡Bravo!", "Bravo !"], ["!¡Cierra el pico, tío!", "Te llaman al orden.", "Dans l'hémicycle, on pique avec élégance : con el debido respeto…"], ["Entiendo que quiera salirse por la tangente.", "¡Qué pulla!", "Quelle pique !"]),
    dit("Dicen que habrá «crecimiento negativo». Tradúcelo al público.", "On dit qu'il y aura une « croissance négative ». Traduis-le au public."),
    choix(["Dicho en claro: la economía va a caer.", "Transparencia, por fin.", "De la transparence, enfin."], ["!Dicho en claro: creceremos, pero con mal humor.", "¡Ja! No exactamente.", "Crecimiento negativo = ça baisse."]),
    dit("Tiende la mano a la oposición.", "Tends la main à l'opposition."),
    choix(["¿Qué les parecería si lo votáramos juntos?", "Se miran. Dudan. Asienten.", "Ils se regardent. Hésitent. Acquiescent."], ["!¿Qué les parecería si lo votamos juntos ayer?", "¿Ayer?", "Qué le parecería si + subjonctif imparfait : votáramos."]),
    dit("Termina con un ritmo de tres.", "Termine sur un rythme en trois."),
    libre("Trois mots ou trois phrases", "\\S+.*(,|\\by\\b).*\\S+", "Trabajo, respeto y memoria.", "Todo el hemiciclo en pie. Hasta el que dormía.", "Tout l'hémicycle debout. Même celui qui dormait."),
  ] },
});

// ───────────────────────────── 6. LE BELVÉDÈRE ─────────────────────────────
window.QUARTIERS_C2.push({
  id: "mirador", nom: "El Mirador de las Letras", situation: "Trouver ta voix en espagnol", niveau: "C2", guide: "hugo", dessin: "mirador", couleur: "#c8553a",
  bonjour: ["Mira hasta dónde has llegado.", "D'ici on voit toutes les villes, jusqu'au Café del Sol. Dernier quartier : on lit beau, on écrit vrai, et on se dit au revoir comme il faut."],
  lecons: [
    lecon("mirador-1", "Décrire un paysage", "a lo lejos, el mar", {
      n: [
        note("Peindre avec des verbes : la route <b>serpentea</b>, la ville <b>se extiende</b>, le clocher <b>se alza</b> (se dresse), la lumière <b>se derrama</b> (se répand), le vent <b>acaricia</b>. Évite <b>hay</b> et <b>es</b> partout : le décor bouge.", "Un campanario se alza entre los tejados.", "Un clocher se dresse entre les toits.",
          q("La route avance en courbes :", "serpentea | se alza | se derrama"),
          q("« El pueblo se extiende » :", "le village s'étend | le village s'éteint | le village s'entend")),
        note("Des sens mélangés : la <b>sinestesia</b> : <b>un silencio azul</b>, <b>una voz áspera</b>, <b>un verde chillón</b> (un vert criard). Lorca : <b>verde que te quiero verde</b>. L'image n'explique pas, elle fait sentir.", "Tenía una voz cálida.", "Elle avait une voix chaude.",
          q("« Un verde chillón » :", "un vert criard | un vert chilien | un vert doux"),
          q("« Un silencio azul » mélange :", "l'ouïe et la vue | le goût et l'odorat | deux couleurs")),
      ],
      mots: `alzarse | se dresser | Parece alzarse sobre el valle. | Il semble se dresser au-dessus de la vallée.
extenderse | s'étendre | La niebla empezó a extenderse. | Le brouillard a commencé à s'étendre.
serpentear | serpenter | Vimos el río serpentear. | Nous avons vu la rivière serpenter.
campanario | clocher | Suena el campanario. | Le clocher sonne.
álamo | peuplier | Cruje el viejo álamo. | Le vieux peuplier craque.
atardecer | tombée du jour | Llegamos al atardecer. | Nous sommes arrivés à la tombée du jour.
penumbra | pénombre | Leía en la penumbra. | Il lisait dans la pénombre.
resplandor | lueur, éclat | Vio un resplandor lejano. | Il a vu une lueur lointaine.
murmullo | murmure | Se oía el murmullo del agua. | On entendait le murmure de l'eau.
aroma | arôme, parfum | Llegaba un aroma a pan. | Un parfum de pain arrivait.
cálido | chaud, chaleureux | Es un color cálido. | C'est une couleur chaude.
chillón | criard | Lleva un rosa chillón. | Il porte un rose criard.
acariciar | caresser | Se dejó acariciar por el sol. | Il s'est laissé caresser par le soleil.
derramar | répandre, renverser | No vayas a derramar el vino. | Ne va pas renverser le vin.
lejanía | lointain | Se perdió en la lejanía. | Il s'est perdu dans le lointain.
tejado rojizo | toit rougeâtre | Brillaba cada tejado rojizo. | Chaque toit rougeâtre brillait.`,
      l: lect("Depuis le belvédère", "Al atardecer, la ciudad se quita el ruido como quien se quita los zapatos. Desde el mirador, los tejados parecen un rebaño dormido y el río, que de día trabaja, serpentea sin prisa entre los álamos. Un campanario se alza para recordar la hora a los que ya no la necesitan. Llega un aroma a pan, luego una guitarra, luego nada. A lo lejos, el mar es apenas una línea que alguien ha subrayado. Pienso en la primera palabra que aprendí de esta lengua, hola, y en lo grande que resultó ser la puerta que abría.", "À la tombée du jour, la ville enlève son bruit comme on enlève ses chaussures. Depuis le belvédère, les toits ressemblent à un troupeau endormi et la rivière, qui le jour travaille, serpente sans hâte entre les peupliers. Un clocher se dresse pour rappeler l'heure à ceux qui n'en ont plus besoin. Un parfum de pain arrive, puis une guitare, puis rien. Au loin, la mer n'est qu'une ligne que quelqu'un a soulignée. Je pense au premier mot que j'ai appris de cette langue, hola, et à quel point la porte qu'il ouvrait s'est révélée grande.", `À quoi les toits sont-ils comparés ? | À un troupeau endormi | À la mer | À des chaussures
Quelle image décrit la mer ? | Une ligne soulignée | Un miroir | Une porte
Que représente « hola » ? | La porte d'entrée dans la langue | La fin du voyage | Un prénom`),
    }),
    lecon("mirador-2", "Voix et points de vue", "pensó que ya era tarde", {
      n: [
        note("Le <b>style indirect libre</b> : la pensée du personnage se glisse dans le récit, sans « il pensa que » : <b>Miró el reloj. ¡Otra vez tarde! ¿Qué iba a decirle ahora?</b> Indices : imparfait, exclamations, <b>ahora</b> au passé.", "¿Y si no venía? No, vendría.", "Et s'il ne venait pas ? Si, il viendrait.",
          q("Qui parle dans « ¡Otra vez tarde! ¿Qué iba a decirle? » ?", "le personnage, à travers le récit | le lecteur | un voisin"),
          q("Au style direct, « ¿Qué iba a hacer ahora? » devient :", "«¿Qué voy a hacer ahora?» | «¿Qué hice ayer?» | «¿Qué hará él?»")),
        note("Dans les romans, dire « dit-il » autrement : <b>murmuró</b>, <b>balbuceó</b> (balbutia), <b>espetó</b> (lança sèchement), <b>masculló</b> (marmonna), <b>sentenció</b> (décréta), <b>repuso</b> (répliqua). Un verbe = un ton.", "«No pienso ir», masculló.", "« Je n'irai pas », marmonna-t-il.",
          q("Il parle entre ses dents :", "masculló | sentenció | exclamó"),
          q("« Espetó » :", "lança sèchement | chuchota | chanta")),
      ],
      mots: `narrador | narrateur | El narrador miente. | Le narrateur ment.
relato | récit | Es un relato breve. | C'est un récit bref.
murmurar | murmurer | La oí murmurar mi nombre. | Je l'ai entendue murmurer mon nom.
balbucear | balbutier | Solo pudo balbucear una excusa. | Il n'a pu que balbutier une excuse.
espetar | lancer sèchement | Se lo volvió a espetar. | Il le lui a encore lancé à la figure.
mascullar | marmonner | Le oí mascullar algo. | Je l'ai entendu marmonner quelque chose.
replicar | répliquer | No supo replicar. | Il n'a pas su répliquer.
asentir | acquiescer | Se limitó a asentir. | Il s'est contenté d'acquiescer.
suspirar | soupirer | Volvió a suspirar. | Il a encore soupiré.
encogerse de hombros | hausser les épaules | Le vi encogerse de hombros. | Je l'ai vu hausser les épaules.
fruncir el ceño | froncer les sourcils | Volvió a fruncir el ceño. | Il a encore froncé les sourcils.
mirada | regard | Bajó la mirada. | Il a baissé les yeux.
vacilar | hésiter ; plaisanter (familier) | Contestó sin vacilar. | Il a répondu sans hésiter.
intuir | pressentir | Pude intuir su miedo. | J'ai pu pressentir sa peur.
ensimismado | perdu dans ses pensées | Caminaba ensimismado. | Il marchait, perdu dans ses pensées.
desenlazar | dénouer | Supo desenlazar la intriga. | Il a su dénouer l'intrigue.`,
      l: lect("Le quai", "Marta miró el reloj de la estación. Las ocho y diez. ¿Y si no venía? Claro que vendría: él siempre llegaba tarde, era casi su manera de ser puntual. Un niño le preguntó si esperaba a alguien. «A un hermano», balbuceó, y la palabra le supo rara, como un idioma que uno habló de pequeño. El tren entró suspirando. Bajaron una monja, dos soldados, una guitarra. Detrás de la guitarra venía Pablo, más delgado, con el ceño fruncido de su padre. Se encogió de hombros. «Me equivoqué de andén», masculló. Diez años, pensó ella; diez años y eso era todo. Y se echó a reír, porque era exactamente lo que habría dicho siempre.", "Marta regarda l'horloge de la gare. Huit heures dix. Et s'il ne venait pas ? Bien sûr qu'il viendrait : il arrivait toujours en retard, c'était presque sa façon d'être ponctuel. Un enfant lui demanda si elle attendait quelqu'un. « Un frère », balbutia-t-elle, et le mot lui parut étrange en bouche, comme une langue qu'on a parlée petit. Le train entra en soupirant. En descendirent une religieuse, deux soldats, une guitare. Derrière la guitare venait Pablo, plus maigre, les sourcils froncés de son père. Il haussa les épaules. « Je me suis trompé de quai », marmonna-t-il. Dix ans, pensa-t-elle ; dix ans et c'était tout. Et elle se mit à rire, parce que c'était exactement ce qu'il aurait toujours dit.", `Qui pense « Claro que vendría » ? | Marta | L'enfant | Pablo
Pourquoi le mot « hermano » lui semble-t-il étrange ? | Elle ne l'a pas vu depuis dix ans | Elle n'a pas de frère | Elle parle une autre langue
Pourquoi rit-elle ? | Il n'a pas changé | Il est drôle avec sa guitare | Elle est nerveuse et fâchée`),
    }),
    lecon("mirador-3", "Écrire à ceux qu'on aime", "me haces falta", {
      r: redac("Lettre à celui que j'étais", 80, "Écris une lettre à la personne que tu étais le jour où tu as commencé l'espagnol.", [
      ["Adresse-toi à toi-même", "\\b(querid[oa])\\b", "Querido yo de entonces:"],
      ["Rappelle ce que tu ne savais pas", "\\b(no sabias|creias|pensabas|todavia no|aun no|ignorabas)\\b", "Todavía no sabías decir ni tu edad."],
      ["Raconte un moment du chemin", "\\b(recuerdo|un dia|la primera vez|aquel|aquella)\\b", "Recuerdo la primera vez que entendí una broma."],
      ["Donne un conseil (subjonctif ou impératif)", "\\bno te \\w+|\\b(ojala|te pido que|quiero que|cuando te)\\b", "No te avergüences de tus errores."],
      ["Termine tendrement", "\\b(abrazo|te espero|hasta pronto|con carino|gracias)\\b", "Te espero aquí. Un abrazo."]],
      "Querido yo de entonces: Todavía no sabías decir ni tu edad y ya querías entenderlo todo. Creías que un idioma era una pared; resultó ser una puerta, un poco dura al principio. Recuerdo la primera vez que me reí de una broma antes de traducirla. Nadie lo notó, pero aquel día cambió algo. Te equivocarás mil veces con el género de las palabras, y las palabras te perdonarán. No te avergüences, no tengas prisa y habla, aunque te tiemble la voz. Gracias por haber empezado cuando nadie te lo pedía. Te espero aquí. Un abrazo.",
      "Cher moi d'alors, tu ne savais même pas encore dire ton âge et tu voulais déjà tout comprendre. Tu croyais qu'une langue était un mur ; c'était en fait une porte, un peu dure au début. Je me souviens de la première fois où j'ai ri d'une blague avant de la traduire. Personne ne l'a remarqué, mais ce jour-là, quelque chose a changé. Tu te tromperas mille fois sur le genre des mots, et les mots te pardonneront. N'aie pas honte, ne sois pas pressé et parle, même si ta voix tremble. Merci d'avoir commencé alors que personne ne te le demandait. Je t'attends ici. Je t'embrasse."),
      n: [
        note("Les mots tendres et graves : <b>me haces falta</b> (tu me manques, j'ai besoin de toi), <b>te echo de menos</b>, <b>te acompaño en el sentimiento</b> (toutes mes condoléances), <b>me alegro en el alma</b> (je me réjouis du fond du cœur).", "Me haces mucha falta.", "Tu me manques beaucoup.",
          q("À quelqu'un en deuil :", "Te acompaño en el sentimiento. | Me alegro en el alma. | ¡Enhorabuena!"),
          t("Me ___ falta. (tú)", "Tu me manques.", "haces")),
        note("Aimer, en trois verbes : <b>querer</b> (le quotidien : te quiero), <b>amar</b> (fort, littéraire), <b>encantar</b> (adorer). Et <b>tener cariño a</b> (avoir de l'affection pour), <b>encariñarse con</b> (s'attacher à).", "Le tengo mucho cariño a este barrio.", "J'ai beaucoup d'affection pour ce quartier.",
          q("À ta mère, au téléphone :", "Te quiero, mamá. | Te amo locamente, mamá. | Me gustas, mamá."),
          t("Me he encariñado ___ esta ciudad.", "Je me suis attaché à cette ville.", "con")),
      ],
      mots: `hacer falta | manquer, être nécessaire | Me vas a hacer falta. | Tu vas me manquer.
cariño | affection ; chéri | Te lo digo con cariño. | Je te le dis avec affection.
encariñarse con | s'attacher à | Es fácil encariñarse con ellos. | C'est facile de s'attacher à eux.
ternura | tendresse | La miró con ternura. | Il l'a regardée avec tendresse.
entrañable | attachant, cher | Es un personaje entrañable. | C'est un personnage attachant.
consuelo | consolation | Es un pequeño consuelo. | C'est une petite consolation.
pésame | condoléances | Le di el pésame. | Je lui ai présenté mes condoléances.
luto | deuil | Está de luto. | Elle est en deuil.
nostalgia | nostalgie | Siente nostalgia del mar. | Il a la nostalgie de la mer.
anhelo | aspiration, désir profond | Era su mayor anhelo. | C'était son plus grand désir.
gratitud | gratitude | Siento una gratitud inmensa. | Je ressens une immense gratitude.
de todo corazón | de tout cœur | Lo digo de todo corazón. | Je le dis de tout cœur.
abrazo fuerte | grosse accolade, je t'embrasse | Un abrazo fuerte para todos. | Je vous embrasse tous bien fort.
huella imborrable | trace ineffaçable | Dejó una huella imborrable. | Il a laissé une trace ineffaçable.
brindar por | trinquer à | Quiero brindar por vosotros. | Je veux trinquer à vous.
querido lector | cher lecteur | Querido lector, esto se acaba. | Cher lecteur, c'est bientôt fini.`,
      l: lect("Lettre d'Elena à Pablo", "Querido Pablo: me dicen que por fin tocas en un teatro de verdad, con techo y con público que no son vacas. Me alegro en el alma. No podré ir; las piernas y yo hemos dejado de hablarnos. Pero abriré la ventana a las nueve, por si el viento tiene buen gusto. Aquí todo sigue igual: Javier protesta, Diego llega, a veces incluso al sitio correcto. El silencio de tu cuarto, que tanto pedí, resulta que desafina. No te digo que me haces falta, porque a mi edad una ya no pide, sugiere. Te sugiero, pues, que vengas el domingo. Habrá tortilla. Con cebolla. Un abrazo fuerte, Elena.", "Cher Pablo, on me dit que tu joues enfin dans un vrai théâtre, avec un toit et un public qui n'est pas fait de vaches. Je m'en réjouis du fond du cœur. Je ne pourrai pas venir ; mes jambes et moi, nous ne nous parlons plus. Mais j'ouvrirai la fenêtre à neuf heures, au cas où le vent aurait bon goût. Ici, rien ne change : Javier proteste, Diego arrive, parfois même au bon endroit. Le silence de ta chambre, que j'ai tant réclamé, eh bien il sonne faux. Je ne te dis pas que tu me manques, parce qu'à mon âge on ne demande plus, on suggère. Je te suggère donc de venir dimanche. Il y aura de la tortilla. Avec de l'oignon. Je t'embrasse fort, Elena.", `Pourquoi Elena ouvrira-t-elle la fenêtre ? | En espérant entendre le concert | Il fait chaud | Pour voir Diego
Que veut dire « el silencio desafina » ? | La musique de Pablo lui manque | La chambre est bruyante | Elle a acheté une guitare
Que demande-t-elle vraiment ? | Qu'il vienne la voir | De l'argent | Une recette`),
    }),
    lecon("mirador-4", "Se dire au revoir", "no es un adiós", {
      n: [
        note("Après toutes ces règles, la dernière : tu as le droit d'<b>hésiter</b>. Les natifs aussi se reprennent : <b>mejor dicho</b> (ou plutôt), <b>quiero decir</b> (je veux dire), <b>cómo lo diría</b> (comment dirais-je), <b>por así decirlo</b> (pour ainsi dire).", "Es un final, mejor dicho, un comienzo.", "C'est une fin, ou plutôt un début.",
          q("Tu te corriges en parlant :", "mejor dicho | peor dicho | dicho bien"),
          t("Es, por así ___, mi segunda casa.", "C'est, pour ainsi dire, ma deuxième maison.", "decirlo")),
        note("Garder l'espagnol vivant : lis, écoute, écris un peu <b>chaque jour</b>. <b>A fuerza de</b> + infinitif (à force de) : <b>a fuerza de escuchar, se entiende</b>. Et <b>poco a poco se llega lejos</b> : c'est comme ça que tu es arrivé ici.", "A fuerza de repetir, se aprende.", "À force de répéter, on apprend.",
          t("___ fuerza de leer, mejoré.", "À force de lire, j'ai progressé.", "a"),
          q("« Pour ainsi dire » :", "por así decirlo | para decir así que | por decir algo no")),
      ],
      mots: `mejor dicho | ou plutôt | Es mi amigo, mejor dicho, mi hermano. | C'est mon ami, ou plutôt mon frère.
por así decirlo | pour ainsi dire | Es, por así decirlo, un genio. | C'est, pour ainsi dire, un génie.
a fuerza de | à force de | Ganó a fuerza de paciencia. | Il a gagné à force de patience.
adiós definitivo | adieu définitif | No es un adiós definitivo. | Ce n'est pas un adieu définitif.
cumbre | sommet | Llegamos a la cumbre. | Nous sommes arrivés au sommet.
recorrido | parcours, trajet | Ha sido un largo recorrido. | Ç'a été un long parcours.
tropezar | trébucher | Es normal tropezar. | C'est normal de trébucher.
constancia | persévérance | La constancia lo es todo. | La persévérance est tout.
perseverar | persévérer | Hay que perseverar. | Il faut persévérer.
dominar | maîtriser | Llegarás a dominar la lengua. | Tu finiras par maîtriser la langue.
soltura | aisance | Habla con soltura. | Il parle avec aisance.
asomarse | se pencher, se montrer | Está prohibido asomarse. | Il est interdit de se pencher.
hasta siempre | adieu, à toujours | No digas adiós, di hasta siempre. | Ne dis pas adieu, dis à toujours.
rumbo a | en route vers | Salieron rumbo a casa. | Ils sont partis en direction de la maison.
umbral | seuil | Se detuvo en el umbral. | Il s'est arrêté sur le seuil.
renglón | ligne (d'écriture) | Falta el último renglón. | Il manque la dernière ligne.`,
      d: dial("Tout le monde au belvédère", 1.5, "A=lucia,B=mateo,C=carmen,D=hugo", `A | ¿Os acordáis de cuando solo sabía pedir un café con leche? | Vous vous souvenez quand il ne savait demander qu'un café au lait ?
B | Y me preguntaba cinco veces de qué andén salía el tren. | Et il me demandait cinq fois de quel quai partait le train.
C | Quería una camisa y me pidió una cama. | Il voulait une chemise et il m'a demandé un lit.
D | Y mirad ahora: entiende hasta las indirectas. | Et regardez maintenant : il comprend même les sous-entendus.
A | Entonces, ¿ya no nos necesita? | Alors, il n'a plus besoin de nous ?
B | Una lengua no se termina, mejor dicho, se estrena cada mañana. | Une langue ne se termine pas, ou plutôt, on l'étrenne chaque matin.
C | Pues mañana lo espero. Hay rebajas. | Eh bien demain, je l'attends. C'est les soldes.
D | No es un adiós. Es un hasta luego con muchas subordinadas. | Ce n'est pas un adieu. C'est un à bientôt avec beaucoup de subordonnées.`, `De qui parlent-ils ? | De toi, l'élève | De Pablo | D'un client perdu
Quelle confusion avait amusé Carmen ? | Camisa et cama | Café et leche | Tren et andén
Que veut dire Mateo ? | On n'a jamais fini d'apprendre une langue | Il faut se lever tôt | La langue est neuve`),
    }),
    lecon("mirador-5", "Le temps retrouvé", "olía a pan y a lluvia", {
      n: [
        note("Les cinq sens ouvrent la mémoire : <b>oler a</b>, <b>saber a</b>, <b>sonar a</b> (sentir, avoir le goût, faire penser à). Toujours <b>a</b>, sans article : <b>olía a pan</b>, <b>sabía a verano</b>.", "La casa olía a pan y a lluvia.", "La maison sentait le pain et la pluie.",
          t("Aquella sopa sabía ___ infancia.", "Cette soupe avait un goût d'enfance.", "a"),
          q("« Ça sent le brûlé » :", "Huele a quemado. | Huele el quemado. | Siente quemado.")),
        note("<b>Soler</b> à l'imparfait dit l'habitude perdue : <b>solía sentarse</b> aquí = il s'asseyait toujours ici. Et <b>quedar</b> dit ce qui reste : <b>apenas quedaba</b> el olor.", "Solíamos cenar en el patio.", "Nous dînions d'habitude dans la cour.",
          t("Mi abuelo ___ silbar al volver a casa. (soler)", "Mon grand-père sifflait d'habitude en rentrant.", "solía"),
          q("« Solía » marque :", "une habitude passée | une action unique | un ordre")),
      ],
      mots: `evocar | évoquer | Basta un olor para evocar una casa. | Une odeur suffit à évoquer une maison.
evocador | évocateur | Es un título evocador. | C'est un titre évocateur.
niñez | enfance | Pasó la niñez junto al río. | Il passa son enfance près de la rivière.
desdibujarse | s'estomper | Su cara empieza a desdibujarse. | Son visage commence à s'estomper.
reminiscencia | réminiscence | Es una reminiscencia de otra época. | C'est une réminiscence d'une autre époque.
tacto áspero | toucher rugueux | Recuerdo el tacto áspero de sus manos. | Je me souviens du toucher rugueux de ses mains.
jazmín | jasmin | El patio olía a jazmín. | La cour sentait le jasmin.
mecedora | fauteuil à bascule | La mecedora sigue junto a la ventana. | Le fauteuil à bascule est toujours près de la fenêtre.
desvencijado | délabré, branlant | Había un piano desvencijado. | Il y avait un piano délabré.
herrumbre | rouille | La verja está llena de herrumbre. | La grille est pleine de rouille.
verja | grille (portail) | Empujé la verja despacio. | Je poussai doucement la grille.
penumbroso | plongé dans la pénombre | Era un pasillo penumbroso. | C'était un couloir plongé dans la pénombre.
crepúsculo | crépuscule | Volvíamos con el crepúsculo. | Nous rentrions au crépuscule.
arrullo | berceuse, roucoulement | Me dormía con el arrullo del agua. | Je m'endormais bercé par l'eau.
irrecuperable | irrécupérable | Aquel tiempo es irrecuperable. | Ce temps-là est irrécupérable.
atesorar | garder comme un trésor | Hay que atesorar estos momentos. | Il faut garder ces moments comme un trésor.`,
      l: lect("La maison de la rue du Puits", "Volví a la casa cuarenta años después, con la llave oxidada y sin demasiadas esperanzas. La verja se quejó como solía. Todo era más pequeño: el patio, el limonero, la mecedora en la que mi abuela solía desgranar guisantes y chismes. Las voces se habían desdibujado; intenté evocar la suya y solo me vino el ruido de los guisantes al caer en el barreño. Iba a marcharme cuando empezó a llover, y entonces, del suelo, de las piedras, subió aquel olor. Olía a tierra, a jazmín, a merienda. Durante un segundo no hubo cuarenta años. Alguien, estoy seguro, me gritó desde la cocina que me limpiara los zapatos. Me los limpié.", "Je suis retourné à la maison quarante ans après, avec la clé rouillée et sans grand espoir. La grille s'est plainte comme à son habitude. Tout était plus petit : la cour, le citronnier, le fauteuil à bascule où ma grand-mère écossait d'habitude les petits pois et les commérages. Les voix s'étaient estompées ; j'ai essayé d'évoquer la sienne et seul m'est venu le bruit des petits pois tombant dans la bassine. J'allais partir quand il s'est mis à pleuvoir, et alors, du sol, des pierres, est montée cette odeur. Ça sentait la terre, le jasmin, le goûter. Pendant une seconde, il n'y a pas eu quarante ans. Quelqu'un, j'en suis sûr, m'a crié depuis la cuisine de m'essuyer les pieds. Je me les suis essuyés.", `Qu'est-ce qui ramène le souvenir ? | L'odeur après la pluie | Une photo | La voix de la voisine
Que reste-t-il de la voix de la grand-mère ? | Seulement le bruit des petits pois | Tout | Une chanson
Que montre la dernière phrase ? | Il redevient l'enfant qu'il était | Il est maniaque | Il a marché dans la boue`),
    }),
  ],
  mission: { titre: "Mission finale : la dernière page", lieu: "El Mirador de las Letras", role: "regarde le coucher de soleil avec toi", lignes: [
    dit("Mira. Allí abajo, ¿ves aquella lucecita? Es el Café del Sol.", "Regarde. Là-bas, tu vois cette petite lumière ? C'est le Café del Sol."),
    choix(["Quién me iba a decir que llegaría hasta aquí.", "Yo lo intuía.", "Moi, je le pressentais."], ["!Quién me va decir llegaba aquí.", "Tómate tu tiempo.", "Quién me iba a decir que + conditionnel : que llegaría."]),
    dit("Descríbeme lo que ves, para alguien que no puede verlo.", "Décris-moi ce que tu vois, pour quelqu'un qui ne peut pas le voir."),
    libre("Peins le paysage en une phrase", "\\S+ \\S+ \\S+ \\S+", "El río serpentea entre los tejados dormidos.", "Lo he visto. Con los ojos cerrados.", "Je l'ai vu. Les yeux fermés."),
    dit("¿Y qué te ha costado más?", "Et qu'est-ce qui t'a coûté le plus ?"),
    choix(["El subjuntivo, mejor dicho, atreverme a usarlo.", "Ahí está la clave: atreverse.", "Voilà la clé : oser."], ["No sabes lo difícil que era la erre.", "¡A mí me lo vas a contar!", "À qui le dis-tu !"], ["!No sabes el difícil que era la erre.", "Sí, sí lo sé.", "Lo + adjectif + que : lo difícil que era."]),
    dit("Si volvieras a empezar, ¿qué harías de otra manera?", "Si tu recommençais, que ferais-tu autrement ?"),
    libre("Réponds au conditionnel", "\\S*(ria|rias|riamos|iera|hubiera|habria)\\b", "Me equivocaría antes y con más alegría.", "Eso debería estar escrito en la entrada.", "Ça devrait être écrit à l'entrée."),
    dit("Carmen, Lucía y Mateo suben por la cuesta. Diles algo.", "Carmen, Lucía et Mateo montent la côte. Dis-leur quelque chose."),
    choix(["Os tengo muchísimo cariño a todos.", "Lucía está llorando. Dice que es el viento.", "Lucía pleure. Elle dit que c'est le vent."], ["!Os tengo muchísimo caro a todos.", "¿Tan caros somos?", "Avoir de l'affection : tener cariño."]),
    dit("La última línea del libro es tuya.", "La dernière ligne du livre est à toi."),
    libre("Écris la dernière phrase", "\\S+ \\S+ \\S+", "No es un final, sino la primera página en blanco.", "…No tengo nada que añadir. Hasta siempre, amigo. Mejor dicho: hasta mañana.", "…Je n'ai rien à ajouter. Adieu, l'ami. Ou plutôt : à demain."),
  ] },
});
})();
