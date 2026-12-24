// Puerto Azul (B1), 1/2 : le bureau, les appels et mails, le garage. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;
window.QUARTIERS_B1 = [];

// ───────────────────────────── 1. LE BUREAU ─────────────────────────────
window.QUARTIERS_B1.push({
  id: "bureau", nom: "La Oficina del Puerto", situation: "Le travail, les collègues", niveau: "B1", guide: "hugo", dessin: "bureau", couleur: "#5b6ee1",
  bonjour: ["¡Bienvenido al equipo!", "J'ai trouvé un poste au bureau du port. Ici, on passe au vrai subjonctif, et tu vas voir : il est moins méchant qu'on le dit."],
  lecons: [
    lecon("bureau-1", "Le premier jour", "quiero que vengas", {
      n: [
        note("Le <b>subjonctif</b> présent : prends « yo » au présent, enlève le o, échange les voyelles. Hablo → <b>hable</b>, como → <b>coma</b>, tengo → <b>tenga</b>, hago → <b>haga</b>. On l'emploie quand quelqu'un veut quelque chose <b>d'un autre</b> : <b>quiero que vengas</b> (je veux que tu viennes).", "Quiero que conozcas al equipo.", "Je veux que tu connaisses l'équipe.",
          t("Quiero que ___ conmigo. (venir, tú)", "Je veux que tu viennes avec moi.", "vengas"),
          q("Deux personnes différentes, donc :", "Quiero que hables. | Quiero que hablas. | Quiero hables.")),
        note("Une seule personne ? Pas de que, juste l'infinitif : <b>quiero hablar</b> (je veux parler). Deux personnes ? <b>que</b> + subjonctif. Six irréguliers à retenir : <b>sea</b> (ser), <b>vaya</b> (ir), <b>esté</b> (estar), <b>haya</b> (haber), <b>sepa</b> (saber), <b>dé</b> (dar).", "Mi jefa quiere que sea puntual.", "Ma cheffe veut que je sois ponctuel.",
          q("« Je veux y aller » :", "Quiero ir. | Quiero que voy. | Quiero que vaya yo."),
          t("Espero que ___ bien. (estar, tú)", "J'espère que tu vas bien.", "estés")),
      ],
      mots: `jefe | chef, patron | Mi jefe quiere que vayas. | Mon chef veut que tu y ailles.
empresa | entreprise | La empresa tiene cien empleados. | L'entreprise a cent employés.
empleado | employé | Soy empleado desde el lunes. | Je suis employé depuis lundi.
compañero | collègue, camarade | Mi compañero me ayuda mucho. | Mon collègue m'aide beaucoup.
puesto | poste | Es un puesto interesante. | C'est un poste intéressant.
departamento | service (d'entreprise) | ¿En qué departamento trabajas? | Dans quel service travailles-tu ?
reunión | réunion | La reunión empieza a las diez. | La réunion commence à dix heures.
horario | horaires | Tengo un horario flexible. | J'ai des horaires souples.
contratar | embaucher | Van a contratar a dos personas. | Ils vont embaucher deux personnes.
encargarse de | s'occuper de | Ana va a encargarse de las ventas. | Ana va s'occuper des ventes.
responsable | responsable | Soy responsable de este proyecto. | Je suis responsable de ce projet.
experiencia | expérience | Tiene mucha experiencia. | Il a beaucoup d'expérience.
impresora | imprimante | La impresora no imprime nada. | L'imprimante n'imprime rien.
ordenador | ordinateur | Mi ordenador es muy lento. | Mon ordinateur est très lent.
presentar | présenter | Te voy a presentar al equipo. | Je vais te présenter à l'équipe.
equipo de trabajo | équipe de travail | Es un equipo de trabajo pequeño. | C'est une petite équipe de travail.`,
      d: dial("Bienvenue au port", 1.16, "A=hugo,B=marta", `A | Marta, quiero que conozcas a tus compañeros. | Marta, je veux que tu rencontres tes collègues.
B | Encantada. ¿De qué me encargo yo? | Enchantée. De quoi est-ce que je m'occupe ?
A | De momento, de la impresora. | Pour l'instant, de l'imprimante.
B | ¿De la impresora? Pero si soy ingeniera. | De l'imprimante ? Mais je suis ingénieure.
A | Perfecto. Lleva tres años rota y necesitamos que alguien la entienda. | Parfait. Elle est cassée depuis trois ans et on a besoin que quelqu'un la comprenne.
B | ¿Y nadie ha llamado al técnico? | Et personne n'a appelé le technicien ?
A | Sí. Es él, el del fondo. Lo contratamos. | Si. C'est lui, là-bas au fond. On l'a embauché.`, `De quoi doit s'occuper Marta d'abord ? | De l'imprimante | Des ventes | Du café
Qu'est devenu le technicien ? | Un employé du bureau | Il est parti fâché | C'est le chef`),
    }),
    lecon("bureau-2", "En réunion", "es importante que…", {
      r: redac("Après la réunion", 35, "Marta n'était pas à la réunion. Résume-lui ce qui a été décidé.", [
      ["Dis quand ou avec qui était la réunion", "\\breunion\\b", "Esta mañana hemos tenido una reunión."],
      ["Dis ce qui a été décidé", "\\b(hemos decidido|decidimos|se ha decidido|han decidido)\\b", "Hemos decidido cambiar la fecha."],
      ["Dis ce qu'elle doit faire", "\\b(tienes que|deberias|hay que|es necesario que|necesito que)\\b", "Tienes que preparar el informe."],
      ["Propose ton aide", "\\bsi\\b.*\\b(ayud\\w*|llam\\w*|escrib\\w*|dime|avisame)\\b", "Si necesitas ayuda, llámame."]],
      "Hola, Marta: Esta mañana hemos tenido la reunión con el equipo. Hemos decidido cambiar la fecha del proyecto, porque nos falta tiempo. Tienes que preparar el informe antes del viernes. Si necesitas ayuda, llámame. ¡Hasta mañana!",
      "Bonjour Marta, ce matin nous avons eu la réunion avec l'équipe. Nous avons décidé de changer la date du projet, parce que nous manquons de temps. Tu dois préparer le rapport avant vendredi. Si tu as besoin d'aide, appelle-moi. À demain !"),
      n: [
        note("Donner un avis sur un fait : <b>es importante que</b>, <b>es normal que</b>, <b>es una pena que</b>, <b>me alegro de que</b> + subjonctif. Mais ce qui est sûr reste à l'indicatif : <b>es verdad que</b>, <b>está claro que</b>, <b>creo que</b> + présent normal.", "Es importante que lleguemos a tiempo.", "Il est important que nous arrivions à l'heure.",
          q("Es normal que ___ nervioso.", "estés | estás | estarás"),
          q("Es verdad que ___ caro.", "es | sea | ser")),
        note("<b>Creo que</b> + indicatif, mais <b>no creo que</b> + subjonctif : dès qu'on doute, on change. Creo que <b>es</b> buena idea. No creo que <b>sea</b> buena idea.", "No creo que sea posible.", "Je ne crois pas que ce soit possible.",
          t("No creo que ___ hoy. (venir, él)", "Je ne crois pas qu'il vienne aujourd'hui.", "venga"),
          q("« Je crois qu'il a raison » :", "Creo que tiene razón. | Creo que tenga razón. | No creo que tiene razón.")),
      ],
      mots: `proyecto | projet | El proyecto termina en mayo. | Le projet se termine en mai.
plazo | délai | El plazo es muy corto. | Le délai est très court.
propuesta | proposition | Tu propuesta me parece buena. | Ta proposition me semble bonne.
proponer | proposer | Quiero proponer otra cosa. | Je veux proposer autre chose.
opinión | avis | En mi opinión, es un error. | À mon avis, c'est une erreur.
estar de acuerdo | être d'accord | Es difícil estar de acuerdo. | C'est difficile d'être d'accord.
tener razón | avoir raison | Siempre quiere tener razón. | Il veut toujours avoir raison.
interrumpir | interrompre | Perdón por interrumpir. | Pardon de vous interrompre.
aplazar | reporter | Vamos a aplazar la reunión. | On va reporter la réunion.
informe | rapport | El informe tiene diez páginas. | Le rapport fait dix pages.
página | page | Mira la página cinco. | Regarde la page cinq.
aumentar | augmenter | Hay que aumentar las ventas. | Il faut augmenter les ventes.
reducir | réduire | Queremos reducir los gastos. | Nous voulons réduire les dépenses.
venta | vente | La venta se hizo ayer. | La vente s'est faite hier.
presupuesto | budget, devis | No tenemos presupuesto. | Nous n'avons pas de budget.
imposible | impossible | Es imposible terminar hoy. | Il est impossible de finir aujourd'hui.
útil | utile | Fue una reunión muy útil. | Ce fut une réunion très utile.`,
      d: dial("Une réunion très utile", 1.18, "A=hugo,B=elena,C=diego", `A | Es importante que decidamos hoy el presupuesto. | Il est important qu'on décide du budget aujourd'hui.
B | Estoy de acuerdo, pero no creo que sea posible. | Je suis d'accord, mais je ne crois pas que ce soit possible.
C | ¿Por qué no? | Pourquoi pas ?
B | Porque el informe tiene ochenta páginas y nadie lo ha leído. | Parce que le rapport fait quatre-vingts pages et que personne ne l'a lu.
A | Yo sí. Bueno… he leído el título. | Moi si. Enfin… j'ai lu le titre.
C | Propongo que hagamos una pausa. | Je propose qu'on fasse une pause.
A | Por fin una propuesta útil. | Enfin une proposition utile.`, `Pourquoi la décision est-elle impossible ? | Personne n'a lu le rapport | Le chef est absent | Il n'y a pas d'argent
Que propose Diego ? | Une pause | Un nouveau rapport | De rentrer`),
    }),
    lecon("bureau-3", "Entre collègues", "me dijo que…", {
      n: [
        note("Rapporter des paroles : <b>dice que</b> + présent. Au passé, tout recule d'un cran, comme en français : « Estoy cansado » → <b>dijo que estaba</b> cansado. « Iré » → <b>dijo que iría</b>. « He terminado » → <b>dijo que había terminado</b>.", "Me dijo que estaba cansada.", "Elle m'a dit qu'elle était fatiguée.",
          q("« Vivo aquí. » → Dijo que ___ allí.", "vivía | vive | vivirá"),
          t("« Llamaré. » → Dijo que ___.", "Il a dit qu'il appellerait.", "llamaría")),
        note("Rapporter un <b>ordre</b> ou une demande : decir que + subjonctif. <b>Me dice que venga</b> = il me dit <i>de venir</i>. Comparé à <b>me dice que viene</b> = il me dit <i>qu'il vient</i>. Une voyelle, deux mondes !", "El jefe dice que esperes.", "Le chef te dit d'attendre.",
          q("« Il me dit de venir » :", "Me dice que venga. | Me dice que viene. | Me dice venir."),
          q("« Dice que comas » veut dire :", "Il te dit de manger | Il dit que tu manges | Il dit qu'il mange")),
      ],
      mots: `rumor | rumeur | Es solo un rumor. | Ce n'est qu'une rumeur.
cotilleo | ragot, potin | Me encanta un buen cotilleo. | J'adore un bon potin.
despedir | licencier | Van a despedir a tres personas. | Ils vont licencier trois personnes.
despedirse | dire au revoir | Es triste despedirse de los amigos. | C'est triste de dire au revoir à ses amis.
renunciar | démissionner, renoncer | Pablo quiere renunciar. | Pablo veut démissionner.
ascenso | promotion | Le han dado un ascenso. | On lui a donné une promotion.
merecer | mériter | Creo que va a merecer un premio. | Je crois qu'il va mériter un prix.
llevarse bien | bien s'entendre | Es importante llevarse bien. | C'est important de bien s'entendre.
discutir | se disputer, discuter | No quiero discutir contigo. | Je ne veux pas me disputer avec toi.
pedir perdón | demander pardon | Tienes que pedir perdón. | Tu dois demander pardon.
confianza | confiance | Tengo confianza en ti. | J'ai confiance en toi.
envidia | jalousie, envie | ¡Qué envidia me das! | Que je t'envie !
estrés | stress | Tengo mucho estrés este mes. | J'ai beaucoup de stress ce mois-ci.
descanso | pause, repos | Necesito un descanso. | J'ai besoin d'une pause.
había terminado | il avait terminé | Dijo que había terminado. | Il a dit qu'il avait terminé.
cotilla | commère, curieux | El portero es muy cotilla. | Le gardien est très commère.`,
      d: dial("Radio couloir", 1.18, "A=marta,B=diego", `A | ¿Sabes qué me ha dicho Elena? | Tu sais ce qu'Elena m'a dit ?
B | No, cuéntame. | Non, raconte.
A | Que Hugo iba a recibir un ascenso. | Que Hugo allait recevoir une promotion.
B | ¿Hugo? Pero si a mí me dijo que quería renunciar. | Hugo ? Mais à moi, il m'a dit qu'il voulait démissionner.
A | ¿Cuándo? | Quand ça ?
B | Ayer, después de la reunión de cuatro horas. | Hier, après la réunion de quatre heures.
A | Eso no cuenta. Ayer todos queríamos renunciar. | Ça ne compte pas. Hier, on voulait tous démissionner.`, `Que dit Elena sur Hugo ? | Il aura une promotion | Il est licencié | Il est malade
Pourquoi Hugo a-t-il parlé de démission ? | La réunion était interminable | Il a trouvé mieux | Il déteste Elena`),
    }),
    lecon("bureau-4", "Équilibre", "cuando tenga tiempo", {
      n: [
        note("<b>Cuando</b> + une action future → <b>subjonctif</b>, là où le français met le futur : <b>cuando llegue</b> = quand j'arriverai. Mais pour une habitude, présent normal : cuando <b>llego</b>, me ducho.", "Cuando tenga tiempo, viajaré.", "Quand j'aurai le temps, je voyagerai.",
          t("Cuando ___ mayor, seré piloto. (ser, yo)", "Quand je serai grand, je serai pilote.", "sea"),
          q("Te llamaré cuando ___.", "llegue | llego | llegaré")),
        note("Le <b>but</b> : <b>para</b> + infinitif si c'est la même personne, <b>para que</b> + subjonctif si c'est une autre. Trabajo <b>para vivir</b>. Trabajo <b>para que vivamos</b> bien.", "Te lo explico para que lo entiendas.", "Je te l'explique pour que tu comprennes.",
          t("Te llamo para que ___. (venir, tú)", "Je t'appelle pour que tu viennes.", "vengas"),
          q("« J'étudie pour apprendre » :", "Estudio para aprender. | Estudio para que aprendo. | Estudio por que aprenda.")),
      ],
      mots: `jubilarse | prendre sa retraite | Mi padre quiere jubilarse. | Mon père veut prendre sa retraite.
jubilado | retraité | Mi abuelo está jubilado. | Mon grand-père est retraité.
teletrabajo | télétravail | Los viernes hago teletrabajo. | Le vendredi, je fais du télétravail.
jornada | journée de travail | La jornada es de ocho horas. | La journée de travail est de huit heures.
hora extra | heure supplémentaire | No me pagan ni una hora extra. | On ne me paie pas une seule heure supplémentaire.
baja | arrêt maladie | Estoy de baja por la espalda. | Je suis en arrêt à cause de mon dos.
día libre | jour de congé | Mañana es mi día libre. | Demain, c'est mon jour de congé.
desconectar | déconnecter | Necesito desconectar un poco. | J'ai besoin de déconnecter un peu.
equilibrio | équilibre | Busco un equilibrio. | Je cherche un équilibre.
disfrutar | profiter, savourer | Hay que disfrutar de la vida. | Il faut profiter de la vie.
aprovechar | profiter (d'une occasion) | Voy a aprovechar el sol. | Je vais profiter du soleil.
agotado | épuisé | Estoy agotado después del trabajo. | Je suis épuisé après le travail.
aburrirse | s'ennuyer | Es imposible aburrirse aquí. | Impossible de s'ennuyer ici.
sueño | rêve, sommeil | Mi sueño es vivir en el mar. | Mon rêve est de vivre sur la mer.
para que | pour que | Te llamo para que me ayudes. | Je t'appelle pour que tu m'aides.
en cuanto | dès que | Te aviso en cuanto llegue. | Je te préviens dès que j'arrive.`,
      l: lect("La sieste au bureau", "Una pequeña empresa de Puerto Azul ha tenido una idea: una sala para dormir la siesta. «Quería que mis empleados fueran más felices», explica el director. Al principio, nadie se atrevía a entrar. Hoy hay lista de espera. Según él, la gente comete menos errores y discute menos. Pero no todo el mundo está convencido. «Es una buena idea —dice una empleada—, pero preferiría que nos subieran el sueldo. Cuando gane más, dormiré mejor en mi casa».", "Une petite entreprise de Puerto Azul a eu une idée : une salle pour faire la sieste. « Je voulais que mes employés soient plus heureux », explique le directeur. Au début, personne n'osait entrer. Aujourd'hui, il y a une liste d'attente. Selon lui, les gens font moins d'erreurs et se disputent moins. Mais tout le monde n'est pas convaincu. « C'est une bonne idée, dit une employée, mais je préférerais qu'on nous augmente. Quand je gagnerai plus, je dormirai mieux chez moi. »", `Quel est le résultat selon le directeur ? | Moins d'erreurs | Plus de ventes | Moins d'employés
Que voudrait l'employée ? | Un meilleur salaire | Un meilleur lit | Des vacances`),
    }),
    lecon("bureau-5", "Vendre une idée", "lo que propongo es…", {
      n: [
        note("<b>Lo que</b> = ce que, ce qui. <b>Lo que</b> necesito es tiempo = ce dont j'ai besoin, c'est de temps. On met <b>lo que… es…</b> pour attirer l'attention.", "Lo que propongo es muy sencillo.", "Ce que je propose est très simple.",
          t("No entiendo ___ dices.", "Je ne comprends pas ce que tu dis.", "lo que"),
          q("« Ce qui me plaît, c'est l'équipe » :", "Lo que me gusta es el equipo. | El que me gusta es el equipo. | Que me gusta es el equipo.")),
        note("<b>Seguir</b> ou <b>continuar</b> + gérondif = continuer à : <b>sigo trabajando</b> = je continue à travailler, je travaille encore. Pour le contraire : <b>sigo sin</b> + infinitif : <b>sigo sin entender</b> = je ne comprends toujours pas.", "Seguimos buscando clientes.", "On cherche toujours des clients.",
          t("Sigo ___ aquí. (trabajar)", "Je travaille toujours ici.", "trabajando"),
          q("« Je ne sais toujours pas » :", "Sigo sin saber. | Sigo no sabiendo. | Sigo a saber.")),
      ],
      mots: `mejora | amélioration | Es una mejora importante. | C'est une amélioration importante.
ventas | ventes | Las ventas han subido mucho. | Les ventes ont beaucoup augmenté.
cartel | affiche | Hay un cartel en la puerta. | Il y a une affiche sur la porte.
gráfico | graphique | El gráfico es muy claro. | Le graphique est très clair.
diapositiva | diapositive | Esta es la última diapositiva. | C'est la dernière diapositive.
micrófono | micro | El micrófono no funciona. | Le micro ne marche pas.
público objetivo | public visé | El público objetivo son los jóvenes. | Le public visé, ce sont les jeunes.
campaña | campagne | La campaña empieza en mayo. | La campagne commence en mai.
marca | marque | Es una marca muy conocida. | C'est une marque très connue.
calidad | qualité | La calidad es muy buena. | La qualité est très bonne.
cálculo | calcul | Hay un error en el cálculo. | Il y a une erreur dans le calcul.
rentable | rentable | El negocio ya es rentable. | L'affaire est déjà rentable.
viable | réalisable | El plan parece viable. | Le plan semble réalisable.
sugerencia | suggestion | Tengo una sugerencia. | J'ai une suggestion.
convencer al jefe | convaincre le chef | Hay que convencer al jefe. | Il faut convaincre le chef.
seguir trabajando | continuer à travailler | Hay que seguir trabajando. | Il faut continuer à travailler.`,
      d: dial("Trois minutes pour convaincre", 1.18, "A=marta,B=hugo", `A | Tienes tres minutos. Adelante. | Tu as trois minutes. Vas-y.
B | Lo que propongo es abrir también los domingos. | Ce que je propose, c'est d'ouvrir aussi le dimanche.
A | ¿Los domingos? El equipo sigue estando cansado. | Le dimanche ? L'équipe est toujours fatiguée.
B | Por eso buscaremos a dos personas más. | C'est pour ça qu'on cherchera deux personnes de plus.
A | ¿Y eso es rentable? | Et c'est rentable ?
B | Mira el gráfico: las ventas del sábado se han duplicado. | Regarde le graphique : les ventes du samedi ont doublé.
A | Sigo sin verlo claro, pero la idea me gusta. | Je ne vois toujours pas bien, mais l'idée me plaît.
B | ¿Hacemos una prueba de un mes? | On fait un essai d'un mois ?
A | Hecho. Pero el primer domingo vienes tú. | Marché conclu. Mais le premier dimanche, c'est toi qui viens.`, `Que propose Hugo ? | D'ouvrir le dimanche | De fermer le samedi | De changer de magasin
Pourquoi montre-t-il le graphique ? | Les ventes du samedi ont doublé | Les ventes ont baissé | L'équipe est trop grande
Que décide Marta ? | Un essai d'un mois | De refuser | D'attendre un an`),
    }),
  ],
  mission: { titre: "Mission : survivre au bureau", lieu: "Oficina del Puerto", role: "est ton chef d'équipe", lignes: [
    dit("¡Buenos días! Quiero que conozcas al equipo. ¿Preparado?", "Bonjour ! Je veux que tu rencontres l'équipe. Prêt ?"),
    choix(["Sí, tengo muchas ganas de empezar.", "¡Esa es la actitud!", "Ça, c'est l'état d'esprit !"], ["!Sí, quiero que empiezo.", "¿Que empiezo?", "Même personne = infinitif : quiero empezar."], ["!Sí, tengo muchas ganas de despedir.", "¿Despedir? ¡Si es tu primer día!", "Despedir = licencier. Commencer = empezar."]),
    dit("¿Qué experiencia tienes?", "Quelle expérience as-tu ?"),
    libre("Raconte ce que tu as fait (He trabajado…, Trabajé…)", "(trabaj|experiencia|estudi|fui|hice|soy|he )", "He trabajado dos años en una tienda.", "Muy bien, eso nos ayudará mucho.", "Très bien, ça va beaucoup nous aider."),
    dit("Elena propone que trabajemos los sábados. ¿Qué piensas?", "Elena propose qu'on travaille le samedi. Qu'en penses-tu ?"),
    choix(["No creo que sea buena idea.", "Yo tampoco, la verdad.", "Moi non plus, à vrai dire."], ["Creo que necesitamos descansar.", "Estoy totalmente de acuerdo.", "Je suis totalement d'accord."], ["!No creo que es buena idea.", "Te entiendo, pero…", "No creo que + subjonctif : no creo que sea."]),
    dit("El cliente ha llamado. ¿Qué ha dicho?", "Le client a appelé. Qu'est-ce qu'il a dit ?"),
    choix(["Ha dicho que está muy contento.", "¡Por fin una buena noticia!", "Enfin une bonne nouvelle !"], ["Dice que lo llames.", "Vale, lo llamo ahora.", "D'accord, je l'appelle maintenant."], ["!Dice que lo llamas.", "¿Yo? No lo llamo nunca.", "Il demande que tu l'appelles : dice que lo llames."]),
    dit("Hay que terminar el informe hoy.", "Il faut finir le rapport aujourd'hui."),
    choix(["Es imposible, necesito más tiempo.", "Bueno, aplazamos hasta el jueves.", "Bon, on reporte à jeudi."], ["Lo termino y te aviso.", "¡Eres un crack!", "Tu es un as !"], ["!Cuando lo terminaré, te aviso.", "¿Cuando qué?", "Quand + futur → subjonctif : cuando lo termine."]),
    dit("Buen trabajo. ¿Qué harás cuando salgas de aquí?", "Bon travail. Que feras-tu quand tu sortiras d'ici ?"),
    libre("Dis ce que tu feras (Cuando salga, …)", "(cuando|voy a|ire|\\S+re\\b)", "Cuando salga, iré a la playa.", "Buena idea. ¿Puedo ir contigo?", "Bonne idée. Je peux venir avec toi ?"),
  ] },
});

// ───────────────────────────── 2. LES APPELS ─────────────────────────────
window.QUARTIERS_B1.push({
  id: "appels", nom: "La Central de Llamadas", situation: "Téléphoner, écrire un mail", niveau: "B1", guide: "carmen", dessin: "appels", couleur: "#1f6fb8",
  bonjour: ["Central de llamadas, ¿dígame?", "Je réponds au téléphone toute la journée. On apprend à appeler, laisser un message, écrire un mail et réclamer avec classe."],
  lecons: [
    lecon("appels-1", "Au téléphone", "¿de parte de quién?", {
      n: [
        note("Les formules du téléphone : on décroche avec <b>¿Diga?</b> ou <b>¿Sí?</b>. On demande quelqu'un : <b>¿Está Ana?</b> ou <b>Quería hablar con…</b>. On te répond : <b>¿De parte de quién?</b> (de la part de qui ?), <b>Ahora se pone</b> (je vous le passe).", "¿De parte de quién, por favor?", "De la part de qui, s'il vous plaît ?",
          q("On te demande « ¿De parte de quién? ». Tu réponds :", "De Pablo. | A las cinco. | Muy bien, gracias."),
          q("« Je vous la passe » :", "Ahora se pone. | Ahora la paso a pie. | Ahora se pasa.")),
        note("L'imparfait <b>adoucit</b> : <b>quería</b> hablar con… (je voulais, je voudrais), <b>llamaba</b> para… (j'appelais pour). Tu ne parles pas du passé, tu es simplement poli.", "Llamaba para pedir una cita.", "J'appelais pour prendre rendez-vous.",
          t("___ hablar con el director. (querer, yo)", "Je voudrais parler au directeur.", "quería"),
          o("J'appelais pour demander une information.", "Llamaba para pedir una información.", "llamo")),
      ],
      mots: `llamada | appel | Tengo una llamada perdida. | J'ai un appel manqué.
¿de parte de quién? | de la part de qui ? | Sí, está. ¿De parte de quién? | Oui, il est là. De la part de qui ?
colgar | raccrocher | No quiero colgar todavía. | Je ne veux pas encore raccrocher.
descolgar | décrocher | Nadie quiere descolgar el teléfono. | Personne ne veut décrocher le téléphone.
marcar un número | composer un numéro | Hay que marcar un número largo. | Il faut composer un long numéro.
contestador | répondeur | Le dejé un mensaje en el contestador. | Je lui ai laissé un message sur le répondeur.
dejar un recado | laisser un message | ¿Quiere dejar un recado? | Voulez-vous laisser un message ?
cobertura | réseau (téléphone) | Aquí no hay cobertura. | Ici, il n'y a pas de réseau.
batería | batterie | Me queda poca batería. | Il me reste peu de batterie.
cortarse | se couper | La llamada va a cortarse. | L'appel va se couper.
oír | entendre | No te puedo oír bien. | Je ne t'entends pas bien.
ahora se pone | je vous le passe | Un momento, ahora se pone. | Un instant, je vous le passe.
comunicar | être occupé (ligne) | El número no deja de comunicar. | La ligne n'arrête pas d'être occupée.
extensión | poste (téléphone) | ¿Qué extensión tiene? | Quel est votre poste ?
prefijo | indicatif | El prefijo de España es 34. | L'indicatif de l'Espagne est le 34.
equivocarse | se tromper | Es fácil equivocarse de número. | C'est facile de se tromper de numéro.`,
      d: dial("Ça coupe", 1.18, "A=carmen,B=javier", `A | Central de llamadas, ¿dígame? | Centre d'appels, j'écoute ?
B | Buenos días. Quería hablar con el señor Ruiz. | Bonjour. Je voudrais parler à monsieur Ruiz.
A | ¿De parte de quién? | De la part de qui ?
B | De Javier Soto. | De Javier Soto.
A | ¿Cómo? No le oigo bien. | Pardon ? Je ne vous entends pas bien.
B | ¡Javier So…! Estoy en un tún… | Javier So… ! Je suis dans un tun…
A | Señor Atún, ahora se pone. | Monsieur Thon, je vous le passe.`, `Pourquoi Carmen entend-elle mal ? | Il est dans un tunnel | Il parle trop bas | Il y a une fête
Comment l'appelle-t-elle ? | Monsieur Thon | Monsieur Ruiz | Monsieur Tunnel`),
    }),
    lecon("appels-2", "Un mail professionnel", "le escribo para…", {
      n: [
        note("La structure d'un mail : <b>Estimada señora López:</b> puis <b>Le escribo para…</b> (je vous écris pour), <b>Adjunto…</b> (je joins), <b>Quedo a la espera de su respuesta</b>, <b>Un cordial saludo</b>. Apprends-la par cœur : elle sert toute la vie.", "Le escribo para solicitar información.", "Je vous écris pour demander des informations.",
          q("« Je joins mon CV » :", "Adjunto mi currículum. | Junto mi currículum. | Con mi currículum."),
          q("Pour finir un mail pro :", "Un cordial saludo | Besitos | ¡Hasta luego, tío!")),
        note("Le <b>conditionnel</b> : l'infinitif + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>. Mêmes racines bizarres qu'au futur : <b>podría, tendría, haría, diría</b>. <b>Agradecería que</b> + subjonctif imparfait existe, mais <b>le agradecería una respuesta</b> suffit.", "¿Podría enviarme el documento?", "Pourriez-vous m'envoyer le document ?",
          t("___ hablar con usted. (gustar : me…)", "J'aimerais parler avec vous.", "me gustaría"),
          q("« Je ferais » :", "haría | hacería | haré")),
      ],
      mots: `asunto | objet, sujet | El asunto del correo no está claro. | L'objet du mail n'est pas clair.
adjuntar | joindre | He olvidado adjuntar el archivo. | J'ai oublié de joindre le fichier.
archivo | fichier | El archivo pesa demasiado. | Le fichier est trop lourd.
solicitar | demander (formel) | Quisiera solicitar una cita. | Je voudrais demander un rendez-vous.
agradecer | remercier | Le quiero agradecer su ayuda. | Je veux vous remercier de votre aide.
atentamente | cordialement | Atentamente, Carmen Ruiz. | Cordialement, Carmen Ruiz.
a la espera de | dans l'attente de | Quedo a la espera de su respuesta. | Je reste dans l'attente de votre réponse.
confirmar | confirmer | ¿Puede confirmar la hora? | Pouvez-vous confirmer l'heure ?
reenviar | transférer (un mail) | Te voy a reenviar el correo. | Je vais te transférer le mail.
borrador | brouillon | Solo es un borrador. | Ce n'est qu'un brouillon.
borrar | effacer | No quiero borrar las fotos. | Je ne veux pas effacer les photos.
párrafo | paragraphe | El segundo párrafo es largo. | Le deuxième paragraphe est long.
firmado | signé | El contrato está firmado. | Le contrat est signé.
acerca de | au sujet de | Tengo dudas acerca de la fecha. | J'ai des doutes au sujet de la date.
duda | doute, question | Si tiene alguna duda, llámeme. | Si vous avez une question, appelez-moi.
cuanto antes mejor | le plus tôt sera le mieux | Conteste, cuanto antes mejor. | Répondez, le plus tôt sera le mieux.`,
      l: lect("Le mail de Pablo", "Asunto: solicitud de información. Estimada señora López: le escribo para pedir información acerca del curso de cocina que empieza en octubre. Me gustaría saber cuánto cuesta y si es posible pagar en dos veces. También quisiera saber si hace falta experiencia: la última vez que hice una tortilla, vinieron los bomberos. Adjunto una foto. Quedo a la espera de su respuesta. Un cordial saludo, Pablo Vega.", "Objet : demande d'information. Chère Madame López, je vous écris pour demander des informations au sujet du cours de cuisine qui commence en octobre. J'aimerais savoir combien il coûte et s'il est possible de payer en deux fois. Je voudrais aussi savoir s'il faut de l'expérience : la dernière fois que j'ai fait une omelette, les pompiers sont venus. Je joins une photo. Dans l'attente de votre réponse, cordialement, Pablo Vega.", `Que demande Pablo ? | Le prix du cours | L'adresse de l'école | Une recette
Que s'est-il passé avec sa tortilla ? | Les pompiers sont venus | Elle était délicieuse | Il l'a vendue`),
    }),
    lecon("appels-3", "Réclamer", "exijo una solución", {
      r: redac("Une réclamation", 40, "Ton colis est arrivé abîmé. Écris un mail poli mais ferme au magasin.", [
      ["Commence poliment", "\\b(estimad[oa]s?|buenos dias|buenas tardes)\\b", "Estimados señores:"],
      ["Explique ce que tu as acheté et quand", "\\b(compre|pedi|he comprado|recibi|he recibido)\\b", "La semana pasada compré una lámpara."],
      ["Dis le problème", "\\b(rot[oa]|no funciona|estropead[oa]|danad[oa]|falta|defecto)\\b", "La lámpara ha llegado rota."],
      ["Demande une solution", "\\b(reembolso|dinero|cambi\\w*|devol\\w*|solucion|otra)\\b", "Me gustaría recibir otra."],
      ["Termine poliment", "\\b(atentamente|un saludo|saludos|gracias)\\b", "Un saludo."]],
      "Estimados señores: La semana pasada compré una lámpara en su tienda. Hoy he recibido el paquete, pero la lámpara está rota. Les envío una foto. Me gustaría recibir otra lo antes posible o, si no es posible, un reembolso completo. Espero su respuesta. Un saludo.",
      "Mesdames, Messieurs, la semaine dernière, j'ai acheté une lampe dans votre magasin. Aujourd'hui, j'ai reçu le colis, mais la lampe est cassée. Je vous envoie une photo. J'aimerais en recevoir une autre dès que possible ou, si ce n'est pas possible, un remboursement complet. J'attends votre réponse. Cordialement."),
      n: [
        note("Interdire à un ami : <b>no</b> + subjonctif. ¡Habla! → <b>¡No hables!</b> ¡Ven! → <b>¡No vengas!</b> ¡Hazlo! → <b>¡No lo hagas!</b> Et les pronoms repassent devant.", "No cuelgues, por favor.", "Ne raccroche pas, s'il te plaît.",
          q("« Ne le fais pas ! »", "¡No lo hagas! | ¡No hazlo! | ¡No lo haces!"),
          t("¡No te ___! (preocupar)", "Ne t'inquiète pas !", "preocupes")),
        note("Le plus-que-parfait : <b>había</b> + participe = j'avais fait. <b>Cuando llamé, ya habían cerrado</b> (quand j'ai appelé, ils avaient déjà fermé). Le passé d'avant le passé.", "Ya había pagado cuando llegó la factura.", "J'avais déjà payé quand la facture est arrivée.",
          t("Cuando llegué, el tren ya ___ salido.", "Quand je suis arrivé, le train était déjà parti.", "había"),
          q("« Ils avaient mangé » :", "habían comido | han comido | comían")),
      ],
      mots: `reclamación | réclamation | Quiero poner una reclamación. | Je veux faire une réclamation.
cobrar | encaisser, faire payer | Me quieren cobrar dos veces. | On veut me faire payer deux fois.
averiado | en panne | El router está averiado. | La box est en panne.
avería | panne | Hay una avería en la zona. | Il y a une panne dans le secteur.
exigir | exiger | Voy a exigir una respuesta. | Je vais exiger une réponse.
solución | solution | Necesito una solución hoy. | J'ai besoin d'une solution aujourd'hui.
resolver | résoudre | Vamos a resolver el problema. | Nous allons résoudre le problème.
atención al cliente | service client | Trabajo en atención al cliente. | Je travaille au service client.
servicio técnico | service technique | Le paso con el servicio técnico. | Je vous passe le service technique.
no cuelgue | ne raccrochez pas | No cuelgue, por favor. | Ne raccrochez pas, s'il vous plaît.
harto | qui en a assez | Estoy harto de esperar. | J'en ai assez d'attendre.
inaceptable | inacceptable | Este retraso es inaceptable. | Ce retard est inacceptable.
disculpas | excuses | Le pedimos disculpas. | Nous vous présentons nos excuses.
descuento | réduction | Le ofrecemos un descuento. | Nous vous offrons une réduction.
garantía | garantie | Todavía está en garantía. | C'est encore sous garantie.
darse de baja | résilier | Es difícil darse de baja. | C'est difficile de résilier.`,
      d: dial("Vingt minutes de musique", 1.2, "A=diego,B=carmen", `A | ¡Por fin! Llevo veinte minutos escuchando la misma canción. | Enfin ! Ça fait vingt minutes que j'écoute la même chanson.
B | Le pedimos disculpas. ¿En qué puedo ayudarle? | Nous vous présentons nos excuses. En quoi puis-je vous aider ?
A | Me han cobrado dos veces, y ya había pagado en mayo. | On m'a fait payer deux fois, et j'avais déjà payé en mai.
B | Entiendo. No cuelgue, le paso con otro departamento. | Je comprends. Ne raccrochez pas, je vous passe un autre service.
A | ¡No, no me pase con nadie! | Non, ne me passez personne !
B | Está bien. Le devolvemos el dinero y le hacemos un descuento. | Très bien. On vous rend l'argent et on vous fait une réduction.
A | Gracias. Y otra cosa: ¿cómo se llama la canción? Ahora me gusta. | Merci. Et autre chose : comment s'appelle la chanson ? Maintenant, je l'aime bien.`, `Quel est le problème de Diego ? | Il a payé deux fois | Son téléphone est cassé | Il a perdu sa facture
Que demande-t-il à la fin ? | Le titre de la chanson | Un nouveau téléphone | De parler au chef`),
    }),
    lecon("appels-4", "Les écrans et nous", "se puede, se dice", {
      n: [
        note("<b>Se</b> + verbe = « on » : <b>se dice</b> (on dit), <b>se puede</b> (on peut). Et si la chose est au pluriel, le verbe aussi : <b>se venden móviles</b> (on vend des portables).", "Aquí se habla español.", "Ici, on parle espagnol.",
          q("« On vend des appartements » :", "Se venden pisos. | Se vende pisos. | Se vendo pisos."),
          t("¿Cómo se ___ esto en español?", "Comment dit-on ça en espagnol ?", "dice")),
        note("Exprimer un sentiment sur l'action d'un autre : <b>me molesta que</b> (ça me dérange que), <b>me gusta que</b>, <b>me sorprende que</b> + subjonctif. Sur ta propre action : infinitif. <b>Me gusta leer</b>, mais <b>me gusta que leas</b>.", "Me molesta que mires el móvil.", "Ça me dérange que tu regardes ton portable.",
          t("Me gusta que me ___. (llamar, tú)", "J'aime que tu m'appelles.", "llames"),
          q("Me molesta que la gente ___ en el cine.", "hable | habla | hablar")),
      ],
      mots: `red social | réseau social | Es una red social muy popular. | C'est un réseau social très populaire.
aplicación | application | Esta aplicación es gratuita. | Cette application est gratuite.
descargar | télécharger | Voy a descargar la película. | Je vais télécharger le film.
subir una foto | publier une photo | Quiero subir una foto. | Je veux publier une photo.
seguidor | abonné, follower | Tengo un seguidor: mi madre. | J'ai un abonné : ma mère.
usuario | utilisateur | Escriba su nombre de usuario. | Écrivez votre nom d'utilisateur.
enlace | lien | Te mando el enlace. | Je t'envoie le lien.
estafa | arnaque | Ese mensaje es una estafa. | Ce message est une arnaque.
privacidad | vie privée, confidentialité | La privacidad me preocupa. | La vie privée me préoccupe.
notificación | notification | Otra notificación más. | Encore une notification.
silenciar | mettre en sourdine | Voy a silenciar el grupo. | Je vais mettre le groupe en sourdine.
enganchado | accro | Está enganchado al móvil. | Il est accro à son portable.
charlar | bavarder | Me gusta charlar con ella. | J'aime bavarder avec elle.
videollamada | appel vidéo | Hacemos una videollamada los domingos. | On fait un appel vidéo le dimanche.
apagar | éteindre | Hay que apagar el móvil. | Il faut éteindre le portable.
encender | allumer | No puedo encender el ordenador. | Je n'arrive pas à allumer l'ordinateur.
me molesta | ça me dérange | Me molesta el ruido. | Le bruit me dérange.`,
      d: dial("Un dîner sans portable", 1.2, "A=marta,B=pablo", `A | Me molesta que mires el móvil mientras cenamos. | Ça me dérange que tu regardes ton portable pendant qu'on dîne.
B | Solo estaba subiendo una foto de la cena. | Je publiais juste une photo du dîner.
A | ¿Y la gente quiere ver tu sopa? | Et les gens veulent voir ta soupe ?
B | Mi seguidora más fiel ya ha comentado. | Mon abonnée la plus fidèle a déjà commenté.
A | ¿Quién? | Qui ça ?
B | Mi madre. Dice que le falta sal. | Ma mère. Elle dit que ça manque de sel.
A | Apágalo y come antes de que se enfríe. | Éteins ça et mange avant que ça refroidisse.`, `Que faisait Pablo ? | Il publiait une photo | Il appelait sa mère | Il jouait
Que dit sa mère ? | Que la soupe manque de sel | Qu'il doit rentrer | Qu'elle veut la recette`),
    }),
    lecon("appels-5", "Prendre un message", "dígaselo, por favor", {
      n: [
        note("Deux pronoms collés à la fin de l'ordre : <b>dímelo</b> = dis-le-moi, <b>dámelo</b> = donne-le-moi. D'abord la personne, puis la chose. Et on ajoute un accent, pour garder la voix au même endroit.", "Si lo sabes, dímelo.", "Si tu le sais, dis-le-moi.",
          q("« Donne-le-moi » :", "Dámelo. | Dálome. | Me lo da."),
          t("¿Tienes el número? ___. (enviar, tú, me + lo)", "Tu as le numéro ? Envoie-le-moi.", "Envíamelo")),
        note("<b>Le</b> + <b>lo</b> ne vont pas ensemble : <b>le</b> devient <b>se</b>. Díga<b>se</b>lo = dites-le-lui. <b>Se lo</b> digo mañana = je le lui dis demain.", "Dígaselo, por favor.", "Dites-le-lui, s'il vous plaît.",
          q("« Je le lui envoie » :", "Se lo envío. | Le lo envío. | Lo le envío."),
          t("Es para Ana. ¿___ lo das tú?", "C'est pour Ana. Tu le lui donnes, toi ?", "Se")),
      ],
      mots: `apuntar | noter | Voy a apuntar su número. | Je vais noter votre numéro.
extensión 12 | poste 12 | Marque la extensión 12. | Composez le poste 12.
llamada perdida | appel manqué | Tengo una llamada perdida. | J'ai un appel manqué.
prefijo telefónico | indicatif | El prefijo telefónico de España es 34. | L'indicatif de l'Espagne est 34.
fijo | téléphone fixe | Ya no tengo fijo en casa. | Je n'ai plus de fixe à la maison.
línea ocupada | ligne occupée | Siempre está la línea ocupada. | La ligne est toujours occupée.
operadora | standardiste | La operadora fue muy amable. | La standardiste a été très aimable.
deletrear | épeler | ¿Puede deletrear su apellido? | Pouvez-vous épeler votre nom ?
arroba | arobase | Es ana, arroba, correo punto es. | C'est ana, arobase, correo point es.
guion bajo | tiret du bas | Lleva un guion bajo en medio. | Il y a un tiret du bas au milieu.
mayúscula | majuscule | Se escribe con mayúscula. | Ça s'écrit avec une majuscule.
minúsculas | minuscules | Todo en minúsculas, por favor. | Tout en minuscules, s'il vous plaît.
altavoz del móvil | haut-parleur du portable | Pon el altavoz del móvil. | Mets le haut-parleur du portable.
silencio incómodo | silence gênant | Hubo un silencio incómodo. | Il y a eu un silence gênant.
devolver la llamada | rappeler (en réponse) | Le voy a devolver la llamada. | Je vais vous rappeler.
de su parte | de votre part | Se lo digo de su parte. | Je le lui dis de votre part.`,
      l: lect("Le message mal pris", "Mi compañero Diego apunta los mensajes en papelitos. Ayer encontré uno en mi mesa: «Ha llamado López. Devolver la llamada. Urgente». Hay cuatro López entre mis clientes. Llamé al primero: no había llamado, pero me contó sus vacaciones. El segundo tenía la línea ocupada. El tercero me colgó. El cuarto era simpático, pero tampoco había sido él. Al final se lo pregunté a Diego. «Ah —me dijo—, López, la de la pizzería. Tu pizza estaba lista».", "Mon collègue Diego note les messages sur des petits papiers. Hier j'en ai trouvé un sur mon bureau : « López a appelé. Rappeler. Urgent ». J'ai quatre López parmi mes clients. J'ai appelé le premier : il n'avait pas appelé, mais il m'a raconté ses vacances. Le deuxième avait la ligne occupée. Le troisième m'a raccroché au nez. Le quatrième était sympathique, mais ce n'était pas lui non plus. À la fin, je l'ai demandé à Diego. « Ah, m'a-t-il dit, López, celle de la pizzeria. Ta pizza était prête. »", `Qu'est-ce qui manquait dans le message ? | Quel López avait appelé | L'heure de la réunion | Le nom de Diego
Qui avait appelé ? | La pizzeria | Un client | Le directeur`),
    }),
  ],
  mission: { titre: "Mission : l'appel difficile", lieu: "Central de Llamadas", role: "répond au service client", lignes: [
    dit("Atención al cliente, ¿dígame?", "Service client, j'écoute ?"),
    choix(["Hola, llamaba por un problema con mi factura.", "Muy bien. ¿De parte de quién?", "Très bien. De la part de qui ?"], ["!Hola, ¿de parte de quién?", "¡Eso lo pregunto yo!", "C'est celui qui répond qui demande ça. Toi, dis pourquoi tu appelles : llamaba por…"], ["!Hola, quiero que cuelgo.", "¿Quiere… colgar? ¡Si acaba de llamar!", "Colgar = raccrocher ! Dis : llamaba por…"]),
    libre("Présente-toi (De… / Soy… / Me llamo…)", "(de|soy|llamo) \\S+", "Me llamo Léo Martin.", "Gracias. Dígame qué ha pasado.", "Merci. Dites-moi ce qui s'est passé."),
    dit("¿Cuál es el problema exactamente?", "Quel est le problème exactement ?"),
    choix(["Me han cobrado dos veces.", "Vaya, lo siento mucho.", "Mince, je suis vraiment désolée."], ["Ya había pagado cuando llegó la factura.", "Entiendo. Voy a comprobarlo.", "Je comprends. Je vais vérifier."], ["!He cobrado dos veces.", "¡Qué suerte! ¿Usted ha cobrado?", "He cobrado = j'ai touché de l'argent. On m'a fait payer : me han cobrado."]),
    dit("No cuelgue. Le voy a pasar con otro departamento.", "Ne raccrochez pas. Je vais vous passer un autre service."),
    choix(["No, por favor, no me pase con nadie más.", "Tranquilo, lo resolvemos aquí.", "Calmez-vous, on règle ça ici."], ["Llevo una hora esperando. Es inaceptable.", "Tiene razón. Lo resolvemos ahora.", "Vous avez raison. On règle ça maintenant."], ["!No, por favor, no me pasa.", "¿Qué no le pasa?", "Ordre négatif = subjonctif : no me pase."]),
    dit("Le devolvemos el dinero y le damos un descuento.", "On vous rend l'argent et on vous fait une réduction."),
    choix(["¿Podría confirmármelo por correo?", "Por supuesto, ahora mismo.", "Bien sûr, tout de suite."], ["!¿Puedes confirmar a mí lo?", "¿Perdón?", "Les pronoms se collent : confirmármelo. Et on vouvoie : ¿Podría…?"]),
    dit("Dígame el texto de su correo para nuestro archivo.", "Dictez-moi le texte de votre mail pour notre dossier."),
    libre("Écris une phrase de mail (Le escribo para…)", "(escribo|agradec|adjunto|solicit|quisiera|gustaria)", "Le escribo para confirmar el reembolso.", "Perfecto. ¡Escribe usted mejor que mi jefe!", "Parfait. Vous écrivez mieux que mon chef !"),
  ] },
});

// ───────────────────────────── 3. LE GARAGE ─────────────────────────────
window.QUARTIERS_B1.push({
  id: "garage", nom: "El Taller de Diego", situation: "Faire réparer, expliquer une panne", niveau: "B1", guide: "mateo", dessin: "garage", couleur: "#e08a1e",
  bonjour: ["Mi coche hace un ruido raro…", "Les trains ne tombent jamais en panne, eux. Enfin, presque. On apprend à décrire un problème, à négocier un devis et à bricoler."],
  lecons: [
    lecon("garage-1", "La panne", "se ha estropeado", {
      r: redac("La panne", 35, "Ta voiture est tombée en panne. Raconte à un ami ce qui s'est passé.", [
      ["Dis où tu allais (imparfait)", "\\b(iba|volvia|estaba|conducia|ibamos)\\b", "Iba al trabajo."],
      ["Dis ce qui s'est passé", "\\b(se paro|paro|se rompio|se averio|empezo|oi|vi|exploto|se encendio)\\b", "De repente, el coche se paró."],
      ["Dis ce que tu as fait", "\\b(llame|tuve que|espere|busque|pedi)\\b", "Llamé a la grúa."],
      ["Dis comment ça finit", "\\b(al final|por suerte|ahora|por fin)\\b", "Al final llegué dos horas tarde."]],
      "Ayer iba al trabajo cuando, de repente, el coche empezó a hacer un ruido muy raro y se paró en medio de la carretera. Llamé a la grúa y esperé una hora bajo la lluvia. Al final llegué al trabajo en autobús.",
      "Hier, j'allais au travail quand, soudain, la voiture s'est mise à faire un bruit très bizarre et s'est arrêtée au milieu de la route. J'ai appelé la dépanneuse et j'ai attendu une heure sous la pluie. Finalement, je suis arrivé au travail en bus."),
      n: [
        note("Pour un accident sans coupable, l'espagnol dit que la chose se casse « à moi » : <b>se me ha roto el móvil</b> (j'ai cassé mon portable), <b>se me ha olvidado</b> (j'ai oublié). Très pratique pour ne pas se sentir coupable !", "Se me ha caído el móvil.", "J'ai fait tomber mon portable.",
          q("« J'ai oublié les clés » (sans faire exprès) :", "Se me han olvidado las llaves. | Me he olvidado se las llaves. | Se han las llaves olvidado."),
          t("Se ___ ha roto el coche. (à toi)", "Ta voiture est tombée en panne.", "te")),
        note("Décrire un problème : <b>hace un ruido raro</b> (ça fait un drôle de bruit), <b>no arranca</b> (ça ne démarre pas), <b>pierde aceite</b> (il y a une fuite d'huile), <b>huele a quemado</b> (ça sent le brûlé).", "El coche no arranca por la mañana.", "La voiture ne démarre pas le matin.",
          q("La voiture ne démarre pas :", "El coche no arranca. | El coche no empieza. | El coche no sale de casa."),
          t("Aquí huele ___ gasolina.", "Ici, ça sent l'essence.", "a")),
      ],
      mots: `taller | garage, atelier | El coche está en el taller. | La voiture est au garage.
mecánico | mécanicien | El mecánico no encuentra el fallo. | Le mécanicien ne trouve pas la panne.
estropearse | tomber en panne, s'abîmer | Mi moto suele estropearse. | Ma moto tombe souvent en panne.
arrancar | démarrer | El coche no quiere arrancar. | La voiture ne veut pas démarrer.
motor | moteur | El motor hace un ruido raro. | Le moteur fait un drôle de bruit.
raro | bizarre, rare | Es raro, ayer funcionaba. | C'est bizarre, hier ça marchait.
rueda | roue | Hay que cambiar una rueda. | Il faut changer une roue.
pinchazo | crevaison | Tuve un pinchazo en la autopista. | J'ai crevé sur l'autoroute.
freno | frein | El freno no responde. | Le frein ne répond pas.
gasolina | essence | Nos quedamos sin gasolina. | On est tombés en panne d'essence.
grúa | dépanneuse, grue | La grúa llega en una hora. | La dépanneuse arrive dans une heure.
humo | fumée | Sale humo del motor. | De la fumée sort du moteur.
quemado | brûlé | Huele a quemado. | Ça sent le brûlé.
fallar | tomber en panne, échouer | Los frenos no pueden fallar. | Les freins ne peuvent pas lâcher.
matrícula | plaque d'immatriculation | Dígame la matrícula. | Donnez-moi la plaque.
capó | capot | Abra el capó, por favor. | Ouvrez le capot, s'il vous plaît.`,
      d: dial("Un bruit étrange", 1.2, "A=mateo,B=diego", `A | Diego, mi coche hace un ruido raro. | Diego, ma voiture fait un drôle de bruit.
B | ¿Qué tipo de ruido? | Quel genre de bruit ?
A | Como… un gato enfadado. | Comme… un chat en colère.
B | A ver, abre el capó. | Voyons, ouvre le capot.
A | ¿Es el motor? | C'est le moteur ?
B | No. Es un gato enfadado. | Non. C'est un chat en colère.
A | Ah. ¿Y cuánto cuesta arreglarlo? | Ah. Et combien ça coûte de le réparer ?`, `Quel bruit fait la voiture ? | Celui d'un chat | Celui d'un train | Aucun
Quelle est la cause ? | Un vrai chat | Le moteur | Les freins`),
    }),
    lecon("garage-2", "Le devis", "¿cuánto me va a costar?", {
      n: [
        note("Les <b>doubles pronoms</b> : d'abord la personne, puis la chose. <b>¿Me lo arregla?</b> (vous me le réparez ?), <b>te la traigo</b> (je te l'apporte). Avec l'infinitif, tout se colle : <b>¿puede arreglármelo?</b>", "¿Me lo puede arreglar para el viernes?", "Vous pouvez me le réparer pour vendredi ?",
          q("« Tu me le prêtes ? »", "¿Me lo prestas? | ¿Lo me prestas? | ¿Prestas me lo?"),
          o("Je te l'apporte demain. (el coche)", "Te lo traigo mañana.", "le")),
        note("<b>Mandar</b> ou <b>hacer</b> pour « faire faire » ? L'espagnol dit souvent plus simple : <b>he arreglado el coche en el taller</b> veut bien dire que c'est le garagiste qui l'a fait. De même : <b>me he cortado el pelo</b> = je me suis fait couper les cheveux.", "Me he cortado el pelo.", "Je me suis fait couper les cheveux.",
          q("Tu reviens de chez le coiffeur :", "Me he cortado el pelo. | He hecho cortar me el pelo. | Soy cortado el pelo.")),
      ],
      mots: `reparar | réparer | Van a reparar el motor. | Ils vont réparer le moteur.
reparación | réparation | La reparación es muy cara. | La réparation est très chère.
pieza | pièce (détachée) | Falta una pieza. | Il manque une pièce.
sustituir | remplacer | Hay que sustituir los frenos. | Il faut remplacer les freins.
revisar | vérifier, réviser | ¿Puede revisar el aceite? | Vous pouvez vérifier l'huile ?
desgastado | usé | El freno está desgastado. | Le frein est usé.
mano de obra | main-d'œuvre | La mano de obra es aparte. | La main-d'œuvre est en plus.
impuesto | impôt, taxe | El impuesto está incluido. | La taxe est comprise.
regatear | marchander | Aquí no se puede regatear. | Ici, on ne peut pas marchander.
rebajar | baisser (un prix) | ¿Me lo puede rebajar? | Vous pouvez me faire baisser le prix ?
seguro del coche | assurance auto | El seguro del coche no paga nada. | L'assurance auto ne paie rien.
estar listo | être prêt | Va a estar listo el viernes. | Ça va être prêt vendredi.
de segunda mano | d'occasion | Es una pieza de segunda mano. | C'est une pièce d'occasion.
confiar en | faire confiance à | Puede confiar en mí. | Vous pouvez me faire confiance.
por lo menos | au moins | Son por lo menos cien euros. | Ça fait au moins cent euros.
ahorrarse | s'épargner | Es para ahorrarse problemas. | C'est pour s'épargner des problèmes.`,
      d: dial("Combien ?!", 1.2, "A=elena,B=diego", `A | ¿Cuánto me va a costar? | Combien ça va me coûter ?
B | Hay que sustituir los frenos. Por lo menos trescientos euros. | Il faut remplacer les freins. Au moins trois cents euros.
A | ¿Trescientos? El coche me costó doscientos. | Trois cents ? La voiture m'en a coûté deux cents.
B | Es que las piezas son caras, señora. | C'est que les pièces sont chères, madame.
A | ¿Y de segunda mano? | Et d'occasion ?
B | Se lo dejo en ciento ochenta. | Je vous le fais à cent quatre-vingts.
A | Ciento cincuenta y le traigo una tortilla. | Cent cinquante et je vous apporte une tortilla.
B | …¿Con cebolla? | …Avec des oignons ?`, `Quel est le premier prix ? | 300 euros | 200 euros | 180 euros
Comment Elena négocie-t-elle ? | Avec une tortilla | En criant | Elle menace de partir`),
    }),
    lecon("garage-3", "Bricoler soi-même", "si tuviera…", {
      n: [
        note("L'irréel : <b>si</b> + subjonctif imparfait, puis conditionnel. <b>Si tuviera dinero, compraría un coche</b> (si j'avais de l'argent, j'achèterais). Pour le former : prends « ellos » au passé simple, change -ron en <b>-ra</b> : tuvieron → <b>tuviera</b>, fueron → <b>fuera</b>, pudieron → <b>pudiera</b>.", "Si tuviera tiempo, lo haría yo mismo.", "Si j'avais le temps, je le ferais moi-même.",
          t("Si ___ rico, viajaría. (ser, yo)", "Si j'étais riche, je voyagerais.", "fuera"),
          q("Si pudiera, te ___.", "ayudaría | ayudaré | ayudo")),
        note("Attention au piège français : après <b>si</b>, jamais « tenía » pour un rêve, mais <b>tuviera</b>. Un tour bien utile : <b>yo que tú</b> (si j'étais toi) + conditionnel.", "Yo que tú, llamaría a un profesional.", "Si j'étais toi, j'appellerais un professionnel.",
          t("Yo que tú, no lo ___. (hacer)", "Si j'étais toi, je ne le ferais pas.", "haría"),
          q("« Si je savais » :", "Si supiera | Si sabía | Si sabré")),
      ],
      mots: `herramienta | outil | No tengo la herramienta buena. | Je n'ai pas le bon outil.
martillo | marteau | Dame el martillo. | Donne-moi le marteau.
clavo | clou | Hay un clavo en la pared. | Il y a un clou dans le mur.
destornillador | tournevis | ¿Has visto el destornillador? | Tu as vu le tournevis ?
tornillo | vis | Me ha sobrado un tornillo. | Il me reste une vis en trop.
taladro | perceuse | El taladro hace mucho ruido. | La perceuse fait beaucoup de bruit.
enchufe | prise électrique | No toques el enchufe. | Ne touche pas la prise.
bombilla | ampoule | Hay que cambiar la bombilla. | Il faut changer l'ampoule.
pintar | peindre | Voy a pintar el salón. | Je vais peindre le salon.
pegamento | colle | Con pegamento se arregla. | Avec de la colle, ça se répare.
instrucciones | mode d'emploi | Nadie lee las instrucciones. | Personne ne lit le mode d'emploi.
montar | monter, assembler | Es imposible montar este armario. | Il est impossible de monter cette armoire.
manitas | bricoleur, doué de ses mains | Mi tío es un manitas. | Mon oncle est un as du bricolage.
torpe | maladroit | Soy muy torpe con las manos. | Je suis très maladroit de mes mains.
yo que tú | si j'étais toi | Yo que tú, llamaría a Diego. | Si j'étais toi, j'appellerais Diego.
cinta adhesiva | ruban adhésif | Lo arreglé con cinta adhesiva. | Je l'ai réparé avec du ruban adhésif.`,
      d: dial("L'armoire suédoise", 1.2, "A=pablo,B=marta", `A | Ya casi está. Solo faltan dos horas. | C'est presque fini. Il ne manque que deux heures.
B | Pablo, dijiste lo mismo ayer. | Pablo, tu as dit la même chose hier.
A | Si tuviera la herramienta buena, ya estaría montado. | Si j'avais le bon outil, elle serait déjà montée.
B | ¿Has leído las instrucciones? | Tu as lu le mode d'emploi ?
A | No las necesito. | Je n'en ai pas besoin.
B | Yo que tú las leería. Has montado una puerta en el techo. | Si j'étais toi, je le lirais. Tu as monté une porte au plafond.
A | Es… diseño moderno. | C'est… du design moderne.`, `Depuis quand Pablo travaille-t-il dessus ? | Depuis hier au moins | Depuis deux heures | Il commence
Quelle erreur a-t-il faite ? | Une porte est au plafond | Il a cassé le miroir | Il a perdu les clés`),
    }),
    lecon("garage-4", "Accident et assurance", "aunque frené", {
      n: [
        note("<b>Aunque</b> = bien que, même si. Pour un fait réel, l'indicatif : <b>aunque frené, choqué</b> (j'ai freiné, mais j'ai heurté). Pour une hypothèse, le subjonctif : <b>aunque llueva, saldré</b> (même s'il pleut, je sortirai).", "Aunque frené, no pude evitarlo.", "J'ai freiné, mais je n'ai pas pu l'éviter.",
          q("« Même s'il pleut demain, j'irai » :", "Aunque llueva mañana, iré. | Aunque lloverá mañana, iré. | Si llueva mañana, iré."),
          t("___ es caro, lo compro.", "Bien que ce soit cher, je l'achète.", "aunque")),
        note("Organiser un récit : <b>primero</b>, <b>en ese momento</b> (à ce moment-là), <b>sin embargo</b> (cependant), <b>además</b> (en plus), <b>por último</b> (enfin). Un rapport d'accident adore ces petits mots.", "Sin embargo, nadie resultó herido.", "Cependant, personne n'a été blessé.",
          q("« Cependant » :", "sin embargo | además | por último"),
          q("Tu ajoutes un argument :", "Además… | Sin embargo… | Por último, no…")),
      ],
      mots: `accidente | accident | Ha habido un accidente. | Il y a eu un accident.
chocar | heurter, percuter | Vi dos coches chocar. | J'ai vu deux voitures se percuter.
frenar | freiner | No pude frenar a tiempo. | Je n'ai pas pu freiner à temps.
atropellar | renverser (quelqu'un) | Casi me van a atropellar. | On a failli me renverser.
herido | blessé | No hay ningún herido. | Il n'y a aucun blessé.
testigo | témoin | Ella es testigo del accidente. | Elle est témoin de l'accident.
culpa | faute | No fue culpa mía. | Ce n'était pas ma faute.
seguro a todo riesgo | assurance tous risques | Tengo seguro a todo riesgo. | J'ai une assurance tous risques.
daño | dégât, mal | El daño es pequeño. | Le dégât est petit.
parte de accidente | constat | Hay que rellenar el parte de accidente. | Il faut remplir le constat.
multa | amende | Me pusieron una multa. | On m'a mis une amende.
velocidad | vitesse | Iba a mucha velocidad. | Il allait à grande vitesse.
adelantar | doubler, dépasser | Está prohibido adelantar. | Il est interdit de doubler.
aunque | bien que, même si | Aunque es tarde, sigo aquí. | Bien qu'il soit tard, je suis encore là.
sin embargo | cependant | Sin embargo, no estoy seguro. | Cependant, je ne suis pas sûr.
además | en plus | Además, estaba lloviendo. | En plus, il pleuvait.`,
      l: lect("Déclaration d'accident", "El martes por la mañana circulaba por la avenida del Puerto. Llovía mucho y había poca visibilidad. Sin embargo, iba despacio. En ese momento, una gaviota entró por la ventanilla con un bocadillo. Aunque frené enseguida, choqué contra un banco. No hubo heridos. La gaviota se marchó sin dejar sus datos, pero dejó el bocadillo. Un testigo, el señor Soto, lo vio todo. Todavía se está riendo. Adjunto fotos de los daños y del bocadillo.", "Mardi matin, je circulais sur l'avenue du Port. Il pleuvait beaucoup et la visibilité était mauvaise. Cependant, je roulais lentement. À ce moment-là, une mouette est entrée par la vitre avec un sandwich. J'ai freiné aussitôt, mais j'ai heurté un banc. Il n'y a pas eu de blessés. La mouette est partie sans laisser ses coordonnées, mais elle a laissé le sandwich. Un témoin, monsieur Soto, a tout vu. Il rit encore. Je joins des photos des dégâts et du sandwich.", `Qu'est-ce qui a causé l'accident ? | Une mouette | La vitesse | Un piéton
Contre quoi la voiture a-t-elle heurté ? | Un banc | Un arbre | Une autre voiture
Qui est monsieur Soto ? | Un témoin | L'assureur | Le conducteur`),
    }),
    lecon("garage-5", "Tout s'est cassé", "se me ha caído", {
      n: [
        note("Quand un accident arrive sans le vouloir : <b>se me ha caído</b> = ça m'est tombé des mains. On ne dit pas « je l'ai cassé », mais « ça s'est cassé à moi » : <b>se me ha roto</b>. C'est poli, et bien pratique !", "Se me ha caído el móvil.", "Mon portable m'est tombé des mains.",
          t("Se ___ ha roto el vaso. (à moi)", "J'ai cassé le verre sans le vouloir.", "me"),
          q("« Tu as oublié tes clés » (sans le vouloir) :", "Se te han olvidado las llaves. | Te olvidas a las llaves. | Se han olvidado a ti.")),
        note("Le verbe s'accorde avec <b>la chose</b>, pas avec toi : se me ha roto <b>el vaso</b>, se me <b>han</b> roto <b>las gafas</b>.", "Se nos han acabado las pilas.", "On n'a plus de piles.",
          t("Se me ___ perdido las llaves. (haber)", "J'ai perdu mes clés.", "han"),
          q("Choisis :", "Se le ha caído el casco. | Se le han caído el casco. | Se lo ha caído el casco.")),
      ],
      mots: `reventar | éclater | La rueda va a reventar. | Le pneu va éclater.
arranque | démarrage | El arranque es lento. | Le démarrage est lent.
faros | phares | Enciende los faros. | Allume les phares.
parabrisas | pare-brise | El parabrisas está sucio. | Le pare-brise est sale.
retrovisor | rétroviseur | Mira por el retrovisor. | Regarde dans le rétroviseur.
intermitente | clignotant | Pon el intermitente. | Mets le clignotant.
claxon | klaxon | No toques el claxon. | Ne klaxonne pas.
pedal | pédale | El pedal está duro. | La pédale est dure.
marcha atrás | marche arrière | Mete la marcha atrás. | Passe la marche arrière.
casco | casque | Ponte el casco. | Mets ton casque.
pinchar una rueda | crever un pneu | Es fácil pinchar una rueda aquí. | On crève facilement un pneu ici.
rozar | frôler, érafler | Cuidado, vas a rozar la pared. | Attention, tu vas érafler le mur.
abolladura | bosse (sur une voiture) | Tiene una abolladura en la puerta. | Il y a une bosse sur la portière.
desguace | casse auto | Lo llevaron al desguace. | On l'a emmenée à la casse.
revisión | contrôle, entretien | El coche necesita una revisión. | La voiture a besoin d'un entretien.
quedarse sin gasolina | tomber en panne d'essence | Es horrible quedarse sin gasolina de noche. | C'est horrible de tomber en panne d'essence la nuit.`,
      d: dial("Rien n'est de ma faute", 1.18, "A=mateo,B=ana", `A | ¿Qué le ha pasado al coche? | Qu'est-ce qui est arrivé à la voiture ?
B | Nada grave. Se me ha roto un faro. | Rien de grave. Un phare s'est cassé.
A | ¿Y el retrovisor? | Et le rétroviseur ?
B | Se me ha caído. | Il est tombé.
A | ¿Solo? | Tout seul ?
B | Bueno, había una pared cerca. | Bon, il y avait un mur pas loin.
A | ¿Y esta abolladura? | Et cette bosse ?
B | Esa ya estaba. Creo. | Celle-là, elle y était déjà. Je crois.
A | Ana, el coche es nuevo. | Ana, la voiture est neuve.
B | Por eso, se me había olvidado que era más ancho. | Justement, j'avais oublié qu'elle était plus large.`, `Que dit Ana du phare ? | Il s'est cassé | Il est neuf | Il est allumé
Quel est le vrai problème ? | Elle a frotté un mur | La voiture est vieille | On lui a volé le rétroviseur
Quelle est son excuse à la fin ? | La voiture est plus large que l'ancienne | Il faisait nuit | Elle n'a pas le permis`),
    }),
  ],
  mission: { titre: "Mission : sauver la voiture", lieu: "El Taller de Diego", role: "t'accompagne au garage et joue le mécano", lignes: [
    dit("Buenos días. ¿Qué le pasa al coche?", "Bonjour. Qu'est-ce qu'elle a, la voiture ?"),
    choix(["No arranca y huele a quemado.", "Uf, eso no suena bien.", "Oh là, ça ne sent pas bon."], ["Hace un ruido muy raro.", "¿Como un gato? Es la segunda vez hoy.", "Comme un chat ? C'est la deuxième fois aujourd'hui."], ["!No empieza y tiene mal olor de pies.", "¿Los pies del coche?", "Démarrer = arrancar. Sentir le brûlé = oler a quemado."]),
    dit("¿Desde cuándo le pasa?", "Depuis quand fait-elle ça ?"),
    libre("Réponds (Desde…, Desde hace…, Empezó…)", "(desde|empezo|ayer|hace)", "Desde hace una semana.", "Debería haber venido antes.", "Vous auriez dû venir plus tôt."),
    dit("Hay que sustituir una pieza. Son cuatrocientos euros.", "Il faut remplacer une pièce. Ça fait quatre cents euros."),
    choix(["¿Me lo puede rebajar un poco?", "Con una pieza de segunda mano, doscientos.", "Avec une pièce d'occasion, deux cents."], ["¿Y si fuera de segunda mano?", "Entonces serían doscientos.", "Alors ce serait deux cents."], ["!¿Lo me puede rebajar?", "¿Lo me…?", "D'abord la personne, puis la chose : ¿me lo puede…?"]),
    dit("¿Y no prefiere un coche nuevo?", "Et vous ne préférez pas une voiture neuve ?"),
    choix(["Si tuviera dinero, lo compraría.", "Ya, como todos.", "Eh oui, comme tout le monde."], ["!Si tenía dinero, lo compraba.", "¿Tenía o tuviera?", "Pour un rêve : si tuviera…, compraría."], ["No, aunque es viejo, me gusta.", "¡Así se habla!", "Bien dit !"]),
    dit("Estará listo el viernes. ¿Algo más?", "Elle sera prête vendredi. Autre chose ?"),
    libre("Demande quelque chose (¿Puede…?, ¿Podría…?, ¿Cuándo…?)", "(puede|podria|cuando|cuanto|necesito|quisiera)", "¿Podría revisar los frenos también?", "Claro. Eso se lo hago gratis.", "Bien sûr. Ça, je vous le fais gratuitement."),
    dit("Y si oye un ruido raro… mire si hay un gato.", "Et si vous entendez un bruit bizarre… regardez s'il y a un chat."),
    choix(["¡Lo haré! Gracias por todo.", "¡Buen viaje!", "Bonne route !"], ["!¡Lo hacería! Gracias.", "¿Lo hacería?", "Je le ferai = lo haré. (Et le conditionnel est haría.)"]),
  ] },
});
})();
