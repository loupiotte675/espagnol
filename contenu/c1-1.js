// Ciudad Estudio (C1), 1/2 : l'humour, les accents, l'argot. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;
window.QUARTIERS_C1 = [];

// ───────────────────────────── 1. L'HUMOUR ─────────────────────────────
window.QUARTIERS_C1.push({
  id: "humour", nom: "El Club de la Risa", situation: "Blagues et sous-entendus", niveau: "C1", guide: "hugo", dessin: "humour", couleur: "#e2557a",
  bonjour: ["¿Está encendido este micro?", "Je fais du stand-up le jeudi. Comprendre une blague, c'est le vrai examen : double sens, ironie, silence… On y va, et on rit même quand c'est raté."],
  lecons: [
    lecon("humour-1", "Les jeux de mots", "tiene doble sentido", {
      n: [
        note("La blague espagnole adore le <b>doble sentido</b> : <b>¿Qué hace una abeja en el gimnasio? ¡Zum-ba!</b> Le mécanisme : un mot, deux sens. <b>Banco</b> (banque / banc), <b>gato</b> (chat / cric), <b>vela</b> (bougie / voile), <b>cola</b> (queue / colle / file).", "—¿Nada? —No traje.", "« Tu nages ? / Rien ? — Je n'ai pas de costume / de maillot. »",
          q("Pourquoi « nada » se prête aux jeux de mots ?", "il veut dire « rien » et aussi « il nage » | c'est un mot étranger | il rime avec tout"),
          q("« Gato » signifie chat et aussi :", "un cric | un gâteau | une porte")),
        note("Raconter une blague : le présent et des formules fixes. <b>Esto es un hombre que entra en un bar…</b>, <b>¿Sabes el de…?</b> (tu connais celle de… ?), <b>va y le dice</b> (et là, il lui dit), <b>y le suelta</b> (et il lui balance).", "¿Sabes el del hombre que entra en un bar?", "Tu connais celle de l'homme qui entre dans un bar ?",
          t("¿Te ___ el del caracol? (saber, tú)", "Tu connais celle de l'escargot ?", "sabes"),
          q("« Y va y le dice » ajoute :", "de la surprise dans le récit | une idée de voyage | un futur")),
      ],
      mots: `chistecito fácil | petite blague facile | Era un chistecito fácil. | C'était une petite blague facile.
doble sentido | double sens | La frase tiene doble sentido. | La phrase a un double sens.
juego de palabras | jeu de mots | Es un juego de palabras malísimo. | C'est un très mauvais jeu de mots.
pillar | saisir (une blague), attraper | ¿Lo vas a pillar o te lo explico? | Tu vas la comprendre ou je t'explique ?
soltar | lâcher, balancer | Le gusta soltar burradas. | Il aime balancer des énormités.
carcajada | éclat de rire | Se oyó una carcajada. | On a entendu un éclat de rire.
hilarante | hilarant | Fue un momento hilarante. | Ce fut un moment hilarant.
ocurrente | plein d'esprit | Es una chica muy ocurrente. | C'est une fille pleine d'esprit.
monologuista | humoriste de stand-up | El monologuista se quedó en blanco. | L'humoriste a eu un trou.
quedarse en blanco | avoir un trou de mémoire | Es horrible quedarse en blanco. | C'est horrible d'avoir un trou de mémoire.
burla | moquerie | Lo dijo en tono de burla. | Il l'a dit sur un ton moqueur.
burlarse | se moquer | No está bien burlarse de nadie. | Ce n'est pas bien de se moquer des gens.
ingenio | esprit, ingéniosité | Le sobra ingenio. | Il a de l'esprit à revendre.
remate | chute (d'une blague) | Has contado antes el remate. | Tu as dit la chute trop tôt.
chistoso | blagueur | Hoy estás muy chistoso. | Tu es très blagueur aujourd'hui.
partirse | se tordre de rire | Es para partirse con ella. | C'est à se tordre de rire avec elle.`,
      d: dial("Hugo répète son numéro", 1.36, "A=hugo,B=carmen", `A | ¿Sabes el del caracol que se sube a una tortuga? | Tu connais celle de l'escargot qui monte sur une tortue ?
B | Miedo me da. Suéltalo. | J'ai peur. Vas-y, balance.
A | Pues va y grita: «¡Más despacio, que me mareo!» | Eh bien il se met à crier : « Moins vite, j'ai la nausée ! »
B | … | …
A | ¿No lo has pillado? | Tu n'as pas compris ?
B | Lo he pillado, Hugo. Ese es el problema. | J'ai compris, Hugo. C'est bien le problème.
A | Mi abuela se partió. | Ma grand-mère s'est tordue de rire.
B | Tu abuela te quiere. | Ta grand-mère t'aime.`, `Que sous-entend « Tu abuela te quiere » ? | Elle a ri par gentillesse | La blague est excellente | Elle est jalouse
Pourquoi l'escargot crie-t-il ? | Il trouve la tortue trop rapide | Il a faim | Il est perdu`),
    }),
    lecon("humour-2", "Ironie et sous-entendus", "ya, ya…", {
      n: [
        note("Ce qu'on dit n'est pas ce qu'on pense. <b>Ya, ya</b> = « c'est ça, oui » (je n'y crois pas). <b>Qué bien</b> sec = « super… » (non). <b>Tú mismo</b> = « fais comme tu veux » (mauvaise idée !). <b>No, si ya…</b> = « oh, mais je sais bien ».", "—Mañana dejo el café. —Ya, ya.", "« Demain, j'arrête le café. — C'est ça, oui. »",
          q("« Tú mismo » veut souvent dire :", "Fais-le, mais je t'aurai prévenu | Toi aussi | C'est bien toi ?"),
          q("« Ya, ya » exprime :", "le doute | l'urgence | l'accord total")),
        note("La structure ironique : <b>Ni que</b> + subjonctif imparfait = « comme si… ! » : <b>¡Ni que fueras el rey!</b> (tu te prends pour le roi ?). <b>Con lo</b> + adjectif + <b>que</b> : <b>con lo fácil que era</b> (alors que c'était si facile).", "¡Ni que costara tanto!", "Comme si c'était si dur !",
          t("¡Ni que ___ millonario! (ser, yo)", "Je ne suis pas millionnaire, quand même !", "fuera"),
          q("« Alors que c'était si bon » :", "con lo rico que estaba | como rico que era | con que rico estaba")),
      ],
      mots: `ironía | ironie | No entiende la ironía. | Il ne comprend pas l'ironie.
sarcasmo | sarcasme | Tu sarcasmo no ayuda. | Ton sarcasme n'aide pas.
indirecta | allusion, sous-entendu | He pillado la indirecta. | J'ai saisi l'allusion.
insinuar | insinuer | ¿Qué quieres insinuar? | Que veux-tu insinuer ?
tú mismo | à toi de voir | Tú mismo, pero hace frío. | À toi de voir, mais il fait froid.
ni que | comme si (ironique) | ¡Ni que fuera tan difícil! | Comme si c'était si difficile !
dar a entender | laisser entendre | Quiso dar a entender que no venía. | Il a voulu laisser entendre qu'il ne venait pas.
entre líneas | entre les lignes | Hay que leer entre líneas. | Il faut lire entre les lignes.
a buenas horas | c'est maintenant que…! | ¡A buenas horas llegas! | C'est à cette heure-ci que tu arrives !
no me digas | sans blague | ¿Llueve? ¡No me digas! | Il pleut ? Sans blague !
hacerse el tonto | faire l'innocent | Le encanta hacerse el tonto. | Il adore faire l'innocent.
ingenuo | naïf | No seas ingenuo. | Ne sois pas naïf.
pasarse de listo | se croire trop malin | Le pasa por pasarse de listo. | Ça lui arrive parce qu'il se croit trop malin.
malentendido | malentendu | Fue un simple malentendido. | Ce fut un simple malentendu.
tono | ton | No me hables en ese tono. | Ne me parle pas sur ce ton.
disimular | faire comme si de rien n'était | No sabes disimular. | Tu ne sais pas cacher ton jeu.`,
      d: dial("Qui a fini le jambon ?", 1.38, "A=lucia,B=pablo", `A | Qué curioso: el jamón ha desaparecido. | Comme c'est curieux : le jambon a disparu.
B | No me digas. | Sans blague.
A | Habrá sido la gaviota. | Ce doit être la mouette.
B | Seguramente. Son muy listas. | Sans doute. Elles sont très malignes.
A | Muy listas. Y cierran la nevera con cuidado al irse. | Très malignes. Et elles referment soigneusement le frigo en partant.
B | Hay gaviotas muy educadas. | Il y a des mouettes très bien élevées.
A | Ya, ya. Y con miga de pan en la camiseta. | C'est ça, oui. Et avec des miettes de pain sur le T-shirt.
B | …A buenas horas me lo dices. | …C'est maintenant que tu me le dis.`, `Lucía croit-elle à la mouette ? | Non, elle ironise | Oui | Elle hésite
Quel indice accuse Pablo ? | Des miettes sur son T-shirt | Le frigo ouvert | Une plume`),
    }),
    lecon("humour-3", "Exagérer", "llevo mil años esperando", {
      r: redac("L'histoire exagérée", 60, "Raconte une petite mésaventure comme si c'était la fin du monde. Exagère, fais rire.", [
      ["Lance ton histoire", "\\b(resulta que|no te lo vas a creer|el otro dia|total que|pues)\\b", "Resulta que el otro día perdí las llaves."],
      ["Exagère avec des nombres", "\\b(mil|millon|millones|cien|siglos?|horas|eterni\\w+)\\b", "Te lo he dicho mil veces."],
      ["Utilise une comparaison", "\\b(como (un|una|si)|parecia|mas \\w+ que)\\b", "Corría como si me persiguiera un león."],
      ["Termine par une chute", "\\b(al final|total|y resulta|y encima|moraleja)\\b", "Al final las tenía en la mano."]],
      "No te lo vas a creer. Resulta que el otro día perdí las llaves de casa. Las busqué durante siglos: en la cocina, debajo de la cama, hasta dentro de la nevera. Sudaba como si estuviera cruzando el desierto. Llamé a mi madre, a mi vecina y casi a los bomberos. Le conté mi vida a un cerrajero que cobraba más que un cirujano. ¿Y dónde estaban? Al final las tenía en la mano. Moraleja: antes de buscar, abre los dedos.",
      "Tu ne vas pas le croire. Figure-toi que l'autre jour, j'ai perdu les clés de chez moi. Je les ai cherchées pendant des siècles : dans la cuisine, sous le lit, et même dans le frigo. Je transpirais comme si je traversais le désert. J'ai appelé ma mère, ma voisine et presque les pompiers. J'ai raconté ma vie à un serrurier plus cher qu'un chirurgien. Et où étaient-elles ? Finalement, je les avais à la main. Morale : avant de chercher, ouvre les doigts."),
      n: [
        note("L'Espagnol exagère tout le temps, et c'est normal : <b>te lo he dicho mil veces</b>, <b>me muero de hambre</b>, <b>hace un frío que pela</b> (un froid de canard), <b>está que no hay quien lo aguante</b> (insupportable).", "Me muero de sueño.", "Je tombe de sommeil.",
          q("« Hace un frío que pela » :", "un froid de canard | un froid qui passe | une petite fraîcheur"),
          t("Te lo he dicho ___ veces.", "Je te l'ai dit mille fois.", "mil")),
        note("Superlatifs du quotidien : <b>-ísimo</b>, <b>súper</b>, <b>la mar de</b> (<b>la mar de bien</b>), <b>de lo más</b> + adjectif (<b>de lo más raro</b>), et <b>es de un</b> + adjectif ! (<b>es de un pesado…</b> : il est d'un lourd…).", "Estamos la mar de bien aquí.", "On est drôlement bien ici.",
          q("« Es de un terco… » :", "Il est d'un têtu… | C'est à un têtu | Il vient d'un têtu"),
          q("« C'est tout ce qu'il y a de plus normal » :", "Es de lo más normal. | Es la mar normal. | Es de más normalísimo.")),
      ],
      mots: `descomunal | gigantesque | Tiene un perro descomunal. | Il a un chien gigantesque.
exagerado | exagéré, qui exagère | ¡Qué exagerado eres! | Qu'est-ce que tu exagères !
un frío que pela | un froid de canard | Hace un frío que pela. | Il fait un froid de canard.
morirse de | mourir de | Es para morirse de vergüenza. | C'est à mourir de honte.
la mar de | drôlement, vachement | Es la mar de simpático. | Il est drôlement sympa.
de lo más | tout ce qu'il y a de plus | Es de lo más extraño. | C'est tout ce qu'il y a de plus étrange.
no hay quien | personne ne peut | Con este ruido no hay quien duerma. | Avec ce bruit, impossible de dormir.
una barbaridad | énormément, une énormité | Cuesta una barbaridad. | Ça coûte énormément.
un montón | un tas, plein | Tengo un montón de cosas. | J'ai un tas de choses.
de pena | lamentablement | Canta de pena. | Il chante lamentablement mal.
de miedo | du tonnerre | Nos lo pasamos de miedo. | On s'est amusés comme des fous.
ni pizca | pas une miette | No tiene ni pizca de gracia. | Ce n'est pas drôle du tout.
quedarse corto | rester en dessous de la vérité | Decir «grande» es quedarse corto. | Dire « grand », c'est en dessous de la vérité.
drama | drame | No hagas un drama. | N'en fais pas un drame.
eterno | éternel, interminable | El viaje se me hizo eterno. | Le voyage m'a paru interminable.
a más no poder | tant et plus, à n'en plus pouvoir | Comimos a más no poder. | On a mangé à n'en plus pouvoir.`,
      l: lect("Monologue : ma mère et la veste", "Mi madre vive a cuatrocientos kilómetros y sabe si llevo chaqueta. No sé cómo lo hace. Salgo a la calle, hace un sol que quema, y suena el teléfono: «¿Llevas chaqueta?». Mamá, estamos a cuarenta grados. «Por la noche refresca.» ¡Ni que viviera en el Polo Norte! Y si le digo que no la llevo, silencio. Un silencio de esos que se oyen. «Tú mismo», me dice. ¿Y sabéis qué es lo peor? Que por la noche refresca. Siempre. Yo creo que lo controla ella.", "Ma mère habite à quatre cents kilomètres et elle sait si je porte une veste. Je ne sais pas comment elle fait. Je sors, il fait un soleil de plomb, et le téléphone sonne : « Tu as une veste ? » Maman, il fait quarante degrés. « Le soir, ça se rafraîchit. » Comme si je vivais au pôle Nord ! Et si je lui dis que je ne l'ai pas, silence. Un de ces silences qui s'entendent. « À toi de voir », me dit-elle. Et vous savez le pire ? C'est que le soir, ça se rafraîchit. Toujours. Moi, je crois que c'est elle qui contrôle.", `Que signifie ici « Tú mismo » ? | Tu vas le regretter | Tu as raison | Fais-toi plaisir
Quelle est la chute ? | La mère contrôlerait la météo | Il prend une veste | Il déménage au pôle Nord`),
    }),
    lecon("humour-4", "Rire avec tact", "sin ánimo de ofender", {
      n: [
        note("Prévenir ou rattraper : <b>sin ánimo de ofender</b> (sans vouloir offenser), <b>es broma</b> (je plaisante), <b>lo decía de broma</b>, <b>no te lo tomes a mal</b> (ne le prends pas mal), <b>va sin segundas</b> (sans sous-entendu).", "No te lo tomes a mal, era broma.", "Ne le prends pas mal, je plaisantais.",
          t("No te lo ___ a mal. (tomar, tú)", "Ne le prends pas mal.", "tomes"),
          q("« Lo digo sin segundas » :", "sans sous-entendu | sans attendre une seconde | en premier")),
        note("Regret et reproche avec <b>haber</b> + participe tout seul : <b>¡Haber avisado!</b> (tu aurais pu prévenir !), <b>¡Haberlo dicho antes!</b> (fallait le dire avant !). Et <b>no debería haber</b> + participe (je n'aurais pas dû).", "¡Haberlo dicho antes!", "Il fallait le dire avant !",
          q("Un ami te reproche ton silence :", "¡Haberme llamado! | ¡A verme llamado! | ¡Habrá llamado!"),
          t("No debería ___ dicho eso.", "Je n'aurais pas dû dire ça.", "haber")),
      ],
      mots: `sin ánimo de | sans intention de | Lo digo sin ánimo de ofender. | Je le dis sans vouloir offenser.
ofender | offenser | No quería ofender a nadie. | Je ne voulais offenser personne.
tomarse a mal | mal prendre | No hay que tomarse a mal una broma. | Il ne faut pas mal prendre une plaisanterie.
broma pesada | mauvaise blague | Fue una broma pesada. | Ce fut une mauvaise blague.
de broma | pour rire | Lo decía de broma. | Je disais ça pour rire.
en serio | sérieusement | ¿Hablas en serio? | Tu parles sérieusement ?
humor negro | humour noir | No soporto el humor negro. | Je ne supporte pas l'humour noir.
tabú | tabou | La muerte ya no es tabú. | La mort n'est plus un tabou.
límite | limite | ¿Dónde está el límite? | Où est la limite ?
sensible | sensible | Es un tema sensible. | C'est un sujet sensible.
tacto | tact, toucher | Díselo con tacto. | Dis-le-lui avec tact.
incómodo | mal à l'aise, inconfortable | Fue un silencio incómodo. | Ce fut un silence gênant.
herir | blesser | No quise herir a nadie. | Je n'ai voulu blesser personne.
reírse de uno mismo | rire de soi-même | Es sano reírse de uno mismo. | C'est sain de rire de soi-même.
quitar hierro | dédramatiser | Quise quitar hierro al asunto. | J'ai voulu dédramatiser l'affaire.
abuchear | huer | El público empezó a abuchear. | Le public a commencé à huer.`,
      d: dial("La blague de trop", 1.38, "A=pablo,B=elena", `A | Perdona, Elena. No debería haber hecho ese chiste sobre tu edad. | Pardon, Elena. Je n'aurais pas dû faire cette blague sur ton âge.
B | ¿Cuál de los cinco? | Laquelle des cinq ?
A | Lo decía de broma, sin ánimo de ofender. | Je disais ça pour rire, sans vouloir t'offenser.
B | No me lo he tomado a mal. A mi edad, una ya no se enfada. | Je ne l'ai pas mal pris. À mon âge, on ne se fâche plus.
A | ¿Seguro? | Sûr ?
B | Seguro. Por cierto, he vendido tu guitarra. | Sûr. Au fait, j'ai vendu ta guitare.
A | ¿Qué? | Quoi ?
B | Es broma. ¿Ves? Con tacto. | Je plaisante. Tu vois ? Avec tact.`, `Elena a-t-elle vendu la guitare ? | Non, elle se venge en riant | Oui | On ne sait pas
Combien de blagues Pablo a-t-il faites ? | Cinq | Une | Aucune`),
    }),
    lecon("humour-5", "L'humour absurde", "ni corto ni perezoso", {
      n: [
        note("Raconter avec panache : <b>ni corto ni perezoso</b> = sans hésiter une seconde ; <b>como quien no quiere la cosa</b> = l'air de rien ; <b>coger y</b> + verbe = et le voilà qui… : <b>cogió y se fue</b>. Ces formules préparent la chute.", "Ni corto ni perezoso, se subió a la mesa.", "Sans hésiter une seconde, il est monté sur la table.",
          q("« Cogió y se marchó » :", "Et le voilà qui s'en va | Il a pris sa valise | Il est parti en prenant"),
          t("Se comió la tarta como quien no ___ la cosa.", "Il a mangé le gâteau l'air de rien.", "quiere")),
        note("Le décalage comique vient du <b>ton trop sérieux</b> : on décrit une bêtise avec des mots d'expert. « Procedió a la ingesta de la croqueta » est plus drôle que « se comió la croqueta ».", "Procedió a sentarse sobre la tarta.", "Il procéda à s'asseoir sur le gâteau.",
          q("Quelle version est comique ?", "El gato presentó su dimisión. | El gato se fue. | El gato duerme."),
          t("Procedió ___ apagar la vela con el zapato.", "Il procéda à l'extinction de la bougie avec sa chaussure.", "a")),
      ],
      mots: `absurdo | absurde | Es un humor absurdo. | C'est un humour absurde.
disparate | énormité, bêtise | Lo que dices es un disparate. | Ce que tu dis est une énormité.
esperpento | grotesque, caricature sombre | La reunión fue un esperpento. | La réunion a été grotesque.
surrealista | surréaliste | Fue una conversación surrealista. | Ce fut une conversation surréaliste.
desternillante | tordant | La escena es desternillante. | La scène est tordante.
socarrón | goguenard, pince-sans-rire | Me lo dijo con tono socarrón. | Il me l'a dit d'un ton goguenard.
retranca | ironie en douce (galicienne) | Habla con mucha retranca. | Il parle avec beaucoup d'ironie en douce.
imitador | imitateur | Es un gran imitador. | C'est un grand imitateur.
caricatura | caricature | Me hizo una caricatura. | Il m'a fait une caricature.
viñeta | dessin de presse, case de BD | La viñeta de hoy es genial. | Le dessin d'aujourd'hui est génial.
sinsentido | non-sens | Todo es un sinsentido. | Tout est un non-sens.
cómico | comique | Tiene un gran talento cómico. | Il a un grand talent comique.
sin venir a cuento | hors de propos | Se rio sin venir a cuento. | Il a ri hors de propos.
ni corto ni perezoso | sans hésiter une seconde | Ni corto ni perezoso, pidió otra. | Sans hésiter, il en a demandé une autre.
como quien no quiere la cosa | l'air de rien | Lo dijo como quien no quiere la cosa. | Il l'a dit l'air de rien.
de cajón | évident, qui coule de source | Eso es de cajón. | Ça coule de source.`,
      l: lect("La démission du chat", "Mi gato ha presentado su dimisión. Lo hizo un martes, como quien no quiere la cosa, dejando caer un jarrón de la estantería a modo de carta formal. Llevaba once años en el puesto de rey de la casa y, según su entorno más cercano, se sentía poco valorado. El detonante fue la llegada de un aspirador automático: un ser redondo, ruidoso y sin talento que, para colmo, se paseaba por su territorio. Ni corto ni perezoso, el gato se le subió encima. Desde entonces recorre el pasillo a diario, sentado y muy erguido, con la dignidad de un general. Hemos entendido que no dimitía: exigía un coche oficial.", "Mon chat a présenté sa démission. Il l'a fait un mardi, l'air de rien, en laissant tomber un vase de l'étagère en guise de lettre officielle. Il occupait depuis onze ans le poste de roi de la maison et, selon son entourage le plus proche, se sentait peu valorisé. Le déclencheur fut l'arrivée d'un aspirateur automatique : un être rond, bruyant et sans talent qui, pour comble, se promenait sur son territoire. Sans hésiter une seconde, le chat lui est monté dessus. Depuis, il parcourt le couloir tous les jours, assis et bien droit, avec la dignité d'un général. Nous avons compris qu'il ne démissionnait pas : il exigeait une voiture de fonction.", `D'où vient le comique du texte ? | On parle du chat comme d'un haut fonctionnaire | Le chat parle | L'aspirateur est cassé
Quelle est la « lettre officielle » ? | Un vase cassé | Une vraie lettre | Un miaulement
Que voulait vraiment le chat ? | Une voiture de fonction | De la nourriture | Partir`),
    }),
  ],
  mission: { titre: "Mission : ton premier stand-up", lieu: "El Club de la Risa", role: "te pousse sur scène, trois minutes", lignes: [
    dit("Te toca en cinco minutos. ¿Nervioso?", "C'est à toi dans cinq minutes. Nerveux ?"),
    choix(["Me da miedo quedarme en blanco.", "A todos. Mira a la señora del fondo, se ríe siempre.", "Comme tout le monde. Regarde la dame du fond, elle rit toujours."], ["¿Nervioso yo? ¡Ni que fuera la primera vez!", "Es la primera vez.", "C'est la première fois."], ["!Me da miedo quedarme blanco de pintura.", "¿Pintura?", "Avoir un trou de mémoire : quedarse en blanco."]),
    dit("¿Cómo vas a empezar?", "Comment vas-tu commencer ?"),
    libre("Commence une blague (¿Sabéis el de…?, Esto es un…)", "(sab(eis|es|en) el|esto es|entra en|va y|era(n)? un)", "¿Sabéis el del pez que entra en un bar?", "¡Buen comienzo! Ya se callan todos.", "Bon début ! Tout le monde se tait."),
    dit("Alguien del público grita: «¡Qué gracioso!», muy serio.", "Quelqu'un du public crie : « Très drôle ! », très sérieux."),
    choix(["He pillado la ironía, gracias.", "¡Ja! Bien devuelta.", "Ha ! Bien renvoyé."], ["!Gracias, usted también es gracioso.", "Mmm… era ironía.", "Le ton est sérieux : c'est de l'ironie. Réponds avec humour : he pillado la ironía."], ["Es lo que dice mi madre, y también con esa cara.", "¡Se han reído!", "Ils ont ri !"]),
    dit("Un señor parece molesto con el chiste del suegro.", "Un monsieur semble vexé par la blague du beau-père."),
    choix(["No se lo tome a mal, era broma.", "Bien. Con tacto.", "Bien. Avec tact."], ["!Pues tú mismo.", "Uy, eso suena a pelea.", "« Tú mismo » est sec. Pour apaiser : no se lo tome a mal."]),
    dit("Queda un minuto. Exagera algo de tu vida.", "Il reste une minute. Exagère quelque chose de ta vie."),
    libre("Exagère ! (mil veces, me muero de…, de lo más…)", "(mil|muero|muer|isim|eterno|barbaridad|monton|lo mas|la mar|nunca|siempre|que pela)", "Mi vecino canta fatal: se mueren hasta las plantas.", "¡Carcajada general!", "Éclat de rire général !"),
    dit("Quedan diez segundos. ¿Cómo te despides?", "Il reste dix secondes. Comment prends-tu congé ?"),
    choix(["Si les ha gustado, soy Hugo. Si no, soy Pablo.", "¡Oye! Je, je. Me la quedo.", "Hé ! Hé hé. Je te la pique."], ["!Haberme aplaudido antes, por favor de ustedes.", "¿Haberme…?", "« Haber + participe » est un reproche. Ici, remercie ou fais une chute."]),
  ] },
});

// ───────────────────────────── 2. LES ACCENTS ─────────────────────────────
window.QUARTIERS_C1.push({
  id: "accents", nom: "La Torre de los Acentos", situation: "Espagne, Mexique, Argentine…", niveau: "C1", guide: "mateo", dessin: "accents", couleur: "#1f9d74",
  bonjour: ["Una lengua, veinte países, mil maneras de decir «autobús».", "Je collectionne les façons de parler. L'espagnol change d'un pays à l'autre : mots, politesse, conjugaison. À lire et à reconnaître !"],
  lecons: [
    lecon("accents-1", "L'Espagne du nord au sud", "¿qué pasa, quillo?", {
      n: [
        note("Au centre et au nord, <b>c</b> (devant e, i) et <b>z</b> se disent comme le <i>th</i> anglais : <b>gracias, zapato</b>. Dans une grande partie de l'Andalousie et aux Canaries, on dit <b>s</b> : « grasias ». C'est le <b>seseo</b>, et ce n'est pas une faute.", "En Sevilla dicen «grasias».", "À Séville, on dit « grasias ».",
          q("Le « seseo », c'est :", "prononcer c et z comme un s | parler trop vite | oublier les s"),
          q("« Grasias » à l'oral est :", "un accent normal | une faute | de l'italien")),
        note("Au sud, les sons de fin s'envolent : <b>cansado → « cansao »</b>, <b>para → « pa »</b>, <b>los amigos → « loh amigo »</b>. À l'écrit, on garde la forme complète. Quand tu lis une réplique avec « pa » ou « -ao », remets les lettres manquantes.", "«Estoy cansao, me voy pa casa.»", "« Je suis crevé, je rentre. »",
          t("« Cansao » s'écrit normalement ___.", "Fatigué.", "cansado"),
          t("« Pa » s'écrit normalement ___.", "Pour.", "para")),
      ],
      mots: `acento | accent | Tiene acento del sur. | Il a l'accent du sud.
pronunciar | prononcer | Es difícil de pronunciar. | C'est difficile à prononcer.
pronunciación | prononciation | Tu pronunciación es muy clara. | Ta prononciation est très claire.
andaluz | andalou | Mi padre es andaluz. | Mon père est andalou.
gallego | galicien | El gallego se habla en Galicia. | Le galicien se parle en Galice.
vasco | basque | Tiene un apellido vasco. | Il a un nom de famille basque.
catalán | catalan | Habla catalán en casa. | Il parle catalan à la maison.
lengua materna | langue maternelle | ¿Cuál es tu lengua materna? | Quelle est ta langue maternelle ?
bilingüe | bilingue | Es una región bilingüe. | C'est une région bilingue.
hablante | locuteur | Cada hablante es distinto. | Chaque locuteur est différent.
comerse las letras | avaler ses lettres | Suele comerse las letras. | Il avale souvent ses lettres.
entonación | intonation | La entonación lo cambia todo. | L'intonation change tout.
quillo | mec (Andalousie) | ¡Quillo, ven aquí! | Mec, viens ici !
majo | sympa (surtout au centre et au nord) | Tu primo es muy majo. | Ton cousin est très sympa.
norteño | du nord | Tiene carácter norteño. | Il a un caractère du nord.
sureño | du sud | Ese humor es muy sureño. | Cet humour est très « du sud ».`,
      d: dial("Un cousin de Séville", 1.4, "A=mateo,B=diego", `A | Mi primo me ha escrito: «Quillo, estoy cansao, no voy pa la fiesta». | Mon cousin m'a écrit : « Mec, chuis crevé, j'vais pas à la fête ».
B | ¿Está mal escrito? | C'est mal écrit ?
A | No, escribe como habla. Es de Sevilla. | Non, il écrit comme il parle. Il est de Séville.
B | ¿Y tú le contestas igual? | Et tu lui réponds pareil ?
A | Lo intenté una vez. Me dijo que parecía un robot de vacaciones. | J'ai essayé une fois. Il m'a dit que j'avais l'air d'un robot en vacances.
B | Cada uno con su acento, entonces. | Chacun son accent, alors.
A | Exacto. Lo importante es entenderse. | Exactement. L'important, c'est de se comprendre.`, `Que dit le cousin ? | Qu'il est fatigué et ne vient pas | Qu'il arrive | Qu'il a cassé quelque chose
Pourquoi écrit-il « cansao » ? | Il écrit comme il parle | Il ne connaît pas l'orthographe | C'est du portugais`),
    }),
    lecon("accents-2", "Le Mexique", "¿qué onda, güey?", {
      n: [
        note("En Amérique latine, <b>vosotros n'existe pas</b> : on dit <b>ustedes</b> pour tout le monde, même les amis et les enfants, avec le verbe à la 3e personne : <b>¿Ustedes vienen?</b> = ¿Vosotros venís?", "Chicos, ¿ustedes quieren tacos?", "Les gars, vous voulez des tacos ?",
          q("À des amis, au Mexique : « Vous venez ? »", "¿Ustedes vienen? | ¿Vosotros venís? | ¿Usted viene?"),
          t("Niños, ¿___ tienen hambre? (Mexique)", "Les enfants, vous avez faim ?", "ustedes")),
        note("Des mots différents : coche → <b>carro</b>, móvil → <b>celular</b>, ordenador → <b>computadora</b>, zumo → <b>jugo</b>, vale → <b>órale / sale</b>, patata → <b>papa</b>. Et attention : <b>ahorita</b> veut dire « tout de suite »… ou « un jour peut-être ».", "Te llamo ahorita.", "Je t'appelle tout de suite (peut-être).",
          q("Un « celular », en Espagne :", "un móvil | un ordenador | una célula"),
          q("« Ahorita » :", "bientôt, sans garantie | dans une heure exactement | hier")),
      ],
      mots: `celular | portable (Amérique latine) | Se me cayó el celular. | J'ai fait tomber mon portable.
computadora | ordinateur (Amérique latine) | Prende la computadora. | Allume l'ordinateur.
camioneta | pick-up, camionnette | Maneja una camioneta roja. | Il conduit un pick-up rouge.
jugo | jus (Amérique latine) | Quiero un jugo de mango. | Je veux un jus de mangue.
papa | pomme de terre (Amérique latine) | Esta papa pica. | Cette pomme de terre pique.
platicar | bavarder (Mexique) | Nos gusta platicar en la cocina. | On aime bavarder dans la cuisine.
ahorita | tout de suite, tout à l'heure (Mexique) | Ahorita vengo. | Je reviens tout de suite.
órale | d'accord, allez (Mexique) | ¡Órale, vámonos! | Allez, on y va !
güey | mec (Mexique, familier) | ¿Qué te pasa, güey? | Qu'est-ce que tu as, mec ?
qué onda | quoi de neuf (Mexique) | ¡Hola! ¿Qué onda? | Salut ! Quoi de neuf ?
qué padre | trop bien (Mexique) | ¡Qué padre tu casa! | Trop bien, ta maison !
lana | laine ; fric (Mexique) | No tengo lana hasta el viernes. | Je n'ai pas de fric jusqu'à vendredi.
chamba | boulot (Mexique) | Conseguí una chamba nueva. | J'ai trouvé un nouveau boulot.
manejar un carro | conduire (Amérique latine) | Aprendí a manejar un carro viejo. | J'ai appris à conduire une vieille voiture.
boleto | billet (Amérique latine) | Ya compré el boleto. | J'ai déjà acheté le billet.
mande | pardon ? (Mexique, poli) | ¿Mande? No escuché. | Pardon ? Je n'ai pas entendu.`,
      l: lect("Message de Mexico", "¡Hola, güey! ¿Qué onda? Ya llegué a la Ciudad de México y está padrísima. Ayer mis primos me llevaron a comer tacos y les pregunté si picaba la salsa. «Tantito», dijeron. Mentira: lloré veinte minutos. Aquí nadie dice «vosotros»; cuando lo uso, se ríen y me dicen que parezco un rey de película. También aprendí que «ahorita» no significa «ahora»: llevo desde las cuatro esperando el carro de mi tío. En fin, ahorita les mando fotos. O sea, mañana.", "Salut, mec ! Quoi de neuf ? Je suis arrivé à Mexico et c'est génial. Hier, mes cousins m'ont emmené manger des tacos et je leur ai demandé si la sauce piquait. « Un tout petit peu », ont-ils dit. Mensonge : j'ai pleuré vingt minutes. Ici, personne ne dit « vosotros » ; quand je l'emploie, ils rient et me disent que j'ai l'air d'un roi de cinéma. J'ai aussi appris que « ahorita » ne veut pas dire « maintenant » : j'attends la voiture de mon oncle depuis seize heures. Enfin, je vous envoie des photos tout de suite. C'est-à-dire demain.", `La sauce était : | Très piquante | Douce | Sucrée
Pourquoi rit-on de son « vosotros » ? | Il sonne ancien et solennel | C'est une insulte | Il le prononce mal
Quand enverra-t-il les photos ? | Demain | Tout de suite | Jamais`),
    }),
    lecon("accents-3", "L'Argentine", "vos sabés", {
      n: [
        note("En Argentine, <b>tú</b> devient <b>vos</b>, avec une forme accentuée sur la fin : tú tienes → <b>vos tenés</b>, tú quieres → <b>vos querés</b>, tú eres → <b>vos sos</b>, tú puedes → <b>vos podés</b>. À reconnaître, pas à produire.", "¿Vos sos de acá?", "Tu es d'ici ?",
          q("« Vos tenés razón » =", "Tú tienes razón | Vosotros tenéis razón | Él tiene razón"),
          t("« ¿De dónde sos? » en Espagne : ¿De dónde ___?", "Tu es d'où ?", "eres")),
        note("L'ordre aussi change : ven → <b>vení</b>, di → <b>decí</b>, mira → <b>mirá</b>. Et <b>ll / y</b> se prononcent « ch » : <b>yo me llamo</b> → « cho me chamo ». Le <b>che</b> sert à interpeller : <b>¡Che, escuchá!</b>", "Che, vení y contame.", "Hé, viens et raconte-moi.",
          q("« Mirá » vient de :", "mira (tú) | miraba | mirará"),
          q("En Argentine, « calle » se dit à peu près :", "« cache » | « calé » | « cayo »")),
      ],
      mots: `vos | tu, toi (Argentine) | ¿Y vos qué pensás? | Et toi, qu'en penses-tu ?
che | hé, dis donc (Argentine) | Che, ¿tenés hora? | Dis, tu as l'heure ?
pibe | gamin, gars (Argentine) | El pibe juega bárbaro. | Le gamin joue super bien.
bárbaro | super (Argentine) | ¡Bárbaro! Nos vemos. | Super ! On se voit.
laburo | boulot (Argentine) | Llego tarde al laburo. | J'arrive en retard au boulot.
plata | argent (Amérique du Sud) | No me alcanza la plata. | Je n'ai pas assez d'argent.
colectivo | bus (Argentine) ; collectif | Tomé el colectivo. | J'ai pris le bus.
subte | métro (Buenos Aires) | El subte está lleno. | Le métro est plein.
acá | ici (Amérique latine) | Vení para acá. | Viens par ici.
allá | là-bas | Allá hace frío en julio. | Là-bas, il fait froid en juillet.
boludo | mec ; crétin (Argentine, familier) | ¡No seas boludo! | Ne fais pas le crétin !
mate | maté (boisson) | ¿Tomamos un mate? | On boit un maté ?
quilombo | bazar (Argentine, familier) | La oficina es un quilombo. | Le bureau est un bazar.
campera | blouson (Argentine) | Agarrá la campera. | Prends ton blouson.
frutilla | fraise (Amérique du Sud) | Helado de frutilla, por favor. | Glace à la fraise, s'il vous plaît.
parrilla | gril, grillades | La carne va a la parrilla. | La viande va sur le gril.`,
      d: dial("Un ami de Buenos Aires", 1.4, "A=javier,B=ana", `A | Che, ¿vos sos la prima de Diego? | Hé, c'est toi la cousine de Diego ?
B | Sí. ¿Eres argentino? | Oui. Tu es argentin ?
A | ¿Se nota? Mirá, traje mate para todos. | Ça s'entend ? Regarde, j'ai apporté du maté pour tout le monde.
B | ¿Se bebe así, con la misma bombilla? | Ça se boit comme ça, avec la même paille ?
A | Claro, se comparte. Y no digas «gracias» si querés más. | Bien sûr, ça se partage. Et ne dis pas « merci » si tu en veux encore.
B | ¿Por qué? | Pourquoi ?
A | Porque «gracias» quiere decir que no tomás más. | Parce que « merci » veut dire que tu arrêtes.
B | ¡Gracias! ¡Digo, no! ¡Más! | Merci ! Enfin, non ! Encore !`, `Que signifie « gracias » quand on boit le maté ? | Je n'en veux plus | Encore, s'il te plaît | C'est très bon
Comment boit-on le maté ? | À plusieurs, avec la même paille | Chacun sa tasse | Avec du lait froid`),
    }),
    lecon("accents-4", "Les pièges d'un pays à l'autre", "¡cuidado con esa palabra!", {
      r: redac("Le malentendu", 60, "Raconte un malentendu entre deux personnes qui parlent espagnol, mais pas le même espagnol.", [
      ["Présente les deux personnes", "\\b(argentin[oa]|mexican[oa]|espanol[a]?|colomban[oa]|chilen[oa]|peruan[oa]|andaluz[a]?|madrilen[oa])\\b.*\\b(argentin[oa]|mexican[oa]|espanol[a]?|colombian[oa]|chilen[oa]|peruan[oa]|andaluz[a]?|madrilen[oa])\\b", "Una mexicana y un español comparten oficina."],
      ["Donne le mot qui pose problème", "\\b(palabra|significa|quiere decir|dijo|dice)\\b", "Ella dijo «ahorita»."],
      ["Explique ce que chacun comprend", "\\b(en (mexico|espana|argentina|colombia|chile|peru)|entendio|creyo|penso|mientras que)\\b", "Él entendió «en este mismo momento»."],
      ["Tire une petite conclusion", "\\b(desde entonces|por eso|al final|asi que|moraleja)\\b", "Desde entonces, siempre pregunta la hora."]],
      "Una mexicana y un español comparten oficina en Madrid. El primer día, él le pidió unos documentos y ella contestó que se los mandaba ahorita. Él entendió que se los mandaba en ese mismo momento y se quedó mirando la pantalla. En México, en cambio, esa palabra significa que algo ocurrirá pronto, más tarde o quizás nunca. A las cuatro, él seguía esperando sin haber comido. Desde entonces, cuando ella dice ahorita, él pregunta con una sonrisa: ¿con reloj o sin reloj?",
      "Une Mexicaine et un Espagnol partagent un bureau à Madrid. Le premier jour, il lui a demandé des documents et elle a répondu qu'elle les lui envoyait « ahorita ». Il a compris qu'elle les envoyait à l'instant même et il est resté à regarder l'écran. Au Mexique, en revanche, ce mot veut dire que quelque chose arrivera bientôt, plus tard ou peut-être jamais. À quatre heures, il attendait encore, sans avoir mangé. Depuis, quand elle dit « ahorita », il demande avec un sourire : avec ou sans montre ?"),
      n: [
        note("Le verbe piégé : <b>coger</b>. En Espagne = prendre (coger el autobús). Dans une grande partie de l'Amérique latine, c'est très vulgaire. Là-bas, dis <b>tomar</b> ou <b>agarrar</b>. Réflexe de voyage !", "En México, tomo el autobús.", "Au Mexique, je prends le bus.",
          q("À Buenos Aires, pour prendre un taxi :", "tomar un taxi | coger un taxi | pillar a un taxista"),
          q("« Coger » en Espagne :", "est tout à fait normal | est impoli | n'existe pas")),
        note("Le passé change aussi. En Espagne : <b>hoy he comido tarde</b>. En Amérique latine (et dans le nord-ouest de l'Espagne) : <b>hoy comí tarde</b>. Les deux sont corrects ; tu peux les entendre dans la même série.", "¿Ya comiste? = ¿Ya has comido?", "Tu as déjà mangé ?",
          q("« Hoy hablé con ella », dit au Pérou, équivaut en Espagne à :", "Hoy he hablado con ella | Hoy hablaba con ella | Hoy hablaré con ella"),
          t("En Espagne : ¿Ya ___ comido? (tú)", "Tu as déjà mangé ?", "has")),
      ],
      mots: `agarrar | attraper, prendre | Tienes que agarrar la cuerda. | Tu dois attraper la corde.
vulgar | vulgaire | Esa palabra es vulgar. | Ce mot est vulgaire.
malsonante | grossier (mot) | Es una expresión malsonante. | C'est une expression grossière.
variante | variante | Es una variante del español. | C'est une variante de l'espagnol.
hispanohablante | hispanophone | Es un país hispanohablante. | C'est un pays hispanophone.
castellano | castillan, espagnol | El castellano se habla en muchos países. | Le castillan se parle dans beaucoup de pays.
latinoamericano | latino-américain | Me gusta el cine latinoamericano. | J'aime le cinéma latino-américain.
enojado | fâché (Amérique latine) | Está enojado conmigo. | Il est fâché contre moi.
extrañar | manquer (Amérique latine) ; étonner | Te voy a extrañar mucho. | Tu vas beaucoup me manquer.
lindo | joli (Amérique latine) | ¡Qué lindo día! | Quelle belle journée !
pararse | se lever (Amérique latine) ; s'arrêter | Hay que pararse para saludar. | Il faut se lever pour saluer.
apurarse | se dépêcher (Amérique latine) | No hace falta apurarse. | Pas besoin de se dépêcher.
recámara | chambre (Mexique) | Mi recámara es chica. | Ma chambre est petite.
tomar algo | boire un verre | ¿Vamos a tomar algo? | On va boire un verre ?
adaptarse | s'adapter | Es cuestión de adaptarse. | C'est une question d'adaptation.
modismo | tournure, idiotisme | Cada país tiene su modismo. | Chaque pays a sa tournure.`,
      l: lect("Le même bus, dix noms", "Pedir un autobús en español puede ser toda una aventura. En Madrid cogerás el autobús, pero en Buenos Aires más vale que tomes el colectivo, porque coger, allí, es otra cosa. En México subirás a un camión; en Canarias y en Cuba, a una guagua. ¿Quién habla mejor? Nadie. El español tiene casi quinientos millones de hablantes nativos, y solo uno de cada diez vive en España. La próxima vez que alguien te corrija una palabra, pregúntale de dónde es. Seguramente los dos tendréis razón.", "Demander un bus en espagnol peut être toute une aventure. À Madrid, tu prendras (cogerás) l'autobús, mais à Buenos Aires il vaut mieux que tu prennes (tomes) le colectivo, parce que « coger », là-bas, c'est autre chose. Au Mexique, tu monteras dans un camión ; aux Canaries et à Cuba, dans une guagua. Qui parle le mieux ? Personne. L'espagnol compte presque cinq cents millions de locuteurs natifs, et seul un sur dix vit en Espagne. La prochaine fois que quelqu'un te corrige un mot, demande-lui d'où il vient. Vous aurez sans doute raison tous les deux.", `Où dit-on « guagua » ? | Aux Canaries et à Cuba | Au Mexique | À Madrid
Quelle part des locuteurs natifs vit en Espagne ? | Environ un sur dix | La moitié | Neuf sur dix
Quelle est la morale ? | Aucun accent n'est « meilleur » | L'Espagne parle mieux | Il faut toujours corriger`),
    }),
    lecon("accents-5", "Les Caraïbes et les Andes", "¿tú qué quiere', mi amor?", {
      n: [
        note("Aux <b>Caraïbes</b> (Cuba, Porto Rico, République dominicaine), les <b>s</b> finales s'envolent et le <b>r</b> devient <b>l</b> : puerta → <b>puelta</b>, ¿cómo estás? → <b>¿cómo tú 'tá'?</b> Le pronom <b>tú</b> reste souvent, même dans la question : <b>¿Qué tú quieres?</b>", "¿Qué tú haces aquí?", "Qu'est-ce que tu fais ici ?",
          q("Un Cubain dit « ¿Qué tú quieres? ». En Espagne :", "¿Qué quieres? | ¿Tú quieres qué? | ¿Qué queréis?"),
          q("« Mi amol » à Porto Rico, c'est :", "mi amor | mi mal | mi moral")),
        note("Dans les <b>Andes</b> (Pérou, Bolivie, Équateur), la prononciation est très claire, et les diminutifs partout : <b>ahorita, cafecito, solito</b>. En <b>Colombie</b>, beaucoup de gens disent <b>usted</b> même à leurs amis : ce n'est pas froid du tout !", "¿Usted quiere un tinto?", "Tu veux un petit café noir ? (Colombie)",
          q("À Bogota, un ami te dit « usted ». Il est :", "normal, amical | en colère | très vieux"),
          q("« Un tinto » en Colombie :", "un café noir | un vin rouge | une encre")),
      ],
      mots: `guagua | bus (Caraïbes, Canaries) | La guagua pasa a las ocho. | Le bus passe à huit heures.
chévere | super (Caraïbes, Colombie) | ¡Qué chévere tu casa! | Super, ta maison !
parce | mec, mon pote (Colombie) | ¿Qué más, parce? | Quoi de neuf, mec ?
tinto | café noir (Colombie) | Le ofrezco un tinto. | Je vous offre un café noir.
bacano | génial (Colombie) | El concierto estuvo bacano. | Le concert était génial.
causa | pote (Pérou) | Oye, causa, ven. | Hé, mon pote, viens.
chompa | pull (Andes) | Ponte la chompa, hace frío. | Mets ton pull, il fait froid.
palta | avocat (sud) | Quiero pan con palta. | Je veux du pain avec de l'avocat.
aguacate | avocat (le fruit) | El aguacate está maduro. | L'avocat est mûr.
choclo | maïs (Andes) | Sirven el choclo con queso. | On sert le maïs avec du fromage.
pana | pote (Venezuela, Équateur) | Es mi pana de toda la vida. | C'est mon pote de toujours.
arepa | galette de maïs | Desayuno una arepa. | Je mange une arepa au petit déjeuner.
fome | nul, ennuyeux (Chili) | La película es fome. | Le film est nul.
cachar | piger (Chili) | No lo puedo cachar. | Je n'arrive pas à le piger.
quechua | quechua | Su abuela habla quechua. | Sa grand-mère parle quechua.
mestizo | métis | Es un arte mestizo. | C'est un art métis.`,
      d: dial("L'auberge des cinq pays", 1.25, "A=lucia,B=diego,C=marta", `A | ¡Qué chévere que vinieron todos! | Super que vous soyez tous venus !
B | Le traje un tinto, parce. | Je t'ai apporté un café noir, mec.
C | ¿Un tinto? ¿A las nueve de la mañana? | Un verre de vin rouge ? À neuf heures du matin ?
B | Café, señora, café. | Du café, madame, du café.
A | Es que en España el tinto es vino. | C'est qu'en Espagne, le « tinto », c'est du vin.
C | Ah, menos mal. Ya pensaba yo que era una fiesta. | Ah, ouf. Je croyais que c'était une fête.
B | ¿Y la guagua, a qué hora pasa? | Et le bus, il passe à quelle heure ?
C | ¿Qué guagua? | Quel « guagua » ?
A | El autobús. En Chile, guagua es un bebé. | Le bus. Au Chili, « guagua », c'est un bébé.
C | Entonces, en Chile, ¿se puede perder la guagua? | Alors, au Chili, on peut rater le « guagua » ?
A | Mejor que no. | Mieux vaut pas.`, `Quel malentendu y a-t-il sur « tinto » ? | Café en Colombie, vin en Espagne | Thé en Colombie, café en Espagne | Il n'y en a pas
Que veut dire « guagua » au Chili ? | Un bébé | Un bus | Un chien
D'où vient sans doute Diego ? | De Colombie | D'Espagne | Du Chili`),
    }),
  ],
  mission: { titre: "Mission : la réunion des cousins", lieu: "Terrasse de la Torre", role: "organise une rencontre de vingt pays", lignes: [
    dit("Llega mi amigo mexicano: «¿Qué onda?»", "Mon ami mexicain arrive : « ¿Qué onda? »"),
    choix(["¡Hola! Todo bien, ¿y tú?", "«¡Órale!» Le has caído bien.", "« ¡Órale! » Tu lui plais bien."], ["!No, hoy no hay olas.", "¿Olas?", "¿Qué onda? = quoi de neuf ? Réponds : todo bien."]),
    dit("Ahora una argentina: «Che, ¿vos de dónde sos?»", "Maintenant une Argentine : « Che, ¿vos de dónde sos? »"),
    libre("Réponds : d'où es-tu ?", "(soy|francia|frances|vengo)", "Soy de Francia, de Lyon.", "«¡Bárbaro!», te dice.", "« ¡Bárbaro! », te dit-elle."),
    dit("Quiere saber cómo volver al hotel. ¿Qué le dices tú, con tacto?", "Elle veut savoir comment rentrer à l'hôtel. Que lui dis-tu, avec tact ?"),
    choix(["Puedes tomar el autobús siete.", "Perfecto, nadie se ha puesto rojo.", "Parfait, personne n'a rougi."], ["!Puedes coger el autobús siete.", "En España sí… pero mira su cara.", "En Argentine, « coger » est vulgaire : tomar."]),
    dit("Mi primo de Sevilla dice: «Estoy cansao, me voy pa casa».", "Mon cousin de Séville dit : « Estoy cansao, me voy pa casa »."),
    choix(["Dice que está cansado y se va para casa.", "¡Traductor oficial!", "Traducteur officiel !"], ["!Dice que está casado y tiene una casa.", "¡Lo acabas de casar!", "Cansao = cansado (fatigué) ; pa = para."]),
    dit("Hay que llamar a todos a la mesa. Son latinoamericanos.", "Il faut appeler tout le monde à table. Ils sont latino-américains."),
    choix(["¿Ustedes quieren comer ya?", "¡Y han venido todos!", "Et ils sont tous venus !"], ["¿Queréis comer ya?", "Te entienden, y les hace gracia.", "Ils te comprennent, et ça les amuse."], ["!¿Usted quieren comer ya?", "¿Quién, yo?", "À plusieurs : ustedes quieren."]),
    dit("¿Y a ti qué acento te gusta más? ¿Por qué?", "Et toi, quel accent préfères-tu ? Pourquoi ?"),
    libre("Donne ton avis en une phrase", "(gusta|prefiero|encanta|parece|acento|porque)", "Me gusta el acento argentino, porque parece que cantan.", "¡No se lo digas a mi primo!", "Ne le dis pas à mon cousin !"),
  ] },
});

// ───────────────────────────── 3. L'ARGOT ─────────────────────────────
window.QUARTIERS_C1.push({
  id: "argot", nom: "El Callejón", situation: "Parler comme dans la rue", niveau: "C1", guide: "lucia", dessin: "argot", couleur: "#7b3fc4",
  bonjour: ["¡Qué pasa, tío! ¿Todo guay?", "Ici, les murs parlent. L'argot sert d'abord à comprendre : je te dis aussi quand ne surtout pas l'utiliser."],
  lecons: [
    lecon("argot-1", "Tío, mola", "esto mola mazo", {
      n: [
        note("Les bases, entre amis uniquement : <b>tío / tía</b> (mec, meuf), <b>molar</b> (plaire : <b>me mola</b>, comme gustar), <b>guay</b> (cool), <b>una pasada</b> (un truc de fou), <b>flipar</b> (halluciner), <b>mazo</b> (vachement, Madrid).", "Me molan tus zapatillas.", "J'adore tes baskets.",
          t("Me ___ esa canción. (molar)", "J'adore cette chanson.", "mola"),
          q("« ¡Qué pasada! » :", "C'est dingue ! | C'est passé ! | Quelle passoire !")),
        note("Les raccourcis de la rue : <b>finde</b> (fin de semana), <b>profe</b>, <b>peli</b>, <b>cumple</b>, <b>insti</b>, <b>uni</b>, <b>boli</b>, <b>porfa</b>. On coupe la fin, comme en français.", "¿Vemos una peli este finde?", "On regarde un film ce week-end ?",
          q("« El insti » :", "le lycée | l'institut de beauté | l'instant"),
          t("Pásame el agua, ___. (« por favor » raccourci)", "S'te plaît.", "porfa")),
      ],
      mots: `tía | tante ; meuf (familier) | ¡Tía, no te lo vas a creer! | Meuf, tu ne vas pas le croire !
molar | plaire, être cool | Eso tiene que molar. | Ça doit être cool.
guay | cool | Tu bici es muy guay. | Ton vélo est trop cool.
una pasada | un truc de fou | El concierto fue una pasada. | Le concert, c'était un truc de fou.
flipar | halluciner | Vas a flipar con esto. | Tu vas halluciner avec ça.
mazo | vachement (Madrid) | Hay mazo de gente. | Il y a vachement de monde.
finde | week-end | ¿Qué haces este finde? | Tu fais quoi ce week-end ?
peli | film | La peli empieza a las diez. | Le film commence à dix heures.
cumple | anniv | Mañana es mi cumple. | Demain, c'est mon anniv.
porfa | s'te plaît | Pásame la sal, porfa. | Passe-moi le sel, s'te plaît.
colega | pote ; collègue | Es un colega del barrio. | C'est un pote du quartier.
currar | bosser | Mañana me toca currar. | Demain, je bosse.
curro | boulot | Busco curro. | Je cherche du boulot.
mucha pasta | beaucoup de fric | Cuesta mucha pasta. | Ça coûte beaucoup de fric.
pavo | euro (familier) ; dinde | No vale ni un pavo. | Ça ne vaut pas un euro.
chulo | chouette ; frimeur | ¡Qué bolso más chulo! | Quel sac chouette !`,
      d: dial("Des billets", 1.42, "A=pablo,B=lucia", `A | Tía, vas a flipar: tengo entradas para el concierto. | Meuf, tu vas halluciner : j'ai des places pour le concert.
B | ¡Qué pasada! ¿Cuánta pasta te han costado? | Trop fort ! Ça t'a coûté combien de fric ?
A | Nada. Curro allí este finde. | Rien. J'y bosse ce week-end.
B | ¿Tocas? | Tu joues ?
A | Más o menos. Aparco coches. | Plus ou moins. Je gare les voitures.
B | Bueno, algo es algo. ¿Y yo qué hago? | Bon, c'est déjà ça. Et moi, je fais quoi ?
A | Mover los brazos, así. Es mazo de fácil. | Bouger les bras, comme ça. C'est vachement facile.
B | No me mola nada este plan, tío. | Ce plan ne me plaît pas du tout, mec.`, `Quel est le travail de Pablo au concert ? | Garer les voitures | Jouer de la guitare | Vendre des billets
Lucía est-elle enthousiaste à la fin ? | Non | Oui | Elle ne répond pas`),
    }),
    lecon("argot-2", "Les galères", "me he rayado", {
      n: [
        note("Quand ça va mal : <b>rayarse</b> (se prendre la tête), <b>estar de bajón</b> (avoir le moral à zéro), <b>dar palo</b> (saouler, flemme gênée), <b>ser un marrón</b> (une galère), <b>comerse el coco</b> (cogiter), <b>pasar de</b> (s'en ficher de).", "Paso de ir, me da palo.", "Je m'en fiche d'y aller, ça me saoule.",
          q("« No te rayes » :", "Ne te prends pas la tête | Ne raye pas la voiture | Ne te coiffe pas"),
          q("« Paso de él » :", "Je m'en fiche de lui | Je passe chez lui | Je suis devant lui")),
        note("L'expression de la flemme : <b>me da pereza</b> (neutre) → <b>me da palo</b> → <b>¡qué pereza!</b>. Et l'indifférence : <b>me da igual</b> (neutre), <b>me la suda</b> et compagnie : vulgaires, <b>à comprendre, pas à dire</b>.", "Me da pereza cocinar hoy.", "J'ai la flemme de cuisiner aujourd'hui.",
          q("Avec ton chef, « je m'en fiche » se dit plutôt :", "No tengo preferencia | Paso de todo | Me da palo"),
          t("Me ___ pereza salir.", "J'ai la flemme de sortir.", "da")),
      ],
      mots: `rayarse | se prendre la tête | No merece la pena rayarse. | Ça ne vaut pas le coup de se prendre la tête.
bajón | coup de déprime | Me ha dado un bajón. | J'ai eu un coup de déprime.
menudo marrón | sacrée galère | ¡Menudo marrón tenemos! | On est dans une sacrée galère !
dar palo | saouler, gêner | Me va a dar palo decírselo. | Ça va me gêner de le lui dire.
pereza | flemme, paresse | ¡Qué pereza de lunes! | Quelle flemme, ce lundi !
comerse el coco | cogiter | No sirve comerse el coco. | Ça ne sert à rien de cogiter.
pasar de todo | se ficher de tout | Parece pasar de todo. | Il a l'air de se ficher de tout.
bronca | engueulade | Me cayó una bronca. | Je me suis pris une engueulade.
cabrearse | se mettre en rogne | Es fácil cabrearse con él. | C'est facile de se mettre en rogne avec lui.
cabreado | en rogne | Está muy cabreado. | Il est très en rogne.
chungo | craignos, qui craint | El examen está chungo. | L'examen craint.
cutre | miteux, ringard | Era un hotel muy cutre. | C'était un hôtel très miteux.
hecho polvo | crevé, démoli | Estoy hecho polvo. | Je suis crevé.
estar harto | en avoir marre | Es normal estar harto. | C'est normal d'en avoir marre.
liarla | faire une énorme bêtise | Siempre consigue liarla. | Il réussit toujours à faire une énorme bêtise.
buen rollo | bonne ambiance | Hay buen rollo en clase. | Il y a une bonne ambiance en classe.`,
      l: lect("Audio de Diego, 2 h 14", "Tía, no te rayes, pero la he liado. Salí del curro hecho polvo y, en vez de irme a casa, cogí un atajo. Ya, ya sé lo que vas a decir. El caso es que acabé en un bar cutre donde todos me llamaban Manolo. Me daba palo corregirlos, así que jugué al dominó con ellos y gané un jamón. ¿Lo chungo? Que ahora vienen todos a mi cumple y piensan que me llamo Manolo. Si llaman a la puerta, porfa, tú sígueles el rollo. Ah, y compra pan.", "Meuf, ne te prends pas la tête, mais j'ai fait une bêtise. Je suis sorti du boulot crevé et, au lieu de rentrer, j'ai pris un raccourci. Oui, oui, je sais ce que tu vas dire. Toujours est-il que j'ai fini dans un bar miteux où tout le monde m'appelait Manolo. Ça me gênait de les corriger, alors j'ai joué aux dominos avec eux et j'ai gagné un jambon. Ce qui craint ? Maintenant, ils viennent tous à mon anniv et ils pensent que je m'appelle Manolo. S'ils frappent à la porte, s'te plaît, joue le jeu. Ah, et achète du pain.", `Pourquoi n'a-t-il pas corrigé son prénom ? | Ça le gênait | Il aime ce prénom | Il ne l'a pas entendu
Qu'a-t-il gagné ? | Un jambon | De l'argent | Un voyage
Que demande-t-il à son amie ? | De jouer le jeu | D'annuler la fête | De venir le chercher`),
    }),
    lecon("argot-3", "Les réseaux", "me ha dejado en visto", {
      n: [
        note("Le langage des messages : <b>dejar en visto</b> (laisser en vu), <b>bloquear</b>, <b>stalkear</b> (espionner), <b>dar like</b>, <b>postureo</b> (frime pour les réseaux), <b>hacer ghosting</b>. Abréviations : <b>q</b> (que), <b>xq</b> (porque), <b>tqm</b> (te quiero mucho), <b>jajaja</b>.", "Me dejó en visto tres días.", "Il m'a laissé en vu trois jours.",
          q("« xq no vienes? » :", "Pourquoi tu ne viens pas ? | Dix fois tu viens ? | Quand viens-tu ?"),
          q("« tqm » :", "je t'aime fort | trop content | à demain")),
        note("Rendre un anglicisme espagnol : on ajoute <b>-ear</b> et on conjugue : <b>stalkear → stalkeo, stalkeas</b>, <b>chatear</b>, <b>tuitear → tuiteó</b>, <b>hacer spoiler → espoilear</b>. Pratique et régulier.", "Estuvimos chateando toda la noche.", "On a discuté en ligne toute la nuit.",
          t("Ayer ___ con Ana. (chatear, yo)", "Hier, j'ai discuté en ligne avec Ana.", "chateé"),
          q("Le suffixe qui « hispanise » les verbes anglais :", "-ear | -ing | -eur")),
      ],
      mots: `dejar en visto | laisser en « vu » | No me vuelvas a dejar en visto. | Ne me laisse plus en « vu ».
postureo | frime, pose | Es puro postureo. | C'est de la frime pure.
chatear | discuter en ligne | Les gusta chatear de noche. | Ils aiment discuter en ligne la nuit.
stalkear | espionner (en ligne) | No está bien stalkear a tu ex. | Ce n'est pas bien d'espionner ton ex.
salirse del grupo | quitter le groupe | Es de mala educación salirse del grupo. | C'est impoli de quitter le groupe.
captura de pantalla | capture d'écran | Mándame una captura de pantalla. | Envoie-moi une capture d'écran.
etiquetar | taguer, identifier | No me vuelvas a etiquetar. | Ne me tague plus.
hacerse viral | devenir viral | El vídeo puede hacerse viral. | La vidéo peut devenir virale.
troleo | trollage | Pensé que era un troleo. | J'ai cru à du trollage.
enganchado al móvil | accro au portable | Está enganchado al móvil. | Il est accro au portable.
nota de voz | message vocal | Me mandó una nota de voz de nueve minutos. | Il m'a envoyé un vocal de neuf minutes.
emoji | émoji | Contestó con un emoji. | Il a répondu par un émoji.
tontear | flirter | Les gusta tontear por el chat. | Ils aiment flirter par messages.
cita a ciegas | rendez-vous à l'aveugle | Era una cita a ciegas. | C'était un rendez-vous à l'aveugle.
hacer caso | prêter attention, écouter | No me quiere hacer caso. | Il ne veut pas m'écouter.
chisme | ragot | Cuéntame ese chisme. | Raconte-moi ce ragot.`,
      d: dial("Laissée en vu", 1.42, "A=ana,B=carmen", `A | Me ha dejado en visto. Desde el martes. | Il m'a laissée en vu. Depuis mardi.
B | Pasa de él, tía. | Laisse tomber, meuf.
A | Pero sube fotos. Mira: «Aquí, trabajando duro». ¡Está en la playa! | Mais il poste des photos. Regarde : « Ici, en plein travail ». Il est à la plage !
B | Puro postureo. ¿Y tú lo estás stalkeando? | De la frime. Et toi, tu l'espionnes ?
A | ¡Qué va! Solo miro. Cada diez minutos. | Mais non ! Je regarde juste. Toutes les dix minutes.
B | Dame el móvil. Te lo guardo hasta el lunes. | Donne-moi ton portable. Je te le garde jusqu'à lundi.
A | ¿Y si contesta? | Et s'il répond ?
B | Lo dejo en visto. | Je le laisse en vu.`, `Où est vraiment le garçon ? | À la plage | Au travail | Chez Carmen
Que fera Carmen s'il répond ? | Elle ne répondra pas | Elle l'appellera | Elle préviendra Ana`),
    }),
    lecon("argot-4", "Choisir son registre", "según con quién hables", {
      r: redac("Deux registres", 60, "Tu ne peux pas venir demain. Écris deux messages : un à un pote, un à ta cheffe.", [
      ["Au pote : un mot familier", "\\b(tio|tia|colega|guay|mola|rollo|paso|curro|pillado|marron|liad[oa]|hecho polvo)\\b", "Tío, mañana no puedo."],
      ["Au pote : une proposition pour plus tard", "\\b(otro dia|la semana que viene|quedamos|te debo)\\b", "¿Quedamos otro día?"],
      ["À la cheffe : une formule polie", "\\b(estimad[oa]|buenos dias|buenas tardes)\\b", "Buenos días, señora Lozano:"],
      ["À la cheffe : une excuse au bon registre", "\\b(lamento|siento comunicarle|le pido disculpas|me temo que|disculpe)\\b", "Lamento comunicarle que no podré asistir."]],
      "Tío, mañana no puedo, estoy hecho polvo y encima tengo un marrón en el curro. ¿Quedamos otro día? Te debo una caña. Buenos días, señora Lozano: Lamento comunicarle que mañana no podré asistir a la reunión por motivos de salud. He enviado el informe a mi compañera, que podrá responder a sus preguntas. Le pido disculpas por las molestias y quedo a su disposición para fijar una nueva fecha. Un cordial saludo.",
      "Mec, demain je peux pas, je suis crevé et en plus j'ai une galère au boulot. On se voit un autre jour ? Je te dois une bière. Bonjour Madame Lozano, j'ai le regret de vous informer que je ne pourrai pas assister à la réunion demain pour des raisons de santé. J'ai envoyé le rapport à ma collègue, qui pourra répondre à vos questions. Je vous prie de m'excuser pour la gêne et reste à votre disposition pour fixer une nouvelle date. Cordialement."),
      n: [
        note("Une idée, trois registres. Soutenu : <b>Le agradecería que guardara silencio.</b> Courant : <b>¿Puedes callarte, por favor?</b> Familier : <b>¡Cierra el pico!</b> Se tromper de registre choque plus qu'une faute de grammaire.", "¿Te importa bajar la voz?", "Ça t'embête de baisser la voix ?",
          q("À une inconnue dans le train :", "¿Le importaría bajar la voz? | ¡Cierra el pico! | Calla, tía."),
          q("« ¡Cierra el pico! » est :", "familier et brusque | très poli | du vocabulaire d'oiseaux")),
        note("Les gros mots espagnols s'entendent partout, même gentiment. Les versions douces, sans risque : <b>¡ostras!</b>, <b>¡jolín!</b>, <b>¡jopé!</b>, <b>¡miércoles!</b>, <b>¡me cachis!</b> Utilise celles-là, et reconnais les autres dans les séries.", "¡Ostras, las llaves!", "Mince, les clés !",
          q("Une exclamation sans danger devant ta belle-mère :", "¡Jolín! | un vrai gros mot | ¡Cierra el pico!"),
          q("« ¡Miércoles! » remplace :", "un gros mot qui commence pareil | le nom d'un ami | un jour férié")),
      ],
      mots: `registro | registre (de langue) | Cambia de registro sin pensar. | Il change de registre sans réfléchir.
jerga | jargon, argot | No entiendo su jerga. | Je ne comprends pas son jargon.
cerrar el pico | la fermer (familier) | Deberías cerrar el pico. | Tu devrais la fermer.
¡ostras! | mince ! | ¡Ostras, qué tarde! | Mince, qu'il est tard !
jolín | zut | ¡Jolín, otra multa! | Zut, encore une amende !
palabrota | gros mot | Se le escapó una palabrota. | Un gros mot lui a échappé.
insulto | insulte | No es un insulto. | Ce n'est pas une insulte.
educado | poli, bien élevé | Es un niño muy educado. | C'est un enfant très poli.
maleducado | malpoli | ¡Qué maleducado! | Quel malpoli !
coloquial | familier (langue) | Es una expresión coloquial. | C'est une expression familière.
formal | formel ; sérieux, fiable | El tono es demasiado formal. | Le ton est trop formel.
pasarse | exagérer, aller trop loin | Es fácil pasarse. | C'est facile d'aller trop loin.
cortado | gêné, timide ; café noisette | Se quedó muy cortado. | Il est resté tout gêné.
echar una mano | donner un coup de main | ¿Me puedes echar una mano? | Tu peux me donner un coup de main ?
dar la lata | casser les pieds | Deja de dar la lata. | Arrête de casser les pieds.
ir al grano | aller droit au but | Vamos a ir al grano. | Allons droit au but.`,
      l: lect("Le petit guide du bon mot", "Mi sobrino llama «tío» a todo el mundo, incluido su tío, lo cual tiene lógica. El problema surgió cuando llamó «tía» a la directora del instituto. No fue un insulto, pero tampoco fue una buena idea. Hablar bien no consiste en evitar la jerga, sino en saber cambiar de registro. Con los colegas, «mola»; en una entrevista, «me parece muy interesante». Quien solo conoce un registro se queda cortado en el otro. Así se lo expliqué a mi sobrino, yendo al grano. Me escuchó con atención y contestó: «Vale, tía». Y yo, jolín, soy su abuela.", "Mon neveu appelle tout le monde « tío », y compris son oncle, ce qui est logique. Le problème est apparu quand il a appelé « tía » la directrice du lycée. Ce n'était pas une insulte, mais ce n'était pas non plus une bonne idée. Bien parler ne consiste pas à éviter l'argot, mais à savoir changer de registre. Avec les potes, « mola » ; dans un entretien, « ça me semble très intéressant ». Qui ne connaît qu'un registre reste gêné dans l'autre. C'est ce que j'ai expliqué à mon neveu, en allant droit au but. Il m'a écoutée avec attention et a répondu : « OK, meuf ». Et moi, zut, je suis sa grand-mère.", `Bien parler, c'est : | Savoir changer de registre | Éviter tout argot | Parler vite
Qui a été appelée « tía » par erreur ? | La directrice | La voisine | La prof de maths`),
    }),
    lecon("argot-5", "La nuit et la fête", "nos lo pasamos teta", {
      n: [
        note("L'argot raccourcit et déforme : <b>finde</b> (fin de semana), <b>cumple</b>, <b>peli</b>, <b>boli</b>. Et il ajoute <b>-ata</b>, <b>-ota</b>, <b>-eo</b> : <b>bocata</b> (bocadillo), <b>drogota</b>, <b>postureo</b>, <b>tapeo</b> (la tournée des tapas).", "Nos vamos de tapeo.", "On part faire la tournée des tapas.",
          q("« Un bocata » :", "un sandwich | une petite bouche | un ragot"),
          t("Vamos de ___. (tournée des tapas)", "On va faire la tournée des tapas.", "tapeo")),
        note("<b>Pasarlo</b> + adverbe ou image : pasarlo <b>bomba</b>, <b>pipa</b>, <b>en grande</b> (s'éclater). « Pasarlo <b>teta</b> » est très familier : entre amis seulement ! Le <b>lo</b> ne change jamais.", "Lo pasamos bomba en su casa.", "On s'est éclatés chez lui.",
          t("___ pasamos bomba.", "On s'est éclatés.", "Lo"),
          q("Avec ton patron, tu dis plutôt :", "Lo pasé muy bien. | Lo pasé teta. | Fue una pasada, tronco.")),
      ],
      mots: `pasarlo bomba | s'éclater | Vamos a pasarlo bomba. | On va s'éclater.
marcha nocturna | vie nocturne, fête | Madrid tiene mucha marcha nocturna. | Madrid a une grosse vie nocturne.
garito | bar, boîte (fam.) | Conozco un garito genial. | Je connais un bar génial.
botellón | apéro géant dans la rue | El botellón está prohibido aquí. | L'apéro dans la rue est interdit ici.
resaca | gueule de bois | Tiene una resaca terrible. | Il a une gueule de bois terrible.
bocata | sandwich (fam.) | Me comí un bocata de tortilla. | J'ai mangé un sandwich à la tortilla.
tapeo | tournée des tapas | Mañana vamos de tapeo. | Demain, on fait la tournée des tapas.
colarse | resquiller, se faufiler | Intentó colarse en la fiesta. | Il a essayé de s'incruster à la fête.
plantón | lapin (rendez-vous manqué) | Me dio plantón. | Il m'a posé un lapin.
rajarse | se dégonfler | No vale rajarse ahora. | Pas question de se dégonfler maintenant.
apuntarse | se joindre, être partant | ¿Alguien quiere apuntarse? | Quelqu'un veut se joindre à nous ?
gorrón | pique-assiette | Es un gorrón, nunca paga. | C'est un pique-assiette, il ne paie jamais.
tronco | mec, vieux (fam.) | ¿Qué haces, tronco? | Tu fais quoi, mec ?
petado | bondé (fam.) | El bar está petado. | Le bar est bondé.
dar la nota | se faire remarquer | Siempre tiene que dar la nota. | Il faut toujours qu'il se fasse remarquer.
trasnochar | se coucher tard, veiller | Ya no puedo trasnochar. | Je ne peux plus me coucher tard.`,
      d: dial("Juste un verre", 1.28, "A=pablo,B=ana", `A | ¿Te apuntas esta noche? Solo una caña. | T'es partante ce soir ? Juste une bière.
B | Eso dijiste el viernes y acabamos a las seis. | C'est ce que t'as dit vendredi et on a fini à six heures.
A | ¡Pero lo pasamos bomba! | Mais on s'est éclatés !
B | Tú lo pasaste bomba. Yo tuve una resaca de tres días. | Toi, tu t'es éclaté. Moi, j'ai eu trois jours de gueule de bois.
A | No te me rajes, tronca. Hay un garito nuevo. | Te dégonfle pas. Il y a un nouveau bar.
B | ¿Y estará petado, como siempre? | Et il sera bondé, comme toujours ?
A | Conozco al portero. Nos colamos. | Je connais le videur. On se faufile.
B | Vale, pero invitas tú. | D'accord, mais c'est toi qui paies.
A | Uy, mañana madrugo, mejor otro día. | Oh, demain je me lève tôt, plutôt un autre jour.
B | Serás gorrón. | Espèce de pique-assiette.`, `Pourquoi Ana hésite-t-elle ? | La dernière fois, ça a fini très tard | Elle travaille | Elle n'aime pas la bière
Quand Pablo change-t-il d'avis ? | Quand il doit payer | Quand il pleut | Quand le bar ferme
Comment Ana le traite-t-elle ? | De pique-assiette | De menteur | De froussard`),
    }),
  ],
  mission: { titre: "Mission : la soirée du Callejón", lieu: "El Callejón", role: "te présente à ses amis", lignes: [
    dit("¡Qué pasa, tío! ¿Qué tal el finde?", "Salut, mec ! C'était comment, le week-end ?"),
    choix(["¡Una pasada! Fui a un concierto.", "¡Qué guay! Cuenta, cuenta.", "Trop cool ! Raconte, raconte."], ["Hecho polvo, curré todo el domingo.", "Pobre… ¡Hoy se descansa!", "Pauvre… Aujourd'hui, on se repose !"], ["!Una pasta. Fui a un concierto.", "¿Tan caro era?", "Una pasta = beaucoup de fric. Génial : una pasada."]),
    dit("¿Te mola este sitio?", "Ça te plaît, ici ?"),
    libre("Réponds avec molar ou un mot d'argot", "(mola|guay|pasada|chulo|flip|cutre|rollo|mazo)", "Me mola mazo, hay buen rollo.", "¡Ya hablas como los del barrio!", "Tu parles déjà comme les gens du quartier !"),
    dit("Marta está de bajón: su ex la ha dejado en visto.", "Marta déprime : son ex l'a laissée en vu."),
    choix(["No te rayes, tía. Pasa de él.", "Eso le digo yo.", "C'est ce que je lui dis."], ["!No te ralles, tía, pasa por él.", "¿Que lo recoja?", "Pasar de alguien = s'en ficher ; pasar por = passer chercher."]),
    dit("Cuidado, viene la dueña del local, una señora muy formal.", "Attention, voici la patronne, une dame très formelle."),
    choix(["Buenas noches, señora. Tiene un local precioso.", "Has cambiado de registro en un segundo.", "Tu as changé de registre en une seconde."], ["!¡Qué pasa, tía! Mola tu garito.", "Uy…", "Avec elle : usted et un registre courant."]),
    dit("Pregunta si podríamos bajar la música.", "Elle demande si on pourrait baisser la musique."),
    choix(["Por supuesto, disculpe las molestias.", "Se ha ido encantada.", "Elle est repartie ravie."], ["!¡Cierre el pico!", "…Nos ha echado.", "Grossier ! Par exemple : por supuesto, disculpe."]),
    dit("Mándale un mensaje a Pablo para que venga, porfa.", "Envoie un message à Pablo pour qu'il vienne, s'te plaît."),
    libre("Écris un message à un ami", "\\S+ \\S+", "Tío, vente al Callejón, esto mola mazo.", "Dice que ya viene… con la guitarra. Jolín.", "Il dit qu'il arrive… avec la guitare. Zut."),
  ] },
});
})();
