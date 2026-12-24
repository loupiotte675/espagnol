// Ciudad Cervantes (C2), 1/2 : l'Ateneo, le palais de justice, le théâtre. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;
window.QUARTIERS_C2 = [];

// ───────────────────────────── 1. L'ATENEO ─────────────────────────────
window.QUARTIERS_C2.push({
  id: "ateneo", nom: "El Ateneo", situation: "Le mot juste, les nuances", niveau: "C2", guide: "mateo", dessin: "ateneo", couleur: "#0f8a7a",
  bonjour: ["Bienvenido. Aquí las palabras se pesan.", "Je suis devenu bibliothécaire. Au C2, tu sais déjà tout dire ; on apprend à le dire exactement. Un mot, puis son voisin, puis la différence entre les deux."],
  lecons: [
    lecon("ateneo-1", "Au lieu de « hacer »", "elaborar, cometer, plantear", {
      r: redac("Sans « hacer » ni « cosa »", 65, "Décris une journée où tu as beaucoup accompli, sans jamais écrire hacer, cosa, tener ni bueno.", [
      ["Utilise trois verbes précis", "\\b(redact\\w+|elabor\\w+|resolv\\w+|resolvi|tram\\w+|prepar\\w+|orden\\w+|repar\\w+|plant\\w+|cocin\\w+|entabl\\w+)\\b.*\\b(redact\\w+|elabor\\w+|resolv\\w+|resolvi|tram\\w+|prepar\\w+|orden\\w+|repar\\w+|plant\\w+|cocin\\w+|entabl\\w+)\\b", "Redacté dos cartas y reparé la lámpara."],
      ["N'écris ni hacer, ni cosa", "^(?!.*\\b(hacer|hice|hago|hizo|hacia|hecho|cosas?)\\b).*$", "Elaboré un plan."],
      ["Choisis un adjectif précis", "\\b(minucios[oa]|apacible|provechos[oa]|fecund[oa]|agotador[a]?|esplendid[oa]|fructifer[oa]|intens[oa])\\b", "Fue una jornada fructífera."],
      ["Conclus avec élégance", "\\b(al caer la|en suma|al cabo|al fin|cuando por fin)\\b", "Al caer la tarde, me senté por fin."]],
      "Me levanté antes del alba y ordené el escritorio con una paciencia minuciosa. Redacté tres cartas que llevaba meses aplazando y resolví, de paso, un viejo malentendido con mi hermano. A mediodía cociné para cuatro, aunque solo éramos dos. Por la tarde reparé la lámpara del pasillo y planté un limonero que quizás nunca dé limones. Al caer la noche, me senté en el balcón sin encender la luz. Había sido una jornada fructífera, y lo mejor era que nadie me la había pedido.",
      "Je me suis levé avant l'aube et j'ai rangé le bureau avec une patience minutieuse. J'ai rédigé trois lettres que je repoussais depuis des mois et réglé, au passage, un vieux malentendu avec mon frère. À midi, j'ai cuisiné pour quatre, alors que nous n'étions que deux. L'après-midi, j'ai réparé la lampe du couloir et planté un citronnier qui ne donnera peut-être jamais de citrons. À la tombée de la nuit, je me suis assis sur le balcon sans allumer. La journée avait été fructueuse, et le mieux, c'était que personne ne me l'avait demandée."),
      n: [
        note("<b>Hacer</b> est un couteau suisse. Le C2 sort le bon outil : <b>cometer</b> un error, <b>plantear</b> una duda (soulever), <b>elaborar</b> un informe, <b>entablar</b> amistad (nouer), <b>impartir</b> una clase, <b>rodar</b> una película.", "Entablaron amistad en el tren.", "Ils se sont liés d'amitié dans le train.",
          q("___ un delito", "cometer | elaborar | impartir"),
          q("___ una conversación con un desconocido", "entablar | cometer | redactar")),
        note("Même jeu avec <b>tener</b> : <b>gozar de</b> buena salud (jouir de), <b>padecer</b> una enfermedad (souffrir de), <b>desempeñar</b> un cargo (occuper), <b>albergar</b> dudas (nourrir des doutes), <b>ostentar</b> un título (détenir).", "Goza de una salud de hierro.", "Il jouit d'une santé de fer.",
          t("Goza ___ buena fama.", "Il jouit d'une bonne réputation.", "de"),
          q("___ esperanzas", "albergar | padecer | desempeñar")),
      ],
      mots: `cometer | commettre | Es fácil cometer ese error. | C'est facile de commettre cette erreur.
plantear | soulever, poser (un problème) | Quisiera plantear una duda. | Je voudrais soulever un doute.
elaborar | élaborer | Tardó un año en elaborar el plan. | Il a mis un an à élaborer le plan.
entablar | nouer, engager | Le cuesta entablar amistad. | Il a du mal à nouer des amitiés.
impartir | dispenser (un cours) | Va a impartir un taller. | Il va animer un atelier.
gozar de | jouir de | Parece gozar de buena salud. | Il semble jouir d'une bonne santé.
padecer | souffrir de | Dice padecer insomnio. | Il dit souffrir d'insomnie.
desempeñar | exercer, jouer (un rôle) | Supo desempeñar bien su papel. | Il a su bien jouer son rôle.
albergar | abriter, nourrir (un espoir) | No quiero albergar esperanzas. | Je ne veux pas nourrir d'espoirs.
ostentar | détenir, arborer | Le gusta ostentar su título. | Il aime arborer son titre.
suscitar | susciter | Va a suscitar polémica. | Ça va susciter la polémique.
matizar | nuancer | Me gustaría matizar mis palabras. | J'aimerais nuancer mes propos.
léxico | lexique | Tiene un léxico muy rico. | Il a un lexique très riche.
sinónimo | synonyme | No es un sinónimo exacto. | Ce n'est pas un synonyme exact.
comodín | joker, mot passe-partout | «Cosa» es una palabra comodín. | « Chose » est un mot passe-partout.
esmero | soin, application | Escribe con esmero. | Il écrit avec soin.`,
      d: dial("La chasse au mot « cosa »", 1.46, "A=mateo,B=pablo", `A | Léeme la primera frase de tu solicitud. | Lis-moi la première phrase de ta candidature.
B | «He hecho muchas cosas y tengo muchas cosas que decir». | « J'ai fait beaucoup de choses et j'ai beaucoup de choses à dire. »
A | Pablo, «cosa» es un comodín. ¿Qué has hecho, exactamente? | Pablo, « chose » est un mot passe-partout. Qu'est-ce que tu as fait, exactement ?
B | He impartido clases, he compuesto canciones y he cometido errores. | J'ai donné des cours, composé des chansons et commis des erreurs.
A | ¿Ves? Ahora existes. ¿Y qué tienes que decir? | Tu vois ? Maintenant, tu existes. Et qu'as-tu à dire ?
B | Que albergo la esperanza de que me contraten. | Que je nourris l'espoir qu'on m'embauche.
A | Magnífico. Quita lo de los errores. | Magnifique. Enlève le passage sur les erreurs.`, `Que reproche Mateo à la première version ? | Elle est vague | Elle est trop longue | Elle est impolie
Que faut-il finalement enlever ? | Les erreurs | Les chansons | L'espoir`),
    }),
    lecon("ateneo-2", "Faux jumeaux", "infringir no es infligir", {
      n: [
        note("Paronymes : ils se ressemblent, mais… <b>infringir</b> (enfreindre) / <b>infligir</b> (infliger) ; <b>aptitud</b> / <b>actitud</b> ; <b>prever</b> (prévoir) / <b>proveer</b> (fournir) ; <b>absorber</b> (absorber) / <b>absolver</b> (acquitter).", "Infringió la norma.", "Il a enfreint la règle.",
          q("El juez lo ___ por falta de pruebas.", "absolvió | absorbió | disolvió"),
          q("___ una ley", "infringir | infligir | afligir")),
        note("Écrits presque pareil : <b>sino</b> (mais plutôt) / <b>si no</b> (sinon) ; <b>porque</b> / <b>por qué</b> / <b>porqué</b> (le pourquoi) ; <b>aparte</b> (à part) / <b>a parte</b> ; <b>haber</b> / <b>a ver</b>. Les Espagnols eux-mêmes se trompent souvent !", "No entiendo el porqué de su silencio.", "Je ne comprends pas le pourquoi de son silence.",
          q("Date prisa, ___ llegaremos tarde.", "si no | sino | sí no"),
          q("Explícame el ___ de tu decisión.", "porqué | porque | por que")),
      ],
      mots: `infringir | enfreindre | No se puede infringir la ley. | On ne peut pas enfreindre la loi.
infligir | infliger | No quiso infligir más daño. | Il n'a pas voulu infliger plus de mal.
aptitud | aptitude | Demostró su aptitud. | Il a prouvé son aptitude.
actitud | attitude | Cambia de actitud. | Change d'attitude.
prever | prévoir | Nadie lo pudo prever. | Personne n'a pu le prévoir.
proveer | fournir, pourvoir | Deben proveer de agua al pueblo. | Ils doivent fournir de l'eau au village.
absolver | acquitter, absoudre | El tribunal lo va a absolver. | Le tribunal va l'acquitter.
absorber | absorber | La tierra logró absorber el agua. | La terre a réussi à absorber l'eau.
porqué | (le) pourquoi | Nadie sabe el porqué. | Personne ne sait le pourquoi.
eminente | éminent | Es un médico eminente. | C'est un médecin éminent.
inminente | imminent | El peligro es inminente. | Le danger est imminent.
especia | épice | Le falta una especia. | Il manque une épice.
especie | espèce | Es una especie protegida. | C'est une espèce protégée.
yerno | gendre | Mi yerno cocina bien. | Mon gendre cuisine bien.
desapercibido | inaperçu | El error pasó desapercibido. | L'erreur est passée inaperçue.
errata | coquille (faute) | Se coló una errata. | Une coquille s'est glissée.`,
      l: lect("Lettre d'un relecteur", "Llevo treinta años cazando erratas y todavía sueño con ellas. La peor pasó desapercibida: en la portada de una revista médica pusimos que un «inminente cirujano» visitaba la ciudad. El hombre, que era eminente, llegó además con dos horas de retraso. Otra vez, un político «infligió» la ley; muchos lectores escribieron para decir que, en su caso, el error resultaba más exacto que la palabra correcta. He aprendido que una letra puede cambiar una vida, o al menos un almuerzo: jamás olvidaré la receta que pedía «tres especies del bosque».", "Cela fait trente ans que je chasse les coquilles et j'en rêve encore. La pire est passée inaperçue : en couverture d'une revue médicale, nous avons écrit qu'un « imminent chirurgien » visitait la ville. L'homme, qui était éminent, est en plus arrivé avec deux heures de retard. Une autre fois, un homme politique a « infligé » la loi ; beaucoup de lecteurs ont écrit pour dire que, dans son cas, l'erreur était plus exacte que le mot correct. J'ai appris qu'une lettre peut changer une vie, ou du moins un déjeuner : je n'oublierai jamais la recette qui demandait « trois espèces de la forêt ».", `Pourquoi « inminente cirujano » est-il comique ? | Il est justement arrivé en retard | Il n'était pas médecin | Il était très jeune
Que voulait dire la recette ? | Trois épices | Trois animaux | Trois champignons
Que pensaient les lecteurs du politique ? | Il faisait souffrir la loi | Il était innocent | Il écrivait mal`),
    }),
    lecon("ateneo-3", "La place de l'adjectif", "un pobre hombre, un hombre pobre", {
      n: [
        note("Avant ou après, le sens change : <b>un hombre pobre</b> (sans argent) / <b>un pobre hombre</b> (à plaindre) ; <b>un viejo amigo</b> (de longue date) / <b>un amigo viejo</b> (âgé) ; <b>una gran mujer</b> / <b>una mujer grande</b>.", "Es un viejo amigo: tiene veinte años.", "C'est un ami de longue date : il a vingt ans.",
          q("Il n'a pas d'argent :", "un hombre pobre | un pobre hombre | un hombre muy pobrecito"),
          q("« Una gran actriz » :", "une grande actrice, admirable | une actrice de haute taille | une vieille actrice")),
        note("L'adjectif placé avant peint une qualité évidente ou poétique : <b>la blanca nieve</b>, <b>las verdes colinas</b>. Après, il distingue : <b>el coche verde</b> (pas le rouge). D'où l'effet littéraire quand il passe devant.", "Caminaba sobre la blanca nieve.", "Elle marchait sur la blanche neige.",
          q("Effet poétique :", "las lejanas montañas | las montañas del norte | las montañas altas de 2000 metros"),
          q("Pour distinguer deux portes :", "la puerta azul | la azul puerta | la azulada puerta")),
      ],
      mots: `pobre hombre | pauvre homme (à plaindre) | ¡Qué pobre hombre! | Quel pauvre homme !
gran mujer | grande dame (admirable) | Fue una gran mujer. | Ce fut une grande dame.
viejo amigo | ami de longue date | Me crucé con un viejo amigo. | J'ai croisé un ami de longue date.
propio | propre, à soi | Tiene su propio estilo. | Il a son propre style.
mero | simple, pur | Es un mero trámite. | C'est une simple formalité.
sendos | chacun un (littéraire) | Llevaban sendos paraguas. | Ils portaient chacun un parapluie.
dichoso | heureux ; fichu (devant) | ¡Otra vez el dichoso teléfono! | Encore ce fichu téléphone !
cierto | certain | Tiene cierto encanto. | Il a un certain charme.
colina | colline | La colina está cubierta de olivos. | La colline est couverte d'oliviers.
matorral | broussaille | Se escondió en un matorral. | Il s'est caché dans une broussaille.
tenue | ténu, tamisé | Había una luz tenue. | Il y avait une lumière tamisée.
áspero | rêche, âpre | Tiene un carácter áspero. | Il a un caractère rugueux.
sombrío | sombre | Era un lugar sombrío. | C'était un lieu sombre.
espeso | épais | Un espeso silencio llenó la sala. | Un silence épais a rempli la salle.
sutil | subtil | La diferencia es sutil. | La différence est subtile.
nítido | net | Guardo un recuerdo nítido. | J'en garde un souvenir net.`,
      d: dial("Le dictionnaire de Diego", 1.46, "A=diego,B=mateo", `A | He escrito a mi jefe que es «un gran hombre grande». | J'ai écrit à mon chef qu'il est « un grand homme grand ».
B | ¿Mide mucho? | Il est grand, en taille ?
A | Dos metros. Y admirable. Quería ser exacto. | Deux mètres. Et admirable. Je voulais être exact.
B | Es exacto, en efecto. ¿Y qué más pusiste? | C'est exact, en effet. Et qu'as-tu mis d'autre ?
A | Que su esposa es una vieja amiga mía. | Que sa femme est une vieille amie à moi.
B | Bien colocado. Menos mal. | Bien placé. Heureusement.
A | ¿Por qué? ¿Qué habría pasado al revés? | Pourquoi ? Que se serait-il passé dans l'autre sens ?
B | Que ahora estarías buscando trabajo. | Tu serais en train de chercher du travail.`, `« Vieja amiga » signifie : | Amie de longue date | Amie âgée | Ancienne amie fâchée
Que serait-il arrivé avec « amiga vieja » ? | Il l'aurait vexée | Rien du tout | Il aurait eu une prime`),
    }),
    lecon("ateneo-4", "Verbes qui basculent", "acabó por, vino a, dio en", {
      n: [
        note("Les <b>périphrases</b> donnent la couleur : <b>echarse a</b> llorar (fondre en larmes), <b>romper a</b> reír (éclater de rire), <b>darle a uno por</b> (se mettre en tête de : <b>le ha dado por pintar</b>), <b>venir a</b> decir (dire en substance).", "Le ha dado por la cerámica.", "Il s'est pris de passion pour la céramique.",
          t("Se echó ___ correr.", "Il s'est mis à courir.", "a"),
          q("« Viene a decir que… » :", "ça veut dire en gros que | il vient dire que | il a dit hier que")),
        note("L'aspect fin : <b>llevar</b> + participe (<b>llevo leídas cien páginas</b>), <b>dejar</b> + participe (<b>dejó dicho que…</b> : il a laissé la consigne), <b>dar por</b> + participe (<b>doy por hecho que</b> : je tiens pour acquis que).", "Doy por hecho que vendrás.", "Je tiens pour acquis que tu viendras.",
          q("« Dejó dicho que lo llamaras » :", "Il a laissé la consigne que tu l'appelles | Il a arrêté de parler | Il t'a laissé parler"),
          t("Lo doy ___ hecho.", "Je le tiens pour acquis.", "por")),
      ],
      mots: `echarse a llorar | fondre en larmes | Estuvo a punto de echarse a llorar. | Il a failli fondre en larmes.
romper a reír | éclater de rire | La vi romper a reír. | Je l'ai vue éclater de rire.
dar por hecho | tenir pour acquis | No hay que dar por hecho nada. | Il ne faut rien tenir pour acquis.
darle a uno por | se prendre de passion pour | Puede darle a uno por coleccionar sellos. | On peut se prendre de passion pour les timbres.
venir a decir | dire en substance | Parece venir a decir lo mismo. | Ça semble dire la même chose en substance.
dejar dicho | laisser la consigne | Lo quiso dejar dicho antes de irse. | Il a voulu en laisser la consigne avant de partir.
de sopetón | de but en blanc | Me lo soltó de sopetón. | Il me l'a dit de but en blanc.
paulatino | progressif | Fue un cambio paulatino. | Ce fut un changement progressif.
súbito | soudain | Sintió un miedo súbito. | Il a senti une peur soudaine.
incipiente | naissant | Tiene una barba incipiente. | Il a une barbe naissante.
efímero | éphémère | El éxito es efímero. | Le succès est éphémère.
perdurar | perdurer | Su obra va a perdurar. | Son œuvre va perdurer.
cesar | cesser | La lluvia no quiere cesar. | La pluie ne veut pas cesser.
reanudar | reprendre (une activité) | Hay que reanudar el trabajo. | Il faut reprendre le travail.
de antemano | d'avance | Gracias de antemano. | Merci d'avance.
sin cesar | sans cesse | Habla sin cesar. | Il parle sans cesse.`,
      l: lect("Les passions d'oncle Ramón", "A mi tío Ramón le dan las aficiones como a otros les dan las gripes: de forma súbita y con fiebre. Un año le dio por la apicultura; las abejas, más prudentes que él, acabaron por marcharse. Después vino el violín, que reanudaba cada madrugada sin que cesaran las quejas del vecindario. Cuando mi tía rompió a llorar, dimos por hecho que era de tristeza. Lloraba de risa: él acababa de aparecer disfrazado de buzo. «El mar está a cuatrocientos kilómetros», le recordó ella. «Entonces habrá que salir temprano», respondió. Aquello venía a decir, supongo, que la felicidad no consulta los mapas.", "Mon oncle Ramón attrape les passions comme d'autres attrapent la grippe : soudainement et avec de la fièvre. Une année, ce fut l'apiculture ; les abeilles, plus prudentes que lui, ont fini par s'en aller. Ensuite vint le violon, qu'il reprenait chaque nuit sans que cessent les plaintes du voisinage. Quand ma tante a fondu en larmes, nous avons tenu pour acquis que c'était de tristesse. Elle pleurait de rire : il venait d'apparaître déguisé en scaphandrier. « La mer est à quatre cents kilomètres », lui a-t-elle rappelé. « Alors il faudra partir tôt », a-t-il répondu. Cela voulait dire, je suppose, que le bonheur ne consulte pas les cartes.", `À quoi sont comparées les passions de Ramón ? | À la grippe | Aux abeilles | À la mer
Pourquoi la tante pleurait-elle ? | De rire | De tristesse | À cause du violon
Quelle est la morale ? | Le bonheur n'est pas raisonnable | Il faut partir tôt | La mer est trop loin`),
    }),
    lecon("ateneo-5", "Le mot exact", "no es lo mismo oír que escuchar", {
      n: [
        note("Les <b>quasi-synonymes</b> : <b>mirar / contemplar / escrutar</b>, du neutre au plus intense ; <b>flaco / delgado / esbelto</b>, du moqueur au flatteur. Le mot juste dit la chose <b>et</b> ce que tu en penses.", "No es delgado: es enjuto.", "Il n'est pas mince : il est sec.",
          q("Pour complimenter une silhouette :", "esbelta | flaca | escuálida"),
          q("Du plus neutre au plus péjoratif :", "casa, casucha, tugurio | tugurio, casa, casucha | casucha, casa, tugurio")),
        note("Les suffixes jugent : <b>-ucho</b> (casucha, papelucho) et <b>-uza</b> (gentuza) méprisent ; <b>-ón</b> grossit (cabezón) ; <b>-azo</b> admire ou frappe (golazo, portazo). Et <b>-illo</b> adoucit ou rapetisse (jefecillo : un petit chef de rien du tout).", "Vive en una casucha.", "Il vit dans une bicoque.",
          q("« Un golazo » :", "un but magnifique | un petit but | un coup de poing"),
          q("« Gentuza » :", "de la racaille | des gens bien | une petite foule")),
      ],
      mots: `esbelto | svelte | Es alto y esbelto. | Il est grand et svelte.
escuálido | décharné | Vi un perro escuálido. | J'ai vu un chien décharné.
contemplar | contempler | Se sentó a contemplar el mar. | Il s'est assis pour contempler la mer.
escrutar | scruter | No dejaba de escrutar mi cara. | Il ne cessait de scruter mon visage.
casucha | bicoque | Vivía en una casucha. | Il vivait dans une bicoque.
tugurio | taudis, bouge | Aquel bar era un tugurio. | Ce bar était un bouge.
gentuza | racaille | No te juntes con esa gentuza. | Ne fréquente pas cette racaille.
golazo | but magnifique | Marcó un golazo. | Il a marqué un but magnifique.
peyorativo | péjoratif | Es un sufijo peyorativo. | C'est un suffixe péjoratif.
connotación | connotation | La palabra tiene otra connotación. | Le mot a une autre connotation.
locuaz | loquace | Hoy no estás muy locuaz. | Tu n'es pas très loquace aujourd'hui.
parlanchín | bavard | Es un niño parlanchín. | C'est un enfant bavard.
verborrea | logorrhée | Me cansa su verborrea. | Sa logorrhée me fatigue.
lapidario | lapidaire | Fue breve y lapidario. | Il fut bref et lapidaire.
escueto | concis, sobre | Mandó un mensaje escueto. | Il a envoyé un message concis.
retahíla | kyrielle | Soltó una retahíla de excusas. | Il a débité une kyrielle d'excuses.`,
      l: lect("Le dictionnaire de ma grand-mère", "Mi abuela no tenía diccionario: lo era. Para ella nadie era simplemente flaco. Mi primo era «esbelto», porque le caía bien; el vecino, «escuálido», porque no la saludaba. Una casa podía ser un hogar, un caserón o un tugurio según quién la habitara y cuánto le debiera. Me enseñó, sin pretenderlo, que las palabras no describen el mundo: lo juzgan. El día que presenté a mi novia, esperé su veredicto con el corazón encogido. La escrutó un buen rato, dejó la aguja y dijo, escueta: «Tiene buenas manos». Lloré. Cualquiera habría entendido poca cosa; yo sabía que acababa de concederle el adjetivo más alto de su idioma.", "Ma grand-mère n'avait pas de dictionnaire : elle en était un. Pour elle, personne n'était simplement maigre. Mon cousin était « svelte », parce qu'elle l'aimait bien ; le voisin, « décharné », parce qu'il ne la saluait pas. Une maison pouvait être un foyer, une grande bâtisse ou un taudis selon qui l'habitait et combien il lui devait. Elle m'a appris, sans le vouloir, que les mots ne décrivent pas le monde : ils le jugent. Le jour où j'ai présenté ma fiancée, j'ai attendu son verdict le cœur serré. Elle l'a scrutée un bon moment, a posé son aiguille et a dit, laconique : « Elle a de bonnes mains. » J'ai pleuré. N'importe qui y aurait vu peu de chose ; moi, je savais qu'elle venait de lui accorder l'adjectif le plus haut de sa langue.", `Pourquoi le voisin est-il « escuálido » ? | Il ne la salue pas | Il est malade | Il est très grand
Quelle leçon tire le narrateur ? | Les mots jugent autant qu'ils décrivent | Les dictionnaires sont inutiles | Il faut parler peu
Pourquoi pleure-t-il ? | C'était un immense compliment | Elle a refusé la fiancée | Elle s'est piquée`),
    }),
  ],
  mission: { titre: "Mission : corriger le poète", lieu: "Sala de lectura del Ateneo", role: "relit les textes avec toi", lignes: [
    dit("Un poeta nos trae su manuscrito. Empieza así: «Hice un error».", "Un poète nous apporte son manuscrit. Ça commence par : « Hice un error »."),
    choix(["Yo pondría «cometí un error».", "Mucho mejor.", "Bien mieux."], ["!Yo pondría «elaboré un error».", "¿Con esmero, además?", "On élabore un plan ; une erreur se commet : cometer."]),
    dit("Luego escribe: «Vi una vieja amiga». La señora tiene veinte años.", "Puis il écrit : « Vi una vieja amiga ». La dame a vingt ans."),
    choix(["Está bien: es una amiga de hace tiempo.", "Exacto. Todo está en el orden.", "Exactement. Tout est dans l'ordre des mots."], ["!Hay que quitarlo: veinte años no es vieja.", "¿Seguro? Mira el orden.", "Devant le nom, « viejo » = de longue date."], ["Falta la «a»: «vi a una vieja amiga».", "¡Qué ojo! Tienes toda la razón.", "Quel œil ! Tu as tout à fait raison."]),
    dit("Quiere describir la nieve, pero solo pone «nieve».", "Il veut décrire la neige, mais il met seulement « nieve »."),
    libre("Propose-lui un vers avec un adjectif", "\\S+ \\S+ \\S+", "La blanca nieve cubría las lejanas colinas.", "Se ha emocionado.", "Il est ému."),
    dit("Pregunta: ¿«infringir dolor» o «infligir dolor»?", "Il demande : « infringir dolor » ou « infligir dolor » ?"),
    choix(["«Infligir dolor». Se infringe una ley.", "Así se habla.", "Bien parlé."], ["!«Infringir dolor», claro.", "Uy, qué dolor.", "Enfreindre une loi = infringir ; infliger = infligir."]),
    dit("Al final, la protagonista llora de repente. Busca un verbo más vivo.", "À la fin, l'héroïne pleure soudain. Trouve un verbe plus vivant."),
    choix(["«Rompió a llorar».", "El poeta también.", "Le poète aussi."], ["«Se echó a llorar».", "Precioso.", "Magnifique."], ["!«Dio por llorada».", "¿Cómo?", "Romper a / echarse a + infinitif = se mettre soudain à."]),
    dit("Escríbele una dedicatoria con tacto.", "Écris-lui une dédicace avec tact."),
    libre("Écris une phrase élégante au poète", "\\S+ \\S+ \\S+ \\S+", "Gracias por un libro tan sutil como necesario.", "Lo ha dado por publicado. ¡Ojalá!", "Il le tient pour publié. Espérons !"),
  ] },
});

// ───────────────────────────── 2. LE PALAIS DE JUSTICE ─────────────────────────────
window.QUARTIERS_C2.push({
  id: "justicia", nom: "El Palacio de Justicia", situation: "Langue officielle, contrats, procès", niveau: "C2", guide: "carmen", dessin: "justicia", couleur: "#b5533c",
  bonjour: ["En pie. Bueno, siéntate, que esto va para largo.", "J'ai repris mes études de droit. La langue officielle fait peur exprès ! On la démonte ensemble : lettres, contrats, procès."],
  lecons: [
    lecon("justicia-1", "Lire une lettre officielle", "por la presente…", {
      n: [
        note("Les formules figées : <b>por la presente</b> (par la présente), <b>en virtud de</b> (en vertu de), <b>a tenor de</b> (selon les termes de), <b>sírvase</b> + infinitif (veuillez), <b>en su defecto</b> (à défaut), <b>dicho</b> documento (ledit document).", "Sírvase firmar dicho documento.", "Veuillez signer ledit document.",
          q("« Sírvase aportar » :", "Veuillez fournir | Servez-vous | Apportez le service"),
          q("« En su defecto » :", "à défaut | dans son défaut de caractère | par erreur")),
        note("Le <b>futur du subjonctif</b> survit dans les lois : <b>el que infringiere</b> (quiconque enfreindra), <b>si procediere</b>. Ressemble au subjonctif en -ra, avec un <b>-re</b> final. À reconnaître seulement… et dans <b>sea lo que fuere</b>.", "Quien incumpliere la norma será multado.", "Quiconque enfreindra la règle aura une amende.",
          q("« Quien hiciere ruido » :", "Quiconque fera du bruit | Qui a fait du bruit | Qui voulait du bruit"),
          q("Où rencontre-t-on ce temps ?", "dans les textes de loi | dans la rue | dans les SMS")),
      ],
      mots: `por la presente | par la présente | Por la presente, le comunico mi baja. | Par la présente, je vous informe de mon départ.
en virtud de | en vertu de | Actúa en virtud de la ley. | Il agit en vertu de la loi.
en su defecto | à défaut | Traiga el DNI o, en su defecto, el pasaporte. | Apportez la carte d'identité ou, à défaut, le passeport.
sírvase | veuillez | Sírvase esperar su turno. | Veuillez attendre votre tour.
aportar | fournir, apporter | Tiene que aportar pruebas. | Vous devez fournir des preuves.
expedir | délivrer (un document) | Van a expedir el certificado. | Ils vont délivrer le certificat.
certificado | certificat | Necesito un certificado médico. | J'ai besoin d'un certificat médical.
instancia | requête, demande écrite | Presentó una instancia. | Il a déposé une requête.
alegar | alléguer, faire valoir | No pudo alegar nada. | Il n'a rien pu faire valoir.
días hábiles | jours ouvrables | Son diez días hábiles. | Ça fait dix jours ouvrables.
vencer | expirer ; vaincre | El contrato está a punto de vencer. | Le contrat est sur le point d'expirer.
incumplir | manquer à, ne pas respecter | Si vuelve a incumplir, lo denuncio. | S'il manque encore à sa parole, je porte plainte.
notificar | notifier | Se lo deben notificar por escrito. | Ils doivent vous le notifier par écrit.
recurrir | faire appel, contester | Voy a recurrir la multa. | Je vais contester l'amende.
recurso legal | recours | Presentamos un recurso legal. | Nous avons déposé un recours.
trámite | démarche, formalité | Es un trámite sencillo. | C'est une démarche simple.`,
      l: lect("Lettre de la mairie", "Estimado Sr. Ramos: por la presente se le notifica que, en virtud del artículo 14 de la ordenanza municipal, ha sido usted sancionado por estacionar una cabra en zona azul. Dispone de un plazo de quince días hábiles para abonar la multa o, en su defecto, presentar cuantas alegaciones estime oportunas. Sírvase aportar el documento de identidad del animal o cualquier otro que acredite que no es de su propiedad. Transcurrido dicho plazo sin respuesta, se entenderá que la cabra acepta los hechos. Atentamente, el Ayuntamiento.", "Cher M. Ramos, par la présente nous vous notifions que, en vertu de l'article 14 de l'arrêté municipal, vous avez été sanctionné pour avoir stationné une chèvre en zone bleue. Vous disposez d'un délai de quinze jours ouvrables pour régler l'amende ou, à défaut, présenter toutes les observations que vous jugerez utiles. Veuillez fournir la pièce d'identité de l'animal ou tout autre document attestant qu'il ne vous appartient pas. Passé ledit délai sans réponse, on considérera que la chèvre reconnaît les faits. Cordialement, la mairie.", `Pourquoi Diego est-il sanctionné ? | Pour une chèvre garée en zone payante | Pour une voiture mal garée | Pour du bruit
De quel délai dispose-t-il ? | Quinze jours ouvrables | Quatorze jours | Un mois
Que se passe-t-il s'il ne répond pas ? | La chèvre est réputée reconnaître les faits | Il est acquitté | L'amende double`),
    }),
    lecon("justicia-2", "Le procès", "con la venia", {
      n: [
        note("Au tribunal : <b>con la venia, señoría</b> (avec votre permission, votre honneur), <b>¡protesto!</b> (objection !), <b>se admite / se deniega</b> (retenue / rejetée), <b>visto para sentencia</b> (l'affaire est en délibéré).", "Protesto, señoría: es una suposición.", "Objection, votre honneur : c'est une supposition.",
          q("L'avocat prend la parole :", "Con la venia, señoría. | Con permiso, tío. | Oiga, juez."),
          q("« Visto para sentencia » :", "les débats sont clos | l'accusé est coupable | le juge a vu la preuve")),
        note("<b>Imputar</b> algo a alguien, <b>acusar de</b>, <b>condenar a</b>, <b>absolver de</b>, <b>declararse culpable</b>. Et l'agent bien caché : <b>le fue robado el bolso</b> (on lui a volé son sac), tour très écrit.", "Le condenaron a pagar una multa.", "On l'a condamné à payer une amende.",
          t("Lo acusan ___ robo.", "On l'accuse de vol.", "de"),
          t("Fue condenado ___ dos años.", "Il a été condamné à deux ans.", "a")),
      ],
      mots: `juicio | procès, jugement | El juicio dura tres días. | Le procès dure trois jours.
togado | en robe (magistrat) | Entró un hombre togado. | Un homme en robe est entré.
fiscal | procureur | El fiscal pide seis años. | Le procureur demande six ans.
acusado | accusé | El acusado no contestó. | L'accusé n'a pas répondu.
sentencia | jugement, sentence | La sentencia es definitiva. | Le jugement est définitif.
condenar | condamner | Lo pueden condenar a un año. | On peut le condamner à un an.
delito | délit | No es un delito grave. | Ce n'est pas un délit grave.
señoría | votre honneur | Sí, señoría. | Oui, votre honneur.
con la venia | avec votre permission | Con la venia, empiezo. | Avec votre permission, je commence.
jurado | jury | El jurado no se decide. | Le jury ne se décide pas.
bufete | cabinet d'avocats | Trabaja en un bufete. | Il travaille dans un cabinet d'avocats.
indulto | grâce (peine) | Le concedieron el indulto. | On lui a accordé la grâce.
alegato | plaidoirie | Fue un alegato brillante. | Ce fut une brillante plaidoirie.
atenuante | circonstance atténuante | Tiene un atenuante. | Il a une circonstance atténuante.
perjurio | parjure | Eso sería perjurio. | Ce serait un parjure.
jurar | jurer | ¿Puede jurar decir la verdad? | Pouvez-vous jurer de dire la vérité ?`,
      d: dial("L'État contre la mouette", 1.46, "A=elena,B=carmen,C=hugo", `A | ¿Cómo se declara la gaviota? | Que plaide la mouette ?
B | Con la venia, señoría: inocente. Mi clienta solo pasaba por allí. | Avec votre permission, votre honneur : innocente. Ma cliente ne faisait que passer.
C | ¡Protesto! Tenía una sardina en el pico. | Objection ! Elle avait une sardine dans le bec.
B | Un regalo, señoría. | Un cadeau, votre honneur.
A | ¿De quién? | De qui ?
B | De la sardina no podemos afirmarlo, pues no ha declarado. | De la sardine, nous ne pouvons l'affirmer, car elle n'a pas témoigné.
A | Se levanta la sesión. Y que alguien cierre esa ventana: la acusada acaba de huir. | L'audience est levée. Et que quelqu'un ferme cette fenêtre : l'accusée vient de s'enfuir.`, `Quel est le rôle de Hugo ? | Procureur | Juge | Témoin
Pourquoi la sardine n'a-t-elle pas témoigné ? | On devine qu'elle a été mangée | Elle était absente du port | Elle a refusé
Comment finit l'audience ? | L'accusée s'envole | Elle est condamnée | Elle avoue`),
    }),
    lecon("justicia-3", "Clauses et petites lignes", "salvo pacto en contrario", {
      n: [
        note("Exceptions et restrictions : <b>salvo</b> / <b>salvo que</b> + subj. (sauf), <b>siempre y cuando</b> + subj. (à condition que), <b>so pena de</b> (sous peine de), <b>sin perjuicio de</b> (sans préjudice de), <b>a menos que</b>.", "Puede anularse siempre y cuando se avise.", "On peut annuler à condition de prévenir.",
          t("Siempre y cuando ___ a tiempo. (pagar, usted)", "À condition que vous payiez à temps.", "pague"),
          q("« So pena de multa » :", "sous peine d'amende | sans peine ni amende | avec de la peine")),
        note("Répartir : <b>respectivamente</b>, <b>ambas partes</b> (les deux parties), <b>sendos</b>, <b>el arrendador / el arrendatario</b> (bailleur / locataire). Attention aux couples en <b>-dor / -tario</b> : celui qui donne, celui qui reçoit.", "Ambas partes firman el contrato.", "Les deux parties signent le contrat.",
          q("Le locataire :", "el arrendatario | el arrendador | el arrendante mayor"),
          q("« Ambas partes » :", "les deux parties | quelques parties | la partie du bas")),
      ],
      mots: `salvo | sauf | Abre todos los días salvo el lunes. | C'est ouvert tous les jours sauf le lundi.
siempre y cuando | à condition que | Iré, siempre y cuando no llueva. | J'irai, à condition qu'il ne pleuve pas.
so pena de | sous peine de | Está prohibido so pena de multa. | C'est interdit sous peine d'amende.
ambos | tous les deux | Ambos firmaron ayer. | Tous les deux ont signé hier.
arrendador | bailleur | El arrendador vive en Suiza. | Le bailleur vit en Suisse.
arrendatario | locataire (juridique) | El arrendatario paga la luz. | Le locataire paie l'électricité.
rescindir | résilier | Quiere rescindir el contrato. | Il veut résilier le contrat.
estipular | stipuler | Lo suele estipular el contrato. | Le contrat le stipule généralement.
letra pequeña | petites lignes | Lee siempre la letra pequeña. | Lis toujours les petites lignes.
vigente | en vigueur | La norma sigue vigente. | La règle est toujours en vigueur.
acatar | respecter, se soumettre à | Hay que acatar la decisión. | Il faut se soumettre à la décision.
indemnización | indemnité | Cobró una indemnización. | Il a touché une indemnité.
subsanar | corriger, réparer | Hay que subsanar el error. | Il faut corriger l'erreur.
vigor | vigueur | La ley entra en vigor hoy. | La loi entre en vigueur aujourd'hui.
mutuo acuerdo | commun accord | Se separaron de mutuo acuerdo. | Ils se sont séparés d'un commun accord.
abonar | régler (payer) | Debe abonar la cuota. | Vous devez régler la cotisation.`,
      l: lect("Contrat de colocation", "Reunidos en Ciudad Cervantes, los abajo firmantes acuerdan: Primero. El arrendatario Pablo podrá tocar la guitarra de seis a ocho, siempre y cuando afine antes. Segundo. Queda prohibido invitar a más de quince personas, animales incluidos, so pena de fregar todos los platos durante un mes. Tercero. El jamón es propiedad de Lucía, salvo pacto en contrario, que no existe ni existirá. Cuarto. Cualquiera de las partes podrá rescindir el presente contrato con treinta días de antelación, excepto Diego, que necesitará sesenta para encontrar la salida. Y para que así conste, firman todos, menos la gaviota, que se ha llevado el bolígrafo.", "Réunis à Ciudad Cervantes, les soussignés conviennent : Premièrement. Le locataire Pablo pourra jouer de la guitare de six à huit heures, à condition de l'accorder avant. Deuxièmement. Il est interdit d'inviter plus de quinze personnes, animaux compris, sous peine de faire toute la vaisselle pendant un mois. Troisièmement. Le jambon est la propriété de Lucía, sauf accord contraire, lequel n'existe pas et n'existera pas. Quatrièmement. Chacune des parties pourra résilier le présent contrat avec un préavis de trente jours, sauf Diego, qui en aura besoin de soixante pour trouver la sortie. En foi de quoi, tous signent, sauf la mouette, qui a emporté le stylo.", `À quelle condition Pablo peut-il jouer ? | Accorder sa guitare | Jouer la nuit | Demander à Lucía
Quelle est la sanction de l'article deux ? | La vaisselle pendant un mois | Une amende | Le départ
Quel préavis pour Diego ? | Soixante jours | Trente jours | Quinze jours`),
    }),
    lecon("justicia-4", "Réclamer avec fermeté", "me veo en la obligación de…", {
      r: redac("Une réclamation officielle", 75, "L'administration t'a envoyé une amende par erreur. Conteste-la par écrit, dans le registre officiel.", [
      ["Ouvre dans les formes", "\\b(muy senores? mios?|a quien corresponda|me dirijo a|por la presente)\\b", "Por la presente, me dirijo a ustedes."],
      ["Expose les faits, avec une date", "\\b(con fecha|el dia|el pasado)\\b", "Con fecha 3 de marzo recibí una notificación."],
      ["Donne un argument avec un lien soutenu", "\\b(dado que|puesto que|habida cuenta de|en virtud de|toda vez que)\\b", "Dado que el vehículo no es de mi propiedad…"],
      ["Formule ta demande", "\\b(solicito|ruego|exijo|insto)\\b", "Solicito la anulación de la multa."],
      ["Annonce une suite, et salue", "\\b(de lo contrario|en caso contrario|me reservo)\\b.*\\b(atentamente|cordialmente)\\b", "De lo contrario, presentaré un recurso. Atentamente."]],
      "Muy señores míos: Por la presente, me dirijo a ustedes en relación con la notificación que recibí con fecha 3 de marzo, en la que se me impone una multa por estacionamiento indebido. Dado que el vehículo mencionado no es de mi propiedad, y que aquel día me encontraba fuera del país, como acreditan los documentos adjuntos, considero que se trata de un error. Solicito, por tanto, la anulación inmediata de la sanción. En caso contrario, me reservo el derecho de interponer el recurso correspondiente. Atentamente.",
      "Messieurs, par la présente, je m'adresse à vous au sujet de la notification que j'ai reçue en date du 3 mars, m'infligeant une amende pour stationnement irrégulier. Étant donné que le véhicule mentionné ne m'appartient pas, et que je me trouvais ce jour-là hors du pays, comme l'attestent les documents joints, je considère qu'il s'agit d'une erreur. Je sollicite donc l'annulation immédiate de la sanction. Dans le cas contraire, je me réserve le droit de former le recours correspondant. Cordialement."),
      n: [
        note("La réclamation glaciale et polie : <b>me veo en la obligación de</b> (je me vois dans l'obligation de), <b>lamento comunicarle</b>, <b>le insto a que</b> + subjonctif (je vous mets en demeure de), <b>de lo contrario</b> (faute de quoi), <b>me reservo el derecho de</b>.", "Le insto a que cumpla lo pactado.", "Je vous mets en demeure de respecter l'accord.",
          t("Le insto a que lo ___. (devolver)", "Je vous mets en demeure de le rendre.", "devuelva"),
          q("« De lo contrario » :", "faute de quoi | au contraire | je suis contre")),
        note("Atténuer ou durcir : <b>agradecería que</b> + subjonctif <b>imparfait</b> (doux), <b>espero que</b> + présent (neutre), <b>exijo que</b> + présent (dur). Choisis ta marche d'escalier, et monte lentement.", "Exijo que se me devuelva el dinero.", "J'exige qu'on me rende l'argent.",
          q("Le plus dur :", "Exijo que me respondan. | Agradecería que me respondieran. | Espero que me respondan."),
          q("Agradecería que me ___.", "respondiera | responde | respondió")),
      ],
      mots: `me veo en la obligación | je me vois dans l'obligation | Me veo en la obligación de rechazarlo. | Je me vois dans l'obligation de le refuser.
instar a | enjoindre, exhorter à | Volvieron a instar a la calma. | Ils ont encore appelé au calme.
de lo contrario | faute de quoi | Pague hoy; de lo contrario, habrá multa. | Payez aujourd'hui ; faute de quoi, il y aura une amende.
reclamante | plaignant (réclamation) | El reclamante tenía razón. | Le plaignant avait raison.
resarcir | dédommager | Prometieron resarcir al cliente. | Ils ont promis de dédommager le client.
hoja de reclamaciones | registre des réclamations | Tráigame la hoja de reclamaciones. | Apportez-moi le registre des réclamations.
trato | traitement, relation | El trato fue pésimo. | Le traitement a été lamentable.
pésimo | lamentable, exécrable | El servicio es pésimo. | Le service est exécrable.
negligencia | négligence | Fue una negligencia. | Ce fut une négligence.
perjuicio | préjudice | Me causó un grave perjuicio. | Ça m'a causé un grave préjudice.
hacerse cargo | prendre en charge | Deben hacerse cargo de los gastos. | Ils doivent prendre en charge les frais.
inadmisible | inadmissible | Me parece inadmisible. | Ça me semble inadmissible.
a la mayor brevedad | dans les plus brefs délais | Conteste a la mayor brevedad. | Répondez dans les plus brefs délais.
asimismo | de même, en outre | Asimismo, solicito una disculpa. | En outre, je sollicite des excuses.
interponer | déposer (plainte, recours) | Voy a interponer una queja. | Je vais déposer une plainte.
quedar a la espera | rester dans l'attente | Vamos a quedar a la espera de noticias. | Nous restons dans l'attente de nouvelles.`,
      d: dial("Carmen écrit pour Javier", 1.46, "A=javier,B=carmen", `A | Pon: «Son ustedes unos ladrones». | Mets : « Vous êtes des voleurs. »
B | «Lamento comunicarles mi profundo malestar». | « J'ai le regret de vous faire part de mon profond mécontentement. »
A | «¡Devuélvanme el dinero ya!» | « Rendez-moi mon argent tout de suite ! »
B | «Les insto a que procedan al reembolso a la mayor brevedad». | « Je vous mets en demeure de procéder au remboursement dans les plus brefs délais. »
A | «¡O voy yo para allá!» | « Ou je débarque ! »
B | «De lo contrario, me reservo el derecho de emprender acciones legales». | « Faute de quoi, je me réserve le droit d'engager des poursuites. »
A | Carmen, das más miedo que yo. | Carmen, tu fais plus peur que moi.
B | Cinco años de Derecho, vecino. | Cinq ans de droit, voisin.`, `Que fait Carmen ? | Elle traduit la colère en langue officielle | Elle refuse d'aider | Elle adoucit au point de renoncer
Que demande Javier ? | Un remboursement | Des excuses | Un nouveau contrat`),
    }),
    lecon("justicia-5", "Vérité et doute", "presunto culpable", {
      n: [
        note("La justice <b>ne juge pas avant le procès</b> : <b>el presunto autor</b>, <b>el supuesto delito</b>, <b>habría actuado solo</b>. Dans la presse espagnole soignée, on préfère <b>presunto</b> ou <b>al parecer</b> au conditionnel, plus français.", "El presunto ladrón declaró ayer.", "Le voleur présumé a témoigné hier.",
          q("Avant le jugement, on écrit :", "el presunto estafador | el estafador | el condenado"),
          t("Fue detenido el ___ autor del robo.", "L'auteur présumé du vol a été arrêté.", "presunto")),
        note("Le subjonctif du doute au passé : <b>no consta que hubiera estado allí</b> = rien n'établit qu'il ait été là. De même : <b>no se ha demostrado que</b>, <b>nada indica que</b>, <b>de ser cierto</b> (si c'est vrai).", "No consta que lo supiera.", "Rien n'établit qu'il le savait.",
          t("No consta que ___ firmado. (haber, él, passé)", "Rien n'établit qu'il ait signé.", "hubiera", "hubiese"),
          q("« De ser cierto » :", "si c'est vrai | c'est certain | d'être sûr")),
      ],
      mots: `presunto | présumé | El presunto culpable guardó silencio. | Le coupable présumé a gardé le silence.
móvil del crimen | mobile du crime | Se ignora el móvil del crimen. | On ignore le mobile du crime.
indicio | indice | No hay ni un solo indicio. | Il n'y a pas un seul indice.
falso testimonio | faux témoignage | Lo acusan de falso testimonio. | On l'accuse de faux témoignage.
careo | confrontation (justice) | El juez ordenó un careo. | Le juge a ordonné une confrontation.
sobreseer | classer sans suite | Decidieron sobreseer el caso. | Ils ont décidé de classer l'affaire.
reincidente | récidiviste | El acusado es reincidente. | L'accusé est récidiviste.
prescribir | être prescrit | El delito está a punto de prescribir. | Le délit est sur le point d'être prescrit.
fallo del tribunal | jugement du tribunal | Esperan el fallo del tribunal. | Ils attendent le jugement du tribunal.
inapelable | sans appel | La decisión es inapelable. | La décision est sans appel.
veredicto | verdict | El veredicto fue unánime. | Le verdict fut unanime.
unánime | unanime | Hubo un acuerdo unánime. | Il y a eu un accord unanime.
exculpar | disculper | La carta lo va a exculpar. | La lettre va le disculper.
inculpar | inculper, incriminer | Intentó inculpar a su socio. | Il a tenté d'incriminer son associé.
dictamen pericial | rapport d'expert | El dictamen pericial es claro. | Le rapport d'expert est clair.
a puerta cerrada | à huis clos | El juicio será a puerta cerrada. | Le procès aura lieu à huis clos.`,
      l: lect("L'affaire du jambon", "Al presunto ladrón lo encontraron dormido junto al hueso. No constaba que hubiera forzado la puerta, ni había más indicio que su sonrisa. El fiscal habló de premeditación; la defensa, de hambre. Un dictamen pericial de once páginas concluyó que el jamón era, en efecto, excelente. Llamado a declarar, el tendero dudó: «De ser él, señoría, lo felicito por el gusto». El juez pidió ver la prueba, pero la prueba, por razones evidentes, ya no existía. El caso quedó sobreseído. A la salida, el acusado, un perro mediano de nombre Trueno, movió la cola con una dignidad inapelable.", "Le voleur présumé fut trouvé endormi à côté de l'os. Rien n'établissait qu'il ait forcé la porte, et il n'y avait d'autre indice que son sourire. Le procureur parla de préméditation ; la défense, de faim. Un rapport d'expert de onze pages conclut que le jambon était, en effet, excellent. Appelé à témoigner, le commerçant hésita : « Si c'est lui, monsieur le juge, je le félicite pour son goût. » Le juge demanda à voir la preuve, mais la preuve, pour des raisons évidentes, n'existait plus. L'affaire fut classée. À la sortie, l'accusé, un chien de taille moyenne nommé Trueno, remua la queue avec une dignité sans appel.", `Qui est l'accusé ? | Un chien | Le commerçant | Un voisin
Pourquoi n'y a-t-il plus de preuve ? | Elle a été mangée | On l'a volée | Le juge l'a perdue
Comment finit l'affaire ? | Elle est classée | Il est condamné | Il y a un nouveau procès`),
    }),
  ],
  mission: { titre: "Mission : défendre Diego", lieu: "Sala 3 del Palacio de Justicia", role: "avocate, elle te laisse plaider", lignes: [
    dit("El caso: una cabra en zona azul. La jueza te mira. Empieza.", "L'affaire : une chèvre en zone bleue. La juge te regarde. Commence."),
    choix(["Con la venia, señoría.", "Bien. Ya te respeta.", "Bien. Elle te respecte déjà."], ["!¡Hola, juez! ¿Qué tal?", "…", "Au tribunal : con la venia, señoría."]),
    dit("El fiscal: «El acusado infringió la ordenanza».", "Le procureur : « L'accusé a enfreint l'arrêté »."),
    choix(["Protesto: la ordenanza no menciona a las cabras.", "«Se admite», dice la jueza.", "« Retenue », dit la juge."], ["!Protesto: la ordenanza no infligió las cabras.", "«Se deniega».", "Infringir = enfreindre. Ici : la ordenanza no menciona…"], ["La norma no estaba vigente ese día.", "¡Has leído la letra pequeña!", "Tu as lu les petites lignes !"]),
    dit("La jueza pregunta por qué aparcó allí a la cabra.", "La juge demande pourquoi il a garé la chèvre là."),
    libre("Trouve une circonstance atténuante", "(porque|ya que|puesto que|debido|estaba|tenia|queria|necesit)", "Porque la cabra estaba enferma y el veterinario está enfrente.", "¡Un atenuante precioso!", "Une magnifique circonstance atténuante !"),
    dit("Propón un acuerdo.", "Propose un accord."),
    choix(["Pagará la mitad, siempre y cuando se retire la denuncia.", "El fiscal sonríe. Buena señal.", "Le procureur sourit. Bon signe."], ["!Pagará la mitad, siempre y cuando se retira la denuncia.", "Casi…", "Siempre y cuando + subjonctif : se retire."]),
    dit("El Ayuntamiento no contesta desde hace un mes. ¿Cómo lo formulas?", "La mairie ne répond pas depuis un mois. Comment le formules-tu ?"),
    choix(["Les insto a que respondan a la mayor brevedad.", "Contundente y elegante.", "Percutant et élégant."], ["!Les insto a que responden rápido, ¿vale?", "Dos registros a la vez.", "Instar a que + subjonctif, et pas de « ¿vale? » dans une lettre."]),
    dit("Alegato final. Una frase para la historia.", "Plaidoirie finale. Une phrase pour l'histoire."),
    libre("Conclus ta plaidoirie", "\\S+ \\S+ \\S+ \\S+", "Señoría, absolver a esta cabra es absolvernos a todos.", "Visto para sentencia… ¡Absueltos! Los dos.", "En délibéré… Acquittés ! Tous les deux."),
  ] },
});

// ───────────────────────────── 3. LE THÉÂTRE ─────────────────────────────
window.QUARTIERS_C2.push({
  id: "teatro", nom: "El Corral de Comedias", situation: "Classiques, vieux mots, grandes scènes", niveau: "C2", guide: "lucia", dessin: "teatro", couleur: "#c2264e",
  bonjour: ["¡Silencio en el patio! Empieza la función.", "Je joue le soir, dans un théâtre à ciel ouvert comme au XVIIe siècle. Lope, Calderón, Cervantes : tu vas les lire dans le texte, promis."],
  lecons: [
    lecon("teatro-1", "Vuestra merced", "¿dó vais, señor?", {
      n: [
        note("<b>Usted</b> vient de <b>vuestra merced</b> (votre grâce) : voilà pourquoi il se conjugue à la 3e personne ! Dans les textes anciens, <b>vos</b> est un « vous » de respect avec les formes de vosotros : <b>vos sois mi señor</b>.", "Vuestra merced tiene razón.", "Votre grâce a raison.",
          q("« Usted » vient de :", "vuestra merced | vuestro estado | una persona usual"),
          q("Dans une pièce de 1610, « vos » est :", "un vous de respect | l'argentin | une insulte")),
        note("Le pronom se collait derrière : <b>díjole</b> (= le dijo), <b>fuese</b> (= se fue), <b>levantose</b> (= se levantó). Tu le trouveras chez Cervantes et dans <b>érase una vez</b> (il était une fois).", "Érase una vez un hidalgo.", "Il était une fois un gentilhomme.",
          q("« Díjole » en espagnol moderne :", "le dijo | se dijo a él mismo | dígale"),
          t("___ una vez una princesa.", "Il était une fois une princesse.", "érase")),
      ],
      mots: `vuestra merced | votre grâce | ¿Qué desea vuestra merced? | Que désire votre grâce ?
hidalgo | gentilhomme | Era un hidalgo pobre. | C'était un gentilhomme pauvre.
caballero andante | chevalier errant | Soñaba con ser caballero andante. | Il rêvait d'être chevalier errant.
escudero | écuyer | Su escudero lo sigue. | Son écuyer le suit.
érase una vez | il était une fois | Érase una vez un rey. | Il était une fois un roi.
doncella | demoiselle | La doncella huyó del castillo. | La demoiselle s'est enfuie du château.
espada | épée | Sacó la espada. | Il a tiré l'épée.
lanza | lance | Rompió la lanza. | Il a brisé la lance.
molino | moulin | No es un gigante, es un molino. | Ce n'est pas un géant, c'est un moulin.
gigante | géant | Vio un gigante en el campo. | Il a vu un géant dans la plaine.
hazaña | exploit | Contaba cada hazaña. | Il racontait chaque exploit.
honra | honneur | Lucha por su honra. | Il se bat pour son honneur.
cordura | raison, bon sens | Recuperó la cordura. | Il a retrouvé la raison.
locura | folie | Fue una bella locura. | Ce fut une belle folie.
necio | sot | No escuches a ese necio. | N'écoute pas ce sot.
aposento | chambre (ancien) | Se encerró en su aposento. | Il s'est enfermé dans sa chambre.`,
      l: lect("Don Diego et le parking", "Érase una vez, en un lugar cuyo nombre el navegador no quiso recordar, un hidalgo llamado don Diego, de mapa en ristre y coche flaco. Llevaba tres horas buscando aparcamiento cuando divisó en la lejanía treinta gigantes de brazos largos. «¡Teneos, cobardes!», gritó. «Mire vuestra merced que no son gigantes, sino barreras de aparcamiento», díjole Pablo, su fiel escudero, sin levantar la vista del móvil. Mas ya don Diego se había lanzado. La barrera, que nada sabía de honra, bajó. «Bien se ve», suspiró el hidalgo desde el suelo, «que algún mago envidioso ha cambiado los gigantes en barreras para robarme la gloria… y el seguro».", "Il était une fois, dans un lieu dont le GPS n'a pas voulu se rappeler le nom, un gentilhomme appelé don Diego, à la carte au poing et à la voiture maigre. Il cherchait une place depuis trois heures quand il aperçut au loin trente géants aux longs bras. « Arrêtez, lâches ! », cria-t-il. « Que votre grâce regarde bien : ce ne sont pas des géants, mais des barrières de parking », lui dit Pablo, son fidèle écuyer, sans lever les yeux de son portable. Mais don Diego s'était déjà élancé. La barrière, qui ne savait rien de l'honneur, s'abaissa. « On voit bien, soupira le gentilhomme depuis le sol, qu'un magicien envieux a changé les géants en barrières pour me voler la gloire… et l'assurance. »", `De quel livre ce texte est-il la parodie ? | Don Quichotte | Le Cid | La vie est un songe
Que sont en réalité les géants ? | Des barrières de parking | Des moulins | Des arbres
À qui Diego attribue-t-il son échec ? | À un magicien envieux | À Pablo | Au GPS`),
    }),
    lecon("teatro-2", "Vers et figures", "la vida es sueño", {
      r: redac("À la manière de…", 65, "Écris un petit portrait poétique d'un objet banal, avec au moins trois figures de style.", [
      ["Compare (como, cual, tal)", "\\b(como|cual|igual que|semejante a)\\b", "Duerme como un gato viejo."],
      ["Donne-lui des sentiments humains", "\\b(suena|llora|suspira|recuerda|espera|calla|susurra|se queja|sonrie|teme|guarda)\\b", "La silla suspira cuando me siento."],
      ["Répète un mot pour le rythme", "\\b(\\w{4,})\\b.*\\b\\1\\b", "Espera la mañana, espera la mano."],
      ["Termine par une chute", "\\b(y sin embargo|al fin|nadie|nunca|siempre)\\b", "Y nunca me ha pedido nada."]],
      "En un rincón de la cocina vive mi cafetera, humilde y negra como un cuervo dormido. Espera la mañana, espera la mano, espera el agua. Cuando el fuego la despierta, suspira; luego se queja, y al final canta. Ha visto pasar inviernos, visitas, silencios. Guarda en el fondo un mar diminuto y oscuro en el que se han ahogado todas mis penas. No es hermosa, no es moderna, no es mía siquiera: era de mi abuela. Y sin embargo, cada día, es ella quien me perdona la noche.",
      "Dans un coin de la cuisine vit ma cafetière, humble et noire comme un corbeau endormi. Elle attend le matin, elle attend la main, elle attend l'eau. Quand le feu la réveille, elle soupire ; puis elle se plaint, et à la fin elle chante. Elle a vu passer des hivers, des visites, des silences. Elle garde au fond une mer minuscule et sombre où se sont noyés tous mes chagrins. Elle n'est ni belle, ni moderne, ni même à moi : elle était à ma grand-mère. Et pourtant, chaque jour, c'est elle qui me pardonne la nuit."),
      n: [
        note("Compter les syllabes, facile : une voyelle finale et une voyelle initiale fusionnent (<b>la vi-da es-sue-ño</b> : « daes » = 1). C'est la <b>sinalefa</b>, et c'est aussi le secret de l'espagnol parlé vite.", "¿Qué es la vida? Un frenesí.", "Qu'est-ce que la vie ? Une frénésie.",
          q("« La vida es » se dit en :", "3 syllabes : la-vi-daes | 5 syllabes | 2 syllabes"),
          q("La « sinalefa » est :", "la fusion de deux voyelles entre mots | une rime | un personnage")),
        note("Les figures : <b>metáfora</b>, <b>hipérbole</b> (exagération), <b>antítesis</b> (contraires), <b>personificación</b>. Quevedo, pour un grand nez : <b>érase un hombre a una nariz pegado</b> (il était un homme à un nez collé) : hyperbole !", "Es hielo abrasador, es fuego helado.", "C'est une glace brûlante, c'est un feu gelé.",
          q("« Hielo abrasador » (glace brûlante) :", "union de contraires | simple comparaison | rime"),
          q("« Un hombre a una nariz pegado » :", "hyperbole | antithèse | question")),
      ],
      mots: `verso | vers | Aprendió el verso de memoria. | Il a appris le vers par cœur.
estrofa | strophe | La primera estrofa es la mejor. | La première strophe est la meilleure.
rima | rime | La rima es perfecta. | La rime est parfaite.
soneto | sonnet | Un soneto tiene catorce versos. | Un sonnet a quatorze vers.
metáfora | métaphore | Es una metáfora del tiempo. | C'est une métaphore du temps.
hipérbole | hyperbole | «Mil veces» es una hipérbole. | « Mille fois » est une hyperbole.
frenesí | frénésie | La vida es un frenesí. | La vie est une frénésie.
ausencia | absence | Lloraba su ausencia. | Il pleurait son absence.
helado de frío | gelé | Volvió helado de frío. | Il est rentré gelé.
abrasador | brûlant | Hacía un calor abrasador. | Il faisait une chaleur brûlante.
alma | âme | Lo siento en el alma. | Je le regrette du fond de l'âme.
dicha | bonheur (littéraire) | ¡Qué dicha verte! | Quel bonheur de te voir !
desdicha | malheur (littéraire) | Lloraba su desdicha. | Il pleurait son malheur.
musa | muse | La musa llegó tarde. | La muse est arrivée en retard.
recitar | réciter | Sabe recitar a Lorca. | Il sait réciter du Lorca.
inmortal | immortel | Es un poema inmortal. | C'est un poème immortel.`,
      d: dial("Pablo, poète", 1.46, "A=pablo,B=lucia", `A | Escucha mi soneto: «Oh, jamón, dicha mía, sombra fría». | Écoute mon sonnet : « Ô jambon, mon bonheur, ombre froide ».
B | ¿Sombra fría? | Ombre froide ?
A | Es que está en la nevera. Es una metáfora. | C'est qu'il est au frigo. C'est une métaphore.
B | No es una metáfora si es verdad. | Ce n'est pas une métaphore si c'est vrai.
A | «Tu ausencia es un cuchillo sin merienda». | « Ton absence est un couteau sans goûter. »
B | Esa no está nada mal. ¿Cuántos versos llevas? | Celle-là n'est pas mal du tout. Tu en es à combien de vers ?
A | Dos. Me faltan doce y media barra de pan. | Deux. Il me manque douze vers et une demi-baguette.`, `Pourquoi « sombra fría » n'est-il pas une métaphore, selon Lucía ? | Le jambon est vraiment au froid | Le vers est trop court | Ça ne rime pas
Combien de vers manque-t-il au sonnet ? | Douze | Quatorze | Deux`),
    }),
    lecon("teatro-3", "Répliques et passions", "¡vive Dios!", {
      n: [
        note("Le « qui » et le « que » solennels : <b>quienquiera que seas</b> (qui que tu sois), <b>dondequiera que vayas</b> (où que tu ailles), <b>cualquiera que sea</b> (quel que soit) + subjonctif. Au quotidien, <b>seas quien seas</b> fait l'affaire.", "Quienquiera que seas, habla.", "Qui que tu sois, parle.",
          t("Dondequiera que ___, te esperaré. (ir, tú)", "Où que tu ailles, je t'attendrai.", "vayas"),
          q("« Quel que soit le prix » :", "cualquiera que sea el precio | cual sea que precio | qué precio que es")),
        note("L'exclamation et le vœu : <b>¡Así te parta un rayo!</b> (que la foudre te…), <b>¡Quién pudiera!</b> (ah, si je pouvais !), <b>¡Quién fuera joven!</b> (ah, être jeune !). <b>Quién</b> + subjonctif imparfait = un désir pour soi.", "¡Quién pudiera volar!", "Ah, si je pouvais voler !",
          q("« ¡Quién fuera rico! » :", "Ah, si j'étais riche ! | Qui était riche ? | Celui qui sera riche"),
          t("¡Quién ___ volver atrás! (poder)", "Ah, si je pouvais revenir en arrière !", "pudiera")),
      ],
      mots: `quienquiera | quiconque, qui que | Quienquiera que sea, que entre. | Qui que ce soit, qu'il entre.
dondequiera | où que, n'importe où | Lo encontraré dondequiera que esté. | Je le trouverai où qu'il soit.
celos | jalousie | Los celos lo ciegan. | La jalousie l'aveugle.
ira | colère | Habló con ira. | Il a parlé avec colère.
desprecio | mépris | La miró con desprecio. | Il l'a regardée avec mépris.
despreciar | mépriser | No hay que despreciar a nadie. | Il ne faut mépriser personne.
suplicar | supplier | Se lo tuve que suplicar. | J'ai dû l'en supplier.
juramento | serment | Rompió su juramento. | Il a rompu son serment.
maldición | malédiction | Pesa una maldición sobre la casa. | Une malédiction pèse sur la maison.
veneno | poison | El veneno estaba en el vino. | Le poison était dans le vin.
tragedia | tragédie | Acabó en tragedia. | Ça a fini en tragédie.
comedia | comédie | Es una comedia de enredo. | C'est une comédie d'intrigue.
telón | rideau (théâtre) | Cae el telón. | Le rideau tombe.
acto | acte | Muere en el tercer acto. | Il meurt au troisième acte.
apuntador | souffleur | El apuntador se durmió. | Le souffleur s'est endormi.
ensayar | répéter (théâtre) | Hay que ensayar más. | Il faut répéter davantage.`,
      d: dial("Répétition générale", 1.48, "A=lucia,B=diego,C=elena", `A | «Quienquiera que seáis, mostrad el rostro». | « Qui que vous soyez, montrez votre visage. »
B | «Soy… soy…» ¿Quién soy? | « Je suis… je suis… » Je suis qui ?
C | El duque. | Le duc.
B | «¡Soy el duque! Y vengo a morir de celos». | « Je suis le duc ! Et je viens mourir de jalousie. »
A | «Bebed, pues, este vino». | « Buvez donc ce vin. »
B | ¿No era el envenenado? | Ce n'était pas l'empoisonné ?
C | Diego, el público no debe saberlo hasta el tercer acto. | Diego, le public ne doit pas le savoir avant le troisième acte.
B | Entonces no tengo sed, señora. | Alors je n'ai pas soif, madame.
A | ¡Telón! | Rideau !`, `Que dévoile Diego par erreur ? | Que le vin est empoisonné | Qu'il est le duc | La fin de l'amour
Qui souffle à Diego ? | Elena | Lucía | Le public`),
    }),
    lecon("teatro-4", "Citer, détourner", "con la iglesia hemos topado", {
      n: [
        note("Citations que tout le monde connaît : <b>ser o no ser</b>, <b>la vida es sueño</b> (Calderón), <b>poderoso caballero es don Dinero</b> (Quevedo), <b>con la iglesia hemos topado</b> (tiré du Quichotte : on se heurte à plus fort que soi). Les journaux les détournent sans cesse.", "Poderoso caballero es don Dinero.", "Puissant seigneur est messire l'Argent.",
          q("On se heurte à une autorité trop forte :", "Con la iglesia hemos topado. | La vida es sueño. | Ser o no ser."),
          q("Quevedo se moque du pouvoir de :", "l'argent | l'amour | l'église")),
        note("Des noms devenus mots : <b>un donjuán</b> (séducteur), <b>una celestina</b> (entremetteuse), <b>un lazarillo</b> (guide d'aveugle), <b>quijotesco</b> (idéaliste, chimérique). Ta grand-mère qui veut te marier ? Une celestina !", "Mi tía es una celestina.", "Ma tante joue les entremetteuses.",
          q("Un projet noble mais impossible est :", "quijotesco | celestino | donjuán"),
          q("Celle qui arrange les couples :", "una celestina | una lazarilla | una dulcinea")),
      ],
      mots: `cita textual | citation | Es una cita textual. | C'est une citation mot pour mot.
citar | citer | Le gusta citar a los clásicos. | Il aime citer les classiques.
donjuán | don Juan, séducteur | Va de donjuán. | Il joue les séducteurs.
celestina | entremetteuse | Hizo de celestina. | Elle a joué les entremetteuses.
quijotesco | idéaliste, chimérique | Es un proyecto quijotesco. | C'est un projet chimérique.
pícaro | fripon, malicieux | Me lanzó un guiño pícaro. | Il m'a lancé un clin d'œil malicieux.
topar con | se heurter à, tomber sur | Vas a topar con un muro. | Tu vas te heurter à un mur.
siglo de oro | Siècle d'or | Es un autor del Siglo de Oro. | C'est un auteur du Siècle d'or.
parodia | parodie | Parece una parodia. | On dirait une parodie.
guiño | clin d'œil | Es un guiño a Cervantes. | C'est un clin d'œil à Cervantès.
homenaje | hommage | Fue un bonito homenaje. | Ce fut un bel hommage.
legado | héritage, legs | Dejó un legado inmenso. | Il a laissé un héritage immense.
célebre | célèbre | Es una frase célebre. | C'est une phrase célèbre.
dramaturgo | dramaturge | Lope fue un gran dramaturgo. | Lope fut un grand dramaturge.
desengaño | désillusion | Sufrió un gran desengaño. | Il a subi une grande désillusion.
trasfondo | arrière-plan, fond | Tiene un trasfondo político. | Il y a un arrière-plan politique.`,
      l: lect("Pourquoi lire le Quichotte ?", "Se cita mucho y se lee poco. El Quijote empezó como una parodia: un hidalgo que pierde el juicio de tanto leer novelas. Podría haberse quedado en un chiste largo, pero algo ocurrió por el camino. El loco resulta ser el único que toma en serio la justicia, y su escudero, que solo quería una isla, acaba suplicándole que no deje de soñar. Ahí está el truco: Cervantes nos hace reír del personaje durante mil páginas para que, al final, nos avergüence un poco nuestra cordura. No es un monumento. Es un espejo con bigote.", "On le cite beaucoup et on le lit peu. Le Quichotte a commencé comme une parodie : un gentilhomme qui perd la raison à force de lire des romans. Il aurait pu en rester à une longue blague, mais quelque chose s'est produit en chemin. Le fou se révèle être le seul à prendre la justice au sérieux, et son écuyer, qui ne voulait qu'une île, finit par le supplier de ne pas cesser de rêver. Voilà l'astuce : Cervantès nous fait rire du personnage pendant mille pages pour qu'à la fin, nous ayons un peu honte de notre bon sens. Ce n'est pas un monument. C'est un miroir à moustache.", `Pourquoi le héros perd-il la raison ? | À force de lire des romans | Par amour | À la guerre
Que demande l'écuyer à la fin ? | Que son maître continue de rêver | Une île | De l'argent
Que veut dire « un espejo con bigote » ? | Le livre nous montre à nous-mêmes, avec humour | Le livre est vieux | Le héros se regarde souvent`),
    }),
    lecon("teatro-5", "Romantisme et mélancolie", "volverán las oscuras golondrinas", {
      n: [
        note("L'<b>hyperbate</b> déplace les mots pour la musique : « Volverán las oscuras golondrinas » (Bécquer, XIXe siècle) au lieu de « las golondrinas oscuras volverán ». Le verbe d'abord, l'adjectif avant le nom : tout prend de la hauteur.", "Cayó sobre el valle la noche callada.", "Tomba sur la vallée la nuit silencieuse.",
          q("Remets en prose : « Llora en la sombra un violín » :", "Un violín llora en la sombra. | La sombra llora un violín. | Un violín en sombra de llorar."),
          t("Volverán las oscuras ___.", "Les sombres hirondelles reviendront.", "golondrinas")),
        note("L'<b>apostrophe</b> parle à ce qui ne peut pas répondre : <b>¡Oh, luna!, ¿por qué callas?</b> La <b>personnification</b> prête une âme aux choses : <b>el viento susurraba mi nombre</b>.", "¡Oh, noche!, no te vayas.", "Ô nuit, ne t'en va pas.",
          q("« El reloj bostezaba » est une :", "personnification | hyperbole | comparaison"),
          q("« ¡Oh, mar! » est une :", "apostrophe | métaphore | ellipse")),
      ],
      mots: `melancolía | mélancolie | Una dulce melancolía lo invadió. | Une douce mélancolie l'envahit.
romanticismo | romantisme | El romanticismo ama las ruinas. | Le romantisme aime les ruines.
ruinas | ruines | Paseaban entre las ruinas. | Ils se promenaient parmi les ruines.
suspiros | soupirs | Sus suspiros llenaban la sala. | Ses soupirs emplissaient la salle.
sepulcro | sépulcre | Dejó flores en el sepulcro. | Elle laissa des fleurs sur le sépulcre.
espectro | spectre | El espectro cruzó la escena. | Le spectre traversa la scène.
tormento | tourment | Su amor era un tormento. | Son amour était un tourment.
desvarío | délire, égarement | Fue un desvarío de juventud. | Ce fut un égarement de jeunesse.
ardiente | ardent | Le dirigió una mirada ardiente. | Il lui adressa un regard ardent.
gélido | glacial | Soplaba un viento gélido. | Il soufflait un vent glacial.
callado | silencieux | El público seguía callado. | Le public restait silencieux.
lánguido | languissant | Tocó un vals lánguido. | Il joua une valse languissante.
marchitarse | se faner | Las rosas van a marchitarse. | Les roses vont se faner.
fatalidad | fatalité | Lo atribuyó a la fatalidad. | Il l'attribua à la fatalité.
arrebato | accès, élan | Lo rompió en un arrebato de ira. | Il le déchira dans un accès de colère.
quimera | chimère | Persigue una quimera. | Il poursuit une chimère.`,
      l: lect("Lettre d'un amant trop poète", "Amada mía: escribo esta carta a la luz de una vela que, como yo, se consume por ti. Cayó sobre la ciudad la noche callada, y en mi ventana el viento, ese viejo chismoso, susurra tu nombre. ¡Oh, luna!, le pregunto, ¿por qué callas? La luna, prudente, no contesta. Sin ti mis días son ruinas, y mis noches, un sepulcro gélido. Volverán las golondrinas, volverán las rosas; pero ¿volverás tú con mi paraguas? Te lo presté el martes, está lloviendo, y mañana tengo dentista. Tuyo hasta la eternidad, o al menos hasta que escampe, Gustavo.", "Ma bien-aimée : j'écris cette lettre à la lumière d'une bougie qui, comme moi, se consume pour toi. Sur la ville est tombée la nuit silencieuse, et à ma fenêtre le vent, ce vieux bavard, murmure ton nom. Ô lune, lui demandé-je, pourquoi te tais-tu ? La lune, prudente, ne répond pas. Sans toi mes jours sont des ruines, et mes nuits un sépulcre glacial. Les hirondelles reviendront, les roses reviendront ; mais toi, reviendras-tu avec mon parapluie ? Je te l'ai prêté mardi, il pleut, et demain j'ai dentiste. À toi pour l'éternité, ou du moins jusqu'à ce que la pluie cesse, Gustavo.", `Que veut vraiment Gustavo ? | Son parapluie | Un rendez-vous | Des roses
Que fait-il avec la lune ? | Une apostrophe | Une hyperbole | Une citation
D'où vient le comique ? | Du passage du sublime au banal | Du vent bavard | De la bougie`),
    }),
  ],
  mission: { titre: "Mission : remplacer l'acteur", lieu: "Escenario del Corral", role: "te souffle le texte depuis les coulisses", lignes: [
    dit("¡El duque está afónico! Sales tú. Preséntate como en 1610.", "Le duc est aphone ! C'est toi qui entres. Présente-toi comme en 1610."),
    choix(["«A vuestra merced saluda este humilde hidalgo».", "¡El público calla!", "Le public se tait !"], ["!«Buenas, tía, soy el duque».", "Han tirado un tomate.", "Registre du XVIIe : vuestra merced."]),
    dit("La dama te pregunta: «¿Quién sois?»", "La dame te demande : « Qui êtes-vous ? »"),
    libre("Réponds avec panache", "\\S+ \\S+ \\S+", "Soy quien os amó antes de conoceros.", "¡Oooh! Una señora se ha desmayado.", "Oooh ! Une dame s'est évanouie."),
    dit("Te ofrece la copa de vino. ¡Cuidado con el veneno!", "Elle te tend la coupe de vin. Attention au poison !"),
    choix(["«Bebed vos primero, señora».", "Astuto. Eso no estaba en el guion.", "Malin. Ce n'était pas dans le texte."], ["«¡Quién pudiera beber sin temer!»", "¡Aplausos!", "Applaudissements !"], ["!«¿Quién podía beber sin temor ayer?»", "Has roto el verso.", "Vœu : ¡quién + subjonctif imparfait! → ¡quién pudiera…!"]),
    dit("Se ha caído el decorado. Improvisa una cita.", "Le décor est tombé. Improvise une citation."),
    choix(["«La vida es sueño… y este castillo, cartón».", "¡Carcajada general!", "Éclat de rire général !"], ["!«Con la dinero hemos topado».", "Has mezclado a Quevedo y a Cervantes.", "Con la iglesia hemos topado ; poderoso caballero es don Dinero."]),
    dit("Último acto. Jura amor eterno.", "Dernier acte. Jure un amour éternel."),
    choix(["«Dondequiera que vayáis, allí estará mi alma».", "No hay un ojo seco.", "Plus un œil sec."], ["!«Dondequiera que vais, allí estará mi alma».", "Casi inmortal.", "Dondequiera que + subjonctif : vayáis."]),
    dit("Cae el telón. El público pide unas palabras.", "Le rideau tombe. Le public réclame quelques mots."),
    libre("Dis un mot de remerciement", "(gracias|agradec|honor|publico|noche|aplauso|merced)", "Gracias por reíros en los momentos tristes.", "Contratado para toda la temporada.", "Engagé pour toute la saison."),
  ] },
});
})();
