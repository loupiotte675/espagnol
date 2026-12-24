// Brillantes (B2), 1/2 : le cinéma, les séries, le café-débat. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;
window.QUARTIERS_B2 = [];

// ───────────────────────────── 1. LE CINÉMA ─────────────────────────────
window.QUARTIERS_B2.push({
  id: "cinema", nom: "El Cine Brillante", situation: "Parler de films, critiquer", niveau: "B2", guide: "lucia", dessin: "cinema", couleur: "#c2334d",
  bonjour: ["Shhh… ¡que empieza!", "J'ai une carte illimitée au cinéma. On apprend à raconter une intrigue, à critiquer avec des nuances et à défendre ses goûts."],
  lecons: [
    lecon("cinema-1", "Raconter l'intrigue", "trata de un hombre que…", {
      n: [
        note("Résumer un film : <b>trata de</b> (ça parle de), <b>está ambientada en</b> (elle se passe à), <b>la protagoniza</b> (avec, dans le rôle principal), <b>al final resulta que</b> (à la fin, il se trouve que). On raconte au présent, comme en français.", "La película trata de una familia que huye de la guerra.", "Le film parle d'une famille qui fuit la guerre.",
          q("« Le film se passe à Madrid » :", "La película está ambientada en Madrid. | La película se pasa Madrid. | La película trata en Madrid."),
          t("La novela trata ___ un viaje.", "Le roman parle d'un voyage.", "de")),
        note("Le désir au passé : <b>quería que</b> + subjonctif <b>imparfait</b>. Quiero que vengas → <b>quería que vinieras</b>. La forme : « ellos » au passé simple, -ron → -ra : vinieron → <b>viniera</b>, dijeron → <b>dijera</b>, hicieron → <b>hiciera</b>.", "El director quería que el público llorara.", "Le réalisateur voulait que le public pleure.",
          t("Quería que me ___ la verdad. (decir, tú)", "Je voulais que tu me dises la vérité.", "dijeras"),
          q("Me pidió que lo ___.", "ayudara | ayudo | ayudaré")),
      ],
      mots: `argumento de la película | intrigue du film | El argumento de la película es sencillo. | L'intrigue du film est simple.
tratar de | parler de, traiter de | Suele tratar de temas duros. | Il traite souvent de sujets durs.
protagonista | personnage principal | La protagonista es detective. | Le personnage principal est détective.
personaje | personnage | Es un personaje inolvidable. | C'est un personnage inoubliable.
guion | scénario | El guion es lo mejor. | Le scénario, c'est ce qu'il y a de mieux.
director de cine | réalisateur | Es mi director de cine favorito. | C'est mon réalisateur préféré.
rodar | tourner (un film) | Van a rodar en la calle. | Ils vont tourner dans la rue.
rodaje | tournage | El rodaje duró seis meses. | Le tournage a duré six mois.
escena | scène | La última escena es muy triste. | La dernière scène est très triste.
desenlace | dénouement | Nadie esperaba ese desenlace. | Personne n'attendait ce dénouement.
giro | retournement, tournant | Hay un giro al final. | Il y a un retournement à la fin.
taquilla de cine | guichet du cinéma, box-office | Arrasó en la taquilla de cine. | Il a cartonné au box-office.
banda sonora | bande originale | La banda sonora es preciosa. | La bande originale est magnifique.
subtítulos | sous-titres | La veo sin subtítulos. | Je le regarde sans sous-titres.
doblar | doubler | En España suelen doblar las películas. | En Espagne, on double souvent les films.
ambientado | qui se passe (lieu, époque) | Está ambientado en los años ochenta. | Ça se passe dans les années quatre-vingt.`,
      d: dial("Sans dire la fin", 1.24, "A=lucia,B=mateo", `A | ¿De qué trata la película? | De quoi parle le film ?
B | De un hombre que vuelve a su pueblo para que su padre lo perdone. | D'un homme qui retourne dans son village pour que son père lui pardonne.
A | ¿Y lo perdona? | Et il lui pardonne ?
B | No te lo voy a contar. | Je ne vais pas te le raconter.
A | Solo dime si acaba bien. | Dis-moi juste si ça finit bien.
B | Digamos que me pediste que trajera pañuelos y no bastaron. | Disons que tu m'as demandé d'apporter des mouchoirs et qu'il n'y en a pas eu assez.
A | ¡Mateo, acabas de contarme el final! | Mateo, tu viens de me raconter la fin !`, `De quoi parle le film ? | D'un fils qui veut être pardonné | D'un voyage en train | D'une histoire d'amour
Comment finit-il, selon l'indice de Mateo ? | Tristement | En riant | On ne peut pas deviner`),
    }),
    lecon("cinema-2", "Critiquer un film", "me dejó frío", {
      r: redac("Ma critique", 50, "Écris la critique d'un film que tu as vu. Sois honnête, mais nuancé.", [
      ["Présente le film", "\\b(la pelicula|el filme|se trata de|cuenta|trata de|dirigid[oa])\\b", "La película cuenta la historia de una familia."],
      ["Dis ce qui marche", "\\b(lo mejor|destaca\\w*|me ha gustado|me gusto|me encant\\w*|brillante)\\b", "Lo mejor es la actriz principal."],
      ["Dis ce qui ne marche pas", "\\b(lo peor|en cambio|sin embargo|demasiad[oa]|aunque|falla|previsible)\\b", "Sin embargo, el final es previsible."],
      ["Recommande-le ou non", "\\b(recomiendo|recomendaria|merece la pena|vale la pena)\\b", "Aun así, la recomiendo."]],
      "La película cuenta la historia de dos hermanos que heredan un cine viejo en un pueblo de la costa. Lo mejor es la actriz principal, que consigue emocionarnos sin decir casi nada. También destaca la fotografía. Sin embargo, la segunda parte es demasiado larga y el final resulta previsible. Aunque no es perfecta, la recomiendo a quien ame el cine.",
      "Le film raconte l'histoire de deux frères qui héritent d'un vieux cinéma dans un village de la côte. Le meilleur, c'est l'actrice principale, qui parvient à nous émouvoir presque sans rien dire. La photographie est remarquable aussi. Cependant, la deuxième partie est trop longue et la fin est prévisible. Même s'il n'est pas parfait, je le recommande à ceux qui aiment le cinéma."),
      n: [
        note("Nuancer sans être brutal : <b>no está mal</b> (pas mal), <b>deja mucho que desear</b> (laisse beaucoup à désirer), <b>está sobrevalorada</b> (surcotée), <b>me dejó frío</b> (ça ne m'a rien fait), <b>me enganchó</b> (j'ai accroché).", "La película deja mucho que desear.", "Le film laisse beaucoup à désirer.",
          q("Tu as adoré dès la première minute :", "Me enganchó. | Me dejó frío. | Está sobrevalorada."),
          q("« Me dejó frío » veut dire :", "Ça ne m'a rien fait | J'avais froid | J'ai eu peur")),
        note("<b>Por muy… que</b> et <b>por mucho que</b> + subjonctif = avoir beau : <b>por muy famoso que sea, actúa mal</b> (il a beau être célèbre, il joue mal). <b>Por mucho que insistas</b> = tu auras beau insister.", "Por muy buena que sea, dura demasiado.", "Il a beau être bon, il dure trop longtemps.",
          t("Por mucho que ___, no te creo. (insistir, tú)", "Tu auras beau insister, je ne te crois pas.", "insistas"),
          q("Por muy caro que ___, lo compro.", "sea | es | será")),
      ],
      mots: `crítica | critique | La crítica fue muy dura. | La critique a été très dure.
reseña | critique, avis (écrit) | Leí una reseña muy buena. | J'ai lu un très bon avis.
sobrevalorado | surcoté | Ese actor está sobrevalorado. | Cet acteur est surcoté.
previsible | prévisible | El final era previsible. | La fin était prévisible.
conmovedor | émouvant | Es un relato conmovedor. | C'est un récit émouvant.
entretenido | divertissant | Es entretenido, nada más. | C'est divertissant, sans plus.
pesado de ver | lourd à regarder | Tres horas, es pesado de ver. | Trois heures, c'est lourd à regarder.
dejar frío | laisser indifférent | Ese final me va a dejar frío. | Cette fin va me laisser indifférent.
enganchar | accrocher, rendre accro | La historia te va a enganchar. | L'histoire va t'accrocher.
actuar | jouer (acteur), agir | No sabe actuar. | Il ne sait pas jouer.
actuación | jeu, prestation | Su actuación fue magnífica. | Sa prestation a été magnifique.
obra maestra | chef-d'œuvre | Para mí, es una obra maestra. | Pour moi, c'est un chef-d'œuvre.
cartelera | programme des cinémas, affiche | Sigue en cartelera. | Il est encore à l'affiche.
taquillazo | gros succès, carton | Va a ser un taquillazo. | Ça va être un carton.
dejar que desear | laisser à désirer | El sonido puede dejar que desear. | Le son peut laisser à désirer.
en el fondo | au fond | En el fondo, me gustó. | Au fond, ça m'a plu.`,
      l: lect("Critique : « La gaviota »", "Llega a las salas el documental más comentado del año: la historia de una gaviota acusada de varios robos en Puerto Azul. Por muy absurda que parezca la idea, funciona. La primera media hora engancha; la segunda deja que desear, sobre todo cuando el director insiste en entrevistar a la sardina. La actuación de la protagonista es conmovedora: mira a la cámara como si nos conociera. ¿Obra maestra? No tanto. ¿Entretenida? Muchísimo. Eso sí, no vayan con hambre.", "Le documentaire le plus commenté de l'année arrive en salle : l'histoire d'une mouette accusée de plusieurs vols à Puerto Azul. L'idée a beau paraître absurde, ça marche. La première demi-heure accroche ; la deuxième laisse à désirer, surtout quand le réalisateur insiste pour interviewer la sardine. La prestation du personnage principal est émouvante : elle regarde la caméra comme si elle nous connaissait. Un chef-d'œuvre ? Pas tant que ça. Divertissant ? Énormément. En revanche, n'y allez pas le ventre vide.", `Que pense le critique de la première demi-heure ? | Elle accroche | Elle est ennuyeuse | Elle est triste
Quelle est sa conclusion ? | Un film divertissant | Un chef-d'œuvre | Un échec total`),
    }),
    lecon("cinema-3", "Émotions", "me puso los pelos de punta", {
      n: [
        note("Réagir à un fait accompli : <b>me alegro de que hayas venido</b> (je suis content que tu sois venu). C'est le <b>subjonctif passé</b> : haya, hayas, haya, hayamos, hayáis, hayan + participe.", "Me sorprende que te haya gustado.", "Ça me surprend que ça t'ait plu.",
          t("Me alegro de que ___ venido. (tú)", "Je suis content que tu sois venu.", "hayas"),
          q("Es una pena que no la ___ visto.", "hayáis | habéis | habíais")),
        note("Les images des émotions : <b>ponerse los pelos de punta</b> (avoir la chair de poule), <b>partirse de risa</b> (être mort de rire), <b>estar en las nubes</b> (être dans la lune), <b>dar pena</b> (faire de la peine), <b>dar asco</b> (dégoûter).", "Me partí de risa con esa escena.", "J'étais mort de rire à cette scène.",
          q("« Me puse los pelos de punta » :", "J'ai eu la chair de poule | Je suis allé chez le coiffeur | J'étais en colère"),
          t("Me ___ mucha pena el perro. (dar, il m'a fait)", "Le chien m'a fait beaucoup de peine.", "dio")),
      ],
      mots: `emoción | émotion | Lloré de emoción. | J'ai pleuré d'émotion.
emocionante | émouvant, palpitant | El final es emocionante. | La fin est palpitante.
partirse de risa | être mort de rire | Es para partirse de risa. | C'est à mourir de rire.
los pelos de punta | la chair de poule | Tengo los pelos de punta. | J'ai la chair de poule.
asco | dégoût | ¡Qué asco de comida! | Quelle nourriture dégoûtante !
pena | peine | Me da mucha pena. | Ça me fait beaucoup de peine.
rabia | rage, colère | Me da rabia perder. | Ça me met en rage de perdre.
alivio | soulagement | ¡Qué alivio verte! | Quel soulagement de te voir !
asustar | faire peur | No me quieras asustar. | N'essaie pas de me faire peur.
terror | horreur, terreur | No veo películas de terror. | Je ne regarde pas de films d'horreur.
suspiro | soupir | Dio un suspiro muy largo. | Il a poussé un très long soupir.
lágrima | larme | No cayó ni una lágrima. | Pas une larme n'est tombée.
me sorprende que | ça me surprend que | Me sorprende que haya venido. | Ça me surprend qu'il soit venu.
aguantar | supporter, tenir | No puedo aguantar tanto suspense. | Je ne peux pas supporter autant de suspense.
estar en las nubes | être dans la lune | Le gusta estar en las nubes. | Il aime être dans la lune.
nudo en la garganta | boule dans la gorge | Salí con un nudo en la garganta. | Je suis sorti avec une boule dans la gorge.`,
      d: dial("Le film d'horreur", 1.26, "A=diego,B=lucia", `A | Me alegro de que me hayas acompañado. | Je suis content que tu m'aies accompagné.
B | ¿Por qué me aprietas la mano? | Pourquoi tu me serres la main ?
A | Para que no tengas miedo. | Pour que tu n'aies pas peur.
B | Diego, todavía son los anuncios. | Diego, c'est encore la publicité.
A | Ese champú me ha puesto los pelos de punta. | Ce shampoing m'a donné la chair de poule.
B | Es lo que hacen los champús. | C'est ce que font les shampoings.`, `Qui a peur ? | Diego | Lucía | Personne
À quel moment sont-ils ? | Pendant les publicités | À la fin du film | Pendant la scène clé`),
    }),
    lecon("cinema-4", "Avec des si", "si lo hubiera sabido", {
      n: [
        note("Le grand « si » du passé : <b>si hubiera sabido, habría venido</b> (si j'avais su, je serais venu). Si + <b>hubiera</b> + participe, puis <b>habría</b> (ou encore hubiera) + participe.", "Si hubiera leído la crítica, no habría ido.", "Si j'avais lu la critique, je n'y serais pas allé.",
          t("Si me ___ llamado, habría ido. (tú)", "Si tu m'avais appelé, j'y serais allé.", "hubieras"),
          q("Si hubiéramos salido antes, ___ sitio.", "habríamos encontrado | encontraremos | hemos encontrado")),
        note("Raccourci élégant : <b>de haberlo sabido</b> = si je l'avais su. <b>De</b> + haber + participe. Et <b>menos mal que</b> + indicatif = heureusement que.", "De haberlo sabido, me habría quedado en casa.", "Si j'avais su, je serais resté chez moi.",
          q("« De haberlo visto » équivaut à :", "Si lo hubiera visto | Cuando lo vea | Porque lo ha visto"),
          t("Menos ___ que trajiste pañuelos.", "Heureusement que tu as apporté des mouchoirs.", "mal")),
      ],
      mots: `si hubiera | si j'avais | Si hubiera tiempo, lo haría. | S'il y avait du temps, je le ferais.
de haberlo sabido | si je l'avais su | De haberlo sabido, no vengo. | Si j'avais su, je ne serais pas venu.
menos mal que | heureusement que | Menos mal que llegaste. | Heureusement que tu es arrivé.
secuela | suite (film), séquelle | La secuela es peor. | La suite est moins bonne.
adaptación | adaptation | Es una adaptación de la novela. | C'est une adaptation du roman.
novela | roman | La novela es más larga. | Le roman est plus long.
versión | version | Prefiero la versión original. | Je préfère la version originale.
espectador | spectateur | Cada espectador lo entiende a su manera. | Chaque spectateur le comprend à sa façon.
imaginar | imaginer | No te lo puedes imaginar. | Tu ne peux pas te l'imaginer.
imaginación | imagination | Tiene mucha imaginación. | Il a beaucoup d'imagination.
efectos especiales | effets spéciaux | Los efectos especiales son malos. | Les effets spéciaux sont mauvais.
basarse en | se fonder sur, s'inspirer de | Suele basarse en hechos reales. | Il s'inspire souvent de faits réels.
hecho real | fait réel | Se basa en un hecho real. | C'est inspiré d'un fait réel.
fiel | fidèle | Es fiel al libro. | C'est fidèle au livre.
criticar | critiquer | Es fácil criticar. | C'est facile de critiquer.
valer la entrada | valoir le prix du billet | Puede valer la entrada. | Ça peut valoir le prix du billet.`,
      d: dial("Le livre ou le film ?", 1.26, "A=elena,B=pablo", `A | El libro es muchísimo mejor. | Le livre est mille fois mieux.
B | Si lo hubiera leído, te diría si tienes razón. | Si je l'avais lu, je te dirais si tu as raison.
A | ¿No lo has leído? Te lo regalé hace tres años. | Tu ne l'as pas lu ? Je te l'ai offert il y a trois ans.
B | Y le estoy muy agradecido: aguanta perfectamente la mesa. | Et je lui suis très reconnaissant : il soutient parfaitement la table.
A | De haberlo sabido, te habría regalado una mesa. | Si j'avais su, je t'aurais offert une table.
B | De haberme regalado una mesa, quizá lo habría leído. | Si tu m'avais offert une table, je l'aurais peut-être lu.`, `À quoi sert le livre ? | À caler la table | À décorer | Il l'a perdu
Que lui aurait offert Elena ? | Une table | Le film | Un autre livre`),
    }),
    lecon("cinema-5", "Derrière la caméra", "se rodó en tres semanas", {
      n: [
        note("Pour parler d'un film sans dire qui agit, <b>se</b> + verbe : <b>se rodó</b> en Almería = il a été tourné à Almería. Plus naturel que « fue rodada ». Au pluriel : <b>se vendieron</b> mil entradas.", "La escena se repitió veinte veces.", "La scène a été rejouée vingt fois.",
          t("Se ___ mil entradas en una hora. (vender)", "Mille entrées ont été vendues en une heure.", "vendieron"),
          q("« Le film a été tourné au Maroc » :", "La película se rodó en Marruecos. | La película rodó en Marruecos. | Se rodaron la película en Marruecos.")),
        note("<b>Llegar a</b> + infinitif = aller jusqu'à : <b>llegó a</b> dormir en el plató = il est allé jusqu'à dormir sur le plateau. <b>No llegué a</b> verla = je n'ai finalement pas pu la voir.", "El actor llegó a perder veinte kilos.", "L'acteur est allé jusqu'à perdre vingt kilos.",
          t("No llegué ___ entender el final.", "Je n'ai pas réussi à comprendre la fin.", "a"),
          q("« Llegó a gritarle » :", "Il est allé jusqu'à lui crier dessus | Il est arrivé en criant | Il a cessé de crier")),
      ],
      mots: `rodar una escena | tourner une scène | Tardaron un día en rodar una escena. | Ils ont mis un jour à tourner une scène.
plató | plateau de tournage | El plató estaba en silencio. | Le plateau était silencieux.
cámara lenta | ralenti | La caída se ve a cámara lenta. | On voit la chute au ralenti.
primer plano | gros plan | Hay un primer plano de sus manos. | Il y a un gros plan sur ses mains.
montaje | montage | El montaje es muy rápido. | Le montage est très rapide.
decorado | décor | El decorado es de cartón. | Le décor est en carton.
figurante | figurant | Trabajé de figurante. | J'ai travaillé comme figurant.
doble de acción | cascadeur, doublure | No salta él, es un doble de acción. | Ce n'est pas lui qui saute, c'est une doublure.
doblaje | doublage | El doblaje suena raro. | Le doublage sonne bizarre.
cortometraje | court-métrage | Ganó con un cortometraje. | Il a gagné avec un court-métrage.
productora | société de production | La productora no tenía dinero. | La production n'avait pas d'argent.
alfombra roja | tapis rouge | Se cayó en la alfombra roja. | Elle est tombée sur le tapis rouge.
galardón | récompense, prix | Es el galardón más importante. | C'est la récompense la plus importante.
toma falsa | bêtisier, prise ratée | Me encanta cada toma falsa. | J'adore chaque prise ratée.
encasillado | catalogué (acteur) | No quiere quedar encasillado. | Il ne veut pas rester catalogué.
improvisar | improviser | Le gusta improvisar. | Il aime improviser.`,
      l: lect("La réplique la plus célèbre", "Nadie esperaba que aquella película barata se convirtiera en un clásico. Se rodó en tres semanas, en un hotel cerrado, con un presupuesto ridículo. La productora llegó a pedir muebles prestados a los vecinos. La frase que todos recordamos, «Aquí ya no queda nadie, solo yo», ni siquiera estaba en el guion. Al actor se le había olvidado el texto y decidió improvisar. El director, que ya iba a gritar «¡corten!», se quedó mudo. «Me di cuenta de que mi guion era peor que su olvido», contó años después al recoger el galardón.", "Personne ne s'attendait à ce que ce film à petit budget devienne un classique. Il a été tourné en trois semaines, dans un hôtel fermé, avec un budget ridicule. La production est allée jusqu'à emprunter des meubles aux voisins. La phrase dont nous nous souvenons tous, « Ici il ne reste plus personne, sauf moi », n'était même pas dans le scénario. L'acteur avait oublié son texte et a décidé d'improviser. Le réalisateur, qui allait déjà crier « coupez ! », est resté muet. « Je me suis rendu compte que mon scénario était moins bon que son oubli », a-t-il raconté des années plus tard en recevant son prix.", `D'où vient la célèbre réplique ? | L'acteur a improvisé | Du scénario | Des voisins
Que montre l'histoire des meubles ? | Il n'y avait pas d'argent | Le film se passe chez les voisins | L'hôtel était luxueux
Comment le réalisateur a-t-il réagi ? | Il est resté muet | Il a crié « coupez » | Il a renvoyé l'acteur`),
    }),
  ],
  mission: { titre: "Mission : la sortie du film", lieu: "Hall du Cine Brillante", role: "débat avec toi après la séance", lignes: [
    dit("¿Y bien? ¿Qué te ha parecido?", "Alors ? Qu'est-ce que tu en as pensé ?"),
    choix(["Me ha enganchado desde el principio.", "¡A mí también!", "Moi aussi !"], ["La verdad, me ha dejado frío.", "¿Frío? ¡Si yo no he parado de llorar!", "Froid ? Moi, je n'ai pas arrêté de pleurer !"], ["!La verdad, me ha enfriado los pies.", "Hay calefacción, ¿eh?", "Ne pas être touché : me ha dejado frío."]),
    dit("Me alegro de que hayas venido. ¿Qué te parece el final?", "Je suis contente que tu sois venu. Que penses-tu de la fin ?"),
    choix(["Me sorprende que haya vuelto con ella.", "Yo tampoco me lo esperaba.", "Moi non plus, je ne m'y attendais pas."], ["!Me sorprende que ha vuelto con ella.", "¿Que ha…?", "Émotion + passé → subjonctif : que haya vuelto."], ["Era muy previsible.", "¡Qué exigente eres!", "Que tu es exigeant !"]),
    dit("Una amiga no la ha visto. Resúmesela en una frase.", "Une amie ne l'a pas vu. Résume-lui en une phrase."),
    libre("Résume un film (Trata de…)", "(trata de|es la historia|cuenta|protagonist)", "Trata de un hombre que busca a su padre.", "Perfecto, y sin contar el final.", "Parfait, et sans raconter la fin."),
    dit("Dicen que es una obra maestra.", "On dit que c'est un chef-d'œuvre."),
    choix(["Por muy famosa que sea, está sobrevalorada.", "Uf, cuidado, que te oyen.", "Oh là, attention, on t'entend."], ["!Por muy famosa que es, está sobrevalorada.", "Casi, casi…", "Por muy… que + subjonctif : que sea."], ["En el fondo, estoy de acuerdo.", "¡Por fin coincidimos!", "Enfin on est d'accord !"]),
    dit("La próxima vez reservo yo las entradas.", "La prochaine fois, c'est moi qui réserve."),
    choix(["Si hubiéramos reservado, nos habríamos sentado mejor.", "Ya, detrás de esa columna no se veía nada.", "C'est vrai, derrière ce pilier on ne voyait rien."], ["!Si reservaríamos, sentábamos mejor.", "¿Cómo dices?", "Passé irréel : si hubiéramos reservado, nos habríamos sentado…"]),
    dit("¿Qué película me recomiendas tú?", "Quel film me recommandes-tu, toi ?"),
    libre("Recommande un film et dis pourquoi", "(recomiendo|porque|gusta|encanta|deberias|es)", "Te recomiendo una comedia francesa, porque te vas a partir de risa.", "¡Me la apunto! ¿Palomitas otra vez?", "Je note ! Du pop-corn encore ?"),
  ] },
});

// ───────────────────────────── 2. LES SÉRIES ─────────────────────────────
window.QUARTIERS_B2.push({
  id: "series", nom: "La Torre de las Series", situation: "Suivre une série, donner son avis", niveau: "B2", guide: "carmen", dessin: "series", couleur: "#7b3fc4",
  bonjour: ["Solo un capítulo más, lo prometo…", "Je regarde tout : drames, policiers, comédies. Ici, on s'entraîne à suivre des dialogues rapides, familiers, pleins de sous-entendus."],
  lecons: [
    lecon("series-1", "Un épisode de plus", "ya van por la quinta", {
      n: [
        note("Les petits mots qui font naturel : <b>o sea</b> (enfin, je veux dire), <b>pues</b> (eh bien), <b>es que</b> (c'est que), <b>total</b> (bref), <b>en plan</b> (genre), <b>a ver</b> (voyons). Dans une série, une réplique sur deux commence comme ça.", "Total, que se quedó sin trabajo.", "Bref, il s'est retrouvé sans travail.",
          q("Tu conclus ton histoire :", "Total, que… | O sea, ¿qué? | A ver si…"),
          q("« En plan » s'emploie pour dire :", "genre, du style | dans le projet | sur le plan")),
        note("<b>Ir por</b> = en être à : <b>voy por el capítulo tres</b>. <b>Quedarse en</b> = s'être arrêté à : <b>¿Dónde nos quedamos?</b> <b>Llevar</b> + participe = avoir déjà fait : <b>llevo vistos diez</b> (j'en ai vu dix).", "Voy por la segunda temporada.", "J'en suis à la deuxième saison.",
          t("Voy ___ el capítulo cinco.", "J'en suis à l'épisode cinq.", "por"),
          q("« On en était où ? »", "¿Dónde nos quedamos? | ¿Dónde estábamos quedando? | ¿Por dónde vas tú?")),
      ],
      mots: `capítulo | épisode, chapitre | Solo un capítulo más. | Juste un épisode de plus.
temporada | saison (série) | La tercera temporada es floja. | La troisième saison est faible.
trama | intrigue | La trama se complica. | L'intrigue se complique.
guionista | scénariste | El guionista se ha vuelto loco. | Le scénariste est devenu fou.
destripar | dévoiler la fin, spoiler | ¡No me la vayas a destripar! | Ne va pas me spoiler !
engancharse | devenir accro | Es fácil engancharse a esta serie. | On devient vite accro à cette série.
maratón | marathon | Hicimos un maratón de series. | On a fait un marathon de séries.
o sea | c'est-à-dire, enfin | O sea, ¿no vienes? | En clair, tu ne viens pas ?
total, que | bref | Total, que no dormí. | Bref, je n'ai pas dormi.
en plan | genre, du style | Me miró en plan enfadada. | Elle m'a regardé genre fâchée.
flojo | faible, mou | El final es un poco flojo. | La fin est un peu faible.
de un tirón | d'une traite | La vi de un tirón. | Je l'ai regardée d'une traite.
quedarse dormido | s'endormir | Es normal quedarse dormido. | C'est normal de s'endormir.
estar pillado | être coincé, être accro | Suele estar pillado de tiempo. | Il est souvent coincé niveau temps.
malvado | méchant | El malvado es el mejor personaje. | Le méchant est le meilleur personnage.
resumen | résumé | Hazme un resumen. | Fais-moi un résumé.`,
      d: dial("Encore un", 1.28, "A=carmen,B=marta", `A | ¿Por dónde vas? | Tu en es où ?
B | Por el capítulo ocho. ¡No me cuentes nada! | À l'épisode huit. Ne me raconte rien !
A | Tranquila. O sea, que todavía no sabes lo de la hermana. | T'inquiète. Donc tu ne sais pas encore, pour la sœur.
B | ¿Qué hermana? | Quelle sœur ?
A | Ninguna. No hay ninguna hermana. | Aucune. Il n'y a pas de sœur.
B | Carmen, te estás poniendo roja. | Carmen, tu deviens rouge.
A | Total, que se llama Irene. Y ya me callo. | Bref, elle s'appelle Irene. Et maintenant je me tais.`, `Qu'est-ce que Carmen dévoile ? | Qu'il y a une sœur | La mort du héros | Rien du tout
À quel épisode en est Marta ? | Au huit | Au dix-huit | Au dernier`),
    }),
    lecon("series-2", "La famille et les secrets", "se lo ocultó", {
      n: [
        note("<b>Cuyo</b> = dont le, dont la : <b>el hombre cuya hija desapareció</b> (l'homme dont la fille a disparu). Il s'accorde avec ce qui est possédé, pas avec le possesseur. Rare à l'oral, fréquent dans les résumés.", "Una mujer cuyo marido miente.", "Une femme dont le mari ment.",
          q("La casa ___ ventanas son azules.", "cuyas | cuya | que las"),
          t("El actor ___ padre es famoso.", "L'acteur dont le père est célèbre.", "cuyo")),
        note("L'ordre rapporté au passé : <b>me dijo que me callara</b> (il m'a dit de me taire), <b>le pidió que se fuera</b> (elle lui a demandé de partir). Demande + passé = subjonctif imparfait.", "Le rogó que no dijera nada.", "Elle l'a supplié de ne rien dire.",
          t("Me pidió que ___. (irse, yo : me…)", "Il m'a demandé de partir.", "me fuera"),
          q("Te dije que no lo ___.", "abrieras | abriste | abres")),
      ],
      mots: `ocultar | cacher | No me puedes ocultar nada. | Tu ne peux rien me cacher.
traición | trahison | Fue una traición. | Ce fut une trahison.
traicionar | trahir | Nunca te voy a traicionar. | Je ne te trahirai jamais.
venganza | vengeance | Busca venganza. | Il cherche la vengeance.
vengarse | se venger | Quiere vengarse de su jefe. | Il veut se venger de son chef.
herencia | héritage | Se pelean por la herencia. | Ils se battent pour l'héritage.
sospechar | soupçonner | Empieza a sospechar algo. | Elle commence à soupçonner quelque chose.
confesar | avouer | Tengo que confesar una cosa. | Je dois avouer une chose.
cuñado | beau-frère | Mi cuñado lo sabe todo. | Mon beau-frère sait tout (se croit expert).
suegra | belle-mère | La suegra lo oyó todo. | La belle-mère a tout entendu.
gemelo | jumeau | ¡Era su hermano gemelo! | C'était son frère jumeau !
huérfano | orphelin | El niño es huérfano. | L'enfant est orphelin.
amante | amant, maîtresse | Tenía un amante en Roma. | Elle avait un amant à Rome.
chantaje | chantage | Eso es chantaje. | C'est du chantage.
desaparecer | disparaître | Quería desaparecer. | Il voulait disparaître.
fingir | faire semblant | Deja de fingir. | Arrête de faire semblant.`,
      d: dial("Scène culte", 1.3, "A=elena,B=javier", `A | Me dijiste que tu hermano había muerto. | Tu m'as dit que ton frère était mort.
B | Te pedí que no preguntaras. | Je t'ai demandé de ne pas poser de questions.
A | Acaba de llamar a la puerta, Ricardo. | Il vient de frapper à la porte, Ricardo.
B | Eso es imposible. | C'est impossible.
A | Es idéntico a ti. Y tiene tu herencia. | Il est identique à toi. Et il a ton héritage.
B | Entonces ha llegado la hora de que lo sepas: yo no soy Ricardo. | Alors le moment est venu que tu le saches : je ne suis pas Ricardo.
A | Lo sé. Yo tampoco soy Elena. | Je sais. Moi non plus, je ne suis pas Elena.`, `Qui vient de frapper à la porte ? | Le frère supposé mort | La police | La belle-mère
Quel est le retournement final ? | Aucun des deux n'est qui il dit être | Ricardo est mort | Elena est riche`),
    }),
    lecon("series-3", "Policiers et enquêtes", "tiene que haber sido él", {
      r: redac("L'enquête", 50, "Tu es policier. Écris un court rapport : ce qui s'est passé, les indices, ton hypothèse.", [
      ["Dis ce qui s'est passé", "\\b(robaron|desaparecio|han robado|ha desaparecido|encontraron|entraron|entro)\\b", "Anoche desapareció un cuadro del museo."],
      ["Donne un indice", "\\b(huellas?|testigos?|camaras?|pista|prueba)\\b", "Las cámaras no grabaron nada."],
      ["Fais une hypothèse", "\\b(es posible que|es probable que|puede que|quizas?|debe de|probablemente|no creo que)\\b", "Es posible que el ladrón conociera el edificio."],
      ["Dis la suite", "\\b(vamos a|voy a|hay que|interrogar\\w*|manana)\\b", "Mañana vamos a interrogar al guardia."]],
      "Anoche desapareció un cuadro del museo de la ciudad. No hay ninguna ventana rota y las cámaras dejaron de grabar durante diez minutos. Una testigo oyó pasos en la escalera a las tres. Es posible que el ladrón conociera bien el edificio y que alguien le abriera la puerta. Mañana vamos a interrogar al guardia, que ha cambiado dos veces su versión.",
      "Hier soir, un tableau a disparu du musée de la ville. Aucune fenêtre n'est cassée et les caméras ont cessé d'enregistrer pendant dix minutes. Une témoin a entendu des pas dans l'escalier à trois heures. Il est possible que le voleur ait bien connu le bâtiment et que quelqu'un lui ait ouvert la porte. Demain, nous allons interroger le gardien, qui a changé deux fois de version."),
      n: [
        note("Déduire : <b>tiene que haber sido él</b> (ça ne peut être que lui), <b>debe de estar mintiendo</b> (il doit mentir), <b>no puede haber salido</b> (il n'a pas pu sortir), <b>habrá sido el viento</b> (c'était sans doute le vent).", "Debe de haber otra salida.", "Il doit y avoir une autre sortie.",
          q("« C'était sans doute le chat » :", "Habrá sido el gato. | Ha habido el gato. | Será sido el gato."),
          t("No puede ___ salido por ahí.", "Il n'a pas pu sortir par là.", "haber")),
        note("<b>Sin que</b> + subjonctif = sans que : <b>entró sin que nadie lo viera</b> (il est entré sans que personne ne le voie). Passé dans la principale → subjonctif imparfait.", "Se fue sin que nos diéramos cuenta.", "Il est parti sans qu'on s'en rende compte.",
          t("Salió sin que nadie lo ___. (oír)", "Il est sorti sans que personne ne l'entende.", "oyera"),
          q("« Se rendre compte » :", "darse cuenta | dar la cuenta | hacerse cuenta")),
      ],
      mots: `pista | indice, piste | Encontraron una pista. | Ils ont trouvé un indice.
huella | empreinte, trace | Hay una huella en el vaso. | Il y a une empreinte sur le verre.
asesino | assassin | El asesino está entre nosotros. | L'assassin est parmi nous.
crimen | crime, meurtre | Es el crimen perfecto. | C'est le crime parfait.
víctima | victime | Conocía a la víctima. | Il connaissait la victime.
coartada | alibi | Su coartada es muy débil. | Son alibi est très faible.
interrogar | interroger | Van a interrogar al vecino. | Ils vont interroger le voisin.
inocente | innocent | Dice que es inocente. | Il dit qu'il est innocent.
culpable | coupable | El culpable siempre vuelve. | Le coupable revient toujours.
cárcel | prison | Pasó diez años en la cárcel. | Il a passé dix ans en prison.
prueba | preuve, épreuve | No hay ninguna prueba. | Il n'y a aucune preuve.
darse cuenta | se rendre compte | Tardó en darse cuenta. | Il a mis du temps à s'en rendre compte.
huir | fuir | Intentó huir por el tejado. | Il a essayé de fuir par le toit.
esconder | cacher | ¿Dónde pudo esconder el dinero? | Où a-t-il pu cacher l'argent ?
arma | arme | No encuentran el arma. | Ils ne trouvent pas l'arme.
sin que | sans que | Entró sin que lo vieran. | Il est entré sans qu'on le voie.`,
      l: lect("Qui a mangé le gâteau ?", "La tarta había desaparecido sin que nadie se diera cuenta. En la cocina, la inspectora Ruiz reunió a los sospechosos. «La puerta estaba cerrada por dentro, así que el culpable tiene que ser uno de ustedes», dijo. Mateo juró que estaba durmiendo. Diego tenía coartada: buscaba sus gafas. Lucía no podía haber sido, porque odia el chocolate. Entonces la inspectora se fijó en el perro. No tenía huellas en el hocico, pero tampoco miraba a los ojos. «Debe de estar protegiendo a alguien», murmuró. Y, con mucho cuidado, se limpió el chocolate de la manga.", "Le gâteau avait disparu sans que personne s'en rende compte. Dans la cuisine, l'inspectrice Ruiz réunit les suspects. « La porte était fermée de l'intérieur, donc le coupable est forcément l'un d'entre vous », dit-elle. Mateo jura qu'il dormait. Diego avait un alibi : il cherchait ses lunettes. Ça ne pouvait pas être Lucía, parce qu'elle déteste le chocolat. Alors l'inspectrice remarqua le chien. Il n'avait pas de traces sur le museau, mais il ne regardait pas non plus dans les yeux. « Il doit protéger quelqu'un », murmura-t-elle. Et, avec beaucoup de soin, elle essuya le chocolat de sa manche.", `Qui est la coupable ? | L'inspectrice | Le chien | Lucía
Quel détail la trahit ? | Du chocolat sur sa manche | Son alibi | La porte ouverte
Pourquoi Lucía est-elle innocente ? | Elle déteste le chocolat | Elle dormait | Elle était absente`),
    }),
    lecon("series-4", "Humour et quotidien", "ni de broma", {
      n: [
        note("Refuser avec énergie : <b>ni de broma</b> (jamais de la vie), <b>ni loco</b> (même pas en rêve), <b>ni hablar</b> (pas question), <b>para nada</b> (pas du tout), <b>¡qué va!</b> (mais non !). Accepter : <b>¡por supuesto!</b>, <b>¡faltaría más!</b>", "¿Cantar en público? ¡Ni de broma!", "Chanter en public ? Jamais de la vie !",
          q("« Tu as aimé ? — Pas du tout ! »", "—¡Qué va! | —¡Faltaría más! | —¡Total!"),
          q("« ¡Faltaría más! » veut dire :", "Mais bien sûr ! | Il en manque ! | Ça suffit !")),
        note("L'ironie s'entend au ton, mais aussi à la forme : <b>¡Menudo amigo!</b> (tu parles d'un ami !), <b>¡Vaya día!</b> (quelle journée !), <b>¡Qué gracioso!</b> (très drôle…), <b>como si no lo supieras</b> (comme si tu ne le savais pas).", "¡Menuda sorpresa! Otra vez lentejas.", "Tu parles d'une surprise ! Encore des lentilles.",
          q("Ton ami a tout oublié. Ironique :", "¡Menudo amigo! | ¡Mi amigo menudo! | ¡Amigo faltaría!"),
          t("¡___ lío!", "Quel bazar !", "menudo", "vaya", "qué")),
      ],
      mots: `ni de broma | jamais de la vie | Yo ahí no entro ni de broma. | Moi, je n'entre pas là, jamais de la vie.
ni hablar | pas question | ¿Otra vez? ¡Ni hablar! | Encore ? Pas question !
para nada | pas du tout | No me molesta para nada. | Ça ne me dérange pas du tout.
¡qué va! | mais non ! | ¿Cansado? ¡Qué va! | Fatigué ? Mais non !
menudo | sacré, tu parles d'un | ¡Menudo susto! | Quelle frayeur !
lío | bazar, pétrin | Estoy metido en un lío. | Je suis dans le pétrin.
pinta | allure, mine | Esa sopa tiene mala pinta. | Cette soupe a mauvaise mine.
tomar el pelo | se moquer de, faire marcher | ¿Me quieres tomar el pelo? | Tu veux me faire marcher ?
meter la pata | faire une gaffe | Siempre consigo meter la pata. | Je réussis toujours à faire une gaffe.
hacer gracia | faire rire | No me va a hacer gracia. | Ça ne va pas me faire rire.
soso | fade, sans humour | El pobre es muy soso. | Le pauvre n'a aucun humour.
payaso | clown | No hagas el payaso. | Ne fais pas le clown.
de mal en peor | de mal en pis | Vamos de mal en peor. | On va de mal en pis.
por si fuera poco | comme si ça ne suffisait pas | Y, por si fuera poco, llueve. | Et comme si ça ne suffisait pas, il pleut.
cachondeo | rigolade (familier) | Esto parece un cachondeo. | On dirait une vaste rigolade.
vaya tela | ben dis donc, sacré truc | Vaya tela con tu primo. | Ben dis donc, quel numéro ton cousin.`,
      d: dial("La colocation, épisode 1", 1.3, "A=pablo,B=carmen,C=diego", `A | He invitado a unos amigos a cenar. | J'ai invité quelques amis à dîner.
B | ¿Cuántos son «unos»? | « Quelques », c'est combien ?
A | Catorce. Bueno, quince, con el perro. | Quatorze. Enfin, quinze, avec le chien.
B | Ni hablar. ¡Si solo tenemos cuatro platos! | Pas question. On n'a que quatre assiettes !
C | Tres. Acabo de romper uno. | Trois. Je viens d'en casser une.
B | Menudo equipo. ¿Y quién cocina? | Tu parles d'une équipe. Et qui cuisine ?
A | Pensaba que tú… | Je pensais que toi…
B | ¿Me estás tomando el pelo? | Tu te moques de moi ?`, `Combien d'invités au total ? | Quinze, avec le chien | Quatre | Trois
Qui devait cuisiner, selon Pablo ? | Carmen | Diego | Lui-même`),
    }),
    lecon("series-5", "La grande théorie", "como si supiera algo", {
      n: [
        note("<b>Como si</b> + subjonctif imparfait = comme si : habla <b>como si supiera</b> algo = il parle comme s'il savait quelque chose. Toujours le subjonctif, même pour aujourd'hui.", "Me miró como si me conociera.", "Il m'a regardé comme s'il me connaissait.",
          t("Actúa como si no ___ nada. (pasar)", "Il fait comme si rien ne se passait.", "pasara", "pasase"),
          q("« Comme si c'était facile ! » :", "¡Como si fuera fácil! | ¡Como si es fácil! | ¡Como si sería fácil!")),
        note("Être sûr ou pas : <b>a lo mejor</b> + indicatif, mais <b>puede que</b> / <b>es posible que</b> + subjonctif. A lo mejor <b>es</b> él ; puede que <b>sea</b> él.", "Puede que el asesino sea el mayordomo.", "Il se peut que l'assassin soit le majordome.",
          t("A lo mejor ___ su hermana gemela. (ser)", "C'est peut-être sa sœur jumelle.", "es"),
          q("Choisis :", "Puede que tengas razón. | Puede que tienes razón. | A lo mejor tengas razón.")),
      ],
      mots: `trama secundaria | intrigue secondaire | La trama secundaria me aburre. | L'intrigue secondaire m'ennuie.
giro inesperado | retournement inattendu | Hay un giro inesperado al final. | Il y a un retournement inattendu à la fin.
mayordomo | majordome | El mayordomo lo sabía todo. | Le majordome savait tout.
protagonista malvada | héroïne méchante | Es una protagonista malvada y divertida. | C'est une héroïne méchante et drôle.
villano | méchant (de l'histoire) | El villano me da pena. | Le méchant me fait de la peine.
flashback | flash-back | La escena es un flashback. | La scène est un flash-back.
desmayo | évanouissement | Fingió un desmayo. | Elle a simulé un évanouissement.
amnesia | amnésie | El héroe tiene amnesia. | Le héros a une amnésie.
hermanastro | demi-frère | Resulta que es su hermanastro. | Il se trouve que c'est son demi-frère.
boda interrumpida | mariage interrompu | Nunca falta una boda interrumpida. | Il ne manque jamais un mariage interrompu.
pista falsa | fausse piste | Eso es una pista falsa. | Ça, c'est une fausse piste.
encajar | s'emboîter, coller | Las piezas empiezan a encajar. | Les pièces commencent à s'emboîter.
adivinar | deviner | No voy a adivinar el final. | Je ne vais pas deviner la fin.
rebuscado final | fin tirée par les cheveux | Fue un rebuscado final. | Ce fut une fin tirée par les cheveux.
reparto | distribution (acteurs) | El reparto es magnífico. | La distribution est magnifique.
cancelar la serie | annuler la série | Van a cancelar la serie. | Ils vont annuler la série.`,
      d: dial("Le mur aux théories", 1.22, "A=elena,B=javier", `A | ¿Has puesto fotos de la serie en la pared? | Tu as mis des photos de la série au mur ?
B | Es una investigación. Mira: puede que la viuda no sea viuda. | C'est une enquête. Regarde : il se peut que la veuve ne soit pas veuve.
A | ¡Si vimos el entierro! | Mais on a vu l'enterrement !
B | Exacto. Lloraba como si estuviera actuando. | Justement. Elle pleurait comme si elle jouait la comédie.
A | Es una actriz, Javier. Está actuando. | C'est une actrice, Javier. Elle joue la comédie.
B | Es lo que quieren que creas. | C'est ce qu'ils veulent que tu croies.
A | ¿Y el mayordomo? | Et le majordome ?
B | Una pista falsa. Todo encaja. | Une fausse piste. Tout colle.
A | ¿Sabes que la han cancelado? | Tu sais qu'ils l'ont annulée ?
B | ¿Cómo? ¿Sin final? | Quoi ? Sans fin ?
A | A lo mejor eso también es una pista. | C'est peut-être aussi une piste.`, `Quelle est la théorie de Javier ? | La veuve n'est pas veuve | Le majordome a tué | Elena connaît la fin
Pourquoi « está actuando » est-il drôle ? | C'est une actrice, c'est normal | Elle pleure vraiment | Elle est au théâtre
Quelle mauvaise nouvelle apprend-il ? | La série est annulée | La fin est ratée | L'actrice est partie`),
    }),
  ],
  mission: { titre: "Mission : la salle des scénaristes", lieu: "La Torre de las Series", role: "écrit une série et a besoin d'idées", lignes: [
    dit("A ver, ¿dónde nos quedamos en el guion?", "Voyons, on en était où dans le scénario ?"),
    choix(["Nos quedamos en la escena de la herencia.", "¡Eso! La suegra lo oye todo.", "C'est ça ! La belle-mère entend tout."], ["!Nos quedamos a la escena de la herencia.", "¿A la escena?", "En être à, s'arrêter à : quedarse en."]),
    dit("Necesito un giro. ¿Quién es el culpable?", "Il me faut un retournement. Qui est le coupable ?"),
    libre("Fais une déduction (Tiene que ser…, Habrá sido…)", "(tiene que|habra sido|debe|puede ser|es el|es la|creo)", "Tiene que haber sido el hermano gemelo.", "¡Un gemelo! Clásico, pero funciona.", "Un jumeau ! Classique, mais ça marche."),
    dit("¿Y cómo entró en la casa?", "Et comment est-il entré dans la maison ?"),
    choix(["Entró sin que nadie lo viera.", "Misterioso. Me gusta.", "Mystérieux. J'aime."], ["!Entró sin que nadie lo vio.", "¿Lo vio o no lo vio?", "Sin que + subjonctif : sin que nadie lo viera."], ["Tenía la llave, porque es el marido.", "¡Ooooh!", "Ooooh !"]),
    dit("La protagonista está furiosa. ¿Qué le dice?", "L'héroïne est furieuse. Qu'est-ce qu'elle lui dit ?"),
    choix(["«¡Te pedí que me dijeras la verdad!»", "Se me han puesto los pelos de punta.", "J'en ai la chair de poule."], ["!«¡Te pedí que me dices la verdad!»", "Le falta fuerza…", "Demande au passé → que me dijeras."], ["«¡Menudo marido tengo!»", "¡Ja, ja! Me encanta.", "Ha ha ! J'adore."]),
    dit("¿Y si al final cantan todos?", "Et si à la fin ils chantent tous ?"),
    choix(["¿Cantar? ¡Ni de broma!", "Vale, vale. Era una idea.", "D'accord, d'accord. C'était une idée."], ["!¿Cantar? ¡Faltaría más!", "¿Sí? ¡Pues que canten!", "Aïe : ¡faltaría más! = mais bien sûr ! Pour refuser : ¡ni de broma!"]),
    dit("Última cosa: escribe la última frase de la serie.", "Dernière chose : écris la dernière phrase de la série."),
    libre("Invente une réplique finale", "\\S+ \\S+ \\S+", "Yo nunca fui Ricardo.", "…Corten. Es perfecto. Temporada dos, ya.", "…Coupez. C'est parfait. Saison deux, tout de suite."),
  ] },
});

// ───────────────────────────── 3. LE CAFÉ-DÉBAT ─────────────────────────────
window.QUARTIERS_B2.push({
  id: "debat", nom: "El Café de las Ideas", situation: "Défendre une idée", niveau: "B2", guide: "hugo", dessin: "debat", couleur: "#e08a1e",
  bonjour: ["Aquí se discute, pero nadie se enfada.", "Chaque jeudi, un sujet, deux camps et beaucoup de café. On apprend à concéder, contredire et convaincre sans se fâcher."],
  lecons: [
    lecon("debat-1", "Concéder et contredire", "si bien es cierto…", {
      n: [
        note("Concéder pour mieux répondre : <b>si bien es cierto que… , …</b> (s'il est vrai que…), <b>puede que tengas razón, pero…</b> (tu as peut-être raison), <b>no digo que no, pero…</b>. <b>Puede que</b> + subjonctif.", "Puede que sea caro, pero dura más.", "C'est peut-être cher, mais ça dure plus.",
          t("Puede que ___ razón. (tener, tú)", "Tu as peut-être raison.", "tengas"),
          q("« S'il est vrai que… » :", "Si bien es cierto que… | Aunque cierto que… | Si es bien verdad…")),
        note("Corriger une idée : <b>no es que</b> + subjonctif, <b>sino que</b> + indicatif. <b>No es que no quiera, sino que no puedo</b> (ce n'est pas que je ne veux pas, c'est que je ne peux pas). <b>Sino</b> = mais plutôt, après une négation.", "No es caro, sino carísimo.", "Ce n'est pas cher, c'est hors de prix.",
          q("No es Pablo, ___ Diego.", "sino | pero | si no"),
          t("No es que no ___ , sino que no puedo. (querer, yo)", "Ce n'est pas que je ne veuille pas, c'est que je ne peux pas.", "quiera")),
      ],
      mots: `defender | défendre | Tienes que defender tu idea. | Tu dois défendre ton idée.
postura | position (opinion) | Entiendo tu postura. | Je comprends ta position.
puede que | il se peut que | Puede que tengas razón. | Tu as peut-être raison.
si bien es cierto que | s'il est vrai que | Si bien es cierto que ayuda, no basta. | S'il est vrai que ça aide, ça ne suffit pas.
sino | mais (plutôt) | No es un lujo, sino un derecho. | Ce n'est pas un luxe, mais un droit.
matiz | nuance | Hay un matiz importante. | Il y a une nuance importante.
rebatir | réfuter | Es difícil rebatir ese dato. | C'est difficile de réfuter cette donnée.
estar equivocado | avoir tort | Reconoció estar equivocado. | Il a reconnu avoir tort.
reconocer | reconnaître | Hay que reconocer que funciona. | Il faut reconnaître que ça marche.
ponerse de acuerdo | se mettre d'accord | Es imposible ponerse de acuerdo. | Impossible de se mettre d'accord.
sentido común | bon sens | Es puro sentido común. | C'est du pur bon sens.
contradictorio | contradictoire | Tu argumento es contradictorio. | Ton argument est contradictoire.
ceder | céder | Nadie quiere ceder. | Personne ne veut céder.
terco | têtu | Mi padre es muy terco. | Mon père est très têtu.
tema | sujet, thème | Cambiemos de tema. | Changeons de sujet.
al fin y al cabo | au bout du compte | Al fin y al cabo, es tu vida. | Au bout du compte, c'est ta vie.`,
      d: dial("Tortilla : avec ou sans oignon ?", 1.3, "A=hugo,B=elena,C=mateo", `A | El tema de hoy es delicado: la tortilla, ¿con o sin cebolla? | Le sujet du jour est délicat : la tortilla, avec ou sans oignon ?
B | Con cebolla. No es una opinión, sino un hecho. | Avec oignon. Ce n'est pas une opinion, mais un fait.
C | Puede que tenga razón, pero la receta original no la lleva. | Vous avez peut-être raison, mais la recette d'origine n'en a pas.
B | Joven, yo soy más antigua que la receta original. | Jeune homme, je suis plus ancienne que la recette d'origine.
A | Mateo, ¿reconoces que con cebolla queda más jugosa? | Mateo, tu reconnais qu'avec de l'oignon elle est plus moelleuse ?
C | No digo que no. Pero al fin y al cabo, es cuestión de gustos. | Je ne dis pas non. Mais au bout du compte, c'est une question de goût.
B | Sí: del bueno y del malo. | Oui : du bon et du mauvais.`, `Quelle est la position d'Elena ? | Avec oignon | Sans oignon | Peu importe
Comment réagit Mateo ? | Il concède un peu | Il s'énerve | Il change d'avis complètement`),
    }),
    lecon("debat-2", "Causes et conséquences", "de ahí que…", {
      n: [
        note("Monter en gamme : <b>ya que / puesto que</b> (puisque), <b>debido a</b> (en raison de), <b>por lo tanto</b> (par conséquent), <b>de modo que</b> (si bien que). Et une exception célèbre : <b>de ahí que</b> (d'où le fait que) + <b>subjonctif</b>.", "No hay pisos, de ahí que suban los precios.", "Il n'y a pas de logements, d'où la hausse des prix.",
          q("« En raison de la grève » :", "debido a la huelga | ya que la huelga | por lo tanto la huelga"),
          q("Llueve poco, de ahí que ___ agua.", "falte | falta | faltará")),
        note("<b>Provocar</b>, <b>causar</b>, <b>conllevar</b> (entraîner), <b>dar lugar a</b> (donner lieu à), <b>deberse a</b> (être dû à). Remplacer « hay » et « hacer » par ces verbes te fait passer pour un expert.", "El problema se debe a la falta de dinero.", "Le problème est dû au manque d'argent.",
          t("Esto se debe ___ la sequía.", "C'est dû à la sécheresse.", "a"),
          q("« Entraîner des risques » :", "conllevar riesgos | llevar con riesgos | traer se riesgos")),
      ],
      mots: `ya que | puisque | Ven, ya que estás aquí. | Viens, puisque tu es là.
debido a | en raison de | Cerrado debido a la nieve. | Fermé en raison de la neige.
por lo tanto | par conséquent | Por lo tanto, no es posible. | Par conséquent, ce n'est pas possible.
de ahí que | d'où le fait que | De ahí que esté tan cansado. | D'où le fait qu'il soit si fatigué.
consecuencia | conséquence | Es una consecuencia lógica. | C'est une conséquence logique.
provocar | provoquer | Puede provocar un incendio. | Ça peut provoquer un incendie.
conllevar | entraîner, impliquer | Puede conllevar riesgos. | Ça peut entraîner des risques.
riesgo | risque | Vale la pena correr el riesgo. | Ça vaut la peine de courir le risque.
escasez | pénurie | Hay escasez de vivienda. | Il y a une pénurie de logements.
vivienda | logement | La vivienda es muy cara. | Le logement est très cher.
subida | hausse | La subida de precios continúa. | La hausse des prix continue.
bajada | baisse | Esperan una bajada. | Ils attendent une baisse.
recurso | ressource | El agua es un recurso limitado. | L'eau est une ressource limitée.
medida | mesure | Es una medida urgente. | C'est une mesure urgente.
a largo plazo | à long terme | Hay que pensar a largo plazo. | Il faut penser à long terme.
desigualdad | inégalité | La desigualdad aumenta. | L'inégalité augmente.`,
      l: lect("Un toit à soi", "Encontrar vivienda se ha convertido en una carrera de obstáculos. En Brillantes, los alquileres han subido un cuarenta por ciento en cinco años, debido en parte a los pisos turísticos. Muchos jóvenes no pueden independizarse, de ahí que la edad media para dejar la casa de los padres supere los treinta años. Algunos proponen limitar los precios; otros temen que esa medida provoque una escasez aún mayor, ya que ciertos propietarios preferirían vender. A largo plazo, coinciden los expertos, solo hay una solución: construir más y mejor. Mientras tanto, mi hijo de treinta y cuatro años me pregunta qué hay de cenar.", "Trouver un logement est devenu une course d'obstacles. À Brillantes, les loyers ont augmenté de quarante pour cent en cinq ans, en partie à cause des appartements touristiques. Beaucoup de jeunes ne peuvent pas prendre leur indépendance, d'où un âge moyen de départ de chez les parents supérieur à trente ans. Certains proposent de limiter les prix ; d'autres craignent que cette mesure ne provoque une pénurie encore plus grande, puisque certains propriétaires préféreraient vendre. À long terme, les experts sont d'accord, il n'y a qu'une solution : construire plus et mieux. En attendant, mon fils de trente-quatre ans me demande ce qu'on mange ce soir.", `Quelle est une cause de la hausse ? | Les logements touristiques | Le mauvais temps | Les étudiants
Que craignent certains d'une limite des prix ? | Une pénurie plus grande | Une baisse des salaires | Trop de touristes
Où vit le fils de l'auteur ? | Chez ses parents | Dans un studio | À l'étranger`),
    }),
    lecon("debat-3", "Hypothèses et conditions", "en caso de que", {
      n: [
        note("Au-delà de si : <b>en caso de que</b> (au cas où), <b>a menos que</b> (à moins que), <b>con tal de que</b> (pourvu que), <b>suponiendo que</b> (en supposant que) : tous + <b>subjonctif</b>.", "En caso de que falle, tenemos otro plan.", "Au cas où ça échouerait, nous avons un autre plan.",
          t("No cambiará a menos que ___ una ley. (haber)", "Ça ne changera pas à moins qu'il y ait une loi.", "haya"),
          q("« En supposant que ce soit vrai » :", "suponiendo que sea verdad | suponiendo que es verdad | supongo que ser verdad")),
        note("Subjonctif imparfait ou présent ? <b>Si pudiéramos</b> (rêve) mais <b>cuando podamos</b> (futur probable). Et le conseil élégant : <b>convendría que</b> + subjonctif imparfait (il conviendrait que).", "Convendría que lo pensáramos mejor.", "Il conviendrait qu'on y réfléchisse mieux.",
          q("Convendría que ___ antes.", "llegaras | llegues ayer | llegas"),
          q("« Dès que nous pourrons » :", "en cuanto podamos | en cuanto pudiéramos | en cuanto podremos")),
      ],
      mots: `en caso de que | au cas où | En caso de que llueva, entramos. | Au cas où il pleuvrait, on rentre.
a menos que | à moins que | No iré a menos que vengas. | Je n'irai pas à moins que tu viennes.
suponer | supposer | Vamos a suponer que sí. | Supposons que oui.
convendría | il conviendrait de | Convendría esperar un poco. | Il conviendrait d'attendre un peu.
prohibir | interdire | Quieren prohibir los móviles. | Ils veulent interdire les portables.
prohibición | interdiction | La prohibición no funciona. | L'interdiction ne marche pas.
permitir | permettre | No lo van a permitir. | Ils ne vont pas le permettre.
obligatorio | obligatoire | El casco es obligatorio. | Le casque est obligatoire.
fomentar | encourager, favoriser | Hay que fomentar la lectura. | Il faut encourager la lecture.
impedir | empêcher | Nada lo puede impedir. | Rien ne peut l'empêcher.
castigar | punir | No sirve de nada castigar. | Ça ne sert à rien de punir.
educar | éduquer | Es mejor educar que prohibir. | Mieux vaut éduquer qu'interdire.
lectura | lecture | La lectura abre puertas. | La lecture ouvre des portes.
eficaz | efficace | No me parece eficaz. | Ça ne me semble pas efficace.
servir de | servir de, servir à | Puede servir de ejemplo. | Ça peut servir d'exemple.
a corto plazo | à court terme | Funciona a corto plazo. | Ça marche à court terme.`,
      d: dial("Interdire les portables ?", 1.32, "A=marta,B=hugo,C=pablo", `A | Yo los prohibiría en clase, a menos que el profesor los necesite. | Moi, je les interdirais en classe, à moins que le professeur en ait besoin.
B | ¿Y no convendría enseñar a usarlos bien? | Et ne vaudrait-il pas mieux apprendre à bien les utiliser ?
A | Suponiendo que alguien sepa usarlos bien… | En supposant que quelqu'un sache bien les utiliser…
C | Perdón, ¿podéis repetir? Estaba contestando un mensaje. | Pardon, vous pouvez répéter ? Je répondais à un message.
A | No tengo más preguntas. | Je n'ai plus de questions.
B | Pablo, acabas de perder el debate tú solo. | Pablo, tu viens de perdre le débat à toi tout seul.`, `Que propose Hugo ? | D'éduquer | D'interdire totalement | De ne rien faire
Pourquoi Pablo donne-t-il raison à Marta ? | Il était sur son portable | Il est professeur | Il est d'accord`),
    }),
    lecon("debat-4", "Conclure et convaincre", "dicho esto…", {
      r: redac("Convaincre", 55, "Ta ville veut fermer la bibliothèque. Écris au maire pour le convaincre de la garder.", [
      ["Présente-toi ou annonce le sujet", "\\b(le escribo|me dirijo a|soy)\\b", "Le escribo como vecino del barrio."],
      ["Reconnais un argument adverse", "\\b(es cierto que|es verdad que|entiendo que|comprendo que|reconozco que)\\b", "Es cierto que mantenerla cuesta dinero."],
      ["Réponds-lui", "\\b(sin embargo|no obstante|pero|ahora bien)\\b", "Sin embargo, cumple una función social."],
      ["Fais une hypothèse (si…)", "\\bsi\\b.*\\b\\w+(ia|ian|iamos|ra|ran|ramos)\\b", "Si la cerraran, muchos niños no tendrían dónde estudiar."],
      ["Demande quelque chose", "\\b(le pido|le ruego|solicito|le invito|propongo)\\b", "Le pido que reconsidere su decisión."]],
      "Señor alcalde: Le escribo como vecino del barrio. Es cierto que mantener la biblioteca cuesta dinero y que cada vez se prestan menos libros. Sin embargo, cumple una función social que ningún otro lugar cumple. Si la cerraran, muchos niños no tendrían dónde estudiar y los mayores perderían un punto de encuentro. Le pido que reconsidere su decisión y que escuche a los vecinos antes de votar.",
      "Monsieur le maire, je vous écris en tant qu'habitant du quartier. Il est vrai que maintenir la bibliothèque coûte de l'argent et qu'on y emprunte de moins en moins de livres. Cependant, elle remplit une fonction sociale qu'aucun autre lieu ne remplit. Si on la fermait, beaucoup d'enfants n'auraient plus d'endroit pour étudier et les personnes âgées perdraient un point de rencontre. Je vous demande de reconsidérer votre décision et d'écouter les habitants avant de voter."),
      n: [
        note("Les charnières de l'orateur : <b>en cuanto a</b> (quant à), <b>dicho esto</b> (cela dit), <b>es decir</b> (c'est-à-dire), <b>cabe destacar que</b> (il faut souligner que), <b>en definitiva</b> (en définitive).", "En definitiva, no hay solución perfecta.", "En définitive, il n'y a pas de solution parfaite.",
          q("« Quant au prix » :", "en cuanto al precio | cuando el precio | en cuanto el precio llegue"),
          q("« Cela dit » :", "dicho esto | esto dice | es decir")),
        note("Mettre en relief : <b>lo que importa es…</b>, <b>fue entonces cuando…</b> (c'est alors que), <b>es por eso por lo que…</b> (c'est pour ça que). Contrairement au français, l'espagnol répète : <b>fue aquí donde</b>, <b>fue ayer cuando</b>.", "Fue aquí donde empezó todo.", "C'est ici que tout a commencé.",
          q("« C'est hier que je l'ai vu » :", "Fue ayer cuando lo vi. | Fue ayer que donde lo vi. | Es ayer lo vi."),
          t("Es aquí ___ vivo.", "C'est ici que je vis.", "donde")),
      ],
      mots: `en cuanto a | quant à | En cuanto a mí, me quedo. | Quant à moi, je reste.
dicho esto | cela dit | Dicho esto, sigamos. | Cela dit, continuons.
es decir | c'est-à-dire | Vuelvo el lunes, es decir, mañana. | Je reviens lundi, c'est-à-dire demain.
destacar | souligner, se démarquer | Quiero destacar un punto. | Je veux souligner un point.
en definitiva | en définitive | En definitiva, todos ganamos. | En définitive, nous y gagnons tous.
conclusión | conclusion | Llegamos a una conclusión. | Nous arrivons à une conclusion.
resumir | résumer | Voy a resumir mi idea. | Je vais résumer mon idée.
hacer hincapié en | insister sur | Quiero hacer hincapié en esto. | Je veux insister là-dessus.
imprescindible | indispensable | El diálogo es imprescindible. | Le dialogue est indispensable.
compromiso | engagement | Es un compromiso serio. | C'est un engagement sérieux.
acuerdo | accord | Firmaron un acuerdo. | Ils ont signé un accord.
postergar | remettre à plus tard | No se puede postergar más. | On ne peut plus remettre à plus tard.
cuestión | question (sujet) | Es una cuestión de respeto. | C'est une question de respect.
respeto | respect | Merece respeto. | Il mérite le respect.
turno de palabra | tour de parole | Respeta el turno de palabra. | Respecte le tour de parole.
aplauso | applaudissement | Un aplauso para todos. | Des applaudissements pour tous.`,
      l: lect("Éloge du désaccord", "Nos han enseñado que discutir es malo. Sin embargo, fue discutiendo como aprendimos a pensar. Cabe destacar que un buen debate no se gana gritando más, sino escuchando mejor. En cuanto a las redes sociales, tienen un problema: premian la frase corta y castigan el matiz. Dicho esto, no todo está perdido. Cada jueves, en este café, cincuenta desconocidos se llevan la contraria con educación. Nadie cambia de opinión la primera noche. Pero más de uno vuelve a casa con una duda, y eso, en definitiva, ya es una victoria.", "On nous a appris que se disputer, c'est mal. Pourtant, c'est en discutant que nous avons appris à penser. Il faut souligner qu'un bon débat ne se gagne pas en criant plus fort, mais en écoutant mieux. Quant aux réseaux sociaux, ils ont un problème : ils récompensent la phrase courte et punissent la nuance. Cela dit, tout n'est pas perdu. Chaque jeudi, dans ce café, cinquante inconnus se contredisent avec politesse. Personne ne change d'avis le premier soir. Mais plus d'un rentre chez lui avec un doute, et cela, en définitive, c'est déjà une victoire.", `Comment gagne-t-on un bon débat ? | En écoutant mieux | En criant | En étant bref
Que reproche l'auteur aux réseaux sociaux ? | De punir la nuance | D'être lents | D'être gratuits
Quelle est la « victoire » ? | Repartir avec un doute | Changer d'avis | Avoir raison`),
    }),
    lecon("debat-5", "Chiffres et nuances", "la mayoría de los que…", {
      n: [
        note("<b>El que, la que, los que, las que</b> = celui qui, celle qui, ceux qui… : <b>los que</b> piensan así se equivocan. Avec une préposition : la razón <b>por la que</b> he venido = la raison pour laquelle je suis venu.", "Los que protestan tienen sus razones.", "Ceux qui protestent ont leurs raisons.",
          t("___ que llegan tarde pagan el café. (ceux)", "Ceux qui arrivent en retard paient le café.", "Los"),
          q("« La raison pour laquelle je le dis » :", "la razón por la que lo digo | la razón por cual lo digo | la razón que por lo digo")),
        note("Nuancer un chiffre : <b>alrededor de</b> (environ), <b>como mucho</b> (au plus), <b>como mínimo</b> (au moins), <b>apenas</b> (à peine). Apenas un diez por ciento… = à peine dix pour cent…", "Vinieron veinte personas como mucho.", "Vingt personnes sont venues, au plus.",
          q("« Au moins cent » :", "cien como mínimo | cien como mucho | apenas cien"),
          t("Cuesta alrededor ___ mil euros.", "Ça coûte environ mille euros.", "de")),
      ],
      mots: `estadística | statistique | La estadística no lo dice todo. | La statistique ne dit pas tout.
matización | nuance, précision | Quiero hacer una matización. | Je veux apporter une nuance.
postura firme | position ferme | Mantiene una postura firme. | Il garde une position ferme.
moderador | modérateur | El moderador pidió silencio. | Le modérateur a demandé le silence.
interrupción | interruption | Hubo otra interrupción. | Il y a eu une autre interruption.
vehemente | véhément | Es un orador vehemente. | C'est un orateur véhément.
imparcial | impartial | Nadie es del todo imparcial. | Personne n'est totalement impartial.
polémica | polémique | La ley creó mucha polémica. | La loi a créé beaucoup de polémique.
controvertido | controversé | Es un tema controvertido. | C'est un sujet controversé.
malinterpretar | mal interpréter | Es fácil malinterpretar una cifra. | Il est facile de mal interpréter un chiffre.
generalizar | généraliser | No hay que generalizar. | Il ne faut pas généraliser.
como mucho | au plus | Tardaremos una hora como mucho. | On mettra une heure au plus.
como mínimo | au moins, au minimum | Necesito dos días como mínimo. | Il me faut au moins deux jours.
tópico | cliché | Eso es un tópico. | Ça, c'est un cliché.
punto débil | point faible | Es el punto débil de tu teoría. | C'est le point faible de ta théorie.
rectificar | rectifier, se corriger | Es de sabios rectificar. | C'est le propre des sages de se corriger.`,
      l: lect("Ce que disent les chiffres", "«Los que beben café viven más», decía el titular. La noticia dio la vuelta al país, y las cafeterías la colgaron en la puerta. Quisimos leer el estudio original. Participaron ochenta personas como mucho, casi todas jóvenes y deportistas. La diferencia era de apenas dos meses. Y había un detalle que nadie mencionaba: la razón por la que se hizo el estudio era una campaña de una marca de café. ¿Significa eso que es falso? No necesariamente. Significa que una cifra, sin su contexto, es como una frase cortada por la mitad: puede decir cualquier cosa.", "« Ceux qui boivent du café vivent plus longtemps », disait le titre. La nouvelle a fait le tour du pays, et les cafés l'ont accrochée à leur porte. Nous avons voulu lire l'étude d'origine. Quatre-vingts personnes au plus y ont participé, presque toutes jeunes et sportives. La différence était d'à peine deux mois. Et il y avait un détail que personne ne mentionnait : la raison pour laquelle l'étude avait été faite était la campagne d'une marque de café. Est-ce que cela veut dire que c'est faux ? Pas forcément. Cela veut dire qu'un chiffre, sans son contexte, est comme une phrase coupée au milieu : il peut dire n'importe quoi.", `Quel est le point faible de l'étude ? | Peu de participants, peu variés | Elle est trop ancienne | Elle parle du thé
Qui avait intérêt à ce résultat ? | Une marque de café | Les cafés du quartier | Les sportifs
Que conclut l'auteur ? | Un chiffre a besoin de son contexte | L'étude est forcément fausse | Il faut boire du café`),
    }),
  ],
  mission: { titre: "Mission : le grand débat", lieu: "El Café de las Ideas", role: "anime le débat du jeudi", lignes: [
    dit("Tema de hoy: ¿habría que trabajar solo cuatro días?", "Sujet du jour : faudrait-il ne travailler que quatre jours ?"),
    libre("Donne ta position avec une raison", "(favor|contra|creo|porque|opinion|pienso|parece|defiendo)", "Estoy a favor, porque viviríamos mejor.", "Interesante. A ver qué dice el público.", "Intéressant. Voyons ce qu'en dit le public."),
    dit("Una señora dice que eso arruinaría a las empresas.", "Une dame dit que ça ruinerait les entreprises."),
    choix(["Puede que tenga razón, pero hay que probarlo.", "Buen tono. Sigue.", "Bon ton. Continue."], ["!Puede que tiene razón, pero hay que probarlo.", "Mmm… ¿tiene?", "Puede que + subjonctif : que tenga."], ["No es que sea imposible, sino que da miedo.", "¡Qué matiz más bonito!", "Quelle belle nuance !"]),
    dit("¿Y qué consecuencias tendría?", "Et quelles conséquences ça aurait ?"),
    choix(["La gente descansaría y, por lo tanto, trabajaría mejor.", "Muy lógico.", "Très logique."], ["!La gente descansaría y, de ahí que, trabaja mejor.", "¿De ahí que…?", "De ahí que veut un subjonctif et pas de virgule. Plus simple : por lo tanto."]),
    dit("¿En qué caso cambiarías de opinión?", "Dans quel cas changerais-tu d'avis ?"),
    choix(["En caso de que bajaran los sueldos.", "Tiene sentido.", "Ça se tient."], ["!En caso de que bajan los sueldos.", "Casi…", "En caso de que + subjonctif : que bajen ou que bajaran."], ["No cambiaré, a menos que me convenzas.", "¡Acepto el reto!", "Je relève le défi !"]),
    dit("Hay alguien gritando al fondo. ¿Qué haces?", "Quelqu'un crie au fond. Que fais-tu ?"),
    choix(["Le pido que respete el turno de palabra.", "Con educación. Perfecto.", "Avec politesse. Parfait."], ["!Le pido que respeta el turno de palabra.", "¿Que respeta?", "Pedir que + subjonctif : que respete."], ["Grito más que él.", "Bueno… es un estilo.", "Bon… c'est un style."]),
    dit("Tienes la última palabra. Concluye.", "Tu as le mot de la fin. Conclus."),
    libre("Conclus (En definitiva…, En conclusión…, Dicho esto…)", "(definitiva|conclusi|dicho esto|resumen|al fin y al cabo|por lo tanto)", "En definitiva, vale la pena intentarlo.", "¡Un aplauso, por favor!", "Des applaudissements, s'il vous plaît !"),
  ] },
});
})();
