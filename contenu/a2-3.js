// Los Naranjos (A2), 3/3 : l'aéroport, la fête. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;

// ───────────────────────────── 6. L'AÉROPORT ─────────────────────────────
window.QUARTIERS_A2.push({
  id: "aeroport", nom: "El Aeropuerto", situation: "Voyager sans stress", niveau: "A2", guide: "mateo", dessin: "aeroport", couleur: "#2d9cdb",
  bonjour: ["¡Pasajeros al avión!", "Les trains, c'est bien, les avions aussi. On apprend à passer les contrôles, à parler du futur et à gérer un vol en retard."],
  lecons: [
    lecon("aero-1", "Préparer le voyage", "viajaré en mayo", {
      n: [
        note("Le <b>futur</b> est tout simple : l'infinitif entier + <b>-é, -ás, -á, -emos, -éis, -án</b>. Les mêmes terminaisons pour tous les verbes : viajaré, comeré, viviré.", "Mañana viajaré a México.", "Demain, je voyagerai au Mexique.",
          t("El avión ___ a las seis. (llegar)", "L'avion arrivera à six heures.", "llegará"),
          q("« Nous mangerons » :", "comeremos | comemos | comimos")),
        note("Quelques racines changent : tener → <b>tendré</b>, hacer → <b>haré</b>, poder → <b>podré</b>, salir → <b>saldré</b>, venir → <b>vendré</b>, decir → <b>diré</b>, haber → <b>habrá</b> (il y aura).", "Habrá mucha gente y hará calor.", "Il y aura beaucoup de monde et il fera chaud.",
          t("Mañana ___ sol. (hacer)", "Demain, il fera soleil.", "hará"),
          q("« Je pourrai » :", "podré | poderé | puedo")),
      ],
      mots: `viajar | voyager | Me encanta viajar en tren. | J'adore voyager en train.
aeropuerto | aéroport | El aeropuerto está a diez kilómetros. | L'aéroport est à dix kilomètres.
vuelo | vol | El vuelo dura dos horas. | Le vol dure deux heures.
volar | voler (en avion) | Tengo miedo de volar. | J'ai peur de voler.
durar | durer | El viaje va a durar mucho. | Le voyage va durer longtemps.
equipaje | bagages | Solo llevo equipaje de mano. | Je n'ai qu'un bagage à main.
mochila | sac à dos | Mi mochila pesa poco. | Mon sac à dos ne pèse pas lourd.
hacer la maleta | faire sa valise | Tengo que hacer la maleta. | Je dois faire ma valise.
país | pays | Es un país muy grande. | C'est un très grand pays.
mundo | monde | Quiero ver el mundo. | Je veux voir le monde.
isla | île | La isla es muy pequeña. | L'île est très petite.
turista | touriste | Hay un turista perdido. | Il y a un touriste perdu.
guía | guide | La guía habla tres idiomas. | La guide parle trois langues.
idioma | langue | El español es un idioma bonito. | L'espagnol est une belle langue.
viajaré | je voyagerai | Viajaré con mi hermana. | Je voyagerai avec ma sœur.
habrá | il y aura | Mañana habrá mucha gente. | Demain, il y aura beaucoup de monde.
pronto | bientôt, tôt | Nos veremos pronto. | On se verra bientôt.`,
      d: dial("La valise d'Ana", 1.12, "A=ana,B=mateo", `A | Mañana me voy a Canarias. ¡Una semana! | Demain, je pars aux Canaries. Une semaine !
B | ¡Qué suerte! ¿Qué tiempo hará? | Quelle chance ! Quel temps fera-t-il ?
A | Hará calor, pero llevaré un abrigo. | Il fera chaud, mais je prendrai un manteau.
B | ¿Un abrigo? ¿Para qué? | Un manteau ? Pour quoi faire ?
A | Por si acaso. Y dos paraguas. | Au cas où. Et deux parapluies.
B | Ana, tu maleta pesará más que tú. | Ana, ta valise pèsera plus que toi.`, `Combien de temps Ana part-elle ? | Une semaine | Un mois | Deux jours
Que pense Mateo de la valise ? | Elle sera trop lourde | Elle est trop petite | Elle est parfaite`),
    }),
    lecon("aero-2", "À l'aéroport", "facture su maleta", {
      n: [
        note("Les annonces emploient l'ordre poli : <b>pase</b> (passez), <b>espere</b> (attendez), <b>presente</b> (présentez), <b>suba</b> (montez). Irréguliers à connaître : <b>vaya</b> (allez), <b>ponga</b> (mettez), <b>tenga</b> (tenez), <b>haga</b> (faites), <b>diga</b> (dites).", "Vaya a la puerta doce.", "Allez à la porte douze.",
          q("« Mettez votre sac ici » :", "Ponga su bolso aquí. | Pone su bolso aquí. | Poner su bolso aquí."),
          t("___ su pasaporte, por favor. (presentar)", "Présentez votre passeport, s'il vous plaît.", "presente")),
        note("Le pronom se <b>colle</b> à un ordre positif : <b>siéntese</b> (asseyez-vous), <b>démelo</b> (donnez-le-moi). Il passe <b>devant</b> si l'ordre est négatif : <b>no se siente</b>. L'accent écrit garde la bonne musique du mot.", "Quítese el cinturón, por favor.", "Enlevez votre ceinture, s'il vous plaît.",
          q("« Asseyez-vous » :", "Siéntese. | Se siente. | Siente se."),
          q("« Ne vous inquiétez pas » :", "No se preocupe. | No preocúpese. | No preocupe se.")),
      ],
      mots: `facturar | enregistrer (un bagage) | Quiero facturar esta maleta. | Je veux enregistrer cette valise.
mostrador | comptoir | El mostrador está cerrado. | Le comptoir est fermé.
tarjeta de embarque | carte d'embarquement | Aquí tiene su tarjeta de embarque. | Voici votre carte d'embarquement.
embarcar | embarquer | Vamos a embarcar en diez minutos. | Nous allons embarquer dans dix minutes.
puerta de embarque | porte d'embarquement | ¿Cuál es la puerta de embarque? | Quelle est la porte d'embarquement ?
control de seguridad | contrôle de sécurité | El control de seguridad es lento. | Le contrôle de sécurité est lent.
cinturón | ceinture | Quítese el cinturón. | Enlevez votre ceinture.
bandeja | plateau, bac | Ponga el móvil en la bandeja. | Mettez le portable dans le bac.
líquido | liquide | ¿Lleva algún líquido? | Vous avez un liquide ?
aduana | douane | Hay que pasar la aduana. | Il faut passer la douane.
declarar | déclarer | No tengo nada que declarar. | Je n'ai rien à déclarer.
carné de identidad | carte d'identité | Su carné de identidad, por favor. | Votre carte d'identité, s'il vous plaît.
siéntese | asseyez-vous | Siéntese aquí, por favor. | Asseyez-vous ici, s'il vous plaît.
quítese | enlevez, ôtez | Quítese los zapatos. | Enlevez vos chaussures.
no se preocupe | ne vous inquiétez pas | No se preocupe, hay tiempo. | Ne vous inquiétez pas, on a le temps.
ventanilla del avión | hublot | Miro por la ventanilla del avión. | Je regarde par le hublot.`,
      d: dial("Au contrôle", 1.12, "A=mateo,B=elena", `A | Ponga el bolso en la bandeja, por favor. | Mettez le sac dans le bac, s'il vous plaît.
B | Aquí está. ¿Me quito los zapatos? | Voilà. J'enlève mes chaussures ?
A | No, pero quítese el cinturón. | Non, mais enlevez votre ceinture.
B | No llevo cinturón, joven. | Je n'ai pas de ceinture, jeune homme.
A | Perdone. ¿Lleva algún líquido? | Pardon. Vous avez des liquides ?
B | Solo sopa. Dos litros. | Juste de la soupe. Deux litres.
A | Señora… ¿Qué clase de sopa? | Madame… Quelle sorte de soupe ?`, `Que met Elena dans le bac ? | Son sac | Ses chaussures | Sa ceinture
Quel est le problème ? | Elle a deux litres de soupe | Elle n'a pas de billet | Elle est en retard`),
    }),
    lecon("aero-3", "Vol retardé", "si no llega…", {
      n: [
        note("<b>Si</b> + présent, puis futur : <b>si llueve, iremos al museo</b> (s'il pleut, nous irons au musée). Exactement comme en français. Jamais de futur juste après si.", "Si llego tarde, te llamaré.", "Si j'arrive tard, je t'appellerai.",
          t("Si ___ tiempo, iré. (tener, yo)", "Si j'ai le temps, j'irai.", "tengo"),
          q("« Si tu viens, on mangera ensemble » :", "Si vienes, comeremos juntos. | Si vendrás, comeremos juntos. | Si vienes, comimos juntos.")),
        note("Donner une cause : <b>porque</b> (parce que) au milieu, <b>como</b> (comme) au début : <b>Como llueve, no salimos</b>. Et la conséquence : <b>por eso</b> (c'est pour ça que), <b>así que</b> (donc).", "Hay niebla, así que el vuelo sale tarde.", "Il y a du brouillard, donc le vol part tard.",
          q("Llueve mucho, ___ no salimos.", "por eso | porque | como"),
          t("___ es tarde, tomo un taxi.", "Comme il est tard, je prends un taxi.", "como")),
      ],
      mots: `cancelar | annuler | Van a cancelar el vuelo. | On va annuler le vol.
despegar | décoller | El avión va a despegar. | L'avion va décoller.
aterrizar | atterrir | Acabamos de aterrizar. | Nous venons d'atterrir.
aerolínea | compagnie aérienne | La aerolínea paga el hotel. | La compagnie paie l'hôtel.
conexión | correspondance, connexion | He perdido mi conexión. | J'ai raté ma correspondance.
pasajero | passager | Falta un pasajero. | Il manque un passager.
piloto | pilote | El piloto habla muy bajo. | Le pilote parle très bas.
anuncio | annonce, publicité | No entiendo el anuncio. | Je ne comprends pas l'annonce.
huelga | grève | Hoy hay huelga de pilotos. | Aujourd'hui, il y a une grève des pilotes.
información | information | Necesito más información. | J'ai besoin de plus d'informations.
reembolso | remboursement | Quiero un reembolso. | Je veux un remboursement.
maleta perdida | valise perdue | Es una maleta perdida. | C'est une valise perdue.
por eso | c'est pour ça que | Hay niebla, por eso esperamos. | Il y a du brouillard, c'est pour ça qu'on attend.
así que | donc, alors | Es tarde, así que me voy. | Il est tard, donc je m'en vais.
por culpa de | à cause de | Llegué tarde por culpa de la lluvia. | Je suis arrivé en retard à cause de la pluie.
aburrido | ennuyeux, qui s'ennuie | Estoy aburrido de esperar. | J'en ai assez d'attendre.
paciencia | patience | Hay que tener paciencia. | Il faut avoir de la patience.`,
      d: dial("Trois heures de retard", 1.14, "A=ana,B=diego", `A | ¿Has oído el anuncio? | Tu as entendu l'annonce ?
B | Sí, pero no he entendido nada. | Oui, mais je n'ai rien compris.
A | El vuelo tiene tres horas de retraso. | Le vol a trois heures de retard.
B | ¿Por la niebla? | À cause du brouillard ?
A | No, falta el piloto. | Non, il manque le pilote.
B | Si no llega pronto, dormiremos aquí. | S'il n'arrive pas vite, on dormira ici.
A | Si dormimos aquí, me quedo con el sofá. | Si on dort ici, je prends le canapé.`, `Pourquoi le vol est-il en retard ? | Le pilote n'est pas là | Il y a du brouillard | L'avion est cassé
Que veut Ana s'ils dorment là ? | Le canapé | Un hôtel | Un remboursement`),
    }),
    lecon("aero-4", "En vacances", "el más bonito", {
      r: redac("Mes prochaines vacances", 25, "Raconte à Carmen tes prochaines vacances : où, avec qui, et ce que tu vas faire.", [
      ["Dis où tu vas aller", "\\b(voy|vamos) a\\b|\\b(ire|iremos)\\b", "En julio voy a ir a Valencia."],
      ["Dis avec qui", "\\b(con|solo|sola)\\b", "Voy con mi hermana."],
      ["Dis deux projets (voy a… ou le futur)", "\\b(voy|vamos) a \\w+(ar|er|ir)\\b|\\b\\w+(are|ere|ire|aremos|eremos|iremos)\\b", "Vamos a comer paella."]],
      "En julio voy a ir a Valencia con mi hermana. Vamos a viajar en tren. Vamos a comer paella en la playa y a visitar el centro. ¡Tengo muchas ganas!",
      "En juillet, je vais aller à Valence avec ma sœur. Nous allons voyager en train. Nous allons manger une paella sur la plage et visiter le centre. J'ai très envie d'y être !"),
      n: [
        note("Le plus, le moins : <b>el más bonito</b>, <b>la más cara</b>. Avec un nom, un seul article : <b>la playa más bonita</b> (la plage <i>la</i> plus belle : l'espagnol ne répète pas « la »). Et « du monde » = <b>del mundo</b>.", "Es la playa más bonita de España.", "C'est la plus belle plage d'Espagne.",
          q("« Le vol le moins cher » :", "el vuelo menos caro | el vuelo el menos caro | el menos vuelo caro"),
          o("C'est l'île la plus grande.", "Es la isla más grande.", "muy")),
        note("<b>Donde</b> (où), <b>que</b> (qui, que), <b>quien</b> (qui, après un petit mot : con quien). Que sert pour les personnes et les choses, sujet ou complément : <b>la chica que habla</b>, <b>el libro que leo</b>.", "Es el hotel donde dormimos.", "C'est l'hôtel où nous dormons.",
          t("La foto ___ hiciste es preciosa.", "La photo que tu as prise est magnifique.", "que"),
          t("El pueblo ___ vivo es tranquilo.", "Le village où j'habite est calme.", "donde")),
      ],
      mots: `vacaciones | vacances | Estoy de vacaciones hasta el lunes. | Je suis en vacances jusqu'à lundi.
excursión | excursion | La excursión sale a las ocho. | L'excursion part à huit heures.
paisaje | paysage | El paisaje es increíble. | Le paysage est incroyable.
costa | côte | La costa está llena de turistas. | La côte est pleine de touristes.
río | rivière, fleuve | Nos bañamos en el río. | Nous nous baignons dans la rivière.
bosque | forêt | Un paseo por el bosque. | Une promenade dans la forêt.
castillo | château | El castillo está en la montaña. | Le château est dans la montagne.
catedral | cathédrale | La catedral es muy antigua. | La cathédrale est très ancienne.
arena | sable | Tengo arena en los zapatos. | J'ai du sable dans mes chaussures.
ola | vague | ¡Mira qué ola tan grande! | Regarde quelle grande vague !
bañador | maillot de bain | He olvidado el bañador. | J'ai oublié mon maillot de bain.
alojamiento | logement | El alojamiento está incluido. | Le logement est compris.
albergue | auberge (de jeunesse) | Dormimos en un albergue. | Nous dormons dans une auberge.
precioso | magnifique | Es un pueblo precioso. | C'est un village magnifique.
increíble | incroyable | ¡Qué vista tan increíble! | Quelle vue incroyable !
aventura | aventure | Cada viaje es una aventura. | Chaque voyage est une aventure.
bañarse | se baigner | Está prohibido bañarse aquí. | Il est interdit de se baigner ici.`,
      l: lect("Carnet de voyage", "Día 3. Esta mañana hemos visitado el castillo. Es el más antiguo de la isla. La guía, que se llama Nieves, conocía todas las historias. Después fuimos a una playa donde no había nadie. La arena era negra y el agua estaba muy fría, pero nos bañamos. Diego perdió el bañador por culpa de una ola. No voy a contar más. Mañana, si hace buen tiempo, subiremos al volcán. Si llueve, comeremos. Las dos cosas me parecen bien.", "Jour 3. Ce matin, nous avons visité le château. C'est le plus ancien de l'île. La guide, qui s'appelle Nieves, connaissait toutes les histoires. Ensuite, nous sommes allés sur une plage où il n'y avait personne. Le sable était noir et l'eau était très froide, mais nous nous sommes baignés. Diego a perdu son maillot à cause d'une vague. Je n'en dirai pas plus. Demain, s'il fait beau, nous monterons au volcan. S'il pleut, nous mangerons. Les deux me vont.", `De quelle couleur était le sable ? | Noir | Blanc | Doré
Qu'a perdu Diego ? | Son maillot | Son portable | Son chemin
Que feront-ils s'il pleut ? | Ils mangeront | Ils monteront au volcan | Ils dormiront`),
    }),
    lecon("aero-5", "Visiter une ville", "¿me traes un plano?", {
      n: [
        note("<b>Ir</b> et <b>venir</b>, <b>llevar</b> et <b>traer</b> : tout dépend de l'endroit où est celui qui parle. Vers moi : <b>venir</b>, <b>traer</b> (¿me traes agua?). Loin de moi : <b>ir</b>, <b>llevar</b> (te llevo al hotel). Le piège : quand on t'appelle, tu réponds <b>¡voy!</b> (j'arrive !), jamais « vengo ».", "¿Me traes el plano? Está en el coche.", "Tu m'apportes le plan ? Il est dans la voiture.",
          q("On t'appelle pour manger. Tu réponds :", "¡Ya voy! | ¡Ya vengo! | ¡Ya llevo!"),
          t("Camarero, ¿me ___ la cuenta?", "Garçon, vous m'apportez l'addition ?", "trae")),
        note("<b>Cada</b> (chaque) ne change jamais : <b>cada día</b>, <b>cada noche</b>. <b>Todos los</b>, <b>todas las</b> (tous les, toutes les) s'accordent : <b>todos los días</b>, <b>todas las noches</b>.", "Cada barrio tiene su plaza.", "Chaque quartier a sa place.",
          t("___ ciudad es diferente.", "Chaque ville est différente.", "cada"),
          q("« Toutes les nuits » :", "todas las noches | cada las noches | todos las noches")),
      ],
      mots: `visita guiada | visite guidée | La visita guiada dura una hora. | La visite guidée dure une heure.
audioguía | audioguide | La audioguía está en francés. | L'audioguide est en français.
plano | plan (de ville) | ¿Tiene un plano del centro? | Vous avez un plan du centre ?
mirador | point de vue | Desde el mirador se ve el mar. | Du point de vue, on voit la mer.
vistas | vue | La habitación tiene vistas al mar. | La chambre a vue sur la mer.
teleférico | téléphérique | Subimos en teleférico. | Nous montons en téléphérique.
escapada | escapade, petit voyage | Hicimos una escapada a Toledo. | Nous avons fait une escapade à Tolède.
hacer cola | faire la queue | Hay que hacer cola para entrar. | Il faut faire la queue pour entrer.
horario de apertura | horaires d'ouverture | ¿Cuál es el horario de apertura? | Quels sont les horaires d'ouverture ?
cámara de fotos | appareil photo | Traigo la cámara de fotos. | J'apporte l'appareil photo.
souvenir | souvenir (objet) | Compré un souvenir para mi madre. | J'ai acheté un souvenir pour ma mère.
tumbona | transat | Reservé una tumbona en la playa. | J'ai réservé un transat à la plage.
chanclas | tongs | No entres en la iglesia con chanclas. | N'entre pas dans l'église en tongs.
flotador | bouée | El niño nada con flotador. | L'enfant nage avec une bouée.
llavero | porte-clés | Le traje un llavero de Sevilla. | Je lui ai rapporté un porte-clés de Séville.
bocacalle | rue qui débouche, rue à prendre | Gire en la segunda bocacalle. | Tournez à la deuxième rue.`,
      d: dial("Au point de vue", 1.14, "A=ana,B=diego", `A | ¿Has traído la cámara de fotos? | Tu as apporté l'appareil photo ?
B | Claro. Traigo todo lo necesario. | Bien sûr. J'apporte tout le nécessaire.
A | ¿Y el plano? | Et le plan ?
B | No lo necesito. Conozco cada calle. | Je n'en ai pas besoin. Je connais chaque rue.
A | Diego, llevamos una hora andando. | Diego, on marche depuis une heure.
B | Tranquila, el mirador está detrás de esta bocacalle. | Du calme, le point de vue est derrière cette rue.
A | Aquí solo hay un aparcamiento. | Ici, il n'y a qu'un parking.
B | Sí, pero mira qué vistas. | Oui, mais regarde quelle vue.`, `Qu'est-ce que Diego n'a pas apporté ? | Le plan | L'appareil photo | L'audioguide
Où arrivent-ils ? | À un parking | Au point de vue | À la plage`),
    }),
  ],
  mission: { titre: "Mission : décoller à l'heure", lieu: "Aeropuerto, mostrador 14", role: "aide les passagers perdus", lignes: [
    dit("Buenos días. ¿Adónde viaja?", "Bonjour. Où voyagez-vous ?"),
    libre("Dis où tu vas (Voy a… ou Viajo a…)", "(voy|viajo|viajare|a) \\S+", "Viajo a Canarias.", "¡Qué suerte! Allí hará sol.", "Quelle chance ! Là-bas, il fera soleil."),
    dit("¿Va a facturar la maleta?", "Vous allez enregistrer la valise ?"),
    choix(["Sí, solo esta.", "Póngala aquí, por favor.", "Mettez-la ici, s'il vous plaît."], ["No, solo llevo equipaje de mano.", "Perfecto, más rápido.", "Parfait, c'est plus rapide."], ["!Sí, quiero la factura de la maleta.", "¿La factura? ¿Quiere comprarla?", "La factura = la facture. Enregistrer = facturar."]),
    dit("Pesa veintiséis kilos. El máximo es veintitrés.", "Elle pèse vingt-six kilos. Le maximum est vingt-trois."),
    choix(["¿Y si saco los libros?", "Si saca los libros, no pagará nada.", "Si vous sortez les livres, vous ne paierez rien."], ["¿Cuánto tengo que pagar?", "Treinta euros. ¡O sacar los libros!", "Trente euros. Ou sortir les livres !"], ["!¿Y si sacaré los libros?", "¿Si sacará?", "Après si, le présent : si saco."]),
    dit("Muy bien. Aquí tiene su tarjeta de embarque.", "Très bien. Voici votre carte d'embarquement."),
    choix(["Gracias. ¿Cuál es la puerta de embarque?", "La B12, todo recto.", "La B12, tout droit."], ["!Gracias. ¿Cuál es la puerta de la bandeja?", "¿De la bandeja?", "Bandeja = bac. Embarquement = embarque."]),
    dit("Un momento… El vuelo está retrasado por la niebla.", "Un instant… Le vol est retardé à cause du brouillard."),
    choix(["¿A qué hora saldrá?", "Saldrá a las seis, si todo va bien.", "Il partira à six heures, si tout va bien."], ["!¿A qué hora salió?", "¡Todavía no ha salido!", "Il n'est pas encore parti : ¿A qué hora saldrá?"], ["Vaya. ¿Puedo cambiar el billete?", "Espere un poco, no será mucho.", "Attendez un peu, ce ne sera pas long."]),
    dit("Mientras espera, cuénteme: ¿qué hará allí?", "En attendant, racontez-moi : que ferez-vous là-bas ?"),
    libre("Dis ce que tu feras (Iré…, Visitaré…, Voy a…)", "(\\S+(re|remos)\\b|voy a \\S+|quiero \\S+)", "Visitaré la isla y nadaré mucho.", "¡Buen viaje! Y vuelva pronto.", "Bon voyage ! Et revenez vite."),
  ] },
});

// ───────────────────────────── 7. LA FÊTE ─────────────────────────────
window.QUARTIERS_A2.push({
  id: "fete", nom: "La Fiesta de Carmen", situation: "Inviter, raconter, faire connaissance", niveau: "A2", guide: "carmen", dessin: "fete", couleur: "#9b51e0",
  bonjour: ["¡Esta noche hay fiesta!", "Je pends la crémaillère ! On apprend à inviter, à dire non gentiment, à parler des gens et à raconter une bonne histoire."],
  lecons: [
    lecon("fete-1", "Inviter quelqu'un", "¿te apetece venir?", {
      r: redac("Une invitation", 25, "Écris un message pour inviter une amie à ta fête.", [
      ["Dis ce que tu organises", "\\b(fiesta|cena|cumpleanos|barbacoa|comida)\\b", "Hago una fiesta en mi casa."],
      ["Donne le jour et l'heure", "\\ba las? \\w+", "Es el sábado a las nueve."],
      ["Propose ou demande d'apporter quelque chose", "\\b(puedes|podrias|quieres|traes|trae|traer)\\b", "¿Puedes traer música?"],
      ["Demande une réponse", "\\b(vienes|puedes venir|dime|confirma|contesta)\\b", "Dime si vienes."]],
      "¡Hola, Ana! El sábado hago una fiesta en mi casa por mi cumpleaños. Empieza a las nueve. Yo preparo la cena. ¿Puedes traer música? Dime si vienes, por favor. ¡Un beso!",
      "Salut, Ana ! Samedi, je fais une fête chez moi pour mon anniversaire. Ça commence à neuf heures. Je prépare le dîner. Tu peux apporter de la musique ? Dis-moi si tu viens, s'il te plaît. Bises !"),
      n: [
        note("<b>¿Te apetece…?</b> = ça te dit de… ? Il marche comme gustar : <b>me apetece un café</b>, <b>¿te apetece ir al cine?</b> Et <b>quedar</b> = se donner rendez-vous : <b>quedamos a las ocho</b> (on se retrouve à huit heures).", "¿Te apetece venir a mi fiesta?", "Ça te dit de venir à ma fête ?",
          t("¿Te ___ cenar conmigo?", "Ça te dit de dîner avec moi ?", "apetece"),
          q("« On se retrouve à neuf heures » :", "Quedamos a las nueve. | Nos quedamos las nueve. | Encontramos a las nueve.")),
        note("Dire non sans vexer : <b>me encantaría, pero…</b> (j'adorerais, mais), <b>es que…</b> (c'est que…), <b>otro día, ¿vale?</b> Le « es que » espagnol annonce toujours une excuse !", "Me encantaría, pero es que trabajo.", "J'adorerais, mais c'est que je travaille.",
          q("Pour refuser gentiment :", "Me encantaría, pero no puedo. | No quiero. | Nunca."),
          o("C'est que je suis très fatigué.", "Es que estoy muy cansado.", "soy")),
      ],
      mots: `invitar | inviter | Quiero invitar a mis amigos. | Je veux inviter mes amis.
invitación | invitation | Gracias por la invitación. | Merci pour l'invitation.
invitado | invité | Mateo es mi invitado especial. | Mateo est mon invité spécial.
¿te apetece? | ça te dit ? | ¿Te apetece un helado? | Ça te dit, une glace ?
quedar | se retrouver, se donner rendez-vous | Podemos quedar a las ocho. | On peut se retrouver à huit heures.
me encantaría | j'adorerais | Me encantaría ir contigo. | J'adorerais aller avec toi.
es que | c'est que… (excuse) | Es que tengo que estudiar. | C'est que je dois étudier.
contigo | avec toi | Quiero bailar contigo. | Je veux danser avec toi.
ocupado | occupé | Hoy estoy muy ocupado. | Aujourd'hui, je suis très occupé.
excusa | excuse | ¡Es una mala excusa! | C'est une mauvaise excuse !
celebrar | fêter | Vamos a celebrar mi cumpleaños. | On va fêter mon anniversaire.
traer | apporter | ¿Puedo traer algo? | Je peux apporter quelque chose ?
globo | ballon (de fête) | Un globo rojo, por favor. | Un ballon rouge, s'il vous plaît.
vela | bougie | Falta una vela en la tarta. | Il manque une bougie sur le gâteau.
sorpresa | surprise | Es una fiesta sorpresa. | C'est une fête surprise.
preparar | préparer | Hay que preparar la cena. | Il faut préparer le dîner.
pasarlo bien | bien s'amuser | Vamos a pasarlo bien. | On va bien s'amuser.`,
      d: dial("Une bonne excuse", 1.14, "A=carmen,B=mateo", `A | Mateo, ¿te apetece venir a mi fiesta el sábado? | Mateo, ça te dit de venir à ma fête samedi ?
B | Me encantaría, pero es que trabajo. | J'adorerais, mais c'est que je travaille.
A | ¿Por la noche? | La nuit ?
B | Sí… hay muchos trenes. | Oui… il y a beaucoup de trains.
A | Mateo, no hay trenes después de las once. | Mateo, il n'y a pas de trains après onze heures.
B | Vale. Es que no sé bailar. | D'accord. C'est que je ne sais pas danser.
A | Perfecto. Yo tampoco. Quedamos a las diez. | Parfait. Moi non plus. On se retrouve à dix heures.`, `Quelle est la vraie raison de Mateo ? | Il ne sait pas danser | Il travaille | Il est malade
À quelle heure se retrouvent-ils ? | 22 h | 23 h | 20 h`),
    }),
    lecon("fete-2", "Décrire les gens", "se parece a su madre", {
      n: [
        note("<b>Ser</b> pour le caractère et le physique (es alta, es tímido), <b>estar</b> pour l'état du moment (está nerviosa), <b>tener</b> pour ce qu'on a (tiene el pelo largo), <b>llevar</b> pour ce qu'on porte (lleva gafas).", "Es alta, tiene el pelo rizado y lleva gafas.", "Elle est grande, elle a les cheveux bouclés et porte des lunettes.",
          q("Mi hermano ___ el pelo corto.", "tiene | es | está"),
          q("Ana ___ muy simpática.", "es | está | tiene")),
        note("<b>Parecer</b> = sembler : <b>parece cansado</b> (il a l'air fatigué). <b>Parecerse a</b> = ressembler à : <b>se parece a su padre</b>. Et <b>me parece que</b> = il me semble que.", "Marta se parece a su madre.", "Marta ressemble à sa mère.",
          t("Pablo se parece ___ su abuelo.", "Pablo ressemble à son grand-père.", "a"),
          q("« Tu as l'air content » :", "Pareces contento. | Te pareces contento. | Eres parecer contento.")),
      ],
      mots: `alegre | joyeux | Carmen es muy alegre. | Carmen est très joyeuse.
tímido | timide | Mateo es un poco tímido. | Mateo est un peu timide.
divertido | drôle, amusant | Tu primo es muy divertido. | Ton cousin est très drôle.
serio | sérieux | Mi jefe es demasiado serio. | Mon chef est trop sérieux.
inteligente | intelligent | Es una chica muy inteligente. | C'est une fille très intelligente.
guapo | beau | ¡Qué guapo estás hoy! | Que tu es beau aujourd'hui !
delgado | mince | Es alto y delgado. | Il est grand et mince.
pelo | cheveux | Tiene el pelo negro. | Il a les cheveux noirs.
rizado | bouclé | Me gusta tu pelo rizado. | J'aime tes cheveux bouclés.
rubio | blond | El chico rubio es Pablo. | Le garçon blond, c'est Pablo.
moreno | brun, bronzé | Mi novio es moreno. | Mon copain est brun.
barba | barbe | Javier lleva barba. | Javier porte la barbe.
parecer | sembler, avoir l'air | Va a parecer una broma. | Ça va avoir l'air d'une blague.
se parece a | il ressemble à | Se parece a un actor. | Il ressemble à un acteur.
primo | cousin | Mi primo vive en Lima. | Mon cousin vit à Lima.
tío | oncle, mec (familier) | Mi tío cuenta chistes malos. | Mon oncle raconte de mauvaises blagues.
soltero | célibataire | ¿Tu amigo está soltero? | Ton ami est célibataire ?`,
      d: dial("C'est qui, lui ?", 1.14, "A=ana,B=carmen", `A | Oye, ¿quién es ese chico alto? | Dis, c'est qui, ce grand garçon ?
B | ¿El moreno con barba? | Le brun avec une barbe ?
A | No, el que lleva la camisa roja. | Non, celui qui porte la chemise rouge.
B | ¡Ah! Es Diego, mi primo. | Ah ! C'est Diego, mon cousin.
A | Parece muy serio. | Il a l'air très sérieux.
B | ¿Serio? Lleva dos horas buscando sus gafas. | Sérieux ? Ça fait deux heures qu'il cherche ses lunettes.
A | Pero… si las tiene en la cabeza. | Mais… il les a sur la tête.`, `Comment est habillé Diego ? | En chemise rouge | En costume | En T-shirt noir
Où sont ses lunettes ? | Sur sa tête | Dans sa poche | À la maison`),
    }),
    lecon("fete-3", "Raconter une anecdote", "estaba bailando cuando…", {
      n: [
        note("La recette d'une anecdote : décor à l'imparfait (<b>estaba bailando</b>, j'étais en train de danser) + <b>cuando</b> + événement au passé simple (<b>se cayó la tarta</b>).", "Estaba bailando cuando se cayó la tarta.", "J'étais en train de danser quand le gâteau est tombé.",
          q("Estaba durmiendo cuando ___ mi madre.", "llamó | llamaba | llama"),
          t("___ cenando cuando se fue la luz. (nosotros)", "Nous étions en train de dîner quand la lumière s'est coupée.", "estábamos")),
        note("Réagir comme un vrai ami : <b>¿En serio?</b> (sérieux ?), <b>¡No me digas!</b> (pas possible !), <b>¡Qué risa!</b> (trop drôle !), <b>¡Qué vergüenza!</b> (la honte !), <b>¡Menos mal!</b> (heureusement !).", "¿En serio? ¡Qué vergüenza!", "Sérieux ? La honte !",
          q("Ton ami a retrouvé son chien perdu. Tu dis :", "¡Menos mal! | ¡Qué vergüenza! | ¡Qué pena!"),
          q("Il est tombé devant tout le monde :", "¡Qué vergüenza! | ¡Menos mal! | ¡Que te mejores!")),
      ],
      mots: `cuento | histoire, conte | Es un cuento para niños. | C'est un conte pour enfants.
contar | raconter, compter | Te voy a contar un secreto. | Je vais te raconter un secret.
secreto | secret | Es un secreto, ¿vale? | C'est un secret, d'accord ?
broma | blague, farce | Era una broma, perdona. | C'était une blague, pardon.
chiste | blague, histoire drôle | No entiendo el chiste. | Je ne comprends pas la blague.
reírse | rire | Es bueno reírse un poco. | C'est bien de rire un peu.
llorar | pleurer | No tienes que llorar. | Tu n'as pas à pleurer.
gritar | crier | No hace falta gritar. | Pas besoin de crier.
¿en serio? | sérieux ? | ¿En serio? No lo sabía. | Sérieux ? Je ne le savais pas.
¡no me digas! | pas possible ! | ¿Se casan? ¡No me digas! | Ils se marient ? Pas possible !
¡qué vergüenza! | la honte ! | Me caí delante de todos, ¡qué vergüenza! | Je suis tombé devant tout le monde, la honte !
¡menos mal! | heureusement ! | ¿Estás bien? ¡Menos mal! | Tu vas bien ? Heureusement !
miedo | peur | Tengo miedo de los perros. | J'ai peur des chiens.
susto | frayeur | ¡Qué susto me diste! | Tu m'as fait une de ces peurs !
enfadado | fâché | Mi hermano está enfadado. | Mon frère est fâché.
triste | triste | ¿Por qué estás triste? | Pourquoi es-tu triste ?
gracioso | drôle | Es un vídeo muy gracioso. | C'est une vidéo très drôle.`,
      d: dial("La catastrophe du gâteau", 1.16, "A=lucia,B=hugo", `A | ¿Sabes qué pasó en la fiesta de Carmen? | Tu sais ce qui s'est passé à la fête de Carmen ?
B | No, me fui a las doce. Cuéntame. | Non, je suis parti à minuit. Raconte.
A | Estábamos cantando cuando se fue la luz. | On était en train de chanter quand la lumière s'est coupée.
B | ¡No me digas! | Pas possible !
A | Mateo quería encontrar una vela y se cayó en la tarta. | Mateo voulait trouver une bougie et il est tombé dans le gâteau.
B | ¡Qué vergüenza! | La honte !
A | Lo mejor es que volvió la luz y él seguía comiendo. | Le mieux, c'est que la lumière est revenue et qu'il continuait à manger.`, `Que faisaient-ils quand la lumière s'est coupée ? | Ils chantaient | Ils dansaient | Ils dormaient
Où est tombé Mateo ? | Dans le gâteau | Dans l'escalier | Dans la piscine`),
    }),
    lecon("fete-4", "Souhaits et cadeaux", "espero que te guste", {
      n: [
        note("Premier contact avec le <b>subjonctif</b> : après <b>espero que</b> (j'espère que) ou juste <b>que</b> pour un souhait, on échange les voyelles, comme pour les ordres polis. Gusta → <b>espero que te guste</b>. Tienes → <b>que tengas un buen día</b>.", "¡Que tengas un buen viaje!", "Fais un bon voyage !",
          q("« J'espère que ça te plaira » :", "Espero que te guste. | Espero que te gusta. | Espero te gustar."),
          t("¡Que lo ___ bien! (pasar, tú)", "Amuse-toi bien !", "pases")),
        note("Se marier, se fâcher, devenir : <b>casarse con</b> (se marier avec), <b>enamorarse de</b> (tomber amoureux de), <b>ponerse</b> + adjectif (devenir : <b>ponerse rojo</b>). Le petit mot change souvent par rapport au français.", "Ana se casa con Diego.", "Ana se marie avec Diego.",
          t("Me he enamorado ___ ti.", "Je suis tombé amoureux de toi.", "de"),
          q("« Il devient rouge » :", "Se pone rojo. | Se casa rojo. | Se hace el rojo.")),
      ],
      mots: `¡felicidades! | félicitations !, joyeux anniversaire ! | ¡Felicidades por tu nuevo piso! | Félicitations pour ton nouvel appartement !
¡enhorabuena! | félicitations ! | ¿Tienes trabajo? ¡Enhorabuena! | Tu as du travail ? Félicitations !
espero que te guste | j'espère que ça te plaira | Toma, espero que te guste. | Tiens, j'espère que ça te plaira.
que tengas suerte | bonne chance | Adiós, y que tengas suerte. | Au revoir, et bonne chance.
brindar | trinquer | Vamos a brindar por Carmen. | On va trinquer à Carmen.
¡salud! | santé ! | Un brindis: ¡salud! | Un toast : santé !
abrir el regalo | ouvrir le cadeau | ¿Puedo abrir el regalo? | Je peux ouvrir le cadeau ?
regalar | offrir | Le voy a regalar un libro. | Je vais lui offrir un livre.
boda | mariage | La boda es en junio. | Le mariage est en juin.
casarse | se marier | Quieren casarse en la playa. | Ils veulent se marier sur la plage.
pareja | couple, compagnon | Vino con su pareja. | Il est venu avec sa compagne.
marido | mari | Mi marido cocina muy bien. | Mon mari cuisine très bien.
esposa | épouse | Su esposa es peruana. | Son épouse est péruvienne.
bebé | bébé | El bebé duerme por fin. | Le bébé dort enfin.
enamorado | amoureux | Pablo está enamorado. | Pablo est amoureux.
amistad | amitié | La amistad es importante. | L'amitié, c'est important.
futuro | futur, avenir | Pienso mucho en el futuro. | Je pense beaucoup à l'avenir.`,
      l: lect("Le mot de Carmen", "Queridos amigos: gracias por venir a mi fiesta. Lo pasé genial. Hace un año, cuando llegué a Los Naranjos, no conocía a nadie. Vivía sola en un piso vacío y estaba un poco triste. Hoy tengo la casa llena de gente, de ruido y de platos sucios. Mateo: no te preocupes por la tarta. Diego: he encontrado tus gafas en la nevera. Pablo: el vecino de abajo quiere hablar contigo. Espero que podamos repetirlo pronto. ¡Un abrazo a todos! Carmen.", "Chers amis, merci d'être venus à ma fête. Je me suis super bien amusée. Il y a un an, quand je suis arrivée à Los Naranjos, je ne connaissais personne. Je vivais seule dans un appartement vide et j'étais un peu triste. Aujourd'hui, j'ai la maison pleine de gens, de bruit et d'assiettes sales. Mateo : ne t'inquiète pas pour le gâteau. Diego : j'ai trouvé tes lunettes dans le frigo. Pablo : le voisin du dessous veut te parler. J'espère qu'on pourra recommencer bientôt. Je vous embrasse tous ! Carmen.", `Comment était la vie de Carmen il y a un an ? | Solitaire | Pleine de fêtes | Très riche
Où étaient les lunettes de Diego ? | Dans le frigo | Sur sa tête | Dans le gâteau
Que veut Carmen ? | Refaire une fête | Déménager | Vendre l'appartement`),
    }),
    lecon("fete-5", "Préparer et ranger", "nos falta un poquito", {
      n: [
        note("Pour dire que c'est petit, mignon ou gentil, l'espagnol ajoute <b>-ito</b> ou <b>-ita</b> : regalo → <b>regalito</b>, casa → <b>casita</b>, un poco → <b>un poquito</b>. Avec un prénom, c'est affectueux : <b>Anita</b>. Un café devient <b>un cafecito</b>.", "¿Quieres un poquito de tarta?", "Tu veux un petit peu de gâteau ?",
          q("Un petit cadeau :", "un regalito | un regalito pequeña | un regalazo"),
          e("un petit peu", "un poquito | un poquitín", "un p…")),
        note("<b>Faltar</b> (manquer), <b>sobrar</b> (être en trop) et <b>quedar</b> (rester) marchent comme gustar : c'est la chose qui commande. <b>Falta pan</b> (il manque du pain), <b>faltan dos sillas</b> (il manque deux chaises), <b>nos queda una hora</b> (il nous reste une heure).", "Faltan vasos y sobra comida.", "Il manque des verres et il y a trop à manger.",
          t("___ tres invitados. (faltar)", "Il manque trois invités.", "faltan"),
          t("Me ___ diez euros. (quedar)", "Il me reste dix euros.", "quedan")),
      ],
      mots: `papel de regalo | papier cadeau | Se acabó el papel de regalo. | Il n'y a plus de papier cadeau.
lazo | nœud, ruban | Pon un lazo rojo en la caja. | Mets un nœud rouge sur la boîte.
confeti | confettis | Hay confeti en mi pelo. | J'ai des confettis dans les cheveux.
guirnalda | guirlande | Cuelga la guirnalda en el salón. | Accroche la guirlande dans le salon.
matasuellos | langue de belle-mère (serpentin) | El niño sopla el matasuellos. | L'enfant souffle dans la langue de belle-mère.
pajita | paille (pour boire) | Un zumo con pajita, por favor. | Un jus avec une paille, s'il vous plaît.
vaso de plástico | gobelet en plastique | Solo queda un vaso de plástico. | Il ne reste qu'un gobelet en plastique.
lista de música | playlist | Pablo prepara la lista de música. | Pablo prépare la playlist.
juego de mesa | jeu de société | Trae un juego de mesa. | Apporte un jeu de société.
adivinanza | devinette | Te digo una adivinanza. | Je te dis une devinette.
recoger la mesa | débarrasser la table | Vamos a recoger la mesa. | On va débarrasser la table.
bolsa de basura | sac-poubelle | Necesito otra bolsa de basura. | J'ai besoin d'un autre sac-poubelle.
recogedor | pelle (balai) | La escoba y el recogedor están ahí. | Le balai et la pelle sont là.
un poquito | un petit peu | Espera un poquito. | Attends un petit peu.
regalito | petit cadeau | Te he traído un regalito. | Je t'ai apporté un petit cadeau.
sobran | il y en a en trop | Sobran cuatro sillas. | Il y a quatre chaises en trop.`,
      d: dial("Avant la fête", 1.14, "A=carmen,B=pablo", `A | ¿Qué falta, Pablo? | Qu'est-ce qu'il manque, Pablo ?
B | Faltan vasos y sobran sillas. | Il manque des verres et il y a trop de chaises.
A | ¿Y la lista de música? | Et la playlist ?
B | Ya está. Tres horas de flamenco. | C'est prêt. Trois heures de flamenco.
A | ¿Solo flamenco? | Seulement du flamenco ?
B | No, también hay un poquito de salsa. | Non, il y a aussi un petit peu de salsa.
A | ¿Y quién va a recoger la mesa después? | Et qui va débarrasser la table après ?
B | Uy, qué tarde es. ¡Me voy! | Oh là là, qu'il est tard. Je m'en vais !`, `Qu'est-ce qu'il manque ? | Des verres | Des chaises | De la musique
Que fait Pablo quand on parle de ranger ? | Il s'en va | Il aide | Il danse`),
    }),
  ],
  mission: { titre: "Mission : à la fête", lieu: "Chez Carmen, 22 h", role: "fête son nouvel appartement", lignes: [
    dit("¡Has venido! ¡Qué alegría! Pasa, pasa.", "Tu es venu ! Quelle joie ! Entre, entre."),
    choix(["¡Felicidades por el piso! Es para ti.", "¿Un regalo? ¡No hacía falta!", "Un cadeau ? Il ne fallait pas !"], ["!¡Que te mejores!", "¿Que me mejore? ¡Estoy muy bien!", "C'est pour les malades ! Ici : ¡felicidades!"], ["Gracias por la invitación.", "¡Gracias a ti por venir!", "Merci à toi d'être venu !"]),
    dit("¿Puedo abrirlo ahora?", "Je peux l'ouvrir maintenant ?"),
    choix(["Claro, espero que te guste.", "¡Un espejo! ¡Me encanta!", "Un miroir ! J'adore !"], ["!Claro, espero que te gusta.", "¿Gusta… o guste?", "Après espero que, on échange la voyelle : guste."]),
    dit("Oye, ¿ves a esa chica? Es Marta. ¿La conoces?", "Dis, tu vois cette fille ? C'est Marta. Tu la connais ?"),
    libre("Réponds et décris-la, ou dis que non", "(si|no|conozco|parece|es|tiene|lleva)", "No, no la conozco. Parece simpática.", "Lo es. ¡Y baila muy bien!", "Elle l'est. Et elle danse très bien !"),
    dit("¿Te apetece bailar?", "Ça te dit de danser ?"),
    choix(["¡Sí, me encantaría!", "¡Vamos, es mi canción!", "Allons-y, c'est ma chanson !"], ["Es que no sé bailar…", "¡Nadie sabe! Vamos.", "Personne ne sait ! Allez."], ["!No, tengo hambriento.", "¿Tienes… hambriento?", "J'ai faim : tengo hambre. Et pour refuser : es que…"]),
    dit("Cuéntame algo divertido. ¿Qué te pasó esta semana?", "Raconte-moi un truc drôle. Qu'est-ce qui t'est arrivé cette semaine ?"),
    libre("Raconte (Estaba… cuando… / El lunes…)", "\\S+ \\S+ \\S+", "Estaba comiendo cuando se cayó mi móvil en la sopa.", "¿En serio? ¡Qué risa!", "Sérieux ? Trop drôle !"),
    dit("Bueno, vamos a brindar. ¡Por los amigos!", "Bon, on va trinquer. Aux amis !"),
    choix(["¡Salud!", "¡Salud, y gracias por todo!", "Santé, et merci pour tout !"], ["!¡Receta médica!", "¿Estás enfermo?", "Pour trinquer, on dit : ¡salud!"]),
  ] },
});
})();
