// Villasol (A1), 1/3 : le café, la gare, la boutique.
// Format compact (outils-contenu.js). mots : « espagnol | français | phrase | traduction ». Bonne réponse toujours en premier.
window.QUARTIERS_A1 = [];
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre } = window.EC;

// ───────────────────────────── 1. LE CAFÉ ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "cafe", nom: "El Café del Sol", situation: "Dire bonjour, se présenter, commander", niveau: "A1", guide: "lucia", dessin: "cafe", couleur: "#ff7a59",
  lecons: [
    lecon("cafe-1", "Dire bonjour", "hola, por favor, gracias", {
      n: [
        note("Pour dire bonjour à n'importe qui, à n'importe quelle heure : <b>hola</b>. Le <b>h</b> est toujours muet en espagnol : on dit « ola ». Et regarde les signes : en espagnol, on ouvre une exclamation avec <b>¡</b> et une question avec <b>¿</b>. C'est comme une parenthèse : on l'ouvre, puis on la ferme.", "¡Hola, Lucía!", "Salut Lucía !",
          q("Comment se prononce « hola » ?", "ola | hola, avec un h soufflé | rola", "Le h ne se prononce jamais."),
          q("Quelle phrase est bien écrite ?", "¡Hola! | Hola¡ | !Hola!")),
        note("Le jour se découpe en trois : <b>buenos días</b> (jusqu'au déjeuner, vers 14 h), <b>buenas tardes</b> (l'après-midi), <b>buenas noches</b> (quand il fait nuit). Ce dernier sert à dire bonsoir <b>et</b> bonne nuit.", "Buenas tardes, un café, por favor.", "Bonjour (l'après-midi), un café, s'il vous plaît.",
          q("Tu entres au café à 17 h. Tu dis :", "¡Buenas tardes! | ¡Buenos días! | ¡Buenas noches!"),
          o("Un café, s'il vous plaît.", "Un café, por favor.", "gracias")),
      ],
      mots: `hola | bonjour, salut | ¡Hola, Lucía! | Salut Lucía !
buenos días | bonjour (le matin) | Buenos días, señora. | Bonjour madame.
buenas tardes | bonjour (l'après-midi) | Buenas tardes, Mateo. | Bonjour Mateo.
buenas noches | bonsoir, bonne nuit | Buenas noches, hasta mañana. | Bonne nuit, à demain.
adiós | au revoir | Adiós, Carmen. | Au revoir Carmen.
hasta luego | à plus tard | ¡Hasta luego, Hugo! | À plus tard, Hugo !
por favor | s'il te plaît, s'il vous plaît | Un café, por favor. | Un café, s'il vous plaît.
gracias | merci | Muchas gracias, Lucía. | Merci beaucoup, Lucía.
de nada | de rien | De nada, señora. | De rien, madame.
sí | oui | Sí, por favor. | Oui, s'il vous plaît.
no | non | No, gracias. | Non, merci.
perdón | pardon | Perdón, señor. | Pardon, monsieur.
señor | monsieur | Buenos días, señor. | Bonjour monsieur.
señora | madame | Adiós, señora. | Au revoir madame.`,
      d: dial("Le premier client", 1, "A=lucia,B=pablo", `A | ¡Hola, buenos días! | Salut, bonjour !
B | ¡Buenos días! Un café, por favor. | Bonjour ! Un café, s'il vous plaît.
A | Sí, señor. | Oui, monsieur.
B | Muchas gracias. | Merci beaucoup.
A | De nada. ¡Hasta luego! | De rien. À plus tard !`, `C'est quel moment de la journée ? | Le matin | L'après-midi | La nuit
Que demande Pablo ? | Un café | Un thé | L'addition`),
    }),
    lecon("cafe-2", "Je m'appelle…", "me llamo, soy, ¿y tú?", {
      n: [
        note("<b>Me llamo</b>, c'est mot à mot « je m'appelle ». Le <b>ll</b> se prononce comme le y de « yaourt » : « mé yamo ». Tu peux aussi dire <b>soy</b> + ton prénom : « je suis Léo ». Les pronoms (yo, tú…) sont souvent inutiles : la fin du verbe dit déjà qui parle.", "Me llamo Pablo.", "Je m'appelle Pablo.",
          t("Me ___ Lucía.", "Je m'appelle Lucía.", "llamo"),
          q("Comment se prononce « llamo » ?", "yamo | lamo | chamo")),
        note("Pour dire d'où tu viens : <b>soy de</b> + la ville ou le pays. <b>Soy de Francia</b> = je suis de France. La question : <b>¿De dónde eres?</b> (D'où es-tu ?). On commence par « de », comme en français.", "Soy francés, de Lyon.", "Je suis français, de Lyon.",
          o("D'où es-tu ?", "¿De dónde eres?", "soy"),
          e("Je suis de France.", "Soy de Francia | Yo soy de Francia", "Soy de…")),
      ],
      mots: `me llamo | je m'appelle | Me llamo Pablo. | Je m'appelle Pablo.
¿cómo te llamas? | comment tu t'appelles ? | Hola, ¿cómo te llamas? | Salut, comment tu t'appelles ?
soy | je suis | Soy Lucía, encantada. | Je suis Lucía, enchantée.
eres | tu es | ¿Eres español? | Tu es espagnol ?
encantado | enchanté | Encantado, me llamo Hugo. | Enchanté, je m'appelle Hugo.
yo | moi, je | Yo soy Mateo. | Moi, je suis Mateo.
tú | toi, tu | ¿Y tú, quién eres? | Et toi, qui es-tu ?
y | et | Pablo y Marta. | Pablo et Marta.
¿de dónde? | d'où ? | ¿De dónde eres? | D'où es-tu ?
Francia | la France | Soy de Francia. | Je viens de France.
España | l'Espagne | Lucía es de España. | Lucía vient d'Espagne.
francés | français | Soy francés. | Je suis français.
español | espagnol | Hugo es español. | Hugo est espagnol.
hablo | je parle | Hablo un poco de español. | Je parle un peu espagnol.
un poco | un peu | Hablo un poco, gracias. | Je parle un peu, merci.`,
      d: dial("Au comptoir", 1, "A=lucia,B=marta", `A | ¡Hola! ¿Cómo te llamas? | Salut ! Comment tu t'appelles ?
B | Me llamo Marta. ¿Y tú? | Je m'appelle Marta. Et toi ?
A | Soy Lucía. ¡Encantada! | Je suis Lucía. Enchantée !
B | ¡Encantada! ¿De dónde eres? | Enchantée ! D'où es-tu ?
A | Soy de Sevilla. ¿Eres española? | Je suis de Séville. Tu es espagnole ?
B | No, soy francesa, pero hablo un poco de español. | Non, je suis française, mais je parle un peu espagnol.`, `D'où vient Lucía ? | De Séville | De France | De Madrid
Marta est… | française | espagnole | italienne`),
    }),
    lecon("cafe-3", "Commander", "un, una, quiero", {
      n: [
        note("Comme en français, chaque mot est masculin ou féminin : <b>un</b> café, <b>una</b> cerveza. Un bon truc : les mots en <b>-o</b> sont presque toujours masculins, ceux en <b>-a</b> presque toujours féminins. Attention, <b>leche</b> (lait) est féminin : la leche.", "un zumo y una tarta", "un jus et une tarte",
          q("Complète : ___ cerveza", "una | un", "Cerveza finit par -a : féminin."),
          q("Complète : ___ vaso de agua", "un | una", "Vaso finit par -o : masculin.")),
        note("Pour commander, les Espagnols vont droit au but : <b>Quiero un café, por favor</b> (je veux). Ce n'est pas impoli avec por favor ! Au bar, on entend aussi <b>¿Me pones un café?</b> (tu me sers un café ?), très naturel.", "¿Me pones un café con leche, por favor?", "Tu me sers un café au lait, s'il te plaît ?",
          o("Je veux un café au lait.", "Quiero un café con leche.", "una"),
          e("Je veux un jus d'orange.", "Quiero un zumo de naranja | Quiero un zumo de naranja por favor", "Quiero un zumo de…")),
      ],
      mots: `café | café | Quiero un café solo. | Je veux un café noir.
té | thé | Un té con limón, por favor. | Un thé au citron, s'il vous plaît.
agua | eau | Un vaso de agua, por favor. | Un verre d'eau, s'il vous plaît.
leche | lait | Un café con leche. | Un café au lait.
zumo | jus | Quiero un zumo de naranja. | Je veux un jus d'orange.
naranja | orange | Una naranja, por favor. | Une orange, s'il vous plaît.
azúcar | sucre | Un café con azúcar. | Un café avec du sucre.
cerveza | bière | Una cerveza fría, por favor. | Une bière fraîche, s'il vous plaît.
tarta | gâteau, tarte | Una tarta de chocolate. | Un gâteau au chocolat.
con | avec | Un té con leche. | Un thé au lait.
sin | sans | Un café sin azúcar. | Un café sans sucre.
quiero | je veux | Quiero un té, por favor. | Je veux un thé, s'il vous plaît.
¿me pones…? | tu me sers… ? | ¿Me pones un café? | Tu me sers un café ?
un | un | Quiero un zumo. | Je veux un jus.
una | une | Quiero una cerveza. | Je veux une bière.
algo más | autre chose | ¿Quieres algo más? | Tu veux autre chose ?`,
      d: dial("La commande de Diego", 1, "A=lucia,B=diego", `A | ¡Hola! ¿Qué quieres? | Salut ! Qu'est-ce que tu veux ?
B | ¿Me pones un café con leche, por favor? | Tu me sers un café au lait, s'il te plaît ?
A | Sí. ¿Con azúcar? | Oui. Avec du sucre ?
B | No, sin azúcar. | Non, sans sucre.
A | ¿Algo más? | Autre chose ?
B | Sí, una tarta de chocolate. ¡Gracias! | Oui, un gâteau au chocolat. Merci !`, `Comment Diego veut son café ? | Avec du lait, sans sucre | Avec du sucre | Noir
Que prend-il d'autre ? | Un gâteau au chocolat | Un jus d'orange | Rien`),
    }),
    lecon("cafe-4", "Moi, toi, eux", "le verbe ser en entier", {
      n: [
        note("Voici <b>ser</b> (être, pour dire qui on est) : <b>soy</b> (je suis), <b>eres</b> (tu es), <b>es</b> (il/elle est), <b>somos</b> (nous sommes), <b>sois</b> (vous êtes, entre amis), <b>son</b> (ils sont). Soy et son se ressemblent : soy, c'est moi ; so<b>n</b>, c'est eux.", "Ella es Ana. Es mi amiga.", "Elle, c'est Ana. C'est mon amie.",
          t("Nosotros ___ amigos.", "Nous sommes amis.", "somos"),
          t("Ellos ___ estudiantes.", "Ils sont étudiants.", "son"),
          q("Comment dit-on « Elle est professeure » ?", "Es profesora. | Son profesora. | Eres profesora.")),
        note("Pour dire « ne… pas », un seul petit mot suffit : <b>no</b>, juste devant le verbe. <b>No soy</b> = je ne suis pas. C'est plus simple qu'en français : pas besoin de deux morceaux !", "No soy camarero, soy cliente.", "Je ne suis pas serveur, je suis client.",
          o("Je ne suis pas étudiant.", "No soy estudiante.", "eres"),
          e("Il n'est pas espagnol.", "No es español | Él no es español", "No es…")),
      ],
      mots: `él | lui, il | Él es Diego. | Lui, c'est Diego.
ella | elle | Ella es Ana. | Elle, c'est Ana.
nosotros | nous | Nosotros somos franceses. | Nous sommes français.
ellos | eux, ils | Ellos son mis amigos. | Ce sont mes amis.
es | il est, elle est | Ana es profesora. | Ana est professeure.
somos | nous sommes | Somos de Francia. | Nous sommes de France.
son | ils sont, elles sont | Son de Madrid. | Ils sont de Madrid.
amigo | ami | Pablo es mi amigo. | Pablo est mon ami.
hombre | homme | El hombre es camarero. | L'homme est serveur.
mujer | femme | La mujer es médica. | La femme est médecin.
niño | enfant, petit garçon | El niño es de Sevilla. | L'enfant est de Séville.
gente | les gens | La gente es muy simpática. | Les gens sont très sympas.
estudiante | étudiant | Pablo es estudiante. | Pablo est étudiant.
profesora | professeure | Ana es mi profesora. | Ana est ma professeure.
camarero | serveur | El camarero es español. | Le serveur est espagnol.
simpático | sympa | Hugo es muy simpático. | Hugo est très sympa.
muy | très | Es muy simpático. | Il est très sympa.`,
      d: dial("Qui est qui ?", 1, "A=lucia,B=pablo", `B | ¿Quién es ella? | C'est qui, elle ?
A | Es Ana. Es mi amiga. | C'est Ana. C'est mon amie.
B | ¿Es estudiante? | Elle est étudiante ?
A | No, es profesora de francés. ¿Y tú? | Non, elle est professeure de français. Et toi ?
B | Yo soy estudiante. ¡Y no hablo francés! | Moi, je suis étudiant. Et je ne parle pas français !`, `Quel est le métier d'Ana ? | Professeure | Serveuse | Étudiante
Qui est étudiant ? | Pablo | Ana | Lucía`),
    }),
    lecon("cafe-5", "J'aime, je n'aime pas", "me gusta, me gustan", {
      n: [
        note("En espagnol, on ne dit pas « j'aime le café » mais « le café <b>me plaît</b> » : <b>me gusta el café</b>. Si ce qui te plaît est au pluriel, le verbe aussi : <b>me gustan las tostadas</b>. Et on garde toujours l'article : el, la, los, las.", "Me gusta el té y me gustan las galletas.", "J'aime le thé et j'aime les biscuits.",
          q("Complète : Me ___ las galletas.", "gustan | gusta | gusto", "Les biscuits : pluriel, donc gustan."),
          t("Me ___ el chocolate.", "J'aime le chocolat.", "gusta")),
        note("Pour dire non : <b>no me gusta</b>. Pour adorer : <b>me encanta</b> (j'adore), qui marche pareil. Et la question : <b>¿Te gusta…?</b> (ça te plaît ?). Me = à moi, te = à toi.", "No me gusta la leche, pero me encanta el queso.", "Je n'aime pas le lait, mais j'adore le fromage.",
          o("Je n'aime pas le lait.", "No me gusta la leche.", "gustan"),
          e("Tu aimes le thé ?", "¿Te gusta el té?", "¿Te gusta…")),
      ],
      mots: `me gusta | j'aime (ça me plaît) | Me gusta el café. | J'aime le café.
me gustan | j'aime (au pluriel) | Me gustan las tartas. | J'aime les gâteaux.
me encanta | j'adore | Me encanta el chocolate. | J'adore le chocolat.
¿te gusta…? | tu aimes… ? | ¿Te gusta el queso? | Tu aimes le fromage ?
desayuno | petit-déjeuner | El desayuno es a las ocho. | Le petit-déjeuner est à huit heures.
pan | pain | Quiero pan con tomate. | Je veux du pain à la tomate.
mantequilla | beurre | Pan con mantequilla, por favor. | Du pain avec du beurre, s'il vous plaît.
huevo | œuf | Quiero un huevo frito. | Je veux un œuf au plat.
tostada | tartine grillée | Una tostada con aceite. | Une tartine à l'huile d'olive.
bocadillo | sandwich (en baguette) | Un bocadillo de queso, por favor. | Un sandwich au fromage, s'il vous plaît.
queso | fromage | No me gusta el queso. | Je n'aime pas le fromage.
galleta | biscuit | Un té y una galleta. | Un thé et un biscuit.
caliente | chaud | El café está muy caliente. | Le café est très chaud.
frío | froid | Quiero un té frío. | Je veux un thé froid.
taza | tasse | Una taza de té, por favor. | Une tasse de thé, s'il vous plaît.
vaso | verre | Un vaso de leche fría. | Un verre de lait froid.
pero | mais | Me gusta el té, pero sin azúcar. | J'aime le thé, mais sans sucre.`,
      d: dial("Le petit-déjeuner de Javier", 1, "A=lucia,B=javier", `A | ¡Buenos días! ¿Quieres desayunar? | Bonjour ! Tu veux petit-déjeuner ?
B | Sí. ¿Tienes tostadas? | Oui. Tu as des tartines ?
A | Claro. ¿Te gusta la mantequilla? | Bien sûr. Tu aimes le beurre ?
B | No, no me gusta. Quiero aceite y tomate. | Non, je n'aime pas. Je veux de l'huile et de la tomate.
A | ¿Y un café? | Et un café ?
B | Sí, me encanta el café con leche. | Oui, j'adore le café au lait.`, `Qu'est-ce que Javier n'aime pas ? | Le beurre | La tomate | Le café
Que met-il sur ses tartines ? | De l'huile et de la tomate | Du beurre | Du fromage`),
      l: lect("Le tableau du café", "Café del Sol. Desayunos. Tostada con tomate: dos euros. Bocadillo de queso: tres euros. Tarta de chocolate: tres euros. Café o té: un euro. ¡El vaso de agua es gratis!", "Café del Sol. Petits-déjeuners. Tartine à la tomate : deux euros. Sandwich au fromage : trois euros. Gâteau au chocolat : trois euros. Café ou thé : un euro. Le verre d'eau est gratuit !", `Combien coûte la tartine à la tomate ? | Deux euros | Trois euros | Un euro
Qu'est-ce qui est gratuit ? | Le verre d'eau | Le thé | La tarte`),
    }),
  ],
  mission: { titre: "Mission : ton premier café", lieu: "Comptoir du Café del Sol", lignes: [
    dit("¡Hola, buenos días! ¿Qué quieres?", "Salut, bonjour ! Qu'est-ce que tu veux ?"),
    choix(["Quiero un café con leche, por favor.", "¡Marchando!", "Ça marche !"], ["!Soy un café con leche.", "¿Eres un café? ¡Ja, ja!", "Soy = je suis. Tu viens de dire « Je suis un café au lait ». Pour commander : quiero."], ["!Un café. Adiós.", "Eh… ¿adiós?", "Adiós, c'est pour partir. Ajoute plutôt por favor."]),
    dit("¿Con azúcar o sin azúcar?", "Avec ou sans sucre ?"),
    choix(["Sin azúcar, gracias.", "Perfecto.", "Parfait."], ["Con azúcar, por favor.", "Muy bien.", "Très bien."], ["!Sí, gracias.", "Pero… ¿con o sin?", "Elle te demande de choisir : con (avec) ou sin (sans)."]),
    dit("¿Algo más?", "Autre chose ?"),
    choix(["Sí, una tostada con tomate.", "¡Muy español!", "Très espagnol !"], ["No, nada más, gracias.", "Vale.", "D'accord."], ["!Me llamo tostada.", "¿Te llamas Tostada?", "Me llamo = je m'appelle. Pour demander : quiero una tostada."]),
    dit("¿Cómo te llamas?", "Comment tu t'appelles ?"),
    libre("Présente-toi en espagnol, avec ton prénom", "^(hola )?(yo )?(me llamo|soy) \\S+", "Me llamo Léo.", "¡Encantada!", "Enchantée !"),
    dit("Son dos euros, por favor.", "Ça fait deux euros, s'il te plaît."),
    choix(["Aquí tienes. ¡Gracias!", "Gracias a ti.", "Merci à toi."], ["!De nada.", "¿De nada?", "De nada = de rien. On le dit après un merci. Ici, on paie : aquí tienes (voilà)."]),
    dit("¡Hasta luego!", "À plus tard !"),
    choix(["¡Hasta luego, Lucía!", "¡Adiós!", "Au revoir !"], ["!¡Hola!", "¿Hola? ¡Ya te vas!", "Hola, c'est pour arriver. Pour partir : hasta luego ou adiós."]),
  ] },
});

// ───────────────────────────── 2. LA GARE ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "gare", nom: "La Estación del Norte", situation: "Nombres, heure, billets de train", niveau: "A1", guide: "mateo", dessin: "gare", couleur: "#2d9cdb",
  lecons: [
    lecon("gare-1", "Compter jusqu'à 10", "uno, dos, tres…", {
      n: [
        note("Les nombres sont partout : les prix, l'heure, les quais. Bonne nouvelle : ils ressemblent au français ! Regarde le <b>c</b> de cin<b>c</b>o et le <b>z</b> de die<b>z</b> : devant e et i, le c se prononce comme le z, la langue entre les dents, comme si tu zozotais.", "uno, dos, tres", "un, deux, trois",
          q("Combien font « dos y tres » ?", "cinco | cuatro | nueve"),
          e("4 (en lettres)", "cuatro", "cua…")),
        note("Devant un nom masculin, <b>uno</b> perd son o : <b>un tren</b>. Devant un nom féminin : <b>una maleta</b>. À partir de deux, plus rien ne bouge : dos trenes, dos maletas.", "un billete, dos billetes", "un billet, deux billets",
          q("Complète : Quiero ___ billete.", "un | uno | una"),
          t("Quiero ___ billetes. (2)", "Je veux deux billets.", "dos")),
      ],
      mots: `uno | 1 (un) | Uno, dos y tres. | Un, deux et trois.
dos | 2 (deux) | Dos cafés, por favor. | Deux cafés, s'il vous plaît.
tres | 3 (trois) | El andén tres. | Le quai trois.
cuatro | 4 (quatre) | Cuatro billetes, por favor. | Quatre billets, s'il vous plaît.
cinco | 5 (cinq) | Son cinco euros. | Ça fait cinq euros.
seis | 6 (six) | El tren de las seis. | Le train de six heures.
siete | 7 (sept) | Siete días. | Sept jours.
ocho | 8 (huit) | Son las ocho. | Il est huit heures.
nueve | 9 (neuf) | Quiero nueve galletas. | Je veux neuf biscuits.
diez | 10 (dix) | Diez euros, por favor. | Dix euros, s'il vous plaît.
cero | 0 (zéro) | Cero, uno, dos. | Zéro, un, deux.
número | numéro, nombre | ¿Qué número es? | C'est quel numéro ?
euro | euro | Un euro, gracias. | Un euro, merci.
tren | train | El tren es rápido. | Le train est rapide.`,
      d: dial("Le quai numéro huit", 1, "A=mateo,B=ana", `B | Perdón, ¿el tren de Sevilla? | Pardon, le train de Séville ?
A | Es el andén ocho, señora. | C'est le quai huit, madame.
B | ¿El andén ocho? Gracias. | Le quai huit ? Merci.
A | ¿Cuántos billetes tiene? | Combien de billets avez-vous ?
B | Tengo tres. | J'en ai trois.`, `C'est quel quai ? | Le 8 | Le 3 | Le 7
Combien de billets a Ana ? | 3 | 8 | 2`),
    }),
    lecon("gare-2", "De 11 à 20, et l'heure", "once, doce, ¿qué hora es?", {
      n: [
        note("De 11 à 15, chaque nombre a son nom : once, doce, trece, catorce, quince. Tu entends le français derrière ? Ensuite, c'est un jeu de Lego : <b>dieci + séis</b> = dieciséis (dix et six), diecisiete, dieciocho, diecinueve. Et 20, c'est <b>veinte</b>.", "dieciocho", "18 (diez y ocho)",
          q("Que veut dire « diecisiete » ?", "17 | 16 | 70"),
          e("15 (en lettres)", "quince", "quin…")),
        note("L'heure se dit au pluriel, parce que les heures sont plusieurs : <b>Son las tres</b> (il est trois heures). Une seule exception, une heure : <b>Es la una</b>. Et « à trois heures » : <b>a las tres</b>.", "¿Qué hora es? Son las cinco.", "Quelle heure est-il ? Il est cinq heures.",
          q("Il est une heure :", "Es la una. | Son las una. | Es las una."),
          o("Il est sept heures.", "Son las siete.", "la"),
          t("¿Qué ___ es?", "Quelle heure est-il ?", "hora")),
      ],
      mots: `once | 11 | Son las once. | Il est onze heures.
doce | 12 | El tren sale a las doce. | Le train part à midi.
trece | 13 | Quiero el asiento trece. | Je veux le siège treize.
catorce | 14 | El niño tiene catorce años. | L'enfant a quatorze ans.
quince | 15 | Son quince euros. | Ça fait quinze euros.
dieciséis | 16 | Son dieciséis minutos. | C'est seize minutes.
diecisiete | 17 | El número diecisiete. | Le numéro dix-sept.
dieciocho | 18 | Marta tiene dieciocho años. | Marta a dix-huit ans.
diecinueve | 19 | El billete cuesta diecinueve euros. | Le billet coûte dix-neuf euros.
veinte | 20 | Son veinte euros. | Ça fait vingt euros.
hora | heure | ¿Qué hora es? | Quelle heure est-il ?
son las | il est (telle heure) | Son las tres. | Il est trois heures.
es la una | il est une heure | Ya es la una. | Il est déjà une heure.
¿a qué hora? | à quelle heure ? | ¿A qué hora sale el tren? | À quelle heure part le train ?
ahora | maintenant | Son las diez ahora. | Il est dix heures maintenant.`,
      d: dial("Quelle heure est-il ?", 1, "A=mateo,B=pablo", `B | Perdón, ¿qué hora es? | Pardon, quelle heure est-il ?
A | Son las once. | Il est onze heures.
B | ¿Y a qué hora sale el tren? | Et à quelle heure part le train ?
A | Sale a las doce. | Il part à midi.
B | ¡Uf! Tengo una hora. | Ouf ! J'ai une heure.`, `Quelle heure est-il ? | 11 h | 12 h | 1 h
Quand part le train ? | À 12 h | À 11 h | À 2 h`),
    }),
    lecon("gare-3", "Acheter un billet", "ida y vuelta, ¿dónde está?", {
      n: [
        note("Un aller, c'est <b>ida</b> ; un retour, <b>vuelta</b>. Un aller-retour : <b>ida y vuelta</b>. Et pour dire où tu vas, <b>para</b> ou <b>a</b> : un billete para Madrid.", "Un billete de ida y vuelta para Toledo.", "Un aller-retour pour Tolède.",
          q("Tu veux un aller simple. Tu dis :", "Solo ida, por favor. | Ida y vuelta, por favor. | Solo vuelta, por favor."),
          t("Un billete ___ Madrid, por favor.", "Un billet pour Madrid, s'il vous plaît.", "para", "a")),
        note("L'espagnol a <b>deux verbes être</b>. Tu connais ser (qui on est). Pour dire <b>où</b> se trouve quelque chose, c'est <b>estar</b> : <b>¿Dónde está el andén?</b> (Où est le quai ?). Retiens : le lieu = está.", "¿Dónde está el andén cuatro?", "Où est le quai quatre ?",
          q("Où est la gare ? →", "¿Dónde está la estación? | ¿Dónde es la estación? | ¿Dónde son la estación?"),
          o("Où est le train ?", "¿Dónde está el tren?", "es")),
      ],
      mots: `billete | billet | Un billete para Madrid. | Un billet pour Madrid.
estación | gare | La estación es grande. | La gare est grande.
andén | quai | ¿Dónde está el andén dos? | Où est le quai deux ?
ida | aller (simple) | Solo ida, por favor. | Aller simple, s'il vous plaît.
ida y vuelta | aller-retour | Un billete de ida y vuelta. | Un billet aller-retour.
para | pour | El tren para Sevilla. | Le train pour Séville.
¿dónde está? | où est ? | ¿Dónde está mi maleta? | Où est ma valise ?
maleta | valise | Tengo una maleta roja. | J'ai une valise rouge.
asiento | siège, place | Mi asiento es el doce. | Ma place est la douze.
viaje | voyage | ¡Buen viaje! | Bon voyage !
salida | départ, sortie | La salida está aquí. | La sortie est ici.
llegada | arrivée | La llegada es a las dos. | L'arrivée est à deux heures.
aquí | ici | El andén está aquí. | Le quai est ici.
allí | là-bas | El tren está allí. | Le train est là-bas.
taquilla | guichet | La taquilla está allí. | Le guichet est là-bas.
solo | seulement | Solo un billete, gracias. | Un seul billet, merci.`,
      d: dial("Au guichet", 1, "A=mateo,B=marta", `B | Buenos días. Un billete para Granada, por favor. | Bonjour. Un billet pour Grenade, s'il vous plaît.
A | ¿Solo ida o ida y vuelta? | Aller simple ou aller-retour ?
B | Ida y vuelta. | Aller-retour.
A | Son veinte euros. | Ça fait vingt euros.
B | Aquí tiene. ¿Dónde está el tren? | Voici. Où est le train ?
A | Está en el andén cinco. ¡Buen viaje! | Il est au quai cinq. Bon voyage !`, `Quel billet achète Marta ? | Un aller-retour | Un aller simple | Deux billets
Où est le train ? | Au quai 5 | Au quai 20 | Au quai 2`),
    }),
    lecon("gare-4", "Les jours de la semaine", "lunes, hoy, mañana", {
      n: [
        note("Les jours s'écrivent <b>sans majuscule</b>, comme en français. Pour « lundi » (ce lundi-là), on dit <b>el lunes</b>. Pour « le lundi » (tous les lundis) : <b>los lunes</b>. L'article remplace tout.", "El tren sale el viernes.", "Le train part vendredi.",
          q("« Tous les dimanches » se dit :", "los domingos | el domingo | domingo"),
          t("Hasta ___ lunes.", "À lundi.", "el")),
        note("Trois mots pour se repérer : <b>ayer</b> (hier), <b>hoy</b> (aujourd'hui), <b>mañana</b> (demain). Attention au piège : <b>mañana</b> veut aussi dire « matin » ! Demain matin, c'est donc… <b>mañana por la mañana</b>.", "Hoy es jueves. Mañana es viernes.", "Aujourd'hui, c'est jeudi. Demain, c'est vendredi.",
          q("« Mañana por la mañana » veut dire :", "demain matin | demain, demain | hier matin"),
          o("Aujourd'hui, c'est mardi.", "Hoy es martes.", "mañana")),
      ],
      mots: `lunes | lundi | Hoy es lunes. | Aujourd'hui, c'est lundi.
martes | mardi | El tren sale el martes. | Le train part mardi.
miércoles | mercredi | Nos vemos el miércoles. | On se voit mercredi.
jueves | jeudi | Mañana es jueves. | Demain, c'est jeudi.
viernes | vendredi | ¡Por fin es viernes! | Enfin vendredi !
sábado | samedi | La tienda abre el sábado. | Le magasin ouvre samedi.
domingo | dimanche | No hay trenes el domingo. | Il n'y a pas de trains dimanche.
día | jour | ¡Buen día, Mateo! | Bonne journée, Mateo !
semana | semaine | Tres días a la semana. | Trois jours par semaine.
fin de semana | week-end | ¡Buen fin de semana! | Bon week-end !
hoy | aujourd'hui | Hoy es mi cumpleaños. | Aujourd'hui, c'est mon anniversaire.
mañana | demain, matin | Hasta mañana, Lucía. | À demain, Lucía.
ayer | hier | Ayer fue domingo. | Hier, c'était dimanche.
próximo | prochain | El próximo tren es rápido. | Le prochain train est rapide.
todos los días | tous les jours | Hay un tren todos los días. | Il y a un train tous les jours.
tarde | après-midi, tard | El tren sale por la tarde. | Le train part l'après-midi.
noche | nuit, soir | Llego por la noche. | J'arrive le soir.`,
      d: dial("Un train aujourd'hui ?", 1, "A=mateo,B=diego", `B | ¡Hola! ¿Hay un tren para Cádiz hoy? | Bonjour ! Il y a un train pour Cadix aujourd'hui ?
A | No, hoy es domingo. No hay trenes. | Non, aujourd'hui, c'est dimanche. Il n'y a pas de trains.
B | ¡Vaya! ¿Y mañana? | Zut ! Et demain ?
A | Sí, mañana hay un tren a las nueve. | Oui, demain il y a un train à neuf heures.
B | Perfecto. Un billete para mañana, por favor. | Parfait. Un billet pour demain, s'il vous plaît.`, `Quel jour sommes-nous ? | Dimanche | Lundi | Samedi
Quand part Diego ? | Demain à 9 h | Ce soir | Dimanche prochain`),
    }),
    lecon("gare-5", "L'heure précise", "y media, y cuarto, menos cuarto", {
      n: [
        note("Les dizaines : treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa. Pour 35, on ajoute <b>y</b> : <b>treinta y cinco</b> (trente et cinq). Ne confonds pas <b>sesenta</b> (60, comme seis) et <b>setenta</b> (70, comme siete).", "cuarenta y dos", "42",
          q("« Setenta », c'est :", "70 | 60 | 17", "Setenta vient de siete (7)."),
          e("34 (en lettres)", "treinta y cuatro", "treinta y…")),
        note("<b>Y media</b> = et demie, <b>y cuarto</b> = et quart, <b>menos cuarto</b> = moins le quart. C'est exactement comme en français : las diez y media = dix heures et demie.", "Son las nueve menos cuarto.", "Il est neuf heures moins le quart.",
          q("« Las dos y cuarto », c'est :", "2 h 15 | 1 h 45 | 2 h 30"),
          o("Il est sept heures et demie.", "Son las siete y media.", "cuarto")),
      ],
      mots: `treinta | trente | El tren tarda treinta minutos. | Le train met trente minutes.
cuarenta | quarante | Son cuarenta euros. | Ça fait quarante euros.
cincuenta | cinquante | Tengo cincuenta euros. | J'ai cinquante euros.
sesenta | soixante | Una hora son sesenta minutos. | Une heure, c'est soixante minutes.
setenta | soixante-dix | Mi abuela tiene setenta años. | Ma grand-mère a soixante-dix ans.
ochenta | quatre-vingts | Hay ochenta personas en el tren. | Il y a quatre-vingts personnes dans le train.
noventa | quatre-vingt-dix | Noventa minutos hasta Toledo. | Quatre-vingt-dix minutes jusqu'à Tolède.
cien | cent | ¿Cien euros? ¡Es mucho! | Cent euros ? C'est beaucoup !
minuto | minute | El tren sale en un minuto. | Le train part dans une minute.
y media | et demie | Son las diez y media. | Il est dix heures et demie.
y cuarto | et quart | Son las cuatro y cuarto. | Il est quatre heures et quart.
menos cuarto | moins le quart | Son las nueve menos cuarto. | Il est neuf heures moins le quart.
sale | il part, il sort | El tren sale a las seis. | Le train part à six heures.
llega | il arrive | El tren llega a las diez. | Le train arrive à dix heures.
puntual | à l'heure | El tren es muy puntual. | Le train est très ponctuel.
retraso | retard | El tren tiene un retraso. | Le train a un retard.
cancelado | annulé | Lo siento, el tren está cancelado. | Désolé, le train est annulé.`,
      d: dial("Annonce en gare", 1, "A=mateo,B=pablo", `A | Atención: el tren para Toledo tiene quince minutos de retraso. | Attention : le train pour Tolède a quinze minutes de retard.
B | Perdón, ¿a qué hora sale ahora? | Pardon, à quelle heure part-il maintenant ?
A | Sale a las diez y media. | Il part à dix heures et demie.
B | ¿Y a qué hora llega? | Et à quelle heure arrive-t-il ?
A | Llega a las doce menos cuarto. | Il arrive à midi moins le quart.`, `À quelle heure part le train ? | 10 h 30 | 10 h 15 | 11 h 45
À quelle heure arrive-t-il ? | 11 h 45 | 12 h 15 | 12 h 30`),
      l: lect("Le tableau des départs", "Salidas. Toledo, a las nueve y cuarto, andén dos, puntual. Sevilla, a las nueve y media, andén cinco, veinte minutos de retraso. Madrid, a las diez, cancelado.", "Départs. Tolède, à neuf heures et quart, quai deux, à l'heure. Séville, à neuf heures et demie, quai cinq, vingt minutes de retard. Madrid, à dix heures, annulé.", `Quel train est annulé ? | Celui de Madrid | Celui de Tolède | Celui de Séville
Le train de Séville a combien de retard ? | 20 minutes | 30 minutes | 5 minutes`),
    }),
  ],
  mission: { titre: "Mission : le train pour Madrid", lieu: "Guichet de la gare", lignes: [
    dit("¡Buenos días! ¿Le ayudo?", "Bonjour ! Je peux vous aider ?"),
    choix(["Sí, un billete para Madrid, por favor.", "Claro.", "Bien sûr."], ["!Sí, un tren de Madrid.", "¿Un tren? ¡Es muy caro!", "Tu viens de demander un train entier ! Un billet, c'est un billete."], ["!Buenas noches.", "¡Es por la mañana!", "Il a dit buenos días : c'est le matin."]),
    dit("¿Solo ida o ida y vuelta?", "Aller simple ou aller-retour ?"),
    choix(["Ida y vuelta, por favor.", "Muy bien, ida y vuelta.", "Très bien, aller-retour."], ["Solo ida, gracias.", "Muy bien, solo ida.", "Très bien, aller simple."], ["!Sí, por favor.", "Pero… ¿cuál?", "Il faut choisir : solo ida ou ida y vuelta."]),
    dit("Son dieciocho euros.", "Ça fait dix-huit euros."),
    choix(["Aquí tiene, dieciocho.", "Gracias.", "Merci."], ["!¿Ochenta euros?", "¡No, dieciocho!", "Dieciocho = 18. Ochenta = 80. Ouf !"]),
    dit("El tren está en el andén cuatro y sale a las diez.", "Le train est au quai quatre et part à dix heures."),
    libre("Quel quai a-t-il dit ? Écris le nombre en lettres", "^((en )?el )?(anden )?(cuatro|4)$", "cuatro", "¡Exacto, el andén cuatro!", "Exactement, le quai quatre !"),
    dit("¿Qué hora es? ¡Las diez menos cuarto!", "Quelle heure est-il ? Dix heures moins le quart !"),
    choix(["¡Uf! Tengo quince minutos.", "Sí, tranquilo.", "Oui, du calme."], ["!¡El tren sale ahora!", "No, no, sale a las diez.", "Il est 9 h 45 et le train part à 10 h : il reste quinze minutes."]),
    dit("¡Buen viaje!", "Bon voyage !"),
    choix(["¡Gracias, hasta luego!", "¡Adiós!", "Au revoir !"], ["!¡Hasta ayer!", "¿Hasta ayer?", "Ayer = hier. Pour partir : hasta luego."]),
  ] },
});

// ───────────────────────────── 3. LA BOUTIQUE ─────────────────────────────
window.QUARTIERS_A1.push({
  id: "boutique", nom: "La Tienda Colores", situation: "Couleurs, prix, tailles", niveau: "A1", guide: "carmen", dessin: "boutique", couleur: "#9b51e0",
  lecons: [
    lecon("boutique-1", "Les couleurs", "rojo, azul, verde…", {
      n: [
        note("Comme en français, la couleur se met <b>après</b> l'objet : un bolso rojo. Et elle s'accorde : <b>rojo</b> au masculin, <b>roja</b> au féminin. Les couleurs qui finissent autrement (verde, azul) ne changent pas entre masculin et féminin.", "un bolso rojo, una camisa roja", "un sac rouge, une chemise rouge",
          q("Comment dit-on « une valise noire » ?", "una maleta negra | una maleta negro | una negra maleta"),
          q("Et « une chemise verte » ?", "una camisa verde | una camisa verda | una verde camisa", "Verde ne change pas.")),
        note("Au pluriel, tout s'accorde : <b>-s</b> après une voyelle (rojo<b>s</b>), <b>-es</b> après une consonne (azul<b>es</b>). Et ce s, on l'entend bien !", "zapatos rojos, zapatos azules", "des chaussures rouges, des chaussures bleues",
          t("Quiero zapatos ___ (negro).", "Je veux des chaussures noires.", "negros"),
          e("des chaussures bleues", "zapatos azules | unos zapatos azules", "zapatos…")),
      ],
      mots: `rojo | rouge | Un bolso rojo, por favor. | Un sac rouge, s'il vous plaît.
azul | bleu | Me gusta el azul. | J'aime le bleu.
verde | vert | Una camisa verde. | Une chemise verte.
amarillo | jaune | El sombrero es amarillo. | Le chapeau est jaune.
negro | noir | Quiero un bolso negro. | Je veux un sac noir.
blanco | blanc | El gato es blanco. | Le chat est blanc.
gris | gris | El tren es gris. | Le train est gris.
marrón | marron | Mis zapatos son de color marrón. | Mes chaussures sont marron.
rosa | rose | Me encanta el color rosa. | J'adore le rose.
color | couleur | ¿De qué color es? | C'est de quelle couleur ?
bolso | sac à main | El bolso es muy bonito. | Le sac est très joli.
camiseta | T-shirt | Una camiseta blanca, por favor. | Un T-shirt blanc, s'il vous plaît.
zapatos | chaussures | Quiero unos zapatos negros. | Je veux des chaussures noires.
sombrero | chapeau | ¡Qué sombrero tan bonito! | Quel joli chapeau !
bonito | joli | Es un color muy bonito. | C'est une très jolie couleur.`,
      d: dial("Quelle couleur ?", 1, "A=carmen,B=ana", `A | ¡Buenas! ¿Qué quieres? | Coucou ! Qu'est-ce que tu veux ?
B | Quiero un bolso. | Je veux un sac.
A | ¿De qué color? | De quelle couleur ?
B | Rojo… no, ¡azul! Me encanta el azul. | Rouge… non, bleu ! J'adore le bleu.
A | Aquí tienes. Es muy bonito. | Voilà. Il est très joli.`, `Que cherche Ana ? | Un sac | Un chapeau | Des chaussures
De quelle couleur ? | Bleu | Rouge | Vert`),
    }),
    lecon("boutique-2", "Combien ça coûte ?", "¿cuánto cuesta?", {
      n: [
        note("<b>¿Cuánto cuesta?</b> = combien ça coûte ? S'il y a plusieurs objets : <b>¿Cuánto cuestan?</b>, avec un <b>n</b> : cuesta<b>n</b>. En espagnol, ce n final veut presque toujours dire « ils, elles ».", "¿Cuánto cuesta el bolso? Cuesta diez euros.", "Combien coûte le sac ? Il coûte dix euros.",
          q("Le prix des chaussures :", "¿Cuánto cuestan los zapatos? | ¿Cuánto cuesta los zapatos? | ¿Cuánto cuesto los zapatos?"),
          e("Combien ça coûte ?", "¿Cuánto cuesta? | ¿Cuánto cuesta esto? | ¿Cuánto es?", "¿Cuánto…")),
        note("Pour « le, la, les » : <b>el</b> bolso, <b>la</b> camisa, <b>los</b> bolsos, <b>las</b> camisas. Quatre formes, là où le français n'en a que trois : « les » se divise en los (masculin) et las (féminin).", "los zapatos y las camisetas", "les chaussures et les T-shirts",
          q("Complète : ___ camisetas son baratas.", "Las | Los | La"),
          t("___ zapatos son caros.", "Les chaussures sont chères.", "los")),
      ],
      mots: `¿cuánto cuesta? | combien ça coûte ? | ¿Cuánto cuesta el sombrero? | Combien coûte le chapeau ?
precio | prix | El precio es bueno. | Le prix est bon.
barato | pas cher | Este bolso es barato. | Ce sac n'est pas cher.
caro | cher | ¡Uy, es muy caro! | Oh, c'est très cher !
el | le | El bolso es rojo. | Le sac est rouge.
la | la | La camiseta es verde. | Le T-shirt est vert.
los | les (masculin) | Los zapatos son caros. | Les chaussures sont chères.
las | les (féminin) | Las camisetas son baratas. | Les T-shirts ne sont pas chers.
tienda | magasin | La tienda abre a las diez. | Le magasin ouvre à dix heures.
dinero | argent | No tengo dinero. | Je n'ai pas d'argent.
moneda | pièce de monnaie | Tengo una moneda de un euro. | J'ai une pièce d'un euro.
más | plus | Este es más barato. | Celui-ci est moins cher.
menos | moins | Diez menos dos son ocho. | Dix moins deux font huit.
mucho | beaucoup | ¡Cuesta mucho! | Ça coûte beaucoup !
regalo | cadeau | Es un regalo para Ana. | C'est un cadeau pour Ana.`,
      d: dial("Trop cher ?", 1, "A=carmen,B=pablo", `B | ¡Hola! ¿Cuánto cuesta el sombrero? | Bonjour ! Combien coûte le chapeau ?
A | Cuesta treinta euros. | Il coûte trente euros.
B | ¡Uy, es muy caro! | Oh, c'est très cher !
A | El sombrero verde es más barato: doce euros. | Le chapeau vert est moins cher : douze euros.
B | ¡Perfecto! Es un regalo para mi amiga. | Parfait ! C'est un cadeau pour mon amie.`, `Combien coûte le premier chapeau ? | 30 € | 12 € | 13 €
Pour qui est le chapeau ? | Pour son amie | Pour lui | Pour Carmen`),
    }),
    lecon("boutique-3", "À la boutique", "quisiera, tallas", {
      n: [
        note("<b>Quisiera</b> = je voudrais. C'est la version très polie de quiero. Au café, quiero suffit ; dans une boutique chic ou au téléphone, quisiera fait bon effet.", "Quisiera una camiseta azul, por favor.", "Je voudrais un T-shirt bleu, s'il vous plaît.",
          q("La façon la plus polie :", "Quisiera un bolso, por favor. | Quiero un bolso. | ¡Un bolso!"),
          o("Je voudrais un sac noir.", "Quisiera un bolso negro.", "negra")),
        note("<b>Tener</b> (avoir) est irrégulier, et il sert tout le temps : <b>tengo</b> (j'ai), <b>tienes</b> (tu as), <b>tiene</b> (il a, ou vous avez en vouvoyant). Au vendeur, on demande : <b>¿Tienes…?</b> ou, plus poli, <b>¿Tiene…?</b>", "¿Tiene esta camiseta en azul?", "Vous avez ce T-shirt en bleu ?",
          t("Yo ___ una maleta roja.", "J'ai une valise rouge.", "tengo"),
          e("Vous avez des chaussures noires ? (en vouvoyant)", "¿Tiene zapatos negros? | ¿Tiene unos zapatos negros?", "¿Tiene…")),
      ],
      mots: `quisiera | je voudrais | Quisiera una camiseta azul. | Je voudrais un T-shirt bleu.
tengo | j'ai | Tengo una idea. | J'ai une idée.
tienes | tu as | ¿Tienes este bolso en rojo? | Tu as ce sac en rouge ?
tiene | il a, vous avez (poli) | ¿Tiene una talla más? | Vous avez une taille de plus ?
talla | taille | ¿Qué talla tienes? | Tu fais quelle taille ?
pequeño | petit | El bolso es pequeño. | Le sac est petit.
mediano | moyen | Quiero el mediano, por favor. | Je veux le moyen, s'il vous plaît.
grande | grand | La tienda es muy grande. | Le magasin est très grand.
otro | un autre | Quiero otro color. | Je veux une autre couleur.
aquí tienes | tiens, voilà | Aquí tienes tu bolso. | Voilà ton sac.
busco | je cherche | Busco un regalo. | Je cherche un cadeau.
cliente | client | El cliente busca una camisa. | Le client cherche une chemise.
claro | bien sûr | ¡Claro, aquí tienes! | Bien sûr, voilà !
vale | d'accord, OK | Vale, muchas gracias. | D'accord, merci beaucoup.`,
      d: dial("Je cherche un T-shirt", 1, "A=carmen,B=diego", `A | ¡Buenas tardes! ¿Qué buscas? | Bonjour ! Que cherches-tu ?
B | Busco una camiseta. ¿Tienes esta en negro? | Je cherche un T-shirt. Tu as celui-ci en noir ?
A | Sí, claro. ¿Qué talla? | Oui, bien sûr. Quelle taille ?
B | La grande, por favor. | La grande, s'il te plaît.
A | Vale, aquí tienes. | D'accord, voilà.`, `Quelle couleur veut Diego ? | Noir | Blanc | Rouge
Quelle taille ? | Grande | Moyenne | Petite`),
    }),
    lecon("boutique-4", "Les vêtements", "este, ese, llevar", {
      n: [
        note("Pour montrer : <b>este</b> (ce…-ci, tout près de toi) et <b>ese</b> (ce…-là, plus loin). Au féminin : <b>esta</b>, <b>esa</b>. Au pluriel : estos, estas, esos, esas. Astuce : dans es<b>t</b>e, le t est la « touche » : tu peux toucher l'objet.", "Me gusta esta falda, pero ese vestido es más bonito.", "J'aime cette jupe, mais cette robe-là est plus jolie.",
          q("Tu tiens un manteau dans la main :", "este abrigo | ese abrigo | esta abrigo"),
          t("¿Cuánto cuesta ___ falda? (loin de toi)", "Combien coûte cette jupe-là ?", "esa")),
        note("<b>Llevar</b> = porter (un vêtement). C'est un verbe régulier en <b>-ar</b>, le groupe le plus courant : llev<b>o</b>, llev<b>as</b>, llev<b>a</b>, llev<b>amos</b>, llev<b>áis</b>, llev<b>an</b>. Apprends ces fins une fois, elles servent pour des milliers de verbes : hablar, comprar, pagar…", "Llevo una chaqueta y Ana lleva un vestido.", "Je porte une veste et Ana porte une robe.",
          q("Complète : Tú ___ un sombrero.", "llevas | llevo | llevan"),
          t("Ana ___ un vestido. (llevar)", "Ana porte une robe.", "lleva")),
      ],
      mots: `vestido | robe | ¡Qué vestido tan bonito! | Quelle jolie robe !
falda | jupe | Quisiera una falda negra. | Je voudrais une jupe noire.
pantalón | pantalon | El pantalón es largo. | Le pantalon est long.
vaqueros | jean | Llevo unos vaqueros azules. | Je porte un jean bleu.
camisa | chemise | Una camisa blanca, por favor. | Une chemise blanche, s'il vous plaît.
jersey | pull | Este jersey es muy bonito. | Ce pull est très joli.
chaqueta | veste | La chaqueta es cara. | La veste est chère.
abrigo | manteau | Hace frío, toma tu abrigo. | Il fait froid, prends ton manteau.
calcetines | chaussettes | Tengo calcetines rojos. | J'ai des chaussettes rouges.
botas | bottes | Estas botas son nuevas. | Ces bottes sont neuves.
bufanda | écharpe | Una bufanda de color gris. | Une écharpe grise.
guantes | gants | Mis guantes están en el bolso. | Mes gants sont dans le sac.
gafas de sol | lunettes de soleil | Llevo mis gafas de sol. | Je porte mes lunettes de soleil.
este | ce (ici) | Me gusta este color. | J'aime cette couleur.
ese | ce (là) | ¿Cuánto cuesta ese abrigo? | Combien coûte ce manteau-là ?
llevar | porter | Quiero llevar un sombrero. | Je veux porter un chapeau.
nuevo | nouveau, neuf | Tengo un jersey nuevo. | J'ai un nouveau pull.`,
      d: dial("Elena fait les magasins", 1, "A=carmen,B=elena", `B | ¡Hola! ¿Cuánto cuesta ese vestido? | Bonjour ! Combien coûte cette robe-là ?
A | ¿El verde? Cuarenta euros. | La verte ? Quarante euros.
B | ¡Qué bonito! ¿Y estas botas? | Qu'elle est jolie ! Et ces bottes ?
A | Son nuevas. Cuestan setenta euros. | Elles sont neuves. Elles coûtent soixante-dix euros.
B | Mmm… Solo el vestido, gracias. | Hmm… Juste la robe, merci.`, `Combien coûte la robe ? | 40 € | 70 € | 14 €
Qu'achète Elena ? | Seulement la robe | Les bottes | La robe et les bottes`),
    }),
    lecon("boutique-5", "Essayer et payer", "demasiado, ¿puedo pagar…?", {
      n: [
        note("<b>¿Puedo…?</b> = je peux… ? Mets derrière un verbe à l'infinitif, et tu peux tout demander : <b>¿Puedo pagar con tarjeta?</b> (payer par carte), <b>¿Puedo probarme esto?</b> (essayer ça).", "¿Puedo probarme esta chaqueta?", "Je peux essayer cette veste ?",
          o("Je peux payer par carte ?", "¿Puedo pagar con tarjeta?", "pago"),
          t("¿___ pagar en efectivo?", "Je peux payer en espèces ?", "puedo")),
        note("<b>Demasiado</b> = trop : demasiado grande, demasiado caro. Et pour dire que ça te va : <b>me queda bien</b> (« ça me reste bien »). C'est trop grand : <b>me queda grande</b>.", "La chaqueta me queda bien.", "La veste me va bien.",
          e("C'est trop cher.", "Es demasiado caro | Es demasiado cara", "Es demasiado…"),
          q("Le pull est parfait pour toi :", "Me queda bien. | Me queda grande. | Es demasiado pequeño.")),
      ],
      mots: `probarse | essayer (un vêtement) | Quiere probarse la chaqueta. | Il veut essayer la veste.
probador | cabine d'essayage | El probador está allí. | La cabine est là-bas.
demasiado | trop | Es demasiado grande. | C'est trop grand.
largo | long | Este abrigo es muy largo. | Ce manteau est très long.
corto | court | El pantalón es corto. | Le pantalon est court.
me queda bien | ça me va bien | El jersey me queda bien. | Le pull me va bien.
¿puedo…? | je peux… ? | ¿Puedo pagar aquí? | Je peux payer ici ?
pagar | payer | Quiero pagar, por favor. | Je veux payer, s'il vous plaît.
tarjeta | carte (bancaire) | Con tarjeta, por favor. | Par carte, s'il vous plaît.
en efectivo | en espèces | Pago en efectivo. | Je paie en espèces.
tique | ticket de caisse | Aquí tienes tu tique. | Voici ton ticket.
cambiar | échanger, changer | ¿Puedo cambiar esta camisa? | Je peux échanger cette chemise ?
perfecto | parfait | ¡Es perfecto para ti! | C'est parfait pour toi !
comprar | acheter | Quiero comprar un abrigo. | Je veux acheter un manteau.
rebajas | soldes | ¡Hay rebajas en la tienda! | Il y a des soldes au magasin !
gratis | gratuit | La bolsa es gratis. | Le sac est gratuit.`,
      d: dial("Dans la cabine", 1, "A=carmen,B=javier", `B | Perdón, ¿puedo probarme esta chaqueta? | Pardon, je peux essayer cette veste ?
A | ¡Claro! El probador está allí. | Bien sûr ! La cabine est là-bas.
B | Mmm, me queda grande. ¿Tienes una más pequeña? | Hmm, elle est trop grande. Tu en as une plus petite ?
A | Sí, toma. | Oui, tiens.
B | ¡Perfecto! ¿Puedo pagar con tarjeta? | Parfait ! Je peux payer par carte ?
A | Sí. ¡Y hoy hay rebajas: veinte euros! | Oui. Et aujourd'hui, il y a des soldes : vingt euros !`, `Quel est le problème de la première veste ? | Elle est trop grande | Elle est trop chère | Elle est trop courte
Comment paie Javier ? | Par carte | En espèces | Il ne paie pas`),
      l: lect("L'affiche des soldes", "¡Rebajas en Colores! Camisetas: cinco euros. Vaqueros: veinte euros. Abrigos: cincuenta euros. Solo hoy y mañana. Puedes cambiar la ropa con el tique.", "Soldes chez Colores ! T-shirts : cinq euros. Jeans : vingt euros. Manteaux : cinquante euros. Seulement aujourd'hui et demain. Tu peux échanger les vêtements avec le ticket.", `Combien coûte un jean ? | Vingt euros | Cinq euros | Cinquante euros
Que faut-il pour échanger ? | Le ticket de caisse | La carte | Rien`),
    }),
  ],
  mission: { titre: "Mission : le T-shirt parfait", lieu: "Boutique Colores", lignes: [
    dit("¡Hola! ¿Buscas algo?", "Bonjour ! Tu cherches quelque chose ?"),
    choix(["Sí, quisiera una camiseta.", "¡Genial!", "Génial !"], ["!Sí, soy una camiseta.", "¿Eres una camiseta?", "Soy = je suis. Pour demander : quisiera ou busco una camiseta."], ["!Sí, una camiseto.", "¿Una… qué?", "Camiseta finit toujours par -a : c'est un mot féminin."]),
    dit("¿De qué color?", "De quelle couleur ?"),
    libre("Choisis une couleur et réponds en espagnol", "(roj|azul|verde|amarill|negr|blanc|gris|rosa|marron)", "Azul, por favor.", "¡Buena elección!", "Bon choix !"),
    dit("¿Y qué talla? ¿Pequeña, mediana o grande?", "Et quelle taille ? Petite, moyenne ou grande ?"),
    choix(["La mediana, por favor.", "Aquí tienes.", "Voilà."], ["La grande, por favor.", "Aquí tienes.", "Voilà."], ["!Son las tres.", "No… ¿la talla?", "Tu as donné l'heure ! Elle demande la taille (la talla)."]),
    dit("¿Quieres probártela?", "Tu veux l'essayer ?"),
    choix(["Sí. ¿Dónde está el probador?", "Está allí, a la derecha.", "Il est là-bas, à droite."], ["!Sí. ¿Dónde es el andén?", "¿El andén? ¡Esto es una tienda!", "Andén = quai de gare. La cabine, c'est el probador, et un lieu se demande avec está."]),
    dit("¿Te queda bien?", "Elle te va bien ?"),
    choix(["Sí, es perfecta. ¿Cuánto cuesta?", "Quince euros.", "Quinze euros."], ["!No, es perfecta.", "¿Sí o no?", "Si c'est parfait, dis sí !"]),
    dit("¿Pagas con tarjeta o en efectivo?", "Tu paies par carte ou en espèces ?"),
    choix(["Con tarjeta, por favor.", "Muy bien. ¡Gracias!", "Très bien. Merci !"], ["En efectivo.", "Muy bien. ¡Gracias!", "Très bien. Merci !"], ["!Con leche.", "¡Ja, ja! ¿Con leche?", "Con leche, c'est pour le café ! Ici : con tarjeta ou en efectivo."]),
  ] },
});
})();
