// Los Naranjos (A2), 1/3 : l'appartement, le médecin. Format : voir a1-1.js.
(() => {
const { lecon, note, t, q, o, e, dial, lect, dit, choix, libre, redac } = window.EC;
window.QUARTIERS_A2 = [];

// ───────────────────────────── 1. L'APPARTEMENT ─────────────────────────────
window.QUARTIERS_A2.push({
  id: "appart", nom: "El Piso de Carmen", situation: "Louer, décrire son logement", niveau: "A2", guide: "carmen", dessin: "appart", couleur: "#5b8def",
  bonjour: ["¡Bienvenido a mi piso!", "J'ai déménagé à Los Naranjos ! Il me reste une chambre à louer. Tu visites ?"],
  lecons: [
    lecon("appart-1", "Visiter un logement", "más grande que", {
      n: [
        note("Pour comparer : <b>más… que</b> (plus… que), <b>menos… que</b> (moins… que), <b>tan… como</b> (aussi… que). C'est le même ordre qu'en français : <b>más grande que</b> = plus grand que.", "Este piso es más grande que el otro.", "Cet appartement est plus grand que l'autre.",
          t("Mi piso es más pequeño ___ el tuyo.", "Mon appartement est plus petit que le tien.", "que"),
          q("« Aussi cher que » :", "tan caro como | más caro como | tan caro que")),
        note("Quatre comparatifs sont irréguliers : bueno → <b>mejor</b> (meilleur), malo → <b>peor</b> (pire), grande → <b>mayor</b> (plus âgé), pequeño → <b>menor</b> (plus jeune). On ne dit pas « más bueno », comme on ne dit pas « plus bon ».", "Este barrio es mejor que el centro.", "Ce quartier est mieux que le centre.",
          q("« Mieux que » se dit :", "mejor que | más bueno que | más bien que"),
          e("mon grand frère (mon frère aîné)", "mi hermano mayor", "mi hermano m…")),
      ],
      mots: `alquilar | louer | Quiero alquilar un piso pequeño. | Je veux louer un petit appartement.
alquiler | loyer | El alquiler es muy caro aquí. | Le loyer est très cher ici.
propietario | propriétaire | El propietario vive en el segundo. | Le propriétaire habite au deuxième.
inquilino | locataire | Soy el nuevo inquilino. | Je suis le nouveau locataire.
visitar | visiter | ¿Puedo visitar el piso hoy? | Je peux visiter l'appartement aujourd'hui ?
dormitorio | chambre à coucher | El piso tiene un dormitorio. | L'appartement a une chambre.
salón | salon | El salón es muy bonito. | Le salon est très joli.
comedor | salle à manger | Comemos en el comedor. | Nous mangeons dans la salle à manger.
balcón | balcon | Desde el balcón veo el mar. | Du balcon, je vois la mer.
amueblado | meublé | ¿El piso está amueblado? | L'appartement est meublé ?
luminoso | lumineux | Es un piso muy luminoso. | C'est un appartement très lumineux.
oscuro | sombre | El pasillo es un poco oscuro. | Le couloir est un peu sombre.
mejor | meilleur, mieux | Este es mejor que el otro. | Celui-ci est mieux que l'autre.
peor | pire | Mi antiguo piso era peor. | Mon ancien appartement était pire.
gastos | charges, dépenses | Los gastos están incluidos. | Les charges sont comprises.
fianza | caution | La fianza es de un mes. | La caution est d'un mois.
contrato | contrat | El contrato es de un año. | Le contrat est d'un an.`,
      d: dial("La visite", 1.08, "A=carmen,B=pablo", `A | Pasa, Pablo. Este es el salón. | Entre, Pablo. Voici le salon.
B | ¡Qué luminoso! Es mucho mejor que mi piso. | Que c'est lumineux ! C'est bien mieux que mon appartement.
A | Y este es tu dormitorio. Es más pequeño, pero muy tranquilo. | Et voici ta chambre. Elle est plus petite, mais très calme.
B | ¿Cuánto cuesta el alquiler? | Combien coûte le loyer ?
A | Trescientos cincuenta euros al mes, gastos incluidos. | Trois cent cinquante euros par mois, charges comprises.
B | ¿Y la fianza? | Et la caution ?
A | Un mes. Y una regla: ¡nada de guitarra por la noche! | Un mois. Et une règle : pas de guitare la nuit !`, `Comment est la chambre ? | Petite mais calme | Grande et bruyante | Sombre et chère
Qu'est-ce qui est interdit ? | La guitare la nuit | Les animaux | Les fêtes`),
    }),
    lecon("appart-2", "Les meubles", "lo pongo aquí", {
      n: [
        note("Pour ne pas répéter : <b>lo</b> (le), <b>la</b> (la), <b>los</b> et <b>las</b> (les). Ils se placent <b>avant</b> le verbe, comme en français : <b>lo compro</b> = je l'achète.", "¿El sofá? Lo pongo aquí.", "Le canapé ? Je le mets ici.",
          t("¿La mesa? ___ pongo en la cocina.", "La table ? Je la mets dans la cuisine.", "la"),
          q("« ¿Los platos? … » (je les lave)", "Los lavo. | Lo lavo. | Lavo los.")),
        note("Avec un infinitif, tu as le choix : devant le premier verbe (<b>lo quiero comprar</b>) ou collé à la fin (<b>quiero comprarlo</b>). Les deux sont parfaits.", "Quiero comprarlo. Lo quiero comprar.", "Je veux l'acheter.",
          e("Je veux la voir. (en un ou deux mots collés)", "Quiero verla | La quiero ver", "Quiero v… ou La quiero…"),
          q("Lequel est faux ?", "Quiero lo ver. | Quiero verlo. | Lo quiero ver.")),
      ],
      mots: `mueble | meuble | Este mueble es de mi abuela. | Ce meuble est à ma grand-mère.
sofá | canapé | El sofá es muy cómodo. | Le canapé est très confortable.
sillón | fauteuil | Mi padre duerme en el sillón. | Mon père dort dans le fauteuil.
armario | armoire, placard | La ropa está en el armario. | Les vêtements sont dans l'armoire.
estantería | étagère | Hay muchos libros en la estantería. | Il y a beaucoup de livres sur l'étagère.
alfombra | tapis | El gato duerme en la alfombra. | Le chat dort sur le tapis.
cortina | rideau | La cortina es azul. | Le rideau est bleu.
espejo | miroir | Hay un espejo en el baño. | Il y a un miroir dans la salle de bains.
cuadro | tableau | Me gusta ese cuadro. | J'aime ce tableau.
pared | mur | El cuadro está en la pared. | Le tableau est au mur.
suelo | sol | Hay un libro en el suelo. | Il y a un livre par terre.
techo | plafond, toit | La lámpara está en el techo. | La lampe est au plafond.
nevera | frigo | La leche está en la nevera. | Le lait est dans le frigo.
horno | four | El pollo está en el horno. | Le poulet est au four.
lavadora | lave-linge | La lavadora hace mucho ruido. | Le lave-linge fait beaucoup de bruit.
poner | mettre | ¿Dónde quieres poner la mesa? | Où veux-tu mettre la table ?
cómodo | confortable | Este sillón es cómodo. | Ce fauteuil est confortable.`,
      d: dial("Le canapé est trop grand", 1.08, "A=carmen,B=diego", `A | Diego, ¿me ayudas con el sofá? | Diego, tu m'aides avec le canapé ?
B | Claro. ¿Dónde lo ponemos? | Bien sûr. On le met où ?
A | Ahí, al lado de la ventana. | Là, à côté de la fenêtre.
B | Pero ahí está la estantería. | Mais là, il y a l'étagère.
A | Pues la ponemos en el pasillo. | Eh bien, on la met dans le couloir.
B | Carmen, el sofá no pasa por la puerta. | Carmen, le canapé ne passe pas par la porte.
A | ¡Ay! Entonces lo vendo. ¿Lo quieres comprar? | Aïe ! Alors je le vends. Tu veux l'acheter ?`, `Où Carmen veut-elle mettre le canapé ? | À côté de la fenêtre | Dans le couloir | Dans la cuisine
Quel est le problème ? | Il ne passe pas par la porte | Il est cassé | Il est trop cher`),
    }),
    lecon("appart-3", "Le ménage", "hay que limpiar", {
      n: [
        note("<b>Tengo que</b> + infinitif = je dois (moi). <b>Hay que</b> + infinitif = il faut (tout le monde). <b>Debo</b> existe aussi, un peu plus sérieux.", "Hay que limpiar la cocina.", "Il faut nettoyer la cuisine.",
          q("« Il faut sortir la poubelle » :", "Hay que sacar la basura. | Tiene que sacar la basura. | Hay sacar la basura."),
          t("Tengo ___ lavar los platos.", "Je dois laver les assiettes.", "que")),
        note("Pour donner un ordre à un ami, prends la forme « il/elle » du présent : limpia → <b>¡Limpia!</b>. Huit exceptions courtes : <b>haz</b> (fais), <b>pon</b> (mets), <b>ven</b> (viens), <b>sal</b> (sors), <b>di</b> (dis), <b>ten</b> (tiens), <b>ve</b> (va), <b>sé</b> (sois).", "Pon la mesa, por favor.", "Mets la table, s'il te plaît.",
          q("« Fais ton lit ! »", "¡Haz la cama! | ¡Hace la cama! | ¡Hacer la cama!"),
          t("¡___ aquí, Pablo!", "Viens ici, Pablo !", "ven")),
      ],
      mots: `limpiar | nettoyer | Hoy tengo que limpiar el baño. | Aujourd'hui, je dois nettoyer la salle de bains.
barrer | balayer | Hay que barrer el suelo. | Il faut balayer le sol.
fregar | laver, récurer | ¿Quién va a fregar los platos? | Qui va laver la vaisselle ?
planchar | repasser | No me gusta planchar. | Je n'aime pas repasser.
lavar | laver | Voy a lavar la ropa. | Je vais laver les vêtements.
ordenar | ranger | Tienes que ordenar tu habitación. | Tu dois ranger ta chambre.
sacar | sortir (quelque chose) | ¿Puedes sacar la basura? | Tu peux sortir la poubelle ?
basura | poubelle, ordures | La basura huele mal. | La poubelle sent mauvais.
polvo | poussière | Hay polvo en la estantería. | Il y a de la poussière sur l'étagère.
aspiradora | aspirateur | La aspiradora no funciona. | L'aspirateur ne marche pas.
escoba | balai | La escoba está en la cocina. | Le balai est dans la cuisine.
turno | tour (de rôle) | Hoy es tu turno. | Aujourd'hui, c'est ton tour.
desordenado | en désordre | Tu cuarto está desordenado. | Ta chambre est en désordre.
compañero de piso | colocataire | Mi compañero de piso cocina bien. | Mon colocataire cuisine bien.
norma | règle | La primera norma es limpiar. | La première règle, c'est nettoyer.
haz | fais ! | Haz la cama, por favor. | Fais le lit, s'il te plaît.
pon | mets ! | Pon la mesa, por favor. | Mets la table, s'il te plaît.`,
      d: dial("À qui le tour ?", 1.1, "A=carmen,B=pablo", `A | Pablo, ¿quién ha fregado los platos? | Pablo, qui a fait la vaisselle ?
B | Nadie. Es tu turno, ¿no? | Personne. C'est ton tour, non ?
A | ¡No! Hoy es martes. Los martes te toca a ti. | Non ! Aujourd'hui, c'est mardi. Le mardi, c'est à toi.
B | Vale, vale. Los friego ahora. | D'accord, d'accord. Je la fais maintenant.
A | Y saca la basura, por favor. Huele fatal. | Et sors la poubelle, s'il te plaît. Elle sent très mauvais.
B | ¿Algo más, jefa? | Autre chose, cheffe ?
A | Sí: ¡haz tu cama! | Oui : fais ton lit !`, `Quel jour est-ce ? | Mardi | Lundi | Dimanche
Que doit sortir Pablo ? | La poubelle | Le chien | Les courses`),
    }),
    lecon("appart-4", "Les voisins", "el ruido de arriba", {
      n: [
        note("<b>Alguien</b> (quelqu'un), <b>nadie</b> (personne), <b>algo</b> (quelque chose), <b>nada</b> (rien). Si nadie ou nada vient après le verbe, on garde <b>no</b> devant : <b>No hay nadie</b>. S'il vient avant, plus de no : <b>Nadie abre</b>.", "No hay nadie en el piso.", "Il n'y a personne dans l'appartement.",
          t("No veo ___. (rien)", "Je ne vois rien.", "nada"),
          q("« Personne ne répond » :", "Nadie contesta. | No nadie contesta. | Alguien no contesta.")),
        note("Pour se plaindre poliment : <b>¿Podrías…?</b> (tu pourrais…) ou <b>¿Te importa…?</b> (ça te dérange de…) + infinitif. Avec quelqu'un qu'on vouvoie : <b>¿Podría…?</b> et <b>¿Le importa…?</b>", "¿Podrías bajar la música?", "Tu pourrais baisser la musique ?",
          o("Tu pourrais fermer la porte ?", "¿Podrías cerrar la puerta?", "cierras"),
          q("À une vieille dame, tu dis :", "¿Podría repetir? | ¿Podrías repetir? | ¡Repite!")),
      ],
      mots: `vecina | voisine | La vecina de abajo es simpática. | La voisine du dessous est sympa.
ruidoso | bruyant | El vecino es muy ruidoso. | Le voisin est très bruyant.
molestar | déranger | No quiero molestar a nadie. | Je ne veux déranger personne.
quejarse | se plaindre | La vecina va a quejarse. | La voisine va se plaindre.
alguien | quelqu'un | Hay alguien en la puerta. | Il y a quelqu'un à la porte.
nadie | personne (aucun) | Nadie vive en el cuarto. | Personne n'habite au quatrième.
algo | quelque chose | Quiero decirte algo. | Je veux te dire quelque chose.
bajar | baisser, descendre | ¿Puedes bajar la música? | Tu peux baisser la musique ?
subir | monter | Tengo que subir a casa. | Je dois monter chez moi.
timbre | sonnette | El timbre no funciona. | La sonnette ne marche pas.
portal | hall, entrée d'immeuble | Te espero en el portal. | Je t'attends dans le hall.
escalera | escalier | La escalera está sucia. | L'escalier est sale.
gotera | fuite (au plafond) | Hay una gotera en el techo. | Il y a une fuite au plafond.
fontanero | plombier | Voy a llamar al fontanero. | Je vais appeler le plombier.
arreglar | réparer | ¿Puede arreglar la ducha? | Vous pouvez réparer la douche ?
romper | casser | No quiero romper el espejo. | Je ne veux pas casser le miroir.
amable | gentil, aimable | Gracias, es usted muy amable. | Merci, vous êtes très aimable.`,
      d: dial("Le voisin du dessous", 1.1, "A=javier,B=pablo", `A | Buenas noches. Soy el vecino de abajo. | Bonsoir. Je suis le voisin du dessous.
B | Hola. ¿Pasa algo? | Bonsoir. Il se passe quelque chose ?
A | Sí. ¿Podría bajar la música? Mañana trabajo. | Oui. Vous pourriez baisser la musique ? Demain, je travaille.
B | Perdone, no quería molestar. | Pardon, je ne voulais pas déranger.
A | Y hay otra cosa: tengo una gotera en el techo. | Et il y a autre chose : j'ai une fuite au plafond.
B | ¡Ay, la lavadora! Llamo al fontanero ahora mismo. | Aïe, le lave-linge ! J'appelle le plombier tout de suite.`, `Pourquoi Javier monte-t-il d'abord ? | À cause de la musique | Pour emprunter du sel | Pour se présenter
D'où vient sans doute la fuite ? | Du lave-linge | De la douche | De la pluie`),
    }),
    lecon("appart-5", "Mon ancien logement", "antes vivía en…", {
      r: redac("Mon ancien logement", 20, "Lucía te demande où tu habitais avant. Décris ton ancien logement, en 3 ou 4 phrases.", [
      ["Dis où tu habitais", "\\bviv(ia|iamos)\\b", "Antes vivía en un piso pequeño."],
      ["Dis ce qu'il y avait", "\\bhabia\\b|\\btenia\\b", "Había dos habitaciones y un balcón."],
      ["Donne ton avis au passé", "\\b(era|eran|me gustaba)\\b", "Era un poco oscuro, pero me gustaba."]],
      "Antes vivía en un piso pequeño, cerca del mercado. Había dos habitaciones y un balcón con flores. Era un poco oscuro, pero me gustaba mucho.",
      "Avant, j'habitais dans un petit appartement, près du marché. Il y avait deux chambres et un balcon avec des fleurs. C'était un peu sombre, mais ça me plaisait beaucoup."),
      n: [
        note("Pour décrire un souvenir, on utilise l'<b>imparfait</b>. Verbes en -ar : <b>-aba</b> (hablaba). Verbes en -er et -ir : <b>-ía</b> (vivía, tenía). C'est notre « -ais / -ait ».", "Antes vivía en el campo.", "Avant, je vivais à la campagne.",
          t("Antes ___ un perro. (tener, yo)", "Avant, j'avais un chien.", "tenía"),
          q("« Je travaillais » :", "trabajaba | trabajía | trabajé")),
        note("Il n'y a que <b>trois</b> verbes irréguliers à l'imparfait : ser → <b>era</b>, ir → <b>iba</b>, ver → <b>veía</b>. Et <b>había</b> = il y avait, toujours au singulier.", "Mi casa era pequeña, pero había un jardín.", "Ma maison était petite, mais il y avait un jardin.",
          t("Mi habitación ___ muy grande.", "Ma chambre était très grande.", "era"),
          e("Il y avait un chat.", "Había un gato", "Había…")),
      ],
      mots: `vivía | je vivais, il vivait | Antes vivía en un pueblo. | Avant, je vivais dans un village.
era | j'étais, c'était (ser) | Mi casa era muy vieja. | Ma maison était très vieille.
había | il y avait | Había un árbol en el patio. | Il y avait un arbre dans la cour.
tenía | j'avais, il avait | Yo tenía una bici roja. | J'avais un vélo rouge.
jardín | jardin | Los niños juegan en el jardín. | Les enfants jouent dans le jardin.
patio | cour, patio | El patio está lleno de flores. | Le patio est plein de fleurs.
árbol | arbre | Es un árbol muy alto. | C'est un arbre très haut.
flor | fleur | Una flor para ti. | Une fleur pour toi.
mudarse | déménager | Ana quiere mudarse al centro. | Ana veut déménager dans le centre.
mudanza | déménagement | La mudanza es el sábado. | Le déménagement est samedi.
viejo | vieux | El edificio es muy viejo. | L'immeuble est très vieux.
moderno | moderne | Mi cocina nueva es moderna, el baño es moderno. | Ma nouvelle cuisine est moderne, la salle de bains est moderne.
afueras | banlieue, périphérie | Vivo en las afueras. | J'habite en banlieue.
recuerdo | souvenir | Es un recuerdo muy bonito. | C'est un très joli souvenir.
ahora mismo | tout de suite, en ce moment | Ahora mismo busco piso. | En ce moment, je cherche un appartement.
echar de menos | regretter, manquer | Voy a echar de menos el jardín. | Le jardin va me manquer.`,
      l: lect("La maison de ma grand-mère", "Cuando era pequeña, vivía en un pueblo cerca de Granada. La casa de mi abuela era vieja y blanca, y tenía un patio lleno de flores. Había un árbol muy grande. En verano, comíamos todos juntos debajo del árbol. No teníamos internet, pero siempre había alguien en casa. Ahora vivo en un piso moderno en la ciudad. Es más cómodo, pero echo de menos el patio.", "Quand j'étais petite, je vivais dans un village près de Grenade. La maison de ma grand-mère était vieille et blanche, et elle avait un patio plein de fleurs. Il y avait un très grand arbre. En été, nous mangions tous ensemble sous l'arbre. Nous n'avions pas internet, mais il y avait toujours quelqu'un à la maison. Maintenant, j'habite un appartement moderne en ville. C'est plus confortable, mais le patio me manque.", `Où mangeaient-ils en été ? | Sous l'arbre | Dans la cuisine | Sur le balcon
Qu'est-ce qui lui manque ? | Le patio | Internet | Son appartement moderne`),
    }),
  ],
  mission: { titre: "Mission : louer la chambre", lieu: "Le piso de Carmen", role: "cherche un ou une colocataire", lignes: [
    dit("¡Hola! ¿Vienes a ver la habitación?", "Bonjour ! Tu viens voir la chambre ?"),
    choix(["Sí, ¿puedo visitarla?", "¡Claro, pasa, pasa!", "Bien sûr, entre, entre !"], ["!Sí, ¿puedo la visitar?", "¿Visitar…la?", "Le pronom se colle à l'infinitif : visitarla. Ou va devant : ¿la puedo visitar?"], ["!Sí, quiero comprar el edificio.", "¡Ja, ja! ¡Qué rico eres!", "Tu viens louer une chambre : ¿puedo visitarla?"]),
    dit("Esta es. No es muy grande, pero es luminosa.", "La voici. Elle n'est pas très grande, mais elle est lumineuse."),
    choix(["Es mejor que mi habitación.", "¡Me alegro! Y es muy tranquila.", "Tant mieux ! Et elle est très calme."], ["¿Está amueblada?", "Sí: cama, armario y mesa.", "Oui : lit, armoire et table."], ["!Es más buena que mi habitación.", "¿Más buena?", "Más bueno n'existe pas : on dit mejor."]),
    dit("¿Tienes alguna pregunta?", "Tu as des questions ?"),
    choix(["¿Cuánto es el alquiler?", "Trescientos cincuenta, con gastos incluidos.", "Trois cent cinquante, charges comprises."], ["!¿Cuánto es el alguien?", "¿Alguien? Solo estoy yo.", "Alguien = quelqu'un. Le loyer = el alquiler."], ["!¿Cuántos años tienes?", "¡Eso no se pregunta!", "Demande plutôt le loyer : ¿Cuánto es el alquiler?"]),
    dit("¿Dónde vives ahora? ¿Cómo era tu piso?", "Tu habites où maintenant ? Il était comment, ton appartement ?"),
    libre("Décris ton ancien logement (Era… ou Tenía…)", "(era|tenia|vivia|habia) \\S+", "Era pequeño y muy ruidoso.", "Entiendo. Aquí estarás mejor.", "Je comprends. Ici, tu seras mieux."),
    dit("Una cosa importante: aquí limpiamos por turnos.", "Une chose importante : ici, on nettoie chacun son tour."),
    choix(["Sin problema, me gusta ordenar.", "¡Eres perfecto para este piso!", "Tu es parfait pour cet appart !"], ["Vale. ¿Qué hay que hacer?", "Barrer, fregar y sacar la basura.", "Balayer, laver et sortir la poubelle."], ["!No, nadie limpio.", "¿Nadie?", "Nadie = personne. Dis plutôt : sin problema."]),
    libre("Dis que tu veux la chambre (Quiero…, La quiero… ou Me gusta…)", "(quiero|gusta|encanta|alquil)", "Me gusta mucho. Quiero alquilarla.", "¡Genial! ¡Bienvenido a casa!", "Génial ! Bienvenue à la maison !"),
  ] },
});

// ───────────────────────────── 2. LE MÉDECIN ─────────────────────────────
window.QUARTIERS_A2.push({
  id: "medecin", nom: "El Centro de Salud", situation: "Dire ce qui ne va pas", niveau: "A2", guide: "mateo", dessin: "medecin", couleur: "#1f9d74",
  bonjour: ["¡Tranquilo! Hoy ayudo en la recepción.", "Je donne un coup de main au centre de santé. Ici, on apprend le corps, les douleurs et les conseils."],
  lecons: [
    lecon("medecin-1", "Le corps", "me duele la cabeza", {
      n: [
        note("« J'ai mal à » se construit comme me gusta : <b>me duele</b> + singulier, <b>me duelen</b> + pluriel. Mot à mot : « la tête me fait mal ». Et on dit <b>la</b> cabeza, pas « mi cabeza ».", "Me duele la cabeza.", "J'ai mal à la tête.",
          t("Me ___ los pies.", "J'ai mal aux pieds.", "duelen"),
          q("« J'ai mal au dos » :", "Me duele la espalda. | Tengo mal la espalda. | Me duelo la espalda.")),
        note("Pour les autres : <b>te duele</b> (tu as mal), <b>le duele</b> (il, elle a mal), <b>nos duele</b> (nous avons mal). C'est le petit mot du début qui change, pas le verbe.", "¿Te duele aquí?", "Tu as mal ici ?",
          e("Tu as mal à la main ?", "¿Te duele la mano? | Te duele la mano", "¿Te…"),
          q("« Ana a mal à la gorge » :", "A Ana le duele la garganta. | Ana duele la garganta. | A Ana me duele la garganta.")),
      ],
      mots: `cuerpo | corps | El deporte es bueno para el cuerpo. | Le sport est bon pour le corps.
cabeza | tête | Me duele la cabeza. | J'ai mal à la tête.
cara | visage | Tienes la cara roja. | Tu as le visage rouge.
ojo | œil | Me duele un ojo. | J'ai mal à un œil.
oreja | oreille | Mi perro tiene una oreja negra. | Mon chien a une oreille noire.
nariz | nez | Tengo la nariz fría. | J'ai le nez froid.
boca | bouche | Abra la boca, por favor. | Ouvrez la bouche, s'il vous plaît.
diente | dent | El niño tiene un diente nuevo. | L'enfant a une nouvelle dent.
garganta | gorge | Me duele mucho la garganta. | J'ai très mal à la gorge.
espalda | dos | Me duele la espalda. | J'ai mal au dos.
brazo | bras | No puedo mover el brazo. | Je ne peux pas bouger le bras.
mano | main | Dame la mano. | Donne-moi la main.
dedo | doigt | Me duele un dedo. | J'ai mal à un doigt.
estómago | estomac, ventre | Le duele el estómago. | Il a mal au ventre.
pierna | jambe | Tengo la pierna rota. | J'ai la jambe cassée.
rodilla | genou | Me duele la rodilla izquierda. | J'ai mal au genou gauche.
pie | pied | El zapato es pequeño para mi pie. | La chaussure est petite pour mon pied.
me duele | j'ai mal à (singulier) | Hoy me duele todo. | Aujourd'hui, j'ai mal partout.`,
      d: dial("À l'accueil", 1.08, "A=mateo,B=diego", `A | Hola, Diego. ¿Qué te pasa? | Salut, Diego. Qu'est-ce qui t'arrive ?
B | Me duele la espalda. | J'ai mal au dos.
A | ¿Te duele mucho? | Tu as très mal ?
B | Sí, y también me duelen las piernas. | Oui, et j'ai aussi mal aux jambes.
A | ¿Has hecho deporte? | Tu as fait du sport ?
B | No. He ayudado a Carmen con su sofá. | Non. J'ai aidé Carmen avec son canapé.`, `Où Diego a-t-il mal ? | Au dos et aux jambes | À la tête | Aux bras
Pourquoi ? | Il a porté un canapé | Il a fait du sport | Il est tombé`),
    }),
    lecon("medecin-2", "Je suis malade", "tengo fiebre", {
      n: [
        note("Avec <b>tener</b> : tengo fiebre (j'ai de la fièvre), tengo tos (je tousse), tengo gripe (j'ai la grippe). Pas de « de la » : juste le mot. Avec <b>estar</b> : estoy enfermo, estoy mareado.", "Tengo fiebre y tos.", "J'ai de la fièvre et je tousse.",
          q("« J'ai de la fièvre » :", "Tengo fiebre. | Tengo de la fiebre. | Estoy fiebre."),
          t("___ resfriado.", "Je suis enrhumé.", "estoy")),
        note("<b>Estar</b> pour comment tu te sens maintenant, <b>ser</b> pour ce que tu es. <b>Estoy malo</b> = je suis malade. <b>Soy malo</b> = je suis méchant ! Une petite lettre, une grosse différence.", "Hoy estoy malo, no voy a trabajar.", "Aujourd'hui je suis malade, je ne vais pas travailler.",
          q("Tu es malade. Tu dis :", "Estoy malo. | Soy malo. | Hago malo."),
          e("Je suis très fatiguée. (une femme)", "Estoy muy cansada", "Estoy…")),
      ],
      mots: `fiebre | fièvre | Tengo un poco de fiebre. | J'ai un peu de fièvre.
tos | toux | Tengo tos por la noche. | Je tousse la nuit.
gripe | grippe | Toda la familia tiene gripe. | Toute la famille a la grippe.
resfriado | enrhumé, rhume | Estoy resfriado desde el lunes. | Je suis enrhumé depuis lundi.
mareado | qui a la tête qui tourne | Estoy mareado en el barco. | J'ai le mal de mer sur le bateau.
dolor | douleur | Tengo dolor de cabeza. | J'ai mal à la tête.
alergia | allergie | Tengo alergia a los gatos. | J'ai une allergie aux chats.
alérgico | allergique | Soy alérgico al marisco. | Je suis allergique aux fruits de mer.
toser | tousser | No puedo dejar de toser. | Je n'arrête pas de tousser.
vomitar | vomir | Tengo ganas de vomitar. | J'ai envie de vomir.
sentirse | se sentir | Es normal sentirse cansado. | C'est normal de se sentir fatigué.
desde | depuis | Me duele desde ayer. | J'ai mal depuis hier.
débil | faible | Me siento muy débil. | Je me sens très faible.
fuerte | fort | Es un dolor muy fuerte. | C'est une douleur très forte.
médico | médecin | Tengo que ir al médico. | Je dois aller chez le médecin.
enfermera | infirmière | La enfermera es muy amable. | L'infirmière est très gentille.
cita | rendez-vous | Tengo una cita a las diez. | J'ai un rendez-vous à dix heures.`,
      d: dial("Prendre rendez-vous", 1.1, "A=mateo,B=ana", `A | Centro de salud, buenos días. | Centre de santé, bonjour.
B | Buenos días. Necesito una cita, por favor. | Bonjour. J'ai besoin d'un rendez-vous, s'il vous plaît.
A | ¿Qué le pasa? | Qu'est-ce qui vous arrive ?
B | Tengo fiebre y me duele la garganta desde el domingo. | J'ai de la fièvre et mal à la gorge depuis dimanche.
A | ¿Puede venir hoy a las cinco y media? | Vous pouvez venir aujourd'hui à cinq heures et demie ?
B | Sí, perfecto. Muchas gracias. | Oui, parfait. Merci beaucoup.`, `Depuis quand Ana est-elle malade ? | Dimanche | Hier | Lundi
À quelle heure est le rendez-vous ? | 17 h 30 | 15 h 30 | 5 h du matin`),
    }),
    lecon("medecin-3", "Qu'est-ce que tu as fait ?", "he comido", {
      n: [
        note("Le passé composé : <b>haber</b> (he, has, ha, hemos, habéis, han) + participe. -ar → <b>-ado</b>, -er et -ir → <b>-ido</b>. <b>He comido</b> = j'ai mangé. Toujours haber, jamais « être » : <b>he ido</b> = je suis allé.", "Hoy he comido mucho.", "Aujourd'hui, j'ai beaucoup mangé.",
          t("Ana ___ ido al médico.", "Ana est allée chez le médecin.", "ha"),
          q("« Nous avons parlé » :", "hemos hablado | hemos hablido | somos hablado")),
        note("Le participe <b>ne s'accorde jamais</b> avec haber : ella ha <b>ido</b>. Et rien ne se glisse entre haber et le participe : <b>no he dormido bien</b>. Quelques irréguliers : <b>hecho</b> (fait), <b>visto</b> (vu), <b>dicho</b> (dit), <b>escrito</b> (écrit), <b>roto</b> (cassé), <b>puesto</b> (mis).", "¿Qué has hecho hoy?", "Qu'est-ce que tu as fait aujourd'hui ?",
          q("« J'ai vu le médecin » :", "He visto al médico. | He vido al médico. | Soy visto al médico."),
          e("Je n'ai pas bien dormi.", "No he dormido bien", "No he…")),
      ],
      mots: `he comido | j'ai mangé | No he comido nada hoy. | Je n'ai rien mangé aujourd'hui.
he ido | je suis allé | He ido a la farmacia. | Je suis allé à la pharmacie.
he dormido | j'ai dormi | He dormido muy mal. | J'ai très mal dormi.
hecho | fait | ¿Qué has hecho hoy? | Qu'est-ce que tu as fait aujourd'hui ?
visto | vu | ¿Has visto mis gafas? | Tu as vu mes lunettes ?
dicho | dit | El médico ha dicho que no. | Le médecin a dit non.
ya | déjà | Ya he desayunado. | J'ai déjà pris le petit-déjeuner.
todavía no | pas encore | Todavía no he comido. | Je n'ai pas encore mangé.
alguna vez | déjà, une fois (dans ta vie) | ¿Has estado alguna vez en Sevilla? | Tu es déjà allé à Séville ?
caerse | tomber | Es fácil caerse en la nieve. | C'est facile de tomber dans la neige.
me he caído | je suis tombé | Me he caído en la calle. | Je suis tombé dans la rue.
herida | blessure | La herida es pequeña. | La blessure est petite.
sangre | sang | Hay sangre en tu camisa. | Il y a du sang sur ta chemise.
tirita | pansement | ¿Tienes una tirita? | Tu as un pansement ?
urgencias | urgences | Vamos a urgencias ahora. | On va aux urgences maintenant.
hospital | hôpital | El hospital está lejos. | L'hôpital est loin.
grave | grave | No es grave, tranquila. | Ce n'est pas grave, rassure-toi.`,
      d: dial("Aux urgences", 1.1, "A=elena,B=pablo", `A | A ver, ¿qué ha pasado? | Voyons, qu'est-ce qui s'est passé ?
B | Me he caído en la escalera. | Je suis tombé dans l'escalier.
A | ¿Le duele el brazo? | Vous avez mal au bras ?
B | Sí, y hay un poco de sangre. | Oui, et il y a un peu de sang.
A | No es grave. ¿Ha tomado algo para el dolor? | Ce n'est pas grave. Vous avez pris quelque chose contre la douleur ?
B | Todavía no. | Pas encore.
A | Bien. Una tirita y mucha agua. ¡Y cuidado con la escalera! | Bien. Un pansement et beaucoup d'eau. Et attention à l'escalier !`, `Que s'est-il passé ? | Il est tombé dans l'escalier | Il s'est coupé en cuisine | Il a eu un accident de vélo
A-t-il pris un médicament ? | Pas encore | Oui, ce matin | Oui, deux`),
    }),
    lecon("medecin-4", "Les conseils", "deberías descansar", {
      r: redac("Un mot au médecin", 20, "Tu écris au cabinet pour expliquer ce que tu as et demander un rendez-vous.", [
      ["Salue", "\\b(hola|buenos dias|buenas tardes|estimad[oa])\\b", "Buenos días."],
      ["Dis où tu as mal ou ce que tu as", "\\b(me duelen?|tengo (fiebre|tos|dolor))\\b", "Me duele la garganta y tengo fiebre."],
      ["Dis depuis quand", "\\bdesde\\b", "Estoy así desde el lunes."],
      ["Demande un rendez-vous", "\\bcita\\b", "¿Puedo tener una cita hoy?"]],
      "Buenos días. Me duele la garganta y tengo fiebre desde el lunes. No puedo dormir bien. ¿Puedo tener una cita hoy, por favor? Muchas gracias.",
      "Bonjour. J'ai mal à la gorge et de la fièvre depuis lundi. Je ne dors pas bien. Est-ce que je peux avoir un rendez-vous aujourd'hui, s'il vous plaît ? Merci beaucoup."),
      n: [
        note("Pour conseiller : <b>deberías</b> (tu devrais), <b>debería</b> (vous devriez) + infinitif. Plus doux que <b>tienes que</b> (tu dois).", "Deberías beber más agua.", "Tu devrais boire plus d'eau.",
          t("___ descansar, Ana.", "Tu devrais te reposer, Ana.", "deberías"),
          o("Tu devrais aller chez le médecin.", "Deberías ir al médico.", "vas")),
        note("Le médecin vouvoie et donne des ordres polis. Le truc : on <b>échange les voyelles</b>. -ar → <b>e</b> : tome, descanse. -er et -ir → <b>a</b> : beba, abra. Pour l'interdire : <b>no fume</b>.", "Tome una pastilla cada ocho horas.", "Prenez un comprimé toutes les huit heures.",
          q("Le médecin dit « Buvez de l'eau » :", "Beba agua. | Bebe agua. | Bebo agua."),
          q("« Ne fumez pas » :", "No fume. | No fuma. | No fumar.")),
      ],
      mots: `deberías | tu devrais | Deberías dormir más. | Tu devrais dormir plus.
descansar | se reposer | Hoy tienes que descansar. | Aujourd'hui, tu dois te reposer.
pastilla | comprimé | Una pastilla después de comer. | Un comprimé après manger.
jarabe | sirop | Este jarabe es para la tos. | Ce sirop, c'est pour la toux.
crema | crème | Ponga la crema en la espalda. | Mettez la crème sur le dos.
medicina | médicament | La medicina está en la mesa. | Le médicament est sur la table.
receta médica | ordonnance | Necesita una receta médica. | Il vous faut une ordonnance.
cada | chaque, tous les | Tome esto cada ocho horas. | Prenez ceci toutes les huit heures.
al día | par jour | Tres veces al día. | Trois fois par jour.
vez | fois | Es la primera vez. | C'est la première fois.
evitar | éviter | Hay que evitar el alcohol. | Il faut éviter l'alcool.
consejo | conseil | ¿Me das un consejo? | Tu me donnes un conseil ?
mejorar | s'améliorer | Va a mejorar pronto. | Ça va bientôt s'améliorer.
salud | santé | La salud es importante. | La santé, c'est important.
sano | sain, en bonne santé | Es un plato muy sano. | C'est un plat très sain.
¡que te mejores! | bon rétablissement ! | Adiós, Ana, ¡que te mejores! | Au revoir Ana, bon rétablissement !`,
      d: dial("Chez le médecin", 1.12, "A=javier,B=ana", `A | Tiene usted la gripe. | Vous avez la grippe.
B | ¿Qué tengo que hacer, doctor? | Que dois-je faire, docteur ?
A | Descanse y beba mucha agua. | Reposez-vous et buvez beaucoup d'eau.
B | ¿Y para la fiebre? | Et pour la fièvre ?
A | Una pastilla cada ocho horas, tres días. | Un comprimé toutes les huit heures, trois jours.
B | ¿Puedo ir a trabajar? | Je peux aller travailler ?
A | No debería. ¡Quédese en casa! | Vous ne devriez pas. Restez chez vous !`, `Tous les combien prend-elle un comprimé ? | Toutes les huit heures | Trois fois par heure | Tous les trois jours
Peut-elle travailler ? | Non, elle doit rester chez elle | Oui, sans problème | Seulement le matin`),
    }),
    lecon("medecin-5", "À la pharmacie", "¿tiene algo para…?", {
      n: [
        note("<b>Para</b> regarde devant : le but, la destination (algo <b>para</b> la tos). <b>Por</b> regarde derrière ou autour : la cause, l'échange, le moment (gracias <b>por</b> todo, <b>por</b> la mañana).", "¿Tiene algo para la tos?", "Vous avez quelque chose pour la toux ?",
          t("Gracias ___ tu ayuda.", "Merci pour ton aide.", "por"),
          t("Es un regalo ___ mi madre.", "C'est un cadeau pour ma mère.", "para")),
        note("Le superlatif en un mot : adjectif + <b>-ísimo</b>. Caro → <b>carísimo</b> (hyper cher), mucho → <b>muchísimo</b>, rico → <b>riquísimo</b> (délicieux). Les Espagnols adorent !", "Estoy cansadísimo.", "Je suis crevé.",
          q("« Riquísimo » veut dire :", "délicieux | un peu bon | trop cher"),
          e("très très cher (en un mot, masculin)", "carísimo", "car…")),
      ],
      mots: `farmacéutica | pharmacienne | La farmacéutica me ha ayudado. | La pharmacienne m'a aidé.
caja de pastillas | boîte de comprimés | Una caja de pastillas, por favor. | Une boîte de comprimés, s'il vous plaît.
termómetro | thermomètre | ¿Dónde está el termómetro? | Où est le thermomètre ?
venda | bande, bandage | Necesito una venda para la mano. | J'ai besoin d'une bande pour la main.
crema solar | crème solaire | En la playa, ponte crema solar. | À la plage, mets de la crème solaire.
pañuelo | mouchoir | ¿Me das un pañuelo? | Tu me donnes un mouchoir ?
champú | shampoing | Este champú es muy bueno. | Ce shampoing est très bon.
pasta de dientes | dentifrice | No queda pasta de dientes. | Il ne reste plus de dentifrice.
cepillo de dientes | brosse à dents | He olvidado mi cepillo de dientes. | J'ai oublié ma brosse à dents.
mosquito | moustique | Hay un mosquito en mi cuarto. | Il y a un moustique dans ma chambre.
picadura | piqûre (d'insecte) | Me duele la picadura. | La piqûre me fait mal.
quemadura | brûlure | Es una quemadura de sol. | C'est un coup de soleil.
funcionar | marcher, fonctionner | Esta crema va a funcionar. | Cette crème va marcher.
muchísimo | énormément | Me duele muchísimo. | J'ai énormément mal.
por | pour (merci pour), à cause de | Gracias por venir. | Merci d'être venu.
de guardia | de garde | ¿Hay una farmacia de guardia? | Il y a une pharmacie de garde ?`,
      l: lect("Trop de soleil", "Pablo ha pasado el día en la playa. Ha nadado, ha jugado al fútbol y ha comido un helado. Pero ha olvidado una cosa: la crema solar. Ahora tiene la espalda roja y le duele muchísimo. Ha ido a la farmacia de guardia. La farmacéutica le ha dado una crema: «Tres veces al día, y nada de sol hasta el viernes». Mañana, Pablo va a leer en casa.", "Pablo a passé la journée à la plage. Il a nagé, il a joué au foot et il a mangé une glace. Mais il a oublié une chose : la crème solaire. Maintenant, il a le dos rouge et il a énormément mal. Il est allé à la pharmacie de garde. La pharmacienne lui a donné une crème : « Trois fois par jour, et pas de soleil jusqu'à vendredi ». Demain, Pablo va lire à la maison.", `Qu'est-ce que Pablo a oublié ? | La crème solaire | Son maillot | Son portefeuille
Jusqu'à quand doit-il éviter le soleil ? | Vendredi | Demain | Dimanche`),
    }),
  ],
  mission: { titre: "Mission : la consultation", lieu: "Centro de Salud de Los Naranjos", role: "t'accueille au centre de santé", lignes: [
    dit("Buenos días. ¿Qué le pasa?", "Bonjour. Qu'est-ce qui vous arrive ?"),
    choix(["Me duele la garganta.", "Vaya. ¿Desde cuándo?", "Mince. Depuis quand ?"], ["Tengo fiebre.", "Vaya. ¿Desde cuándo?", "Mince. Depuis quand ?"], ["!Soy malo.", "¿Malo? ¡No, usted es muy simpático!", "Soy malo = je suis méchant. Malade : estoy malo ou estoy enfermo."]),
    dit("¿Desde cuándo está así?", "Depuis quand êtes-vous comme ça ?"),
    libre("Dis depuis quand (Desde…)", "desde \\S+", "Desde ayer por la noche.", "Entiendo. ¿Y ha dormido bien?", "Je comprends. Et vous avez bien dormi ?"),
    dit("¿Ha dormido esta noche?", "Vous avez dormi cette nuit ?"),
    choix(["No, no he dormido nada.", "Pobre. Vamos a ver.", "Mon pauvre. Voyons ça."], ["Sí, pero he dormido mal.", "Ya veo. Vamos a ver.", "Je vois. Voyons ça."], ["!No, no soy dormido.", "¿Usted no es… dormido?", "Le passé se fait avec haber : no he dormido."]),
    dit("¿Tiene alergia a algo?", "Vous êtes allergique à quelque chose ?"),
    choix(["No, a nada.", "Perfecto.", "Parfait."], ["Sí, soy alérgico al polvo.", "Vale, lo apunto.", "D'accord, je le note."], ["!Sí, soy alegre.", "¡Qué bien! Pero, ¿y las alergias?", "Alegre = joyeux ! Allergique = alérgico."]),
    dit("Tome este jarabe tres veces al día.", "Prenez ce sirop trois fois par jour."),
    choix(["¿Antes o después de comer?", "Después de comer, siempre.", "Après manger, toujours."], ["¿Puedo ir a trabajar?", "Hoy no. Debería descansar.", "Pas aujourd'hui. Vous devriez vous reposer."], ["!¿Tres años al día?", "¡Años no, veces!", "Veces = fois. Años = années."]),
    dit("Y ahora, a casa. ¡Que se mejore!", "Et maintenant, à la maison. Bon rétablissement !"),
    libre("Remercie Mateo (Gracias por…)", "gracias", "Muchas gracias por todo.", "De nada. ¡Hasta pronto, pero no aquí!", "De rien. À bientôt, mais pas ici !"),
  ] },
});
})();
