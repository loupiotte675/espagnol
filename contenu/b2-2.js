// Brillantes (B2), 2/2 : l'actualité, l'entretien, le labo. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;

// ───────────────────────────── 4. L'ACTUALITÉ ─────────────────────────────
window.QUARTIERS_B2.push({
  id: "actus", nom: "El Diario de Brillantes", situation: "Lire et écrire la presse", niveau: "B2", guide: "mateo", dessin: "actus", couleur: "#3f6fd0",
  bonjour: ["¡Extra, extra! ¡Última hora!", "Je corrige les articles du journal : un métier de patient. On apprend à lire vite, à repérer le ton et à démêler l'info de l'intox."],
  lecons: [
    lecon("actus-1", "Lire un article", "cabe señalar", {
      r: redac("Une brève", 45, "Écris une petite information pour le journal du quartier : un vrai ton de presse, sans donner ton avis.", [
      ["Dis quoi et quand", "\\b(ayer|este|esta|el pasado|la pasada|hoy)\\b", "Un incendio destruyó ayer un almacén."],
      ["Utilise un passif ou « se »", "\\b(fue|fueron|ha sido|han sido) \\w+(ad|id)[oa]s?\\b|\\bse (ha|han|cree|espera|sabe|desconoce|registro|produjo)\\b", "El fuego fue controlado a las seis."],
      ["Cite une source", "\\b(segun|de acuerdo con|afirmo|declaro|fuentes)\\b", "Según los bomberos, no hay heridos."],
      ["Dis ce qu'on ne sait pas encore", "\\b(se desconoce|todavia|aun|investig\\w*|por el momento)\\b", "Se desconocen las causas."]],
      "Un incendio destruyó ayer por la noche un almacén situado cerca del puerto. El fuego fue controlado hacia las seis de la mañana, después de cinco horas de trabajo. Según los bomberos, no hay heridos, aunque varias familias tuvieron que salir de sus casas. Por el momento se desconocen las causas. La policía ha abierto una investigación.",
      "Un incendie a détruit hier soir un entrepôt situé près du port. Le feu a été maîtrisé vers six heures du matin, après cinq heures de travail. Selon les pompiers, il n'y a pas de blessés, même si plusieurs familles ont dû quitter leur logement. Pour le moment, on en ignore les causes. La police a ouvert une enquête."),
      n: [
        note("La presse aime les noms plutôt que les verbes : subir → <b>la subida</b>, cerrar → <b>el cierre</b>, crecer → <b>el crecimiento</b>, desarrollar → <b>el desarrollo</b>. « Suben los precios » devient <b>la subida de los precios</b>.", "El cierre de la fábrica preocupa a los vecinos.", "La fermeture de l'usine inquiète les habitants.",
          q("Cerrar → « la fermeture » :", "el cierre | la cerradura | la cerrada"),
          q("Crecer → « la croissance » :", "el crecimiento | la crecida mente | el crecido")),
        note("Le titre de presse supprime ce qu'il peut : <b>Detenido un hombre en Brillantes</b> (Un homme arrêté…), <b>A juicio por robar un jamón</b>. Et l'infinitif fait futur ou intention : <b>El museo, a punto de abrir</b> (<b>estar a punto de</b> = être sur le point de).", "El puente está a punto de abrir.", "Le pont est sur le point d'ouvrir.",
          t("Estoy a punto ___ salir.", "Je suis sur le point de sortir.", "de"),
          q("« Hallado un perro en el metro » signifie :", "On a trouvé un chien dans le métro | Un chien cherche le métro | Le métro est à un chien")),
      ],
      mots: `cierre | fermeture | El cierre será en agosto. | La fermeture aura lieu en août.
crecimiento | croissance | El crecimiento es lento. | La croissance est lente.
desarrollo | développement | Es un país en desarrollo. | C'est un pays en développement.
fábrica | usine | La fábrica da trabajo a mil personas. | L'usine donne du travail à mille personnes.
a punto de | sur le point de | Está a punto de llover. | Il est sur le point de pleuvoir.
hallar | trouver (formel) | No consiguen hallar la causa. | Ils n'arrivent pas à trouver la cause.
hallazgo | découverte, trouvaille | Fue un hallazgo increíble. | Ce fut une découverte incroyable.
portada | une, couverture | Salió en la portada. | C'est sorti à la une.
artículo | article | Escribí un artículo corto. | J'ai écrit un article court.
redacción | rédaction | La redacción nunca duerme. | La rédaction ne dort jamais.
editorial | éditorial, maison d'édition | Leo siempre el editorial. | Je lis toujours l'éditorial.
fuente | source, fontaine | ¿Cuál es tu fuente? | Quelle est ta source ?
cifra | chiffre | La cifra es alarmante. | Le chiffre est alarmant.
actualidad | actualité | Sigo la actualidad de cerca. | Je suis l'actualité de près.
suscriptor | abonné | Tenemos un suscriptor nuevo. | Nous avons un nouvel abonné.
señalar | signaler, indiquer | Quiero señalar un error. | Je veux signaler une erreur.`,
      d: dial("Une erreur à la une", 1.3, "A=mateo,B=diego", `A | Diego, estamos a punto de imprimir. ¿Has revisado el titular? | Diego, on est sur le point d'imprimer. Tu as relu le titre ?
B | Claro: «El alcalde inaugura un puente de dos metros». | Bien sûr : « Le maire inaugure un pont de deux mètres ».
A | ¿Dos metros? ¿No serán doscientos? | Deux mètres ? Ce ne serait pas plutôt deux cents ?
B | Me extrañó, pero en la foto el alcalde parece muy grande. | Ça m'a étonné, mais sur la photo le maire a l'air très grand.
A | ¿Y la fuente? | Et la source ?
B | No, la fuente la inaugura mañana. | Non, la fontaine, il l'inaugure demain.`, `Quelle est l'erreur ? | La longueur du pont | Le nom du maire | La date
Quel mot Diego a-t-il mal compris ? | Fuente (source / fontaine) | Puente | Portada`),
    }),
    lecon("actus-2", "Intox et vérification", "se desconoce si…", {
      n: [
        note("Les distances du journaliste : <b>se desconoce si</b> (on ignore si), <b>supuestamente</b> (prétendument), <b>habría</b> + participe (aurait), <b>según fuentes cercanas a</b> (selon des sources proches de). Si tu en vois trois dans un titre, méfie-toi !", "El actor habría comprado una isla.", "L'acteur aurait acheté une île.",
          q("Info non confirmée :", "El ministro habría dimitido. | El ministro dimitió. | El ministro ha dimitido."),
          q("« Se desconoce » veut dire :", "on ignore | on reconnaît | on déconnecte")),
        note("<b>Negar que</b>, <b>dudar que</b>, <b>no parece que</b>, <b>es falso que</b> + <b>subjonctif</b> : tu refuses le fait, donc pas d'indicatif. <b>Afirmar que</b>, <b>asegurar que</b> + indicatif.", "El alcalde niega que sea cierto.", "Le maire nie que ce soit vrai.",
          t("Dudo que lo ___ visto. (él, passé)", "Je doute qu'il l'ait vu.", "haya"),
          q("La actriz asegura que no ___ nada.", "sabe | sepa | supiera")),
      ],
      mots: `bulo | fausse nouvelle, intox | Es un bulo de internet. | C'est une intox d'internet.
desmentir | démentir | El actor quiso desmentir la noticia. | L'acteur a voulu démentir la nouvelle.
afirmar | affirmer | No puedo afirmar eso. | Je ne peux pas affirmer cela.
negar | nier | Es inútil negar la verdad. | C'est inutile de nier la vérité.
asegurar | assurer | Le puedo asegurar que no. | Je peux vous assurer que non.
dudar | douter | Hay que dudar de todo. | Il faut douter de tout.
verdadero | vrai, véritable | ¿Verdadero o falso? Es verdadero. | Vrai ou faux ? C'est vrai.
falso | faux | Es un documento falso. | C'est un faux document.
supuestamente | prétendument | Supuestamente, estaba enfermo. | Il était prétendument malade.
rumorear | faire courir le bruit | Se empieza a rumorear algo. | On commence à faire courir un bruit.
contrastar | vérifier, recouper | Hay que contrastar los datos. | Il faut recouper les données.
dato | donnée, information | Es un dato curioso. | C'est une donnée curieuse.
engañar | tromper | No te dejes engañar. | Ne te laisse pas tromper.
engañoso | trompeur | El titular es engañoso. | Le titre est trompeur.
fiable | fiable | Busca una web fiable. | Cherche un site fiable.
censura | censure | Lucharon contra la censura. | Ils ont lutté contre la censure.`,
      l: lect("Le retour du jambon volant", "Un vídeo en el que se ve un jamón volando sobre la catedral ha dado la vuelta al mundo. Varios medios aseguraron que se trataba de un fenómeno inexplicable. Nuestro equipo ha contrastado los datos: el jamón existe, pero no volaba; colgaba de un dron. Su propietario, el dueño de una tienda de embutidos, niega que quisiera engañar a nadie. «Dudo que alguien pensara de verdad que los jamones vuelan», declaró. Desde entonces, sus ventas se han triplicado. Se desconoce el paradero del jamón, aunque una gaviota ha sido vista en la zona.", "Une vidéo où l'on voit un jambon voler au-dessus de la cathédrale a fait le tour du monde. Plusieurs médias ont assuré qu'il s'agissait d'un phénomène inexplicable. Notre équipe a recoupé les données : le jambon existe, mais il ne volait pas ; il pendait à un drone. Son propriétaire, patron d'un magasin de charcuterie, nie avoir voulu tromper qui que ce soit. « Je doute que quelqu'un ait vraiment pensé que les jambons volent », a-t-il déclaré. Depuis, ses ventes ont triplé. On ignore où se trouve le jambon, même si une mouette a été aperçue dans le secteur.", `Comment le jambon « volait »-t-il ? | Avec un drone | Avec le vent | C'était un montage
Qu'est-ce que l'affaire a changé pour le commerçant ? | Il vend trois fois plus | Il a fermé | Il a été arrêté
Qui l'article soupçonne-t-il ? | Une mouette | Un journaliste | Le maire`),
    }),
    lecon("actus-3", "Économie du quotidien", "llegar a fin de mes", {
      n: [
        note("Décrire une évolution : <b>aumentar un 5 %</b>, <b>disminuir</b>, <b>pasar de… a…</b>, <b>mantenerse</b> (rester stable), <b>duplicarse</b> (doubler). Pas de « de » devant le pourcentage : <b>ha subido un diez por ciento</b>.", "El paro ha bajado un dos por ciento.", "Le chômage a baissé de deux pour cent.",
          q("« Les prix ont augmenté de 5 % » :", "Los precios han subido un 5 %. | Los precios han subido de 5 %. | Los precios son subidos 5 %."),
          t("Ha pasado de diez ___ veinte euros.", "C'est passé de dix à vingt euros.", "a")),
        note("Les expressions de l'argent : <b>llegar a fin de mes</b> (boucler ses fins de mois), <b>apretarse el cinturón</b> (se serrer la ceinture), <b>costar un ojo de la cara</b> (coûter les yeux de la tête), <b>estar sin blanca</b> (être fauché).", "Cuesta llegar a fin de mes.", "C'est dur de boucler les fins de mois.",
          q("« Hors de prix » :", "Cuesta un ojo de la cara. | Cuesta una mano llena. | Cuesta la nariz."),
          q("« Estoy sin blanca » :", "Je suis fauché | Je suis pâle | Je suis en noir")),
      ],
      mots: `economía | économie | La economía mejora. | L'économie s'améliore.
inflación | inflation | La inflación asusta a todos. | L'inflation fait peur à tout le monde.
disminuir | diminuer | Las ventas van a disminuir. | Les ventes vont diminuer.
duplicarse | doubler | El precio puede duplicarse. | Le prix peut doubler.
llegar a fin de mes | boucler ses fins de mois | Es difícil llegar a fin de mes. | C'est difficile de boucler ses fins de mois.
un ojo de la cara | les yeux de la tête | Me costó un ojo de la cara. | Ça m'a coûté les yeux de la tête.
sin blanca | fauché | Este mes estoy sin blanca. | Ce mois-ci, je suis fauché.
apretarse el cinturón | se serrer la ceinture | Toca apretarse el cinturón. | Il faut se serrer la ceinture.
consumo | consommation | Baja el consumo de carne. | La consommation de viande baisse.
consumidor | consommateur | El consumidor paga siempre. | Le consommateur paie toujours.
empresario | chef d'entreprise | Es un empresario joven. | C'est un jeune chef d'entreprise.
sindicato | syndicat | El sindicato pide un aumento. | Le syndicat demande une augmentation.
negociar | négocier | Hay que negociar otra vez. | Il faut négocier encore.
deuda | dette | Tiene una deuda enorme. | Il a une dette énorme.
invertir | investir | Quieren invertir en trenes. | Ils veulent investir dans les trains.
beneficio | bénéfice | El beneficio es pequeño. | Le bénéfice est petit.`,
      d: dial("L'addition du café", 1.32, "A=javier,B=lucia", `A | ¿Dos cincuenta por un café? ¡Me cuesta un ojo de la cara! | Deux cinquante pour un café ? Ça me coûte les yeux de la tête !
B | Ha subido todo, Javier: la leche, la luz, el alquiler… | Tout a augmenté, Javier : le lait, l'électricité, le loyer…
A | El año pasado costaba uno ochenta. | L'an dernier, il coûtait un euro quatre-vingts.
B | Y el año pasado tú dejabas propina. | Et l'an dernier, tu laissais un pourboire.
A | Es que cuesta llegar a fin de mes. | C'est que c'est dur de finir le mois.
B | Pues imagínate a mí, con clientes que se quedan cuatro horas con un café. | Alors imagine pour moi, avec des clients qui restent quatre heures sur un café.`, `De combien est passé le café ? | De 1,80 à 2,50 | De 1,50 à 2,80 | De 2 à 2,50
Que reproche gentiment Lucía ? | De rester longtemps en consommant peu | De voler les tasses | D'arriver tard`),
    }),
    lecon("actus-4", "Science et santé dans la presse", "un estudio revela", {
      n: [
        note("Les verbes de déclaration à varier : <b>revelar</b> (révéler), <b>sostener</b> (soutenir), <b>advertir</b> (avertir), <b>recalcar</b> (insister), <b>añadir</b> (ajouter). « Decir » partout, c'est comme manger des pâtes tous les jours.", "La doctora advierte de los riesgos.", "La médecin met en garde contre les risques.",
          q("« Avertir » :", "advertir | divertir | convertir"),
          q("« …, ajoute-t-elle » :", "…, añade. | …, suma. | …, aumenta.")),
        note("<b>Advertir que</b>, <b>insistir en que</b>, <b>decir que</b> : + indicatif pour une <b>information</b>, + subjonctif pour un <b>conseil ou un ordre</b>. Insiste en que <b>es</b> grave (c'est un fait) / Insiste en que <b>vayas</b> (il veut que tu y ailles).", "Insisten en que durmamos más.", "Ils insistent pour que nous dormions plus.",
          q("Insiste en que ___ al médico. (il veut)", "vayas | vas | irás"),
          t("Advierte que el agua ___ fría. (info)", "Il avertit que l'eau est froide.", "está")),
      ],
      mots: `estudio | étude | Un estudio reciente dice lo contrario. | Une étude récente dit le contraire.
investigador | chercheur | El investigador trabaja de noche. | Le chercheur travaille la nuit.
investigación | recherche, enquête | La investigación sigue abierta. | L'enquête est toujours ouverte.
revelar | révéler | No quiso revelar el secreto. | Il n'a pas voulu révéler le secret.
advertir | avertir | Te quiero advertir de algo. | Je veux t'avertir de quelque chose.
añadir | ajouter | ¿Quieres añadir algo? | Tu veux ajouter quelque chose ?
sostener | soutenir | Suele sostener lo contrario. | Il soutient souvent le contraire.
enfermedad | maladie | Es una enfermedad rara. | C'est une maladie rare.
tratamiento | traitement | El tratamiento dura un mes. | Le traitement dure un mois.
vacuna | vaccin | La vacuna es gratuita. | Le vaccin est gratuit.
cerebro | cerveau | El cerebro nunca descansa. | Le cerveau ne se repose jamais.
insomnio | insomnie | Sufro de insomnio. | Je souffre d'insomnie.
ansiedad | anxiété | El móvil aumenta la ansiedad. | Le portable augmente l'anxiété.
esperanza de vida | espérance de vie | La esperanza de vida ha crecido. | L'espérance de vie a augmenté.
prevenir | prévenir (éviter) | Es mejor prevenir que curar. | Mieux vaut prévenir que guérir.
bienestar | bien-être | El bienestar no se compra. | Le bien-être ne s'achète pas.`,
      l: lect("La sieste, encore elle", "Un estudio reciente revela que una siesta de veinte minutos mejora la memoria. Los investigadores, que siguieron a tres mil voluntarios durante seis años, advierten sin embargo de que dormir más de una hora puede tener el efecto contrario. «Insistimos en que sea corta», recalca la directora del estudio, quien reconoce que ella misma no siempre cumple la regla. La investigación también ha descubierto un dato inesperado: los participantes más felices no eran los que más dormían, sino los que lo hacían sin sentirse culpables.", "Une étude récente révèle qu'une sieste de vingt minutes améliore la mémoire. Les chercheurs, qui ont suivi trois mille volontaires pendant six ans, avertissent toutefois que dormir plus d'une heure peut avoir l'effet contraire. « Nous insistons pour qu'elle soit courte », souligne la directrice de l'étude, qui reconnaît qu'elle-même ne respecte pas toujours la règle. La recherche a aussi découvert une donnée inattendue : les participants les plus heureux n'étaient pas ceux qui dormaient le plus, mais ceux qui le faisaient sans se sentir coupables.", `Quelle est la durée idéale ? | Vingt minutes | Une heure | Plus d'une heure
Qui étaient les plus heureux ? | Ceux qui dormaient sans culpabiliser | Ceux qui dormaient le plus | Ceux qui ne dormaient pas`),
    }),
    lecon("actus-5", "Interviewer un témoin", "¿qué fue lo que vio?", {
      n: [
        note("Pour insister dans une question : <b>¿Qué fue lo que…?</b> = qu'est-ce que c'est que… ? <b>¿Qué fue lo que vio?</b> Et dans la réponse : <b>Lo que vi fue…</b> ou <b>Fue entonces cuando…</b> = c'est alors que…", "Fue entonces cuando oí el ruido.", "C'est alors que j'ai entendu le bruit.",
          t("¿Qué fue ___ te dijo?", "Qu'est-ce qu'il t'a dit au juste ?", "lo que"),
          q("« C'est là que je l'ai vu » :", "Fue allí donde lo vi. | Fue allí que lo vi. | Es allí cual lo vi.")),
        note("Le discours rapporté des questions : avec <b>qué, dónde, cuándo</b>, on garde le mot : me preguntó <b>dónde</b> vivía. Pour oui/non, on met <b>si</b> : me preguntó <b>si</b> lo conocía.", "Le pregunté si había visto algo.", "Je lui ai demandé s'il avait vu quelque chose.",
          t("Me preguntó ___ tenía miedo.", "Il m'a demandé si j'avais peur.", "si"),
          q("« ¿Dónde estabas? » → Me preguntó…", "dónde estaba | si dónde estaba | que dónde estuve")),
      ],
      mots: `corresponsal | correspondant (de presse) | Es corresponsal en París. | Il est correspondant à Paris.
enviado especial | envoyé spécial | Habla nuestro enviado especial. | Notre envoyé spécial nous parle.
primicia | scoop | Tenemos la primicia. | On a le scoop.
rueda de prensa | conférence de presse | La rueda de prensa es a las diez. | La conférence de presse est à dix heures.
portavoz | porte-parole | El portavoz no quiso contestar. | Le porte-parole n'a pas voulu répondre.
declaración | déclaration | Hizo una breve declaración. | Il a fait une brève déclaration.
sin comentarios | sans commentaire | El ministro dijo: sin comentarios. | Le ministre a dit : sans commentaire.
exclusiva | exclusivité | La revista compró la exclusiva. | Le magazine a acheté l'exclusivité.
desgarrador | déchirant | Fue un relato desgarrador. | Ce fut un récit déchirant.
damnificado | sinistré | Cada damnificado recibirá ayuda. | Chaque sinistré recevra une aide.
catástrofe | catastrophe | Se evitó una catástrofe. | On a évité une catastrophe.
de primera mano | de première main | Es información de primera mano. | C'est une information de première main.
fuente fiable | source fiable | Necesito una fuente fiable. | Il me faut une source fiable.
hemeroteca | archives de presse | Lo encontré en la hemeroteca. | Je l'ai trouvé dans les archives de presse.
emitir | diffuser | Van a emitir la entrevista hoy. | Ils vont diffuser l'interview aujourd'hui.
grabadora | enregistreur | Encendió la grabadora. | Il a allumé l'enregistreur.`,
      d: dial("Un témoin très précis", 1.22, "A=ana,B=pablo", `A | Estamos con un testigo. ¿Qué fue lo que vio usted? | Nous sommes avec un témoin. Qu'avez-vous vu exactement ?
B | Pues mire, yo estaba comprando el pan. | Eh bien, j'étais en train d'acheter le pain.
A | ¿Y fue entonces cuando oyó la explosión? | Et c'est alors que vous avez entendu l'explosion ?
B | No, fue entonces cuando subieron el precio. | Non, c'est alors qu'ils ont augmenté le prix.
A | Le preguntaba si había visto el accidente. | Je vous demandais si vous aviez vu l'accident.
B | ¿Qué accidente? | Quel accident ?
A | El del camión, aquí, hace una hora. | Celui du camion, ici, il y a une heure.
B | Ah, no. Yo acabo de llegar. | Ah, non. Je viens d'arriver.
A | Devolvemos la conexión al estudio. | Nous rendons l'antenne au studio.
B | ¿Puedo saludar a mi madre? | Je peux saluer ma mère ?`, `De quoi parle vraiment Pablo ? | Du prix du pain | De l'explosion | Du camion
Pourquoi est-ce un mauvais témoin ? | Il vient d'arriver | Il ment | Il a peur
Que veut-il à la fin ? | Saluer sa mère | De l'argent | Du pain`),
    }),
  ],
  mission: { titre: "Mission : boucler le journal", lieu: "Redacción del Diario", role: "corrige avec toi avant l'impression", lignes: [
    dit("¡Una hora para cerrar! ¿Qué ponemos en portada?", "Une heure avant le bouclage ! On met quoi à la une ?"),
    libre("Propose un titre de presse", "\\S+ \\S+ \\S+", "Detenida una gaviota en la catedral.", "¡Corto y directo! Me gusta.", "Court et direct ! J'aime."),
    dit("Me dicen que el ministro ha dimitido. ¿Lo publicamos?", "On me dit que le ministre a démissionné. On publie ?"),
    choix(["Primero hay que contrastar la fuente.", "Bien. Eso es periodismo.", "Bien. Ça, c'est du journalisme."], ["Podemos escribir que habría dimitido.", "Con prudencia, sí.", "Avec prudence, oui."], ["!Primero hay que beber la fuente.", "¿Tienes sed?", "Fuente = source (ou fontaine). On la vérifie : contrastar la fuente."]),
    dit("El ministro llama. Dice que es mentira.", "Le ministre appelle. Il dit que c'est faux."),
    choix(["Entonces niega que sea cierto.", "Exacto, escríbelo así.", "Exactement, écris-le comme ça."], ["!Entonces niega que es cierto.", "¿Niega que… es?", "Negar que + subjonctif : que sea."]),
    dit("Economía: los precios. ¿Qué datos tenemos?", "Économie : les prix. Quelles données avons-nous ?"),
    choix(["Han subido un tres por ciento.", "Perfecto, claro y corto.", "Parfait, clair et court."], ["!Han subido de tres por ciento.", "Sobra una palabra.", "Pas de « de » : subir un tres por ciento."]),
    dit("Queda un hueco. Escribe una frase sobre un estudio.", "Il reste un trou. Écris une phrase sur une étude."),
    libre("Rédige (Un estudio revela que…)", "(estudio|investigador|revela|advierte|segun)", "Un estudio revela que reír mejora la memoria.", "¡Qué buena noticia para cerrar!", "Quelle bonne nouvelle pour finir !"),
    dit("¡Estamos a punto de imprimir! ¿Algo que añadir?", "On est sur le point d'imprimer ! Quelque chose à ajouter ?"),
    choix(["Sí: revisa otra vez el titular.", "«Gabiota»… ¡Menos mal que lo has visto!", "« Gabiota »… Heureusement que tu l'as vu !"], ["!Sí: tengo un ojo de la cara.", "Todos tenemos dos, normalmente.", "Un ojo de la cara, c'est un prix exorbitant. Ici : revisa el titular."]),
  ] },
});

// ───────────────────────────── 5. L'ENTRETIEN ─────────────────────────────
window.QUARTIERS_B2.push({
  id: "entretien", nom: "Torre Talento", situation: "Décrocher un travail", niveau: "B2", guide: "carmen", dessin: "entretien", couleur: "#1f9d74",
  bonjour: ["Respira hondo. Lo vas a bordar.", "Je suis passée de la boutique aux ressources humaines ! Je connais toutes les questions pièges, et je vais te donner les réponses."],
  lecons: [
    lecon("entretien-1", "CV et lettre", "me dirijo a ustedes", {
      r: redac("Lettre de motivation", 55, "Tu postules pour un travail qui te plaît. Écris une courte lettre.", [
      ["Commence dans les formes", "\\b(estimad[oa]s?|me dirijo a)\\b", "Estimada señora:"],
      ["Dis pour quel poste", "\\b(puesto|oferta|vacante)\\b", "Me interesa el puesto de recepcionista."],
      ["Parle de ton expérience", "\\b(experiencia|he trabajado|trabaje|llevo \\w+ anos)\\b", "He trabajado cuatro años en un hotel."],
      ["Donne une qualité, avec un exemple", "\\b(soy|capaz|me considero|capacidad)\\b", "Me considero una persona tranquila."],
      ["Propose un entretien et salue", "\\b(entrevista|disposicion)\\b.*\\b(atentamente|cordialmente|saludo)\\b", "Quedo a su disposición. Atentamente,"]],
      "Estimada señora: Me dirijo a usted porque me interesa el puesto de recepcionista que han publicado esta semana. He trabajado cuatro años en un hotel familiar, donde atendía a clientes de muchos países. Me considero una persona tranquila, incluso cuando hay problemas: el verano pasado resolví yo solo una noche sin luz. Me encantaría explicarle más en una entrevista. Quedo a su disposición. Atentamente, Leo Vidal.",
      "Madame, je m'adresse à vous parce que je suis intéressé par le poste de réceptionniste que vous avez publié cette semaine. J'ai travaillé quatre ans dans un hôtel familial, où je recevais des clients de nombreux pays. Je me considère comme quelqu'un de calme, même en cas de problème : l'été dernier, j'ai géré seul une nuit sans électricité. Je serais ravi de vous en dire plus lors d'un entretien. Je reste à votre disposition. Cordialement, Leo Vidal."),
      n: [
        note("La lettre de motivation : <b>Me dirijo a ustedes con motivo de…</b> (je m'adresse à vous au sujet de), <b>Me considero una persona…</b>, <b>Cuento con cinco años de experiencia</b> (je dispose de), <b>Estaría encantado de…</b>. Sobre, précis, sans flatterie.", "Cuento con cinco años de experiencia.", "J'ai cinq ans d'expérience.",
          t("Cuento ___ mucha experiencia.", "Je dispose de beaucoup d'expérience.", "con"),
          q("Début d'une lettre formelle :", "Me dirijo a ustedes… | Voy a ustedes… | Os escribo, chicos…")),
        note("Vocabulaire faux ami : <b>carrera</b> = études universitaires (et course), <b>formación</b> = formation, <b>idiomas</b> = langues, <b>currículum</b> = CV, <b>puesto</b> = poste, <b>candidatura</b> = candidature. « Hice la carrera de Derecho » = j'ai étudié le droit.", "Hizo la carrera de Medicina en Granada.", "Il a fait des études de médecine à Grenade.",
          q("« Hice la carrera de Historia » :", "J'ai étudié l'histoire | J'ai couru pour l'histoire | J'ai fait carrière dans un musée"),
          q("« Un poste vacant » :", "un puesto vacante | un poste vacante | un correo vacante")),
      ],
      mots: `currículum | CV | He actualizado mi currículum. | J'ai mis à jour mon CV.
candidato | candidat | Es el mejor candidato. | C'est le meilleur candidat.
candidatura | candidature | Envié mi candidatura ayer. | J'ai envoyé ma candidature hier.
carta de presentación | lettre de motivation | Tu carta de presentación es larga. | Ta lettre de motivation est longue.
formación | formation | Tengo formación en ventas. | J'ai une formation en vente.
carrera universitaria | études universitaires | No terminé la carrera universitaria. | Je n'ai pas terminé mes études universitaires.
título | diplôme, titre | Tiene un título de inglés. | Il a un diplôme d'anglais.
vacante | vacant | El puesto sigue vacante. | Le poste est toujours vacant.
requisito | condition requise | Es un requisito básico. | C'est une condition de base.
habilidad | aptitude, compétence | Tiene habilidad con la gente. | Il a un bon contact avec les gens.
dirigirse a | s'adresser à | Debe dirigirse a la recepción. | Vous devez vous adresser à l'accueil.
contar con | disposer de, compter sur | Puedes contar con nosotros. | Tu peux compter sur nous.
prácticas | stage | Hizo prácticas en un banco. | Il a fait un stage dans une banque.
becario | stagiaire, boursier | El becario lo hace todo. | Le stagiaire fait tout.
disponibilidad | disponibilité | Tengo disponibilidad inmediata. | Je suis disponible immédiatement.
incorporarse | prendre son poste | Puede incorporarse en mayo. | Il peut prendre son poste en mai.`,
      l: lect("La lettre de Diego", "Estimados señores: me dirijo a ustedes con motivo de la vacante de vigilante nocturno publicada en su web. Cuento con amplia experiencia en no dormir, ya que vivo con un compañero que toca la guitarra. Me considero una persona puntual, tranquila y muy observadora, aunque a veces no encuentro mis gafas. Tengo disponibilidad inmediata y no me dan miedo ni la oscuridad ni las películas de terror; bueno, estas últimas un poco. Quedo a su disposición para una entrevista, preferiblemente después de las doce. Atentamente, Diego Ramos.", "Messieurs, je m'adresse à vous au sujet du poste de gardien de nuit publié sur votre site. J'ai une vaste expérience de l'absence de sommeil, puisque je vis avec un colocataire qui joue de la guitare. Je me considère comme une personne ponctuelle, calme et très observatrice, même si parfois je ne trouve pas mes lunettes. Je suis disponible immédiatement et je ne crains ni l'obscurité ni les films d'horreur ; enfin, ces derniers un peu. Je reste à votre disposition pour un entretien, de préférence après midi. Cordialement, Diego Ramos.", `Quel poste vise Diego ? | Gardien de nuit | Musicien | Opticien
D'où vient son « expérience » ? | De la guitare de son colocataire | D'un ancien poste | De ses études
Quand préfère-t-il l'entretien ? | Après midi | Très tôt | La nuit`),
    }),
    lecon("entretien-2", "Les questions pièges", "¿cuál es su mayor defecto?", {
      n: [
        note("Parler de soi sans se vanter : <b>se me da bien</b> + infinitif (je suis doué pour), <b>se me dan mal los números</b> (je suis nul en maths). Ça marche comme gustar.", "Se me da bien escuchar a la gente.", "Je suis doué pour écouter les gens.",
          t("Se me ___ mal las matemáticas.", "Je suis mauvais en maths.", "dan"),
          q("« Tu es douée pour dessiner » :", "Se te da bien dibujar. | Te das bien dibujar. | Eres bien de dibujar.")),
        note("Raconter une réussite, méthode simple : situation (<b>teníamos un problema</b>), action (<b>propuse</b>, <b>organicé</b>), résultat (<b>conseguimos</b>). Conjugaisons utiles : poner → <b>puse</b>, traer → <b>traje</b>, conducir → <b>conduje</b>.", "Propuse una solución y conseguimos ahorrar tiempo.", "J'ai proposé une solution et nous avons réussi à gagner du temps.",
          q("Proponer, yo, hier :", "propuse | proponí | propongo"),
          q("Traer, ellos, hier :", "trajeron | trayeron | traeron")),
      ],
      mots: `cualidad | qualité (d'une personne) | Su mejor cualidad es la calma. | Sa meilleure qualité est le calme.
defecto | défaut | Mi mayor defecto es la impaciencia. | Mon plus gros défaut est l'impatience.
se me da bien | je suis doué pour | Se me da bien cocinar. | Je suis doué pour la cuisine.
perfeccionista | perfectionniste | Todos dicen que soy perfeccionista. | Tout le monde dit être perfectionniste.
organizado | organisé | Mateo es muy organizado. | Mateo est très organisé.
exigente | exigeant | El jefe es muy exigente. | Le chef est très exigeant.
trabajo en equipo | travail d'équipe | Me gusta el trabajo en equipo. | J'aime le travail d'équipe.
liderazgo | leadership | Le falta liderazgo. | Il manque de leadership.
reto | défi | Busco un nuevo reto. | Je cherche un nouveau défi.
logro | réussite, accomplissement | Es mi mayor logro. | C'est ma plus grande réussite.
superar | surmonter, dépasser | Logré superar el miedo. | J'ai réussi à surmonter la peur.
motivado | motivé | Vengo muy motivado. | J'arrive très motivé.
aspirar a | aspirer à | Puede aspirar a más. | Il peut aspirer à mieux.
aprendizaje | apprentissage | Fue un gran aprendizaje. | Ce fut un grand apprentissage.
manejar | gérer, manier | Sabe manejar la presión. | Il sait gérer la pression.
presión | pression | Trabajo bien bajo presión. | Je travaille bien sous pression.`,
      d: dial("Le plus grand défaut", 1.32, "A=carmen,B=pablo", `A | ¿Cuál diría que es su mayor defecto? | Quel est, selon vous, votre plus grand défaut ?
B | Que soy demasiado sincero. | Je suis trop sincère.
A | No me parece un defecto. | Ça ne me semble pas un défaut.
B | Me da igual lo que le parezca. | Je me fiche de ce que vous en pensez.
A | …Entiendo. ¿Y cómo trabaja bajo presión? | …Je vois. Et comment travaillez-vous sous pression ?
B | Fatal. ¿Lo ve? Sincero. | Très mal. Vous voyez ? Sincère.
A | Tiene usted el puesto. Llevo toda la mañana oyendo mentiras. | Le poste est à vous. J'entends des mensonges depuis ce matin.`, `Pourquoi Pablo est-il pris ? | Il est honnête | Il est expérimenté | Il est poli
Comment travaille-t-il sous pression ? | Très mal | Très bien | Il ne répond pas`),
    }),
    lecon("entretien-3", "Négocier", "estaría dispuesto a…", {
      n: [
        note("Négocier au conditionnel : <b>estaría dispuesto a…</b> (je serais prêt à), <b>¿sería posible que</b> + subjonctif imparfait…?, <b>esperaba algo más</b> (j'espérais un peu plus). Le conditionnel met des gants.", "¿Sería posible que revisáramos el sueldo?", "Serait-il possible que nous revoyions le salaire ?",
          t("Estaría dispuesto ___ viajar.", "Je serais prêt à voyager.", "a"),
          q("¿Sería posible que ___ desde casa?", "trabajara | trabajo | trabajaré")),
        note("Bruto ou neto : <b>sueldo bruto</b> (brut), <b>neto</b> (net). En Espagne, on parle en salaire <b>annuel brut</b>, souvent en <b>catorce pagas</b> : douze mois + deux primes, été et Noël. Demande toujours !", "Son veinticuatro mil brutos en catorce pagas.", "C'est vingt-quatre mille brut sur quatorze mois.",
          q("« Neto » signifie :", "ce que tu touches vraiment | propre | sans contrat"),
          q("« Catorce pagas », c'est :", "douze mois plus deux primes | quatorze jours de paie | un contrat de quatorze mois")),
      ],
      mots: `dispuesto a | prêt à, disposé à | Estoy dispuesto a aprender. | Je suis prêt à apprendre.
bruto | brut | El sueldo bruto es más alto. | Le salaire brut est plus élevé.
neto | net | ¿Cuánto es en neto? | Ça fait combien en net ?
paga extra | prime, treizième mois | La paga extra llega en diciembre. | La prime arrive en décembre.
indefinido | à durée indéterminée | Es un contrato indefinido. | C'est un CDI.
temporal | temporaire | Solo es un trabajo temporal. | Ce n'est qu'un travail temporaire.
periodo de prueba | période d'essai | El periodo de prueba es de un mes. | La période d'essai est d'un mois.
jornada completa | temps plein | Busco jornada completa. | Je cherche un temps plein.
media jornada | mi-temps | Trabajo a media jornada. | Je travaille à mi-temps.
flexibilidad | flexibilité, souplesse | Pido un poco de flexibilidad. | Je demande un peu de souplesse.
aumento | augmentation | Voy a pedir un aumento. | Je vais demander une augmentation.
oferta de trabajo | offre d'emploi | Vi su oferta de trabajo. | J'ai vu votre offre d'emploi.
rechazar | refuser | Tuve que rechazar la oferta. | J'ai dû refuser l'offre.
condiciones | conditions | Las condiciones son buenas. | Les conditions sont bonnes.
acordar | convenir de | Hay que acordar un precio. | Il faut convenir d'un prix.
valorar | évaluer, apprécier | Vamos a valorar su propuesta. | Nous allons évaluer votre proposition.`,
      d: dial("La négociation de Marta", 1.32, "A=javier,B=marta", `A | Le ofrecemos veintidós mil brutos al año. | Nous vous offrons vingt-deux mille brut par an.
B | Se lo agradezco, pero esperaba algo más, dada mi experiencia. | Je vous remercie, mais j'espérais un peu plus, vu mon expérience.
A | ¿En qué cifra pensaba? | À quel chiffre pensiez-vous ?
B | En veintiocho. Y estaría dispuesta a incorporarme el lunes. | Vingt-huit. Et je serais prête à commencer lundi.
A | Veinticinco, y los viernes trabaja desde casa. | Vingt-cinq, et le vendredi vous travaillez de chez vous.
B | ¿En doce pagas o en catorce? | Sur douze mois ou quatorze ?
A | Ha hecho usted los deberes. En catorce. | Vous avez bien fait vos devoirs. Sur quatorze.`, `Sur quel salaire s'accordent-ils ? | 25 000 | 22 000 | 28 000
Quel avantage obtient Marta ? | Le télétravail le vendredi | Une voiture | Plus de vacances`),
    }),
    lecon("entretien-4", "Les débuts et la suite", "me lo he ganado", {
      n: [
        note("Les <b>verbes à préposition</b> à apprendre en bloc : <b>dedicarse a</b> (faire comme métier), <b>especializarse en</b>, <b>encargarse de</b>, <b>depender de</b>, <b>contar con</b>, <b>soñar con</b> (rêver <i>de</i>), <b>pensar en</b> (penser à).", "¿A qué te dedicas?", "Tu fais quoi dans la vie ?",
          t("Sueño ___ montar mi empresa.", "Je rêve de monter mon entreprise.", "con"),
          t("Pienso ___ ti.", "Je pense à toi.", "en")),
        note("<b>Llegar a</b> + infinitif = finir par, arriver à : <b>llegó a ser directora</b> (elle est devenue directrice, au bout d'un parcours). <b>Acabar</b> + -ando = finir par : <b>acabé aceptando</b>.", "Empezó de becaria y llegó a ser directora.", "Elle a commencé stagiaire et elle est devenue directrice.",
          q("« J'ai fini par accepter » :", "Acabé aceptando. | Acabé de aceptar a. | Llegué aceptar."),
          q("« Elle est devenue ministre » (après un long chemin) :", "Llegó a ser ministra. | Se puso ministra. | Se quedó ministra.")),
      ],
      mots: `dedicarse a | faire comme métier, se consacrer à | Quiere dedicarse a la música. | Il veut se consacrer à la musique.
soñar con | rêver de | Es bonito soñar con viajes. | C'est beau de rêver de voyages.
especializarse en | se spécialiser en | Va a especializarse en vinos. | Il va se spécialiser dans les vins.
autónomo | travailleur indépendant, autonome | Soy autónomo desde 2020. | Je suis indépendant depuis 2020.
montar un negocio | monter une affaire | Quieren montar un negocio juntos. | Ils veulent monter une affaire ensemble.
socio | associé | Mi socio se ocupa de todo. | Mon associé s'occupe de tout.
quiebra | faillite | La empresa está en quiebra. | L'entreprise est en faillite.
ambición | ambition | Tiene mucha ambición. | Il a beaucoup d'ambition.
esforzarse | faire des efforts | Vale la pena esforzarse. | Ça vaut la peine de faire des efforts.
fracasar | échouer | No tengas miedo de fracasar. | N'aie pas peur d'échouer.
triunfar | réussir, triompher | Ha venido a triunfar. | Il est venu pour réussir.
trayectoria | parcours | Tiene una trayectoria brillante. | Elle a un parcours brillant.
llegar a ser | devenir (au bout d'un chemin) | Puede llegar a ser ministra. | Elle peut devenir ministre.
desde cero | de zéro | Empezamos desde cero. | On a commencé de zéro.
enchufado | pistonné, branché | Entró porque está enchufado. | Il est entré parce qu'il est pistonné.
oficio | métier | Es un oficio muy antiguo. | C'est un métier très ancien.`,
      l: lect("Portrait : Carmen, de la boutique à la tour", "Hace diez años, Carmen vendía camisetas en Villasol. «Se me daba bien hablar con la gente, pero soñaba con algo más», recuerda. Estudió por las noches, durmió poco y acabó aceptando unas prácticas sin sueldo. La primera empresa que montó fracasó en ocho meses. «Lloré un fin de semana entero. El lunes empecé desde cero». Hoy dirige el departamento de personal de una torre de cristal y dice que su secreto es sencillo: «No contrato currículums, contrato personas. Una vez elegí a un chico solo porque me dijo que trabajaba fatal bajo presión. Es el mejor que tengo».", "Il y a dix ans, Carmen vendait des T-shirts à Villasol. « J'étais douée pour parler avec les gens, mais je rêvais de plus », se souvient-elle. Elle a étudié le soir, peu dormi et fini par accepter un stage non payé. La première entreprise qu'elle a montée a échoué en huit mois. « J'ai pleuré tout un week-end. Le lundi, j'ai recommencé de zéro. » Aujourd'hui, elle dirige le service du personnel d'une tour de verre et dit que son secret est simple : « Je n'embauche pas des CV, j'embauche des personnes. Une fois, j'ai choisi un garçon juste parce qu'il m'a dit qu'il travaillait très mal sous pression. C'est le meilleur que j'aie. »", `Qu'est devenue sa première entreprise ? | Elle a échoué | Elle est célèbre | Elle l'a vendue
De qui parle-t-elle à la fin ? | De Pablo | De Mateo | De son mari
Quel est son secret ? | Embaucher des personnes, pas des CV | Dormir beaucoup | Payer peu`),
    }),
    lecon("entretien-5", "Le jour où tout va mal", "de haber sabido…", {
      n: [
        note("Garder la face avec des regrets polis : <b>tenía que haber</b> + participe = j'aurais dû : <b>tenía que haberme</b> preparado mejor. Et <b>no tenía por qué</b> = rien ne m'obligeait à.", "Tenía que haber llegado antes.", "J'aurais dû arriver plus tôt.",
          t("Tenía que ___ llamado. (haber)", "J'aurais dû appeler.", "haber"),
          q("« Tu n'étais pas obligé de venir » :", "No tenías por qué venir. | No tenías que por venir. | No tuviste porque venir.")),
        note("<b>A no ser que</b> et <b>como</b> + subjonctif : <b>como</b> llegues tarde, te vas = si jamais tu arrives en retard, tu pars (menace !). Avec l'indicatif, <b>como</b> = puisque : <b>como llegué</b> tarde, me fui.", "Como no contestes, me enfado.", "Si tu ne réponds pas, je me fâche.",
          q("Quelle phrase est une menace ?", "Como lo rompas, lo pagas. | Como está roto, no lo pago. | Lo rompió como siempre."),
          t("Como no ___, me voy solo. (venir, tú)", "Si tu ne viens pas, je pars seul.", "vengas")),
      ],
      mots: `seleccionador | recruteur | El seleccionador miraba el reloj. | Le recruteur regardait sa montre.
sala de espera | salle d'attente | La sala de espera estaba llena. | La salle d'attente était pleine.
apretón de manos | poignée de main | Un buen apretón de manos ayuda. | Une bonne poignée de main aide.
quedarse mudo | rester muet | Es normal quedarse mudo de los nervios. | C'est normal de rester muet à cause du trac.
titubear | hésiter en parlant | Contestó sin titubear. | Il a répondu sans hésiter.
trabarse | bafouiller | Suele trabarse cuando habla en público. | Il bafouille souvent quand il parle en public.
aplomo | aplomb, assurance | Respondió con aplomo. | Elle a répondu avec aplomb.
metedura de pata | gaffe | Fue una metedura de pata enorme. | Ce fut une énorme gaffe.
salir del paso | s'en sortir, se débrouiller | Contó un chiste para salir del paso. | Il a raconté une blague pour s'en sortir.
puntualidad | ponctualité | Aquí se valora la puntualidad. | Ici, on apprécie la ponctualité.
vestimenta | tenue vestimentaire | La vestimenta es libre. | La tenue est libre.
referencias | références | Me pidieron referencias. | On m'a demandé des références.
sobrecualificado | surqualifié | Dicen que estoy sobrecualificado. | On dit que je suis surqualifié.
incorporación inmediata | prise de poste immédiate | Buscan una incorporación inmediata. | Ils cherchent une prise de poste immédiate.
segunda oportunidad | deuxième chance | Me dieron una segunda oportunidad. | On m'a donné une deuxième chance.
descartar | écarter, éliminer | Van a descartar a dos candidatos. | Ils vont écarter deux candidats.`,
      l: lect("L'entretien catastrophe", "Tenía que haberme levantado a las siete. Me levanté a las nueve. En el taxi me di cuenta de que llevaba un zapato negro y otro marrón. Ya en la sala de espera, un hombre muy amable me ofreció un café; se lo tiré encima. «No se preocupe», dijo, y desapareció. Cuando por fin me llamaron, allí estaba él, con la camisa manchada: era el seleccionador. Intenté decir algo inteligente, pero me quedé mudo. Entonces miró mis zapatos y se echó a reír. Levantó un pie: llevaba un calcetín azul y otro verde. «Empieza usted el lunes —me dijo—. Pero como vuelva a traer café, lo despido».", "J'aurais dû me lever à sept heures. Je me suis levé à neuf heures. Dans le taxi, je me suis rendu compte que je portais une chaussure noire et l'autre marron. Dans la salle d'attente, un homme très aimable m'a proposé un café ; je le lui ai renversé dessus. « Ne vous en faites pas », a-t-il dit, et il a disparu. Quand on m'a enfin appelé, il était là, la chemise tachée : c'était le recruteur. J'ai essayé de dire quelque chose d'intelligent, mais je suis resté muet. Alors il a regardé mes chaussures et a éclaté de rire. Il a levé un pied : il portait une chaussette bleue et l'autre verte. « Vous commencez lundi, m'a-t-il dit. Mais si jamais vous rapportez du café, je vous renvoie. »", `Qui était l'homme au café ? | Le recruteur | Un autre candidat | Le chauffeur de taxi
Qu'est-ce qui les rapproche ? | Ils se sont tous deux habillés de travers | Ils aiment le café | Ils sont en retard
Que signifie la dernière phrase ? | Une menace pour rire | Un refus | Une promesse d'augmentation`),
    }),
  ],
  mission: { titre: "Mission : l'entretien d'embauche", lieu: "Torre Talento, planta 12", role: "te fait passer l'entretien", lignes: [
    dit("Buenos días, tome asiento. Hábleme un poco de usted.", "Bonjour, prenez place. Parlez-moi un peu de vous."),
    libre("Présente-toi (Me llamo…, Cuento con…, Me dedico a…)", "(llamo|soy|cuento|dedico|trabaj|estudi|experiencia)", "Soy vendedor y cuento con tres años de experiencia.", "Muy bien. Una presentación clara.", "Très bien. Une présentation claire."),
    dit("¿Qué se le da bien?", "Pour quoi êtes-vous doué ?"),
    choix(["Se me da bien trabajar en equipo.", "Es justo lo que buscamos.", "C'est exactement ce que nous cherchons."], ["!Me doy bien trabajar en equipo.", "¿Se da… bien?", "Comme gustar : se me da bien."], ["Se me dan bien los idiomas.", "Eso se nota.", "Ça s'entend."]),
    dit("¿Y su mayor defecto?", "Et votre plus grand défaut ?"),
    choix(["Me cuesta decir que no, pero estoy aprendiendo.", "Una respuesta honesta.", "Une réponse honnête."], ["!No tengo ninguno.", "¿Ninguno? ¿Ni la modestia?", "Réponse piège ! Donne un vrai petit défaut et comment tu le corriges."], ["!Mi defecto es que soy constipado.", "Pues tome un té caliente.", "Constipado = enrhumé ! Et ce n'est pas un défaut."]),
    dit("Cuénteme un problema que haya resuelto.", "Racontez-moi un problème que vous avez résolu."),
    choix(["Propuse un horario nuevo y conseguimos ahorrar tiempo.", "Situación, acción, resultado. ¡Bravo!", "Situation, action, résultat. Bravo !"], ["!Proponí un horario nuevo y conseguimos ahorrar.", "¿Proponí?", "Proponer au passé : propuse."]),
    dit("El sueldo es de veintidós mil brutos.", "Le salaire est de vingt-deux mille brut."),
    choix(["Se lo agradezco, aunque esperaba algo más.", "¿Qué le parecen veinticuatro?", "Que diriez-vous de vingt-quatre ?"], ["¿Sería posible que lo revisáramos en seis meses?", "Me parece razonable.", "Ça me semble raisonnable."], ["!¿Solo? ¡Ni de broma!", "Vaya… qué directo.", "Trop familier ici. Le conditionnel met des gants : esperaba algo más."]),
    dit("Última pregunta: ¿por qué deberíamos elegirle?", "Dernière question : pourquoi devrions-nous vous choisir ?"),
    libre("Convaincs-la en une phrase", "(porque|soy|estoy|puedo|tengo|motivad|dispuest)", "Porque estoy motivado y dispuesto a aprender.", "Le llamo el lunes. Y… sonría: el puesto es suyo.", "Je vous appelle lundi. Et… souriez : le poste est à vous."),
  ] },
});

// ───────────────────────────── 6. LE LABO ─────────────────────────────
window.QUARTIERS_B2.push({
  id: "labo", nom: "El Laboratorio 404", situation: "La technologie, le futur", niveau: "B2", guide: "lucia", dessin: "labo", couleur: "#5b6ee1",
  bonjour: ["¡No toques ese botón!", "Un robot apprend à faire le café ici. Je suis sa professeure. On parle inventions, dangers, futur, et de ce qui pourrait mal tourner."],
  lecons: [
    lecon("labo-1", "Inventions", "gracias al cual", {
      n: [
        note("Expliquer un objet : <b>sirve para</b> (ça sert à), <b>consiste en</b> (ça consiste en), <b>funciona con</b> (ça marche avec), <b>está hecho de</b> (c'est fait de), <b>se utiliza para</b>.", "Es un aparato que sirve para medir el sueño.", "C'est un appareil qui sert à mesurer le sommeil.",
          t("¿Para qué ___ esto?", "À quoi ça sert ?", "sirve"),
          q("« C'est fait en bois » :", "Está hecho de madera. | Es hecho madera. | Está haciendo de madera.")),
        note("Le relatif soutenu : <b>el cual, la cual, los cuales, las cuales</b> après une préposition : <b>un invento gracias al cual…</b> (une invention grâce à laquelle). À l'oral : gracias <b>al que</b>.", "Un robot gracias al cual ahorramos tiempo.", "Un robot grâce auquel nous gagnons du temps.",
          q("Una máquina gracias a la ___ duermo.", "cual | cuyo | quien"),
          q("Los libros sin los ___ no podría vivir.", "cuales | cual | que los")),
      ],
      mots: `invento | invention | Es un invento genial. | C'est une invention géniale.
inventar | inventer | No lo pudo inventar él. | Ce n'est pas lui qui a pu l'inventer.
aparato | appareil | Este aparato no hace nada. | Cet appareil ne fait rien.
herramienta digital | outil numérique | Es una herramienta digital muy útil. | C'est un outil numérique très utile.
servir para | servir à | Tiene que servir para algo. | Ça doit bien servir à quelque chose.
consistir en | consister en | Puede consistir en un juego. | Ça peut consister en un jeu.
madera | bois | La mesa es de madera. | La table est en bois.
vidrio | verre (matière) | Está hecho de vidrio. | C'est fait en verre.
hierro | fer | El puente es de hierro. | Le pont est en fer.
cable | câble | Falta un cable. | Il manque un câble.
prototipo | prototype | El prototipo explotó. | Le prototype a explosé.
patente | brevet | Pidió una patente. | Il a demandé un brevet.
avance | avancée, progrès | Es un gran avance. | C'est une grande avancée.
científico | scientifique | El científico lo explicó bien. | Le scientifique l'a bien expliqué.
experimento | expérience (scientifique) | El experimento salió mal. | L'expérience a mal tourné.
gracias al cual | grâce auquel | Es el invento gracias al cual vivimos mejor. | C'est l'invention grâce à laquelle nous vivons mieux.`,
      d: dial("Le robot barista", 1.32, "A=lucia,B=mateo", `A | Te presento a Pepe, el robot gracias al cual dormiré hasta las nueve. | Je te présente Pepe, le robot grâce auquel je dormirai jusqu'à neuf heures.
B | ¿Y para qué sirve ese brazo? | Et à quoi sert ce bras ?
A | En teoría, para servir la leche. | En théorie, à servir le lait.
B | ¿Y en la práctica? | Et en pratique ?
A | La lanza. Consiste en apartarse a tiempo. | Il le lance. Ça consiste à s'écarter à temps.
B | ¿Es peligroso? | C'est dangereux ?
A | No, si no pides capuchino. | Non, si tu ne demandes pas de cappuccino.`, `Pourquoi Lucía a-t-elle ce robot ? | Pour dormir plus | Pour gagner un prix | Pour remplacer Mateo
Quel est le défaut de Pepe ? | Il lance le lait | Il est lent | Il parle trop`),
    }),
    lecon("labo-2", "L'intelligence artificielle", "hará falta que…", {
      n: [
        note("Le <b>futur antérieur</b> : <b>habré</b> + participe : <b>en 2050 habremos cambiado</b> (nous aurons changé). Il sert aussi à supposer le passé : <b>se habrá equivocado</b> (il a dû se tromper).", "Dentro de diez años, todo habrá cambiado.", "Dans dix ans, tout aura changé.",
          t("Para mañana ya ___ terminado. (yo)", "D'ici demain, j'aurai terminé.", "habré"),
          q("« Il a dû s'endormir » :", "Se habrá dormido. | Se ha de dormido. | Será dormido.")),
        note("La nécessité, version soutenue : <b>hace falta que</b>, <b>es preciso que</b>, <b>urge que</b>, <b>más vale que</b> (mieux vaut que) + subjonctif.", "Más vale que lo probemos antes.", "Mieux vaut qu'on l'essaie avant.",
          t("Hace falta que ___ con cuidado. (ir, nosotros)", "Il faut que nous y allions prudemment.", "vayamos"),
          q("« Mieux vaut que tu te taises » :", "Más vale que te calles. | Vale más te callas. | Mejor vale callarte tú.")),
      ],
      mots: `inteligencia artificial | intelligence artificielle | La inteligencia artificial aprende rápido. | L'intelligence artificielle apprend vite.
algoritmo | algorithme | El algoritmo decide por ti. | L'algorithme décide pour toi.
datos personales | données personnelles | Protege tus datos personales. | Protège tes données personnelles.
habrá cambiado | aura changé | El mundo habrá cambiado mucho. | Le monde aura beaucoup changé.
reemplazar | remplacer | No va a reemplazar a nadie. | Ça ne va remplacer personne.
hace falta que | il faut que | Hace falta que lo sepan. | Il faut qu'ils le sachent.
más vale | mieux vaut | Más vale tarde que nunca. | Mieux vaut tard que jamais.
automatizar | automatiser | Quieren automatizar la fábrica. | Ils veulent automatiser l'usine.
entrenar un modelo | entraîner un modèle | Cuesta mucho entrenar un modelo. | Ça coûte cher d'entraîner un modèle.
sesgo | biais | Todo dato tiene un sesgo. | Toute donnée a un biais.
fallo | erreur, défaillance | Fue un fallo del sistema. | Ce fut une défaillance du système.
reconocimiento facial | reconnaissance faciale | El reconocimiento facial no me reconoce. | La reconnaissance faciale ne me reconnaît pas.
vigilar | surveiller | Nos pueden vigilar a todos. | On peut tous nous surveiller.
amenaza | menace | No lo veo como una amenaza. | Je ne le vois pas comme une menace.
herencia digital | héritage numérique | ¿Quién tendrá mi herencia digital? | Qui aura mon héritage numérique ?
a medida que | au fur et à mesure que | Mejora a medida que aprende. | Il s'améliore au fur et à mesure qu'il apprend.`,
      l: lect("Pepe apprend", "Pepe lleva tres meses aprendiendo a preparar café. A medida que recibe datos, mejora: la primera semana sirvió un té con aceitunas; hoy acierta nueve de cada diez veces. Pero también ha aprendido cosas que nadie le enseñó. Sabe, por ejemplo, que Javier nunca deja propina, y le sirve el último. «¿Es un sesgo o es justicia?», se pregunta Lucía. Algunos clientes temen que, dentro de unos años, los robots hayan reemplazado a los camareros. Lucía no está preocupada: «Pepe hace un café perfecto, pero no sabe preguntar cómo está tu madre. Y la gente no viene solo por el café».", "Pepe apprend à préparer le café depuis trois mois. À mesure qu'il reçoit des données, il s'améliore : la première semaine, il a servi un thé aux olives ; aujourd'hui, il réussit neuf fois sur dix. Mais il a aussi appris des choses que personne ne lui a enseignées. Il sait, par exemple, que Javier ne laisse jamais de pourboire, et il le sert en dernier. « Est-ce un biais ou de la justice ? », se demande Lucía. Certains clients craignent que, dans quelques années, les robots aient remplacé les serveurs. Lucía n'est pas inquiète : « Pepe fait un café parfait, mais il ne sait pas demander comment va ta mère. Et les gens ne viennent pas que pour le café. »", `Pourquoi Pepe sert-il Javier en dernier ? | Il ne laisse pas de pourboire | Il commande du thé | Il est impoli
Quel est l'argument de Lucía ? | Le contact humain ne se remplace pas | Le robot coûte trop cher | Le café est mauvais`),
    }),
    lecon("labo-3", "Quand ça plante", "por más que lo reinicio", {
      n: [
        note("<b>Por más que</b> = avoir beau : + indicatif pour un fait (<b>por más que lo reinicio, no va</b> : j'ai beau le redémarrer), + subjonctif pour l'avenir (<b>por más que lo reinicies, no irá</b>).", "Por más que lo intento, no arranca.", "J'ai beau essayer, il ne démarre pas.",
          q("Fait réel, maintenant : Por más que ___, no funciona.", "pulso | pulse | pulsara"),
          t("Por ___ que grites, no te oye.", "Tu auras beau crier, il ne t'entend pas.", "más", "mucho")),
        note("Les verbes de l'ordinateur sont très français… ou pas : <b>guardar</b> (enregistrer), <b>pegar</b> (coller), <b>cortar</b> (couper), <b>pinchar / hacer clic</b> (cliquer), <b>colgarse</b> (planter), <b>reiniciar</b> (redémarrer), <b>actualizar</b> (mettre à jour).", "Se me ha colgado el ordenador.", "Mon ordinateur a planté.",
          q("« Enregistrer un fichier » :", "guardar un archivo | registrar un fichero en vídeo | salvar la vida de un archivo"),
          q("« Se ha colgado » (el ordenador) :", "Il a planté | Il est suspendu au mur | Il a raccroché")),
      ],
      mots: `reiniciar | redémarrer | ¿Has probado a reiniciar? | Tu as essayé de redémarrer ?
colgarse | planter (ordinateur) | Mi portátil suele colgarse. | Mon portable plante souvent.
portátil | ordinateur portable | He roto el portátil. | J'ai cassé l'ordinateur portable.
guardar | enregistrer, garder | Se me olvidó guardar. | J'ai oublié d'enregistrer.
copia de seguridad | sauvegarde | Haz una copia de seguridad. | Fais une sauvegarde.
actualizar | mettre à jour | Hay que actualizar el sistema. | Il faut mettre à jour le système.
teclado | clavier | Hay café en el teclado. | Il y a du café sur le clavier.
tecla | touche | Falta la tecla de la eñe. | Il manque la touche ñ.
ratón | souris | El ratón no tiene pilas. | La souris n'a plus de piles.
pila | pile | La pila está gastada. | La pile est usée.
imprimir | imprimer | No me deja imprimir. | Ça ne me laisse pas imprimer.
pirata informático | pirate informatique | Un pirata informático entró en la web. | Un pirate informatique est entré dans le site.
cifrado | chiffré | El mensaje va cifrado. | Le message est chiffré.
por más que | avoir beau | Por más que busco, no lo encuentro. | J'ai beau chercher, je ne le trouve pas.
soporte técnico | assistance technique | Llama al soporte técnico. | Appelle l'assistance technique.
desenchufar | débrancher | No lo vayas a desenchufar. | Ne va pas le débrancher.`,
      d: dial("Assistance technique", 1.34, "A=diego,B=elena", `A | Soporte técnico, ¿qué le ocurre? | Assistance technique, que vous arrive-t-il ?
B | Por más que pulso las teclas, no pasa nada. | J'ai beau appuyer sur les touches, il ne se passe rien.
A | ¿Ha probado a reiniciar el ordenador? | Avez-vous essayé de redémarrer l'ordinateur ?
B | Tres veces. Y lo he regañado. | Trois fois. Et je l'ai grondé.
A | ¿Está enchufado? | Est-ce qu'il est branché ?
B | Joven, llevo usando ordenadores desde antes de que usted naciera. | Jeune homme, j'utilise des ordinateurs depuis avant votre naissance.
A | Lo siento, señora. ¿Pero está enchufado? | Désolé, madame. Mais est-ce qu'il est branché ?
B | …Que tenga usted un buen día. | …Je vous souhaite une bonne journée.`, `Quel était sans doute le problème ? | Il n'était pas branché | Un virus | Le clavier
Comment finit l'appel ? | Elle raccroche poliment, gênée | Elle remercie longuement | Diego se fâche`),
    }),
    lecon("labo-4", "Imaginer demain", "quién sabe si…", {
      r: redac("Le monde dans trente ans", 50, "Comment vivrons-nous dans trente ans ? Mélange certitudes, doutes et souhaits.", [
      ["Fais une prédiction (futur)", "\\b\\w+(ara|aran|era|eran|ira|iran|aremos|eremos|iremos|dra|dran)\\b", "Trabajaremos menos horas."],
      ["Exprime un doute (subjonctif)", "\\b(no creo que|dudo que|es posible que|puede que)\\b", "Dudo que vivamos en Marte."],
      ["Utilise « cuando » + subjonctif, ou « ojalá »", "\\bojala\\b|\\bcuando \\w+", "Ojalá tengamos más tiempo."],
      ["Termine par ton sentiment", "\\b(me preocupa|me da miedo|me alegra|espero|confio|soy optimista)\\b", "Soy optimista, a pesar de todo."]],
      "Dentro de treinta años trabajaremos menos horas y las máquinas harán muchas tareas aburridas. Dudo que vivamos en Marte, pero es posible que los coches ya no necesiten conductor. Ojalá tengamos más tiempo para estar con los demás. Me preocupa el clima, porque los veranos serán cada vez más largos. Aun así, soy optimista: cuando la gente se une, encuentra soluciones.",
      "Dans trente ans, nous travaillerons moins d'heures et les machines feront beaucoup de tâches ennuyeuses. Je doute que nous vivions sur Mars, mais il est possible que les voitures n'aient plus besoin de conducteur. Pourvu que nous ayons plus de temps à passer avec les autres. Le climat m'inquiète, car les étés seront de plus en plus longs. Malgré tout, je suis optimiste : quand les gens s'unissent, ils trouvent des solutions."),
      n: [
        note("Le doute en espagnol : <b>quizá</b>, <b>tal vez</b>, <b>probablemente</b> + indicatif si tu y crois, + <b>subjonctif</b> si tu doutes. <b>A lo mejor</b> (peut-être bien) toujours + indicatif. Et <b>seguramente</b> ne veut dire que « sans doute » !", "Tal vez vivamos en Marte algún día.", "Peut-être vivrons-nous sur Mars un jour.",
          q("A lo mejor ___ mañana.", "viene | venga | viniera"),
          q("« Seguramente » veut dire :", "sans doute, probablement | à coup sûr, 100 % | en sécurité")),
        note("Se projeter dans un monde imaginaire : <b>¿Y si pudiéramos…?</b> (et si on pouvait), <b>imagina que</b> + subjonctif, <b>me pregunto si</b> + indicatif ou conditionnel (je me demande si).", "¿Y si pudiéramos hablar con los animales?", "Et si nous pouvions parler avec les animaux ?",
          t("¿Y si ___ volar? (poder, nosotros)", "Et si nous pouvions voler ?", "pudiéramos"),
          q("« Je me demande si c'est possible » :", "Me pregunto si es posible. | Me demando si es posible. | Pregunto me que sea posible.")),
      ],
      mots: `tal vez | peut-être | Tal vez tengas razón. | Tu as peut-être raison.
a lo mejor | peut-être bien | A lo mejor llueve. | Il va peut-être pleuvoir.
seguramente | sans doute | Seguramente llegará tarde. | Il arrivera sans doute en retard.
preguntarse | se demander | Es normal preguntarse por qué. | C'est normal de se demander pourquoi.
espacio | espace | Quiere viajar al espacio. | Il veut voyager dans l'espace.
planeta | planète | Solo tenemos un planeta. | Nous n'avons qu'une planète.
nave espacial | vaisseau spatial | La nave espacial despega hoy. | Le vaisseau spatial décolle aujourd'hui.
astronauta | astronaute | De niña quería ser astronauta. | Petite, elle voulait être astronaute.
sostenible | durable | Buscan una energía sostenible. | Ils cherchent une énergie durable.
energía renovable | énergie renouvelable | El viento es una energía renovable. | Le vent est une énergie renouvelable.
paneles solares | panneaux solaires | Puse paneles solares en el tejado. | J'ai mis des panneaux solaires sur le toit.
coche eléctrico | voiture électrique | El coche eléctrico no hace ruido. | La voiture électrique ne fait pas de bruit.
hoy en día | de nos jours | Hoy en día, todo va rápido. | De nos jours, tout va vite.
generación | génération | Es la próxima generación. | C'est la prochaine génération.
esperanza | espoir | No hay que perder la esperanza. | Il ne faut pas perdre espoir.
desafío | défi | Es el desafío del siglo. | C'est le défi du siècle.`,
      d: dial("Et si on vivait sur Mars ?", 1.34, "A=hugo,B=ana", `A | ¿Y si pudieras irte a vivir a Marte? ¿Irías? | Et si tu pouvais aller vivre sur Mars ? Tu irais ?
B | ¿Hay playa? | Il y a une plage ?
A | Hay arena. Muchísima. | Il y a du sable. Énormément.
B | ¿Y mar? | Et la mer ?
A | A lo mejor lo hubo, hace tres mil millones de años. | Il y en a peut-être eu une, il y a trois milliards d'années.
B | O sea, que llego tarde, como siempre. | Donc j'arrive en retard, comme d'habitude.
A | Tal vez tus nietos vean allí la primera puesta de sol azul. | Tes petits-enfants y verront peut-être leur premier coucher de soleil bleu.
B | Eso sí que me ha convencido. ¿Dejan llevar dos paraguas? | Ça, ça m'a convaincue. On peut prendre deux parapluies ?`, `Que manque-t-il à Mars pour Ana ? | La mer | Le sable | Le soleil
Qu'est-ce qui la convainc ? | Le coucher de soleil bleu | Le prix | Ses petits-enfants y habitent`),
    }),
    lecon("labo-5", "Les objets connectés", "cada vez que lo enciendo…", {
      n: [
        note("<b>Hacer que</b> + subjonctif = faire que, faire + infinitif : la alarma <b>hace que</b> todos <b>se despierten</b>. Avec <b>permitir que</b>, <b>evitar que</b>, <b>impedir que</b>, c'est pareil : subjonctif.", "El sensor evita que se abra la puerta.", "Le capteur évite que la porte s'ouvre.",
          t("Esto permite que ___ más rápido. (ir, nosotros)", "Cela permet que nous allions plus vite.", "vayamos"),
          q("Choisis :", "Hace que funcione mejor. | Hace que funciona mejor. | Hace funcione mejor.")),
        note("<b>Dejar de</b> = arrêter de, <b>volver a</b> = refaire, <b>ponerse a</b> = se mettre à, <b>acabar</b> + gérondif = finir par : <b>acabé apagándolo</b> = j'ai fini par l'éteindre.", "Acabé leyendo las instrucciones.", "J'ai fini par lire la notice.",
          t("Acabamos ___ a pie. (volver)", "On a fini par rentrer à pied.", "volviendo"),
          q("« J'ai fini par comprendre » :", "Acabé entendiendo. | Acabé de entender ayer. | Acabé a entender.")),
      ],
      mots: `sensor | capteur | El sensor detecta el humo. | Le capteur détecte la fumée.
mando a distancia | télécommande | He perdido el mando a distancia. | J'ai perdu la télécommande.
termostato | thermostat | El termostato marca veinte grados. | Le thermostat indique vingt degrés.
detector | détecteur | El detector no para de sonar. | Le détecteur n'arrête pas de sonner.
reloj inteligente | montre connectée | Mi reloj inteligente cuenta mis pasos. | Ma montre connectée compte mes pas.
asistente de voz | assistant vocal | El asistente de voz no me entiende. | L'assistant vocal ne me comprend pas.
batería agotada | batterie à plat | Tengo la batería agotada. | Ma batterie est à plat.
emparejar | appairer, associer | Hay que emparejar los auriculares. | Il faut appairer les écouteurs.
huella dactilar | empreinte digitale | Se abre con la huella dactilar. | Ça s'ouvre avec l'empreinte digitale.
cámara de vigilancia | caméra de surveillance | Hay una cámara de vigilancia. | Il y a une caméra de surveillance.
electrodoméstico | appareil électroménager | Cada electrodoméstico gasta luz. | Chaque appareil électroménager consomme de l'électricité.
robot de cocina | robot de cuisine | El robot de cocina hace la sopa. | Le robot de cuisine fait la soupe.
impresión en 3D | impression 3D | La impresión en 3D es lenta. | L'impression 3D est lente.
realidad virtual | réalité virtuelle | La realidad virtual me marea. | La réalité virtuelle me donne le tournis.
apagado automático | arrêt automatique | Tiene apagado automático. | Il a un arrêt automatique.
manual de uso | mode d'emploi | Nadie lee el manual de uso. | Personne ne lit le mode d'emploi.`,
      d: dial("La maison trop intelligente", 1.22, "A=diego,B=lucia", `A | Casa, enciende la luz. | Maison, allume la lumière.
B | ¿Con quién hablas? | Tu parles à qui ?
A | Con la casa. Es inteligente. | À la maison. Elle est intelligente.
B | Pues seguimos a oscuras. | Eh bien, on est toujours dans le noir.
A | Cada vez que se lo pido, pone la lavadora. | Chaque fois que je le lui demande, elle met la machine à laver.
B | ¿Y no hay un interruptor? | Et il n'y a pas d'interrupteur ?
A | Lo quité. Era antiguo. | Je l'ai enlevé. C'était vieux jeu.
B | ¿Y cómo haces para ver? | Et comment tu fais pour voir ?
A | Acabo abriendo la nevera. | Je finis par ouvrir le frigo.
B | Muy inteligente todo. | Tout ça est très intelligent.`, `Que fait la maison quand on demande la lumière ? | Elle lance la machine à laver | Elle ouvre le frigo | Elle répond non
Pourquoi n'y a-t-il pas d'interrupteur ? | Diego l'a enlevé | Il est cassé | Lucía l'a pris
Comment s'éclaire-t-il ? | Avec le frigo | Avec une bougie | Avec son portable`),
    }),
  ],
  mission: { titre: "Mission : présenter l'invention", lieu: "El Laboratorio 404", role: "teste les inventions, bras en l'air", lignes: [
    dit("¡Bienvenido! Dicen que traes un invento.", "Bienvenue ! On dit que tu apportes une invention."),
    libre("Présente un objet (Es un aparato que…, Sirve para…)", "(sirve|aparato|robot|invento|maquina|consiste|que)", "Es un aparato que sirve para encontrar las gafas.", "¡Diego lo necesita ya!", "Diego en a besoin tout de suite !"),
    dit("¿Y cómo funciona?", "Et comment ça marche ?"),
    choix(["Funciona con energía solar.", "Sostenible. Me gusta.", "Durable. J'aime."], ["!Marcha con energía de solar por pies.", "¿Camina?", "Marcher (un appareil) = funcionar : funciona con energía solar."], ["Es un secreto: he pedido la patente.", "¡Qué listo!", "Que tu es malin !"]),
    dit("Vamos a encenderlo… Mmm. No pasa nada.", "On l'allume… Mmm. Il ne se passe rien."),
    choix(["Más vale que lo reiniciemos.", "Vale. Uno, dos…", "D'accord. Un, deux…"], ["!Más vale que lo reiniciamos.", "¿Que lo qué?", "Más vale que + subjonctif : reiniciemos."], ["¿Está enchufado?", "…No. Gracias.", "…Non. Merci."]),
    dit("¡Funciona! ¿Y no es una amenaza para el empleo?", "Ça marche ! Et ce n'est pas une menace pour l'emploi ?"),
    choix(["No creo que reemplace a nadie.", "Eso espero, por mí.", "Je l'espère, pour moi."], ["!No creo que reemplaza a nadie.", "¿Reemplaza o reemplace?", "No creo que + subjonctif : reemplace."]),
    dit("¿Cómo será el mundo dentro de veinte años?", "Comment sera le monde dans vingt ans ?"),
    libre("Imagine le futur (Habrá…, Tal vez…, Habremos…)", "(habra|habre|sera|tal vez|quiza|lo mejor|podremos|viviremos|tendremos|\\S+remos\\b|\\S+ran\\b)", "Tal vez vivamos en casas inteligentes.", "Mientras me dejen dormir hasta las nueve…", "Tant qu'on me laisse dormir jusqu'à neuf heures…"),
    dit("¡Cuidado! Pepe quiere servirte un capuchino.", "Attention ! Pepe veut te servir un cappuccino."),
    choix(["¡Desenchúfalo antes de que lance la leche!", "¡Demasiado tarde!", "Trop tard !"], ["!¡Desenchúfalo antes de que lanza la leche!", "¡Plaf!", "Antes de que + subjonctif, toujours : lance."], ["Por más que corra, me va a dar.", "¡Plaf! Tenías razón.", "Splash ! Tu avais raison."]),
  ] },
});
})();
