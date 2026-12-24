// Los Naranjos (A2), 2/3 : la banque, la poste, le sport. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;

// ───────────────────────────── 3. LA BANQUE ─────────────────────────────
window.QUARTIERS_A2.push({
  id: "banque", nom: "El Banco Azul", situation: "Compte, carte, retrait", niveau: "A2", guide: "mateo", dessin: "banque", couleur: "#3f6fd0",
  bonjour: ["¡Bienvenido al Banco Azul!", "Les nombres, c'est mon truc, tu te souviens ? Ici : ouvrir un compte, retirer de l'argent et ne pas perdre sa carte."],
  lecons: [
    lecon("banque-1", "Ouvrir un compte", "me gustaría abrir", {
      n: [
        note("Pour demander poliment : <b>me gustaría</b> (j'aimerais), <b>querría</b> ou <b>quisiera</b> (je voudrais), <b>¿podría…?</b> (pourriez-vous). Toujours suivi de l'infinitif.", "Me gustaría abrir una cuenta.", "J'aimerais ouvrir un compte.",
          t("Me ___ hablar con el director.", "J'aimerais parler avec le directeur.", "gustaría"),
          q("Le plus poli :", "¿Podría ayudarme? | ¡Ayúdame! | ¿Me ayudas?")),
        note("<b>Me</b>, <b>te</b>, <b>le</b>, <b>nos</b>, <b>os</b>, <b>les</b> = à moi, à toi, à lui ou à vous (usted)… <b>Le doy mi pasaporte</b> = je vous donne mon passeport. Comme lo et la : avant le verbe, ou collé à l'infinitif.", "¿Me da su dirección, por favor?", "Vous me donnez votre adresse, s'il vous plaît ?",
          t("Señora, ¿___ doy mi pasaporte?", "Madame, je vous donne mon passeport ?", "le"),
          q("« Il nous écrit » :", "Nos escribe. | Los escribe. | Escribe nos.")),
      ],
      mots: `cuenta bancaria | compte bancaire | Necesito una cuenta bancaria. | J'ai besoin d'un compte bancaire.
abrir | ouvrir | Quiero abrir una cuenta. | Je veux ouvrir un compte.
cerrar | fermer | El banco va a cerrar. | La banque va fermer.
me gustaría | j'aimerais | Me gustaría hablar con usted. | J'aimerais parler avec vous.
documento | document | ¿Tiene algún documento? | Vous avez un document ?
firma | signature | Falta su firma aquí. | Il manque votre signature ici.
firmar | signer | ¿Dónde tengo que firmar? | Où dois-je signer ?
formulario | formulaire | Este formulario es muy largo. | Ce formulaire est très long.
rellenar | remplir | Hay que rellenar esta hoja. | Il faut remplir cette feuille.
fecha | date | ¿Cuál es su fecha de nacimiento? | Quelle est votre date de naissance ?
nacimiento | naissance | Mi lugar de nacimiento es Lyon. | Mon lieu de naissance est Lyon.
correo electrónico | adresse e-mail | Este es mi correo electrónico. | Voici mon adresse e-mail.
oficina | bureau, agence | La oficina abre a las nueve. | L'agence ouvre à neuf heures.
ventanilla | guichet | Pase a la ventanilla tres. | Passez au guichet trois.
sueldo | salaire | Mi sueldo llega el día treinta. | Mon salaire arrive le trente.
joven | jeune | Es una cuenta para gente joven. | C'est un compte pour les jeunes.`,
      d: dial("Un nouveau client", 1.1, "A=mateo,B=marta", `A | Buenos días, ¿en qué puedo ayudarla? | Bonjour, en quoi puis-je vous aider ?
B | Me gustaría abrir una cuenta. | J'aimerais ouvrir un compte.
A | Muy bien. ¿Me da su pasaporte, por favor? | Très bien. Vous me donnez votre passeport, s'il vous plaît ?
B | Aquí tiene. ¿Cuánto cuesta al mes? | Voici. Combien ça coûte par mois ?
A | Nada, es gratis para la gente joven. | Rien, c'est gratuit pour les jeunes.
B | ¡Gracias por lo de joven! ¿Dónde firmo? | Merci pour le « jeune » ! Où est-ce que je signe ?`, `Que veut Marta ? | Ouvrir un compte | Changer de l'argent | Fermer un compte
Combien coûte le compte ? | Rien | Cinq euros par mois | Trente euros`),
    }),
    lecon("banque-2", "Au distributeur", "saca dinero", {
      n: [
        note("<b>Estar</b> + <b>-ando / -iendo</b> = être en train de. <b>Seguir</b> + -ando / -iendo = continuer à : <b>sigo esperando</b> = j'attends toujours.", "Sigo buscando un cajero.", "Je cherche toujours un distributeur.",
          t("Sigue ___ el cajero. (usar)", "Il continue à utiliser le distributeur.", "usando"),
          q("« J'attends toujours » :", "Sigo esperando. | Sigo esperar. | Soy esperando.")),
        note("Quand <b>le</b> rencontre <b>lo</b> ou <b>la</b>, le devient <b>se</b> : « le lo doy » est impossible, on dit <b>se lo doy</b> (je le lui donne). Avec me et te, rien ne change : <b>me lo da</b>, <b>te la doy</b>.", "¿La tarjeta? Se la doy ahora.", "La carte ? Je vous la donne maintenant.",
          q("« Je le lui donne » :", "Se lo doy. | Le lo doy. | Lo le doy."),
          t("¿El dinero? Te ___ doy mañana.", "L'argent ? Je te le donne demain.", "lo")),
      ],
      mots: `sacar dinero | retirer de l'argent | Voy a sacar dinero del cajero. | Je vais retirer de l'argent au distributeur.
ingresar | déposer (de l'argent) | Quiero ingresar cien euros. | Je veux déposer cent euros.
tarjeta de crédito | carte de crédit | ¿Aceptan tarjeta de crédito? | Vous acceptez la carte de crédit ?
pin | code secret | He olvidado mi pin. | J'ai oublié mon code secret.
código | code | El código tiene cuatro números. | Le code a quatre chiffres.
introducir | introduire, saisir | Tiene que introducir la tarjeta. | Vous devez introduire la carte.
pulsar | appuyer sur | Hay que pulsar el botón verde. | Il faut appuyer sur le bouton vert.
botón | bouton | ¿Qué botón es? | C'est quel bouton ?
pantalla | écran | La pantalla está negra. | L'écran est noir.
cantidad | montant, quantité | Escriba la cantidad. | Écrivez le montant.
recibo | reçu | ¿Quiere un recibo? | Vous voulez un reçu ?
comisión | commission, frais | La comisión es de dos euros. | Les frais sont de deux euros.
sigo esperando | j'attends toujours | Sigo esperando mi tarjeta. | J'attends toujours ma carte.
se lo doy | je le lui donne, je vous le donne | Un momento, se lo doy ahora. | Un instant, je vous le donne maintenant.
bloqueado | bloqué | Mi móvil está bloqueado. | Mon portable est bloqué.
fuera de servicio | hors service | El cajero está fuera de servicio. | Le distributeur est hors service.`,
      d: dial("Le distributeur têtu", 1.1, "A=pablo,B=mateo", `A | ¡Mateo! El cajero no me da el dinero. | Mateo ! Le distributeur ne me donne pas l'argent.
B | ¿Has introducido bien el pin? | Tu as bien saisi le code ?
A | Creo que sí. Tres veces. | Je crois que oui. Trois fois.
B | ¿Tres veces? Entonces tu tarjeta está bloqueada. | Trois fois ? Alors ta carte est bloquée.
A | ¿Y mi recibo? | Et mon reçu ?
B | Lee el recibo: «Pin incorrecto». | Lis le reçu : « Code incorrect ».
A | Ah. Era el pin del móvil… | Ah. C'était le code du portable…`, `Pourquoi la carte est-elle bloquée ? | Trois mauvais codes | Plus d'argent | Elle est cassée
Quel code a-t-il utilisé ? | Celui de son portable | Celui de sa mère | Sa date de naissance`),
    }),
    lecon("banque-3", "J'ai perdu ma carte", "la perdí ayer", {
      r: redac("Carte perdue", 20, "Tu as perdu ta carte. Écris à ta banque : ce qui s'est passé, où, et ce que tu veux.", [
      ["Dis que tu as perdu ta carte", "\\bhe perdido\\b|\\bperdi\\b", "He perdido mi tarjeta."],
      ["Dis où ou quand", "\\b(en|ayer|esta manana|anoche|hoy)\\b", "La perdí ayer en el metro."],
      ["Demande de la bloquer ou d'en avoir une autre", "\\bbloque\\w*|\\b(otra|nueva) tarjeta\\b|\\btarjeta nueva\\b", "Quiero bloquear la tarjeta."]],
      "Buenas tardes. He perdido mi tarjeta esta mañana en el metro. Quiero bloquear la tarjeta y pedir una tarjeta nueva. ¿Qué tengo que hacer? Gracias.",
      "Bonjour. J'ai perdu ma carte ce matin dans le métro. Je veux bloquer la carte et en demander une nouvelle. Que dois-je faire ? Merci."),
      n: [
        note("Le <b>passé simple</b> sert tout le temps à l'oral, pour un moment terminé : ayer, el lunes, en 2020. Verbes en -ar : <b>-é, -aste, -ó, -amos, -asteis, -aron</b>. Hablé = j'ai parlé (hier).", "Ayer pagué con tarjeta.", "Hier, j'ai payé par carte.",
          t("Ayer ___ con el banco. (hablar, yo)", "Hier, j'ai parlé avec la banque.", "hablé"),
          q("Hoy / esta semana → he comprado. Ayer → …", "compré | he comprado | compro")),
        note("Verbes en -er et -ir : <b>-í, -iste, -ió, -imos, -isteis, -ieron</b>. Perdí = j'ai perdu, salió = il est sorti. Attention à l'accent : <b>hablo</b> = je parle, <b>habló</b> = il a parlé.", "Perdí la cartera el lunes.", "J'ai perdu mon portefeuille lundi.",
          t("El lunes ___ la tarjeta. (perder, yo)", "Lundi, j'ai perdu la carte.", "perdí"),
          q("« Il a parlé » :", "habló | hablo | hablé")),
      ],
      mots: `perder | perdre | No quiero perder el tren. | Je ne veux pas perdre (rater) le train.
perdí | j'ai perdu | Perdí las llaves ayer. | J'ai perdu les clés hier.
robar | voler (dérober) | Me quieren robar el bolso. | On veut me voler mon sac.
ladrón | voleur | El ladrón salió corriendo. | Le voleur est parti en courant.
encontré | j'ai trouvé | Encontré veinte euros en la calle. | J'ai trouvé vingt euros dans la rue.
pasó | il s'est passé | ¿Qué pasó anoche? | Que s'est-il passé hier soir ?
anoche | hier soir | Anoche salí con Marta. | Hier soir, je suis sorti avec Marta.
la semana pasada | la semaine dernière | Llegué la semana pasada. | Je suis arrivé la semaine dernière.
hace dos días | il y a deux jours | La usé hace dos días. | Je l'ai utilisée il y a deux jours.
bloquear | bloquer | Hay que bloquear la tarjeta. | Il faut bloquer la carte.
denuncia | plainte (police) | Tengo que poner una denuncia. | Je dois porter plainte.
policía | police | La policía llegó pronto. | La police est arrivée vite.
comisaría | commissariat | La comisaría está cerca. | Le commissariat est près d'ici.
bolsillo | poche | Estaba en mi bolsillo. | C'était dans ma poche.
nervioso | nerveux, stressé | Estoy un poco nervioso. | Je suis un peu stressé.
cuanto antes | dès que possible | Llame al banco cuanto antes. | Appelez la banque dès que possible.`,
      d: dial("Où est ma carte ?", 1.12, "A=diego,B=mateo", `A | Perdí mi tarjeta. ¡Me la robaron! | J'ai perdu ma carte. On me l'a volée !
B | Tranquilo. ¿Cuándo la usaste? | Du calme. Quand l'as-tu utilisée ?
A | Anoche, en La Cazuela. Pagué la cena. | Hier soir, à La Cazuela. J'ai payé le dîner.
B | ¿Y después? | Et après ?
A | Volví a casa en taxi. | Je suis rentré en taxi.
B | ¿Miraste en el bolsillo de la chaqueta? | Tu as regardé dans la poche de ta veste ?
A | A ver… ¡Aquí está! No la bloquees, por favor. | Voyons… La voilà ! Ne la bloque pas, s'il te plaît.`, `Où Diego a-t-il payé hier soir ? | Au restaurant | Au cinéma | À la gare
Où était la carte ? | Dans sa veste | Dans le taxi | Chez le voleur`),
    }),
    lecon("banque-4", "Acheter, vendre, économiser", "vale la pena", {
      n: [
        note("Les grands nombres : <b>cien</b> tout seul, mais <b>ciento uno</b>. Puis doscientos, trescientos, <b>quinientos</b> (500), <b>setecientos</b> (700), <b>novecientos</b> (900). <b>Mil</b> = mille, <b>dos mil</b>, <b>un millón de</b> euros. Les centaines s'accordent : doscient<b>as</b> libras.", "El coche cuesta dos mil quinientos euros.", "La voiture coûte deux mille cinq cents euros.",
          q("500 se dit :", "quinientos | cincocientos | cincuenta"),
          e("mille euros", "mil euros | 1000 euros", "m… euros")),
        note("<b>Acabar de</b> + infinitif = venir de : <b>acabo de pagar</b> = je viens de payer. <b>Volver a</b> + infinitif = refaire : <b>vuelvo a llamar</b> = je rappelle.", "Acabo de comprar una bici.", "Je viens d'acheter un vélo.",
          t("Acabo ___ llegar.", "Je viens d'arriver.", "de"),
          q("« Je recompte » :", "Vuelvo a contar. | Acabo de contar. | Vuelvo contar.")),
      ],
      mots: `ahorrar | économiser | Quiero ahorrar para un viaje. | Je veux économiser pour un voyage.
ahorros | économies | Mis ahorros están en el banco. | Mes économies sont à la banque.
gastar | dépenser | No me gusta gastar mucho. | Je n'aime pas beaucoup dépenser.
ganar | gagner | Voy a ganar más dinero. | Je vais gagner plus d'argent.
prestar | prêter | ¿Me puedes prestar diez euros? | Tu peux me prêter dix euros ?
devolver | rendre | Tengo que devolver el libro. | Je dois rendre le livre.
deber | devoir (de l'argent) | No quiero deber dinero a nadie. | Je ne veux devoir d'argent à personne.
vender | vendre | Voy a vender mi coche. | Je vais vendre ma voiture.
préstamo | prêt | El banco me da un préstamo. | La banque m'accorde un prêt.
transferencia | virement | La transferencia llega mañana. | Le virement arrive demain.
factura | facture | Falta la factura de la luz. | Il manque la facture d'électricité.
mil | mille | Este sofá cuesta mil euros. | Ce canapé coûte mille euros.
doscientos | deux cents | Tengo doscientos euros. | J'ai deux cents euros.
quinientos | cinq cents | El alquiler son quinientos euros. | Le loyer, c'est cinq cents euros.
millón | million | Ganó un millón de euros. | Il a gagné un million d'euros.
acabo de | je viens de | Acabo de pagar la factura. | Je viens de payer la facture.
vale la pena | ça vaut la peine | Es caro, pero vale la pena. | C'est cher, mais ça vaut la peine.`,
      l: lect("La tirelire de Diego", "Diego quiere comprar una moto. Cuesta dos mil euros y él solo tiene setecientos. Hace un mes, decidió ahorrar. Primero, dejó de tomar taxis. Después, vendió su guitarra vieja por ciento cincuenta euros. El sábado pasado, su abuela le prestó quinientos. «Me los devuelves cuando puedas», le dijo. Ahora le falta poco. Pero ayer vio una guitarra nueva en una tienda… y la compró.", "Diego veut acheter une moto. Elle coûte deux mille euros et lui n'en a que sept cents. Il y a un mois, il a décidé d'économiser. D'abord, il a arrêté de prendre des taxis. Ensuite, il a vendu sa vieille guitare cent cinquante euros. Samedi dernier, sa grand-mère lui a prêté cinq cents euros. « Tu me les rends quand tu peux », lui a-t-elle dit. Maintenant, il ne lui manque pas grand-chose. Mais hier, il a vu une guitare neuve dans un magasin… et il l'a achetée.", `Combien coûte la moto ? | 2 000 euros | 700 euros | 1 500 euros
Qui lui a prêté de l'argent ? | Sa grand-mère | La banque | Un ami
Qu'a-t-il acheté finalement ? | Une guitare | La moto | Un taxi`),
    }),
    lecon("banque-5", "Payer et compter", "¿tiene suelto?", {
      n: [
        note("<b>Ya</b> = déjà, <b>todavía no</b> = pas encore, <b>ya no</b> = ne… plus, <b>todavía</b> = encore. Deux couples à apprendre ensemble : <b>ya he pagado</b> / <b>todavía no he pagado</b>, et <b>todavía trabajo aquí</b> / <b>ya no trabajo aquí</b>.", "Ya no uso monedas.", "Je n'utilise plus de pièces.",
          q("« Je n'ai plus d'argent » :", "Ya no tengo dinero. | Todavía no tengo dinero. | No ya tengo dinero."),
          t("___ no ha llegado el dinero.", "L'argent n'est pas encore arrivé.", "todavía | aún")),
        note("<b>Al</b> + infinitif = en faisant, au moment de : <b>al pagar</b> (en payant), <b>al salir</b> (en sortant). C'est plus court que « cuando » + verbe, et il n'y a rien à conjuguer.", "Al salir, cierra la puerta.", "En sortant, ferme la porte.",
          t("Me di cuenta ___ pagar.", "Je m'en suis rendu compte en payant.", "al"),
          q("« En arrivant à la maison » :", "al llegar a casa | en llegar a casa | llegado a casa")),
      ],
      mots: `cuenta conjunta | compte joint | Tenemos una cuenta conjunta. | Nous avons un compte joint.
suelto | monnaie, petites pièces | No tengo suelto. | Je n'ai pas de monnaie.
cambio de moneda | change | Hay una oficina de cambio de moneda. | Il y a un bureau de change.
moneda extranjera | monnaie étrangère | No aceptan moneda extranjera. | Ils n'acceptent pas la monnaie étrangère.
cajera | caissière | La cajera cuenta los billetes. | La caissière compte les billets.
clave | code | He olvidado la clave. | J'ai oublié le code.
titular de la cuenta | titulaire du compte | ¿Es usted el titular de la cuenta? | Êtes-vous le titulaire du compte ?
casilla | case (à cocher) | Marque esta casilla. | Cochez cette case.
en mayúsculas | en majuscules | Escriba su nombre en mayúsculas. | Écrivez votre nom en majuscules.
cita previa | rendez-vous (pris à l'avance) | Hay que pedir cita previa. | Il faut prendre rendez-vous.
justificante | justificatif | ¿Me da un justificante? | Vous me donnez un justificatif ?
por error | par erreur | Pagué dos veces por error. | J'ai payé deux fois par erreur.
rebaja | réduction, rabais | Me hicieron una rebaja. | On m'a fait un rabais.
grapa | agrafe | El papel tiene una grapa. | Le papier a une agrafe.
clip | trombone | Pon un clip en las facturas. | Mets un trombone sur les factures.
archivador | classeur | Guardo todo en un archivador. | Je range tout dans un classeur.`,
      d: dial("Le café à un euro", 1.14, "A=lucia,B=javier", `A | Es un euro con veinte. | Ça fait un euro vingt.
B | ¿Puedo pagar en efectivo? | Je peux payer en espèces ?
A | Claro que sí. | Bien sûr que oui.
B | Tome, un billete de cien. | Tenez, un billet de cent.
A | ¿No tiene suelto? | Vous n'avez pas de monnaie ?
B | Ya no. Al salir de casa, lo puse todo en la hucha. | Plus maintenant. En sortant de chez moi, j'ai tout mis dans la tirelire.
A | Pues hoy invita la casa. | Eh bien aujourd'hui, c'est la maison qui offre.
B | ¡Entonces póngame también una tostada! | Alors mettez-moi aussi une tartine !`, `Pourquoi Javier n'a-t-il pas de monnaie ? | Elle est dans sa tirelire | Il l'a perdue | Il a tout dépensé
Qui paie le café, finalement ? | Personne, il est offert | Javier, avec cent euros | Un autre client`),
    }),
  ],
  mission: { titre: "Mission : au guichet", lieu: "Banco Azul", role: "te reçoit au guichet", lignes: [
    dit("Buenos días. ¿En qué puedo ayudarle?", "Bonjour. En quoi puis-je vous aider ?"),
    choix(["Me gustaría abrir una cuenta.", "Con mucho gusto.", "Avec grand plaisir."], ["Querría una tarjeta de crédito.", "Primero abrimos una cuenta.", "On ouvre d'abord un compte."], ["!Me gustaría abrir una ventana.", "¿Tiene calor?", "Ventana = fenêtre. Un compte = una cuenta."]),
    dit("¿Tiene su pasaporte?", "Vous avez votre passeport ?"),
    choix(["Sí, se lo doy.", "Gracias.", "Merci."], ["!Sí, le lo doy.", "¿Le lo?", "Le + lo → se lo : se lo doy."], ["!Sí, lo como.", "¡No se lo coma!", "Lo como = je le mange. Je vous le donne : se lo doy."]),
    dit("¿Dónde vive?", "Où habitez-vous ?"),
    libre("Dis où tu habites (Vivo en…)", "vivo en \\S+", "Vivo en Los Naranjos.", "Muy bien. Firme aquí, por favor.", "Très bien. Signez ici, s'il vous plaît."),
    dit("¿Ha tenido antes una cuenta en España?", "Vous avez déjà eu un compte en Espagne ?"),
    choix(["No, es la primera vez.", "Perfecto, es muy fácil.", "Parfait, c'est très facile."], ["No, llegué la semana pasada.", "¡Bienvenido!", "Bienvenue !"], ["!No, llego la semana pasada.", "¿Llega… en el pasado?", "La semaine dernière, c'est fini : llegué."]),
    dit("¡Ay! ¿Qué pasa? Está muy nervioso.", "Oh ! Que se passe-t-il ? Vous êtes très stressé."),
    choix(["¡Perdí mi cartera!", "Tranquilo. ¿Dónde la vio por última vez?", "Du calme. Où l'avez-vous vue pour la dernière fois ?"], ["!¡Perdió mi cartera!", "¿Quién? ¿Yo?", "Perdió = il ou vous avez perdu. Moi : perdí."], ["!¡Vendí mi cartera!", "¿A quién?", "Vendí = j'ai vendu. J'ai perdu : perdí."]),
    dit("Mire: está aquí, en el suelo. ¿Es suya?", "Regardez : il est ici, par terre. C'est le vôtre ?"),
    libre("Confirme et remercie", "(si|gracias|mia)", "¡Sí, es mía! Muchas gracias.", "De nada. ¡Y cuidado con el pin!", "De rien. Et attention au code !"),
  ] },
});

// ───────────────────────────── 4. LA POSTE ─────────────────────────────
window.QUARTIERS_A2.push({
  id: "poste", nom: "Correos", situation: "Envoyer un colis, raconter hier", niveau: "A2", guide: "lucia", dessin: "poste", couleur: "#d9323c",
  bonjour: ["¡Hola! Tengo un paquete enorme.", "Je t'accompagne à la poste : j'envoie du jambon à ma sœur. Au programme : les colis, les lettres et ce que tu as fait hier."],
  lecons: [
    lecon("poste-1", "Envoyer un colis", "¿cuánto tarda?", {
      n: [
        note("<b>Tardar</b> = mettre du temps : <b>¿Cuánto tarda?</b> (combien de temps ça met ?). <b>Tarda tres días</b> = ça met trois jours. Un seul mot là où le français en met cinq !", "El paquete tarda dos días.", "Le colis met deux jours.",
          o("Combien de temps met la lettre ?", "¿Cuánto tarda la carta?", "tiempo"),
          t("La carta ___ una semana.", "La lettre met une semaine.", "tarda")),
        note("Les verbes à « bottillon » : au présent, la voyelle change sauf avec nosotros et vosotros. p<b>e</b>nsar → p<b>ie</b>nso, enc<b>o</b>ntrar → enc<b>ue</b>ntro, p<b>e</b>dir → p<b>i</b>do. Mais : pensamos, encontramos, pedimos.", "No encuentro la dirección.", "Je ne trouve pas l'adresse.",
          q("« Je pense » :", "pienso | penso | piensamos"),
          q("« Nous trouvons » :", "encontramos | encuentramos | encuentran")),
      ],
      mots: `enviar | envoyer | Quiero enviar este paquete. | Je veux envoyer ce colis.
recibir | recevoir | Me gusta recibir cartas. | J'aime recevoir des lettres.
sobre | enveloppe | El sobre es demasiado pequeño. | L'enveloppe est trop petite.
sello | timbre | Un sello para Francia, por favor. | Un timbre pour la France, s'il vous plaît.
postal | carte postale | Una postal de Granada. | Une carte postale de Grenade.
correo | courrier | El correo llega por la mañana. | Le courrier arrive le matin.
buzón | boîte aux lettres | El buzón es amarillo. | La boîte aux lettres est jaune.
cartero | facteur | El cartero conoce a todos. | Le facteur connaît tout le monde.
código postal | code postal | Falta el código postal. | Il manque le code postal.
pesar | peser | Tengo que pesar el paquete. | Je dois peser le colis.
peso | poids | El peso es de tres kilos. | Le poids est de trois kilos.
pesado | lourd | Este paquete es muy pesado. | Ce colis est très lourd.
ligero | léger | El sobre es ligero. | L'enveloppe est légère.
urgente | urgent | Es un envío urgente. | C'est un envoi urgent.
tardar | mettre du temps | Va a tardar tres días. | Ça va mettre trois jours.
extranjero | étranger | Es para el extranjero. | C'est pour l'étranger.
frágil | fragile | Cuidado, es frágil. | Attention, c'est fragile.`,
      d: dial("Un colis qui sent bon", 1.1, "A=marta,B=lucia", `A | Buenos días. ¿Qué quiere enviar? | Bonjour. Que voulez-vous envoyer ?
B | Este paquete, a Berlín. | Ce colis, à Berlin.
A | A ver… Cuatro kilos. ¿Qué hay dentro? | Voyons… Quatre kilos. Qu'y a-t-il dedans ?
B | Jamón, queso y chorizo para mi hermana. | Du jambon, du fromage et du chorizo pour ma sœur.
A | Son veinticuatro euros. Tarda cinco días. | Ça fait vingt-quatre euros. Ça met cinq jours.
B | ¿Y urgente? | Et en urgent ?
A | Dos días, pero cuesta cuarenta euros. | Deux jours, mais ça coûte quarante euros.
B | ¡Más caro que el jamón! | Plus cher que le jambon !`, `Que contient le colis ? | De la nourriture | Des vêtements | Des livres
Combien de temps met l'envoi normal ? | Cinq jours | Deux jours | Quatre jours`),
    }),
    lecon("poste-2", "Ce que j'ai fait hier", "fui, hice, estuve", {
      n: [
        note("Les plus utiles sont irréguliers : <b>fui</b> (je suis allé, j'ai été), <b>hice</b> (j'ai fait), <b>tuve</b> (j'ai eu), <b>estuve</b> (j'ai été quelque part), <b>dije</b> (j'ai dit), <b>vine</b> (je suis venu). Pas d'accent sur ceux-là !", "Ayer fui a Correos.", "Hier, je suis allé à la poste.",
          t("Ayer ___ al cine. (ir, yo)", "Hier, je suis allé au cinéma.", "fui"),
          q("« J'ai fait » (hier) :", "hice | hací | hizo")),
        note("Bonne surprise : <b>ser</b> et <b>ir</b> ont le même passé : fui, fuiste, <b>fue</b>, fuimos, fuisteis, fueron. Fue = il a été ou il est allé : la phrase te dit lequel.", "La fiesta fue genial. Ana fue a la fiesta.", "La fête a été géniale. Ana est allée à la fête.",
          q("« Fuimos a la playa » :", "Nous sommes allés à la plage | Nous étions la plage | Ils sont allés à la plage"),
          t("La película ___ muy larga.", "Le film a été très long.", "fue")),
      ],
      mots: `fui | je suis allé, j'ai été | Fui a Correos ayer. | Je suis allé à la poste hier.
fue | il est allé, ça a été | El viaje fue muy largo. | Le voyage a été très long.
hice | j'ai fait | Hice la compra anoche. | J'ai fait les courses hier soir.
tuve | j'ai eu | Tuve un problema ayer. | J'ai eu un problème hier.
estuve | j'ai été (quelque part) | Estuve tres horas en la cola. | J'ai été trois heures dans la queue.
vine | je suis venu | Vine en autobús. | Je suis venu en bus.
dije | j'ai dit | Ya te dije que no. | Je t'ai déjà dit non.
pude | j'ai pu | No pude dormir. | Je n'ai pas pu dormir.
entonces | alors, à ce moment-là | Entonces llegó el cartero. | Alors, le facteur est arrivé.
luego | ensuite | Primero comí, luego salí. | D'abord j'ai mangé, ensuite je suis sorti.
al final | finalement | Al final todo salió bien. | Finalement, tout s'est bien passé.
de repente | soudain | De repente sonó el teléfono. | Soudain, le téléphone a sonné.
mientras | pendant que | Mientras esperaba, leí un libro. | Pendant que j'attendais, j'ai lu un livre.
el otro día | l'autre jour | El otro día vi a tu hermano. | L'autre jour, j'ai vu ton frère.
el mes pasado | le mois dernier | El mes pasado fui a Cádiz. | Le mois dernier, je suis allé à Cadix.
historia | histoire | Es una historia muy larga. | C'est une très longue histoire.`,
      d: dial("Une journée de fou", 1.12, "A=lucia,B=hugo", `A | ¡Ayer tuve un día horrible! | Hier, j'ai eu une journée horrible !
B | ¿Qué pasó? | Que s'est-il passé ?
A | Primero fui a Correos y estuve una hora en la cola. | D'abord je suis allée à la poste et j'ai été une heure dans la queue.
B | Qué rollo. ¿Y luego? | Quelle barbe. Et ensuite ?
A | Luego empezó a llover y no tenía paraguas. | Ensuite il a commencé à pleuvoir et je n'avais pas de parapluie.
B | ¿Y qué hiciste? | Et qu'est-ce que tu as fait ?
A | Volví a casa, me duché y me comí todo el jamón. | Je suis rentrée, je me suis douchée et j'ai mangé tout le jambon.
B | ¿El jamón de tu hermana? | Le jambon de ta sœur ?`, `Combien de temps Lucía a-t-elle attendu ? | Une heure | Dix minutes | Trois heures
Qu'est devenu le jambon ? | Lucía l'a mangé | Elle l'a envoyé | Elle l'a perdu`),
    }),
    lecon("poste-3", "Où est mon colis ?", "todavía no ha llegado", {
      n: [
        note("Deux passés, une règle simple en Espagne : la période n'est pas finie (<b>hoy, esta semana, ya, todavía no</b>) → <b>he recibido</b>. Elle est finie (<b>ayer, el lunes</b>) → <b>recibí</b>.", "Esta semana he recibido dos cartas. Ayer recibí una.", "Cette semaine, j'ai reçu deux lettres. Hier, j'en ai reçu une.",
          q("Hoy no ___ nada.", "he recibido | recibí | recibo"),
          q("El lunes ___ un paquete.", "recibí | he recibido | recibiendo")),
        note("Pour réclamer sans se fâcher : <b>Hay un problema con…</b>, <b>Debería haber llegado</b> (il aurait dû arriver), <b>¿Me lo puede comprobar?</b> (vous pouvez me vérifier ça ?).", "Hay un problema con mi paquete.", "Il y a un problème avec mon colis.",
          o("Il y a un problème avec ma lettre.", "Hay un problema con mi carta.", "está"),
          t("El paquete todavía no ha ___.", "Le colis n'est pas encore arrivé.", "llegado")),
      ],
      mots: `envío | envoi, livraison | El envío es gratis. | La livraison est gratuite.
entregar | livrer, remettre | Van a entregar el paquete hoy. | On va livrer le colis aujourd'hui.
entrega | livraison | La entrega es antes de las dos. | La livraison est avant deux heures.
repartidor | livreur | El repartidor no llamó. | Le livreur n'a pas appelé.
seguimiento | suivi | Tengo el número de seguimiento. | J'ai le numéro de suivi.
retrasado | en retard, retardé | El paquete está retrasado. | Le colis a du retard.
recoger | aller chercher, récupérer | Tengo que recoger un paquete. | Je dois récupérer un colis.
avisar | prévenir | Te voy a avisar mañana. | Je vais te prévenir demain.
aviso | avis de passage | Hay un aviso en el buzón. | Il y a un avis dans la boîte aux lettres.
reclamar | réclamer | Voy a reclamar en la oficina. | Je vais réclamer à l'agence.
queja | plainte, réclamation | Tengo una queja. | J'ai une réclamation.
comprobar | vérifier | ¿Puede comprobar el número? | Vous pouvez vérifier le numéro ?
equivocado | qui se trompe, faux | Está usted equivocado. | Vous vous trompez.
abrió | il a ouvert | El perro abrió el paquete. | Le chien a ouvert le colis.
dentro de | dans (à l'intérieur, un délai) | Llega dentro de dos días. | Il arrive dans deux jours.
quizá | peut-être | Quizá llegue mañana. | Il arrivera peut-être demain.`,
      d: dial("La réclamation", 1.12, "A=pablo,B=marta", `A | Buenas. Hay un problema con mi paquete. | Bonjour. Il y a un problème avec mon colis.
B | Dígame el número de seguimiento. | Donnez-moi le numéro de suivi.
A | Es el siete, cuatro, cero, dos. | C'est le sept, quatre, zéro, deux.
B | Aquí dice que lo entregaron ayer. | Ici, il est écrit qu'on l'a livré hier.
A | ¡Pero yo no he recibido nada! | Mais moi, je n'ai rien reçu !
B | Lo firmó un tal Javier. | C'est un certain Javier qui a signé.
A | ¡Mi vecino de abajo! Ahora entiendo por qué sonríe tanto. | Mon voisin du dessous ! Je comprends maintenant pourquoi il sourit autant.`, `Quand le colis a-t-il été livré ? | Hier | Aujourd'hui | Il n'est pas parti
Qui l'a reçu ? | Son voisin | Sa mère | Personne`),
    }),
    lecon("poste-4", "Écrire une lettre", "querida Ana", {
      r: redac("Une carte postale", 25, "Tu es en vacances. Écris une carte à Hugo : où tu es, ce que tu as fait hier, et une formule pour finir.", [
      ["Commence par « Querido Hugo » ou « Hola »", "\\b(querido|hola)\\b", "Querido Hugo:"],
      ["Dis où tu es", "\\bestoy en\\b|\\bestamos en\\b", "Estoy en Granada."],
      ["Raconte hier, au passé simple", "\\bayer\\b.*\\b(fui|fuimos|vi|vimos|comi|comimos|visite|visitamos|hice|compre|nade|estuve)\\b", "Ayer visité la Alhambra."],
      ["Termine gentiment", "\\b(abrazo|besos?|hasta pronto|saludos)\\b", "Un abrazo."]],
      "Querido Hugo: Estoy en Granada y hace mucho sol. Ayer visité la Alhambra y comí tapas en un bar muy pequeño. La gente es simpática. ¡Hasta pronto! Un abrazo.",
      "Cher Hugo, je suis à Grenade et il fait très beau. Hier, j'ai visité l'Alhambra et j'ai mangé des tapas dans un tout petit bar. Les gens sont sympas. À bientôt ! Je t'embrasse."),
      n: [
        note("À un ami : <b>Querida Ana:</b> ou <b>Querido Pablo:</b> et à la fin <b>Un abrazo</b> ou <b>Besos</b>. À quelqu'un que tu ne connais pas : <b>Estimado señor:</b> et <b>Un cordial saludo</b>. Après le nom, on met deux points, pas une virgule.", "Querida Ana: ¿cómo estás?", "Chère Ana, comment vas-tu ?",
          q("Tu écris à la banque. Tu commences par :", "Estimado señor: | Querido banco: | ¡Hola, guapo!"),
          q("Tu finis une lettre à une amie :", "Un abrazo | Estimado señor | Buenos días")),
        note("Dire que tu penses ou que tu sais : <b>creo que</b> (je crois que), <b>sé que</b> (je sais que), <b>espero que sí</b> (j'espère que oui). Le <b>que</b> est obligatoire. <b>Saber</b> = savoir un fait, <b>conocer</b> = connaître une personne ou un lieu.", "Creo que te va a gustar.", "Je crois que ça va te plaire.",
          t("___ que Ana vive en Berlín. (je sais)", "Je sais qu'Ana habite à Berlin.", "sé"),
          q("« Je connais Marta » :", "Conozco a Marta. | Sé a Marta. | Conozco Marta.")),
      ],
      mots: `querido | cher (lettre) | Querido Pablo: gracias por tu carta. | Cher Pablo, merci pour ta lettre.
estimado | cher, monsieur (formel) | Estimado señor García: | Cher monsieur García,
un abrazo | je t'embrasse (amical) | Un abrazo muy fuerte. | Je t'embrasse très fort.
beso | bisou, baiser | Un beso para tu madre. | Un bisou à ta mère.
saludo | salutation | Un cordial saludo. | Cordialement.
escrito | écrit | Te he escrito tres veces. | Je t'ai écrit trois fois.
mensaje | message | ¿Has leído mi mensaje? | Tu as lu mon message ?
contestar | répondre | Tengo que contestar a Ana. | Je dois répondre à Ana.
respuesta | réponse | Espero tu respuesta. | J'attends ta réponse.
pregunta | question | Tengo una pregunta. | J'ai une question.
noticia | nouvelle | Tengo una buena noticia. | J'ai une bonne nouvelle.
creo que | je crois que | Creo que va a llover. | Je crois qu'il va pleuvoir.
sé | je sais | No sé qué decir. | Je ne sais pas quoi dire.
conocer | connaître, rencontrer | Quiero conocer a tu familia. | Je veux rencontrer ta famille.
palabra | mot | No conozco esta palabra. | Je ne connais pas ce mot.
hoja | feuille | Necesito una hoja de papel. | J'ai besoin d'une feuille de papier.
extraño | étrange | Es un mensaje muy extraño. | C'est un message très étrange.`,
      l: lect("Une carte de Berlin", "Querida Lucía: ¡tu paquete ha llegado! Lo abrí ayer por la tarde. El queso está riquísimo y el chorizo también. Pero hay una cosa que no entiendo: en tu carta dices que hay un jamón, y dentro solo encontré un hueso y una servilleta. ¿Qué pasó? Quizá el cartero tenía hambre… Aquí hace frío, pero estoy bien. El mes pasado empecé un trabajo nuevo y ya conozco a mucha gente. Un abrazo muy fuerte, Sara.", "Chère Lucía, ton colis est arrivé ! Je l'ai ouvert hier après-midi. Le fromage est délicieux et le chorizo aussi. Mais il y a une chose que je ne comprends pas : dans ta lettre, tu dis qu'il y a un jambon, et dedans je n'ai trouvé qu'un os et une serviette. Que s'est-il passé ? Le facteur avait peut-être faim… Ici, il fait froid, mais je vais bien. Le mois dernier, j'ai commencé un nouveau travail et je connais déjà beaucoup de monde. Je t'embrasse très fort, Sara.", `Qui a mangé le jambon ? (Souviens-toi…) | Lucía | Le facteur | Sara
Qu'est-ce qui est nouveau pour Sara ? | Son travail | Sa maison | Son chien`),
    }),
    lecon("poste-5", "Préparer un paquet", "no lo abras", {
      n: [
        note("Interdire à un ami : <b>no</b> + le verbe avec la voyelle échangée, et un <b>s</b> à la fin. Abrir → <b>no abras</b>, tocar → <b>no toques</b>, comer → <b>no comas</b>. Et les petits mots repassent devant : <b>¡ábrelo!</b> mais <b>¡no lo abras!</b>", "No abras el paquete de tu hermana.", "N'ouvre pas le paquet de ta sœur.",
          q("« Ne le touche pas ! » :", "¡No lo toques! | ¡No tócalo! | ¡No lo tocas!"),
          t("No ___ eso. (comer, tú)", "Ne mange pas ça.", "comas")),
        note("À qui c'est ? <b>Mío</b> (à moi), <b>tuyo</b> (à toi), <b>suyo</b> (à lui, à elle, à vous). Ils s'accordent avec l'objet : <b>la caja es mía</b>. Avec l'article, c'est « le mien » : <b>el mío</b>, <b>la tuya</b>.", "Este paquete no es mío, es tuyo.", "Ce paquet n'est pas à moi, il est à toi.",
          t("Esta carta es ___. (à moi)", "Cette lettre est à moi.", "mía"),
          q("« Mon colis et le tien » :", "mi paquete y el tuyo | mi paquete y el tu | mi paquete y la tuya")),
      ],
      mots: `remitente | expéditeur | Falta el nombre del remitente. | Il manque le nom de l'expéditeur.
destinatario | destinataire | El destinatario no estaba en casa. | Le destinataire n'était pas chez lui.
envolver | emballer | Voy a envolver las tazas. | Je vais emballer les tasses.
envoltorio | emballage | No rompas el envoltorio. | Ne déchire pas l'emballage.
celo | scotch | Cierra la caja con celo. | Ferme la boîte avec du scotch.
papel de burbujas | papier bulle | Pon papel de burbujas. | Mets du papier bulle.
rotulador | feutre | Escribe la dirección con rotulador. | Écris l'adresse au feutre.
extraviado | égaré | Es un paquete extraviado. | C'est un colis égaré.
con cuidado | avec soin | Ábrelo con cuidado. | Ouvre-le avec soin.
báscula | balance (pour peser) | Pon la caja en la báscula. | Mets la boîte sur la balance.
arriba del todo | tout en haut | La firma va arriba del todo. | La signature va tout en haut.
no toques | ne touche pas | No toques la caja azul. | Ne touche pas à la boîte bleue.
el mío | le mien | Tu paquete es más grande que el mío. | Ton colis est plus grand que le mien.
el tuyo | le tien | Este abrigo no es el tuyo. | Ce manteau n'est pas le tien.
el suyo | le sien, le vôtre | ¿Este paraguas es el suyo? | Ce parapluie est le vôtre ?`,
      d: dial("La boîte bleue", 1.14, "A=marta,B=pablo", `A | Pablo, no abras esa caja. | Pablo, n'ouvre pas cette boîte.
B | ¿Por qué? ¿No es mía? | Pourquoi ? Elle n'est pas à moi ?
A | No, es para el jefe. | Non, elle est pour le chef.
B | ¿Y qué hay dentro? | Et qu'est-ce qu'il y a dedans ?
A | Es una sorpresa. No la toques. | C'est une surprise. N'y touche pas.
B | Vale, vale. Solo una pregunta. | D'accord, d'accord. Juste une question.
A | Dime. | Dis-moi.
B | ¿La sorpresa es de chocolate? Porque ya no queda mucha. | La surprise est en chocolat ? Parce qu'il n'en reste plus beaucoup.`, `Pour qui est la boîte ? | Pour le chef | Pour Pablo | Pour Marta
Qu'a fait Pablo ? | Il a mangé le chocolat | Il a perdu la boîte | Il a envoyé le colis`),
    }),
  ],
  mission: { titre: "Mission : le colis de Lucía", lieu: "Correos", role: "fait la queue avec toi", lignes: [
    dit("¡Qué cola! ¿Qué vas a enviar tú?", "Quelle queue ! Qu'est-ce que tu vas envoyer, toi ?"),
    choix(["Una postal a mi familia.", "¡Qué bonito detalle!", "Quelle jolie attention !"], ["Un paquete para un amigo.", "¿Es pesado?", "Il est lourd ?"], ["!Un cartero a Francia.", "¡Pobre cartero!", "Cartero = facteur. Une lettre = una carta."]),
    dit("Yo mandé un jamón la semana pasada. Bueno… casi.", "Moi, j'ai envoyé un jambon la semaine dernière. Enfin… presque."),
    choix(["¿Qué pasó?", "Me lo comí. Todo.", "Je l'ai mangé. En entier."], ["!¿Qué pasa la semana pasada?", "¿Pasa o pasó?", "C'est fini : ¿Qué pasó?"], ["¿Te lo comiste?", "Sí… ¡No se lo digas a mi hermana!", "Oui… Ne le dis pas à ma sœur !"]),
    dit("¿Y tú? ¿Qué hiciste ayer?", "Et toi ? Qu'est-ce que tu as fait hier ?"),
    libre("Raconte une chose d'hier (Fui a…, Comí…, Hice…)", "(fui|hice|comi|sali|vi|estuve|trabaje|dormi|lei|jugue|compre|hable|cene|tuve)", "Fui al cine con un amigo.", "¡Qué bien! Yo dormí todo el día.", "Super ! Moi, j'ai dormi toute la journée."),
    dit("¡Te toca! Pregunta por tu paquete.", "C'est ton tour ! Demande où en est ton colis."),
    choix(["Todavía no he recibido mi paquete.", "¿Tienes el número de seguimiento?", "Tu as le numéro de suivi ?"], ["!Todavía no recibo ayer mi paquete.", "¿Ayer o todavía?", "Pas encore : todavía no he recibido."], ["!Ya he comido mi paquete.", "¿Tú también?", "Tu dis que tu l'as mangé ! Dis : no he recibido."]),
    dit("Está aquí. ¿Cuánto tardó?", "Il est ici. Combien de temps a-t-il mis ?"),
    choix(["Tardó dos semanas.", "¡Más lento que yo por la mañana!", "Plus lent que moi le matin !"], ["!Fue tarde dos semanas.", "¿Cómo?", "Mettre du temps = tardar : tardó dos semanas."]),
    dit("Bueno, escríbeme pronto. ¿Cómo terminas tu carta?", "Bon, écris-moi vite. Comment tu termines ta lettre ?"),
    libre("Écris une fin de lettre amicale", "(abrazo|beso|besos|hasta pronto)", "Un abrazo muy fuerte.", "¡Otro para ti!", "Moi aussi je t'embrasse !"),
  ] },
});

// ───────────────────────────── 5. LE SPORT ─────────────────────────────
window.QUARTIERS_A2.push({
  id: "sport", nom: "El Gimnasio Titán", situation: "Bouger, les habitudes", niveau: "A2", guide: "hugo", dessin: "sport", couleur: "#e08a1e",
  bonjour: ["¡Venga, arriba! ¡Vamos a movernos!", "Un coach dans une salle de sport : logique. On parle d'habitudes, d'efforts et de matchs."],
  lecons: [
    lecon("sport-1", "Mes habitudes", "suelo correr", {
      n: [
        note("<b>Soler</b> + infinitif = avoir l'habitude de : <b>suelo correr</b> (d'habitude, je cours). Suelo, sueles, suele, solemos, soléis, suelen. Une fois : <b>una vez a la semana</b>.", "Suelo nadar los martes.", "D'habitude, je nage le mardi.",
          t("___ correr por la mañana. (yo)", "D'habitude, je cours le matin.", "suelo"),
          q("« Deux fois par semaine » :", "dos veces a la semana | dos veces por la semana | dos semanas a la vez")),
        note("<b>Antes de</b> et <b>después de</b> + infinitif : <b>antes de comer</b> (avant de manger), <b>después de comer</b> (après avoir mangé). L'espagnol ne complique pas : l'infinitif suffit.", "Bebo agua antes de correr.", "Je bois de l'eau avant de courir.",
          e("après avoir dormi", "después de dormir", "después de…"),
          o("Je me douche après avoir nagé.", "Me ducho después de nadar.", "nadado")),
      ],
      mots: `suelo correr | d'habitude, je cours | Suelo correr por el parque. | D'habitude, je cours dans le parc.
costumbre | habitude | Es una buena costumbre. | C'est une bonne habitude.
normalmente | normalement, d'habitude | Normalmente ceno a las nueve. | D'habitude, je dîne à neuf heures.
a menudo | souvent | Voy a menudo al gimnasio. | Je vais souvent à la salle.
casi nunca | presque jamais | Casi nunca tomo el ascensor. | Je ne prends presque jamais l'ascenseur.
de vez en cuando | de temps en temps | De vez en cuando juego al tenis. | De temps en temps, je joue au tennis.
a la semana | par semaine | Tres veces a la semana. | Trois fois par semaine.
entrenar | s'entraîner | Hoy no quiero entrenar. | Aujourd'hui, je ne veux pas m'entraîner.
entrenador | entraîneur | Mi entrenador es muy duro. | Mon entraîneur est très dur.
ejercicio | exercice | Haz ejercicio cada día. | Fais de l'exercice chaque jour.
levantar pesas | soulever des poids | Me gusta levantar pesas. | J'aime soulever des poids.
en forma | en forme | Quiero estar en forma. | Je veux être en forme.
perezoso | paresseux | Mi gato es muy perezoso. | Mon chat est très paresseux.
antes de | avant de | Bebe agua antes de salir. | Bois de l'eau avant de sortir.
después de | après | Me ducho después de correr. | Je me douche après avoir couru.
vestuario | vestiaire | El vestuario está al fondo. | Le vestiaire est au fond.
zapatillas | baskets | Necesito zapatillas nuevas. | J'ai besoin de nouvelles baskets.`,
      d: dial("Première séance", 1.12, "A=hugo,B=pablo", `A | ¿Haces ejercicio a menudo? | Tu fais souvent de l'exercice ?
B | Sí, de vez en cuando. | Oui, de temps en temps.
A | ¿Cuántas veces a la semana? | Combien de fois par semaine ?
B | A la semana… casi nunca. | Par semaine… presque jamais.
A | ¿Y al año? | Et par an ?
B | Corrí en marzo. Perdía el autobús. | J'ai couru en mars. Je ratais le bus.
A | Vale. Empezamos muy, muy despacio. | D'accord. On commence très, très doucement.`, `Pablo est-il sportif ? | Pas du tout | Oui, très | Un peu, le week-end
Quand a-t-il couru ? | Pour attraper un bus | Pour une course | Ce matin`),
    }),
    lecon("sport-2", "Le match", "marcó un gol", {
      n: [
        note("Pour raconter : le décor à l'<b>imparfait</b> (il faisait chaud, nous étions fatigués), les événements au <b>passé simple</b> (il a marqué, on a gagné). Le même duo que l'imparfait et le passé composé en français.", "Hacía calor y estábamos cansados, pero ganamos.", "Il faisait chaud et nous étions fatigués, mais nous avons gagné.",
          q("Mientras yo ___ , sonó el teléfono. (dormir)", "dormía | dormí | duermo"),
          q("Llovía cuando el partido ___.", "empezó | empezaba | empieza")),
        note("Les verbes de sport : <b>jugar al</b> fútbol, al tenis (jouer à), <b>hacer</b> yoga, natación (faire). Jugar est le seul verbe où <b>u</b> devient <b>ue</b> : <b>juego, juegas, juega</b>, jugamos.", "Juego al baloncesto con mis amigos.", "Je joue au basket avec mes amis.",
          t("Diego ___ al fútbol los sábados.", "Diego joue au foot le samedi.", "juega"),
          t("Jugamos ___ tenis.", "Nous jouons au tennis.", "al")),
      ],
      mots: `partido | match | El partido empieza a las ocho. | Le match commence à huit heures.
equipo | équipe | Mi equipo es el mejor. | Mon équipe est la meilleure.
jugador | joueur | Es un jugador muy rápido. | C'est un joueur très rapide.
gol | but | ¡Qué gol tan bonito! | Quel beau but !
marcar | marquer | No pudo marcar. | Il n'a pas pu marquer.
empatar | faire match nul | Vamos a empatar otra vez. | On va encore faire match nul.
campeón | champion | Es el campeón de España. | C'est le champion d'Espagne.
árbitro | arbitre | El árbitro no vio nada. | L'arbitre n'a rien vu.
estadio | stade | El estadio estaba lleno. | Le stade était plein.
pelota | balle, ballon | La pelota está en la calle. | Le ballon est dans la rue.
baloncesto | basket | Juego al baloncesto. | Je joue au basket.
natación | natation | Hago natación los jueves. | Je fais de la natation le jeudi.
ciclismo | cyclisme | El ciclismo es muy duro. | Le cyclisme est très dur.
carrera | course | Mañana hay una carrera. | Demain, il y a une course.
animar | encourager | Vamos a animar al equipo. | On va encourager l'équipe.
hacía calor | il faisait chaud | Hacía calor en el estadio. | Il faisait chaud dans le stade.
¡venga! | allez ! | ¡Venga, un poco más! | Allez, encore un peu !`,
      d: dial("Le but de Diego", 1.14, "A=diego,B=marta", `A | ¡Ayer marqué un gol! | Hier, j'ai marqué un but !
B | ¡Qué bien! ¿Y ganasteis? | Super ! Et vous avez gagné ?
A | No… Es una historia larga. | Non… C'est une longue histoire.
B | Cuéntame. | Raconte-moi.
A | Llovía mucho y no veía nada. De repente, vi la pelota y corrí. | Il pleuvait beaucoup et je ne voyais rien. Soudain, j'ai vu le ballon et j'ai couru.
B | ¿Y marcaste? | Et tu as marqué ?
A | Sí. Pero era nuestra portería. | Oui. Mais c'était notre cage.`, `Quel temps faisait-il ? | Il pleuvait | Il faisait chaud | Il neigeait
Quel est le problème de ce but ? | Il a marqué contre son équipe | L'arbitre l'a refusé | Il était trop tard`),
    }),
    lecon("sport-3", "Depuis combien de temps ?", "llevo dos años", {
      r: redac("Mes habitudes", 25, "Mateo veut savoir comment tu bouges. Parle de ton sport, ou de ta façon de ne pas en faire !", [
      ["Dis ce que tu fais (ou pas)", "\\b(hago|juego|corro|nado|camino|practico|voy|monto)\\b", "Camino todos los días."],
      ["Dis combien de fois", "\\b(todos los|cada|veces|vez|nunca|siempre|a veces|lunes|martes|miercoles|jueves|viernes|sabados?|domingos?)\\b", "Voy a la piscina dos veces por semana."],
      ["Dis depuis quand", "\\bdesde\\b|\\bhace\\b|\\bllevo\\b", "Nado desde hace tres años."]],
      "Voy a la piscina dos veces por semana, los martes y los sábados. Nado desde hace tres años. Antes no hacía nada. Ahora duermo mejor y estoy menos cansado.",
      "Je vais à la piscine deux fois par semaine, le mardi et le samedi. Je nage depuis trois ans. Avant, je ne faisais rien. Maintenant, je dors mieux et je suis moins fatigué."),
      n: [
        note("<b>Llevar</b> + durée + <b>-ando / -iendo</b> = faire quelque chose depuis : <b>llevo dos años entrenando</b> (je m'entraîne depuis deux ans). On peut aussi dire <b>desde hace dos años</b>.", "Llevo un mes aprendiendo español.", "J'apprends l'espagnol depuis un mois.",
          t("___ tres años viviendo aquí. (yo)", "J'habite ici depuis trois ans.", "llevo"),
          q("« J'attends depuis une heure » :", "Llevo una hora esperando. | Llevo una hora esperar. | Espero hace una hora desde.")),
        note("Commencer, arrêter : <b>empezar a</b> + infinitif (commencer à), <b>dejar de</b> + infinitif (arrêter de), <b>terminar de</b> (finir de). Le petit mot compte !", "He dejado de fumar.", "J'ai arrêté de fumer.",
          t("Quiero dejar ___ fumar.", "Je veux arrêter de fumer.", "de"),
          t("Empecé ___ correr en enero.", "J'ai commencé à courir en janvier.", "a")),
      ],
      mots: `llevo dos años | ça fait deux ans que je… | Llevo dos años viviendo aquí. | Ça fait deux ans que j'habite ici.
desde hace | depuis (une durée) | Corro desde hace un mes. | Je cours depuis un mois.
empezar a | commencer à | Voy a empezar a nadar. | Je vais commencer à nager.
dejar de | arrêter de | Tienes que dejar de fumar. | Tu dois arrêter de fumer.
intentar | essayer | Voy a intentar correr más. | Je vais essayer de courir plus.
conseguir | réussir à, obtenir | Quiero conseguir mi objetivo. | Je veux atteindre mon objectif.
objetivo | objectif | Mi objetivo es correr diez kilómetros. | Mon objectif est de courir dix kilomètres.
esfuerzo | effort | Un último esfuerzo, ¡vamos! | Un dernier effort, allez !
sudar | transpirer | Con este calor voy a sudar. | Avec cette chaleur, je vais transpirer.
estirar | étirer | Hay que estirar las piernas. | Il faut étirer les jambes.
respirar | respirer | No olvides respirar. | N'oublie pas de respirer.
músculo | muscle | Me duele cada músculo. | Chaque muscle me fait mal.
agujetas | courbatures | Hoy tengo agujetas. | Aujourd'hui, j'ai des courbatures.
kilómetro | kilomètre | Falta un kilómetro. | Il reste un kilomètre.
difícil | difficile | Es difícil, pero posible. | C'est difficile, mais possible.
fácil | facile | Este ejercicio es fácil. | Cet exercice est facile.
poco a poco | petit à petit | Poco a poco vas a mejorar. | Petit à petit, tu vas t'améliorer.`,
      l: lect("Le défi d'Elena", "Elena tiene setenta años y lleva seis meses yendo al gimnasio. Empezó a entrenar porque le dolía la espalda. «Al principio no podía hacer nada. Tenía agujetas todos los días», cuenta. Pero no dejó de intentarlo. Ahora corre tres veces a la semana y ya no le duele nada. Su objetivo es hacer una carrera de diez kilómetros en primavera. Su nieto también quiere participar. «Pobre —dice Elena—, va a llegar después que yo».", "Elena a soixante-dix ans et va à la salle de sport depuis six mois. Elle a commencé à s'entraîner parce qu'elle avait mal au dos. « Au début, je ne pouvais rien faire. J'avais des courbatures tous les jours », raconte-t-elle. Mais elle n'a pas arrêté d'essayer. Maintenant, elle court trois fois par semaine et n'a plus mal nulle part. Son objectif est de faire une course de dix kilomètres au printemps. Son petit-fils veut aussi participer. « Le pauvre, dit Elena, il va arriver après moi. »", `Pourquoi a-t-elle commencé ? | Elle avait mal au dos | Son petit-fils l'a invitée | Pour maigrir
Que pense Elena de la course ? | Elle battra son petit-fils | C'est trop dur | Elle n'ira pas`),
    }),
    lecon("sport-4", "Manger mieux", "demasiado azúcar", {
      n: [
        note("Les quantités s'accordent avec le nom : <b>mucho</b> pan, <b>mucha</b> agua, <b>muchos</b> huevos, <b>muchas</b> frutas. Pareil pour <b>demasiado</b>, <b>poco</b>, <b>otro</b>. Mais <b>bastante(s)</b> ne change qu'au pluriel.", "Comes demasiados dulces.", "Tu manges trop de sucreries.",
          t("Bebo ___ agua. (beaucoup)", "Je bois beaucoup d'eau.", "mucha"),
          q("« Trop de patates » :", "demasiadas patatas | demasiado patatas | muy patatas")),
        note("<b>Muy</b> va avec un adjectif ou un adverbe (muy cansado, muy bien). <b>Mucho</b> va avec un nom ou un verbe (mucho pan, corro mucho). C'est la différence entre « très » et « beaucoup ».", "Estoy muy cansado porque he corrido mucho.", "Je suis très fatigué parce que j'ai beaucoup couru.",
          t("Este ejercicio es ___ difícil.", "Cet exercice est très difficile.", "muy"),
          t("Ana entrena ___.", "Ana s'entraîne beaucoup.", "mucho")),
      ],
      mots: `dieta | régime | Mi dieta empieza el lunes. | Mon régime commence lundi.
adelgazar | maigrir | Javier quiere adelgazar. | Javier veut maigrir.
engordar | grossir | No quiero engordar. | Je ne veux pas grossir.
grasa | gras, graisse | Tiene demasiada grasa. | Il y a trop de gras.
proteína | protéine | El pollo tiene mucha proteína. | Le poulet a beaucoup de protéines.
lentejas | lentilles | Las lentejas son muy sanas. | Les lentilles sont très bonnes pour la santé.
judías | haricots | Un plato de judías verdes. | Un plat de haricots verts.
atún | thon | Una ensalada con atún. | Une salade avec du thon.
frutos secos | fruits secs, noix | Como frutos secos por la tarde. | Je mange des fruits secs l'après-midi.
desayunar | prendre le petit-déjeuner | Hay que desayunar bien. | Il faut bien prendre son petit-déjeuner.
merendar | goûter | Vamos a merendar en el parque. | On va goûter au parc.
cenar | dîner | Es mejor cenar pronto. | Il vaut mieux dîner tôt.
cocinar | cuisiner | Me gusta cocinar en casa. | J'aime cuisiner à la maison.
cocido | bouilli, cuit à l'eau | Un huevo cocido, por favor. | Un œuf dur, s'il vous plaît.
crudo | cru | No como pescado crudo. | Je ne mange pas de poisson cru.
frito | frit | El pescado frito tiene grasa. | Le poisson frit est gras.
hambriento | affamé | El perro está hambriento. | Le chien est affamé.`,
      d: dial("Le régime de Javier", 1.14, "A=hugo,B=javier", `A | ¿Qué has desayunado hoy, Javier? | Qu'est-ce que tu as pris au petit-déjeuner aujourd'hui, Javier ?
B | Una manzana. | Une pomme.
A | ¿Solo una manzana? | Seulement une pomme ?
B | Bueno… dentro de una tarta. | Enfin… dans une tarte.
A | Javier, comes demasiado azúcar. | Javier, tu manges trop de sucre.
B | Pero no he comido nada de grasa. | Mais je n'ai pas mangé du tout de gras.
A | ¿Y las patatas fritas que tienes en la mano? | Et les frites que tu as dans la main ?
B | Son verdura. | Ce sont des légumes.`, `Qu'a vraiment mangé Javier au petit-déjeuner ? | De la tarte | Une pomme crue | Rien
Que dit-il des frites ? | Que ce sont des légumes | Qu'elles sont à Hugo | Qu'il ne les aime pas`),
    }),
    lecon("sport-5", "Se blesser, se remettre", "cada vez mejor", {
      n: [
        note("<b>Cada vez más</b> = de plus en plus, <b>cada vez menos</b> = de moins en moins. Et avec les irréguliers : <b>cada vez mejor</b> (de mieux en mieux), <b>cada vez peor</b> (de pire en pire).", "Corro cada vez más rápido.", "Je cours de plus en plus vite.",
          t("Me duele cada ___ menos.", "J'ai de moins en moins mal.", "vez"),
          q("« De mieux en mieux » :", "cada vez mejor | cada vez más bueno | de mejor en mejor")),
        note("<b>Ponerse a</b> + infinitif = se mettre à : <b>me pongo a correr</b>. <b>Estar a punto de</b> + infinitif = être sur le point de : <b>estoy a punto de ganar</b>.", "De pronto se puso a llover.", "Soudain, il s'est mis à pleuvoir.",
          t("Ana se puso ___ reír.", "Ana s'est mise à rire.", "a"),
          q("« Je suis sur le point de tomber » :", "Estoy a punto de caer. | Me pongo a caer. | Estoy al punto caer.")),
      ],
      mots: `pesas | haltères | Hago pesas dos veces por semana. | Je fais des haltères deux fois par semaine.
flexiones | pompes | Hoy tocan veinte flexiones. | Aujourd'hui, c'est vingt pompes.
abdominales | abdos | Odio los abdominales. | Je déteste les abdos.
bici estática | vélo d'appartement | La bici estática está libre. | Le vélo d'appartement est libre.
chándal | survêtement | Va al trabajo en chándal. | Il va au travail en survêtement.
resistencia | endurance | Tienes mucha resistencia. | Tu as beaucoup d'endurance.
torcerse el tobillo | se tordre la cheville | Es fácil torcerse el tobillo aquí. | C'est facile de se tordre la cheville ici.
vendaje | bandage | El vendaje está muy apretado. | Le bandage est très serré.
rodillera | genouillère | Juega con una rodillera. | Il joue avec une genouillère.
pomada | pommade | Ponte esta pomada por la noche. | Mets cette pommade le soir.
reposo | repos | Necesitas una semana de reposo. | Tu as besoin d'une semaine de repos.
fisioterapeuta | kiné | El fisioterapeuta me ayudó mucho. | Le kiné m'a beaucoup aidé.
tiritas | pansements | ¿Tienes tiritas? | Tu as des pansements ?
cada vez menos | de moins en moins | Me duele cada vez menos. | J'ai de moins en moins mal.
a punto de caer | sur le point de tomber | Estaba a punto de caer. | J'étais sur le point de tomber.
portería | cage, buts | El balón entró en la portería. | Le ballon est entré dans les buts.`,
      l: lect("Le grand sportif", "Javier decidió ponerse en forma. El lunes se compró un chándal, unas pesas y una rodillera, por si acaso. El martes se puso a hacer flexiones: hizo tres. El miércoles, cuando estaba a punto de subir a la bici estática, sonó el teléfono. Fue corriendo a contestar, se cayó y se torció el tobillo. Ahora lleva un vendaje y tiene que hacer reposo. Ana lo llama cada noche. «¿Cómo estás?» «Cada vez mejor», dice él. «El sofá es mi deporte favorito.»",
        "Javier a décidé de se mettre en forme. Lundi, il s'est acheté un survêtement, des haltères et une genouillère, au cas où. Mardi, il s'est mis à faire des pompes : il en a fait trois. Mercredi, alors qu'il était sur le point de monter sur le vélo d'appartement, le téléphone a sonné. Il a couru répondre, il est tombé et s'est tordu la cheville. Maintenant, il porte un bandage et doit rester au repos. Ana l'appelle chaque soir. « Comment vas-tu ? » « De mieux en mieux », dit-il. « Le canapé est mon sport préféré. »", `Combien de pompes a-t-il faites ? | Trois | Trente | Aucune
Comment s'est-il blessé ? | En courant vers le téléphone | En faisant du vélo | En soulevant des haltères`),
    }),
  ],
  mission: { titre: "Mission : ton programme", lieu: "Gimnasio Titán", role: "te prépare un programme", lignes: [
    dit("¡Bienvenido! ¿Haces deporte normalmente?", "Bienvenue ! Tu fais du sport d'habitude ?"),
    choix(["Sí, suelo correr los domingos.", "¡Muy bien, campeón!", "Très bien, champion !"], ["Casi nunca, la verdad.", "Tranquilo, empezamos despacio.", "Pas de souci, on commence doucement."], ["!Sí, suelo es limpio.", "¿El suelo? Sí, lo barrí ayer.", "El suelo = le sol ! D'habitude je cours : suelo correr."]),
    dit("¿Cuántas veces a la semana puedes venir?", "Combien de fois par semaine peux-tu venir ?"),
    libre("Réponds (… veces a la semana)", "(una vez|dos|tres|cuatro|cinco|veces|todos los dias)", "Tres veces a la semana.", "Perfecto, eso ya es mucho.", "Parfait, c'est déjà beaucoup."),
    dit("¿Y cuánto tiempo llevas sin entrenar?", "Et ça fait combien de temps que tu ne t'entraînes pas ?"),
    choix(["Llevo dos meses sin entrenar.", "No pasa nada, tu cuerpo se acuerda.", "Ce n'est pas grave, ton corps s'en souvient."], ["!Llevo una camiseta azul.", "Muy bonita, pero…", "Llevar = porter, mais aussi « ça fait » : llevo dos meses sin entrenar."], ["!Llevo dos meses sin entreno yo.", "¿Sin qué?", "Après sin, l'infinitif : sin entrenar."]),
    dit("¡Venga, diez minutos en la bici!", "Allez, dix minutes de vélo !"),
    choix(["¡Uf, estoy muy cansado!", "¡Solo han pasado dos minutos!", "Ça ne fait que deux minutes !"], ["¡Vamos, puedo hacerlo!", "¡Esa es la actitud!", "Ça, c'est l'état d'esprit !"], ["!¡Uf, estoy mucho cansado!", "¿Mucho cansado?", "Devant un adjectif, c'est muy : muy cansado."]),
    dit("Una última cosa: ¿cuál es tu objetivo?", "Une dernière chose : quel est ton objectif ?"),
    libre("Dis ton objectif (Quiero… ou Mi objetivo es…)", "(quiero|objetivo|gustaria) .*\\S+", "Quiero estar en forma para el verano.", "Lo vas a conseguir. Poco a poco.", "Tu vas y arriver. Petit à petit."),
    dit("Mañana vas a tener agujetas. ¡Buena señal!", "Demain, tu auras des courbatures. Bon signe !"),
    choix(["Gracias, Hugo. ¡Hasta el lunes!", "¡Hasta el lunes, campeón!", "À lundi, champion !"], ["!Gracias, tengo hambre de agujas.", "¿De agujas?", "Agujas = aiguilles ! Au revoir, simplement : ¡hasta el lunes!"]),
  ] },
});
})();
