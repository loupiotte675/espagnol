// L'entrée des quartiers et des missions : le guide, avec sa phrase. quartier → [espagnol, français].
window.ENTREES = {
  cafe: { entree: ["¡Hola! Bienvenido a mi café. ¡Pasa!", "Salut ! Bienvenue dans mon café. Entre !"], mission: ["¿Listo? ¡Vamos a pedir un café!", "Prêt ? On va commander un café !"] },
  gare: { entree: ["¡Buenos días! El tren es puntual. ¡Tú también!", "Bonjour ! Le train est à l'heure. Toi aussi !"], mission: ["¿Un billete para Madrid? ¡Vamos!", "Un billet pour Madrid ? C'est parti !"] },
  boutique: { entree: ["¡Buenas! ¡Pasa, me encanta tu estilo!", "Coucou ! Entre, j'adore ton style !"], mission: ["¡Vamos a buscar la camiseta perfecta!", "On va chercher le T-shirt parfait !"] },
  supermarche: { entree: ["Sí, ¡también trabajo aquí! ¿Tienes hambre?", "Oui, je travaille ici aussi ! Tu as faim ?"], mission: ["Toma una cesta. ¡Vamos a comprar!", "Prends un panier. On fait les courses !"] },
  rue: { entree: ["¡Vamos a pasear! Conozco todas las calles.", "Allons nous promener ! Je connais toutes les rues."], mission: ["¿Estás perdido? Tranquilo, ¡pregunta!", "Tu es perdu ? Pas de panique, demande !"] },
  hotel: { entree: ["¡Soy yo otra vez! Aquí no hay trenes, solo camas.", "C'est encore moi ! Ici, pas de trains, seulement des lits."], mission: ["Tu habitación está lista. ¿Y tú?", "Ta chambre est prête. Et toi ?"] },
  restaurant: { entree: ["¡Yo otra vez! Café por la mañana, cena por la noche.", "Encore moi ! Café le matin, dîner le soir."], mission: ["Tu mesa está lista. ¿Tienes hambre?", "Ta table est prête. Tu as faim ?"] },
  meteo: { entree: ["¡Qué sol! Ven, vamos al parque.", "Quel soleil ! Viens, on va au parc."], mission: ["¿Hablamos un poco? ¡Hace muy buen día!", "On papote un peu ? Il fait très beau !"] },
  // A2, Los Naranjos
  appart: { entree: ["¡Cuidado con las cajas! Todavía estoy ordenando.", "Attention aux cartons ! Je suis encore en train de ranger."], mission: ["¿Listo para ver tu nueva habitación?", "Prêt à voir ta nouvelle chambre ?"] },
  medecin: { entree: ["Pase, pase. ¿Tiene cita?", "Entrez, entrez. Vous avez rendez-vous ?"], mission: ["Hoy el paciente eres tú.", "Aujourd'hui, le patient, c'est toi."] },
  banque: { entree: ["Aquí los números son mis amigos.", "Ici, les nombres sont mes amis."], mission: ["Ventanilla uno. ¡Es tu turno!", "Guichet un. C'est ton tour !"] },
  poste: { entree: ["¿Me ayudas con este paquete? ¡Pesa mucho!", "Tu m'aides avec ce colis ? Il pèse lourd !"], mission: ["¡Vamos a la cola! Será larga.", "On fait la queue ! Elle sera longue."] },
  sport: { entree: ["¡Venga, arriba! Empezamos despacio.", "Allez, debout ! On commence doucement."], mission: ["Vamos a preparar tu programa.", "On va préparer ton programme."] },
  aeroport: { entree: ["¿Pasaporte? ¿Billete? ¡Vámonos!", "Passeport ? Billet ? En route !"], mission: ["¡Corre, que cierran la puerta!", "Cours, ils ferment la porte !"] },
  fete: { entree: ["¡Sube la música! ¡Llegan los amigos!", "Monte la musique ! Les amis arrivent !"], mission: ["¡Esta noche hablas tú!", "Ce soir, c'est toi qui parles !"] },
  // B1, Puerto Azul
  bureau: { entree: ["Deja la chaqueta ahí. ¡Hay mucho que hacer!", "Pose ta veste là. Il y a beaucoup à faire !"], mission: ["Hoy te quedas al mando del informe.", "Aujourd'hui, c'est toi qui gères le rapport."] },
  appels: { entree: ["Un momento, por favor… ¡Ya estoy contigo!", "Un instant, s'il vous plaît… Je suis à toi !"], mission: ["Está sonando. ¡Contesta tú!", "Ça sonne. Réponds, toi !"] },
  garage: { entree: ["Espero que tu coche esté mejor que el mío.", "J'espère que ta voiture va mieux que la mienne."], mission: ["Ponte los guantes. Esto huele a quemado.", "Mets les gants. Ça sent le brûlé."] },
  plage: { entree: ["Ponte crema, que luego te quejas.", "Mets de la crème, après tu te plains."], mission: ["Quiero que me lo cuentes todo.", "Je veux que tu me racontes tout."] },
  location: { entree: ["Tengo el coche perfecto para ti. Más o menos.", "J'ai la voiture parfaite pour toi. Plus ou moins."], mission: ["Aquí tienes las llaves. ¡Suerte!", "Voici les clés. Bonne chance !"] },
  infos: { entree: ["Silencio… ¡Estamos en directo!", "Silence… Nous sommes en direct !"], mission: ["Hoy presentas tú las noticias.", "Aujourd'hui, c'est toi qui présentes le journal."] },
  // B2, Brillantes
  cinema: { entree: ["Tengo palomitas para tres. O para mí sola.", "J'ai du pop-corn pour trois. Ou pour moi toute seule."], mission: ["Sales de la sala… ¿y qué opinas?", "Tu sors de la salle… et qu'en penses-tu ?"] },
  series: { entree: ["Pasa, pero no me cuentes el final.", "Entre, mais ne me raconte pas la fin."], mission: ["Necesito un guionista con imaginación.", "J'ai besoin d'un scénariste qui a de l'imagination."] },
  debat: { entree: ["Aquí se cambia de opinión, no de amigos.", "Ici, on change d'avis, pas d'amis."], mission: ["Tienes el micrófono. ¡Convéncenos!", "Tu as le micro. Convaincs-nous !"] },
  actus: { entree: ["Lee despacio: el diablo está en los detalles.", "Lis lentement : le diable est dans les détails."], mission: ["Cerramos en una hora. ¡A trabajar!", "On boucle dans une heure. Au travail !"] },
  entretien: { entree: ["Espalda recta y sonrisa. ¡Adelante!", "Dos droit et sourire. Entrez !"], mission: ["Su entrevista empieza ahora mismo.", "Votre entretien commence tout de suite."] },
  labo: { entree: ["Ponte el casco. Es por la leche.", "Mets le casque. C'est à cause du lait."], mission: ["Enséñanos tu invento, por favor.", "Montre-nous ton invention, s'il te plaît."] },
};
