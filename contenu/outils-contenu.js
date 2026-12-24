// Raccourcis pour écrire les villes plus court (chargé avant leurs quartiers). Ils fabriquent le format décrit dans a1-base.js et a2-base.js.
//   lecon(id, titre, sous-titre, { mots, n: [notions], d: dialogue, l: lecture, r: petit texte })
//   Une question par ligne : « question | bonne réponse | mauvaise | mauvaise ». Une réplique par ligne : « A | espagnol | français ».
window.EC = (() => {
  const couper = (txt) => txt.trim().split("\n").map((l) => l.split("|").map((s) => s.trim()));
  const questions = (txt) => couper(txt).map(([q, ...c]) => [q, c]);
  const voix = (s) => Object.fromEntries(s.split(",").map((x) => x.trim().split("=")));
  return {
    lecon: (id, titre, sousTitre, { mots, n, d, l, r }) => ({ id, titre, sousTitre, mots, notions: n, dialogue: d, lecture: l, redaction: r }),
    note: (texte, en, fr, ...exos) => ({ texte, exemple: { en, fr }, exos }),
    t: (phrase, fr, ...reponses) => ({ type: "trou", consigne: "Complète la phrase", phrase, fr, reponses }),
    q: (consigne, choix, aide) => ({ type: "qcm", consigne, choix: choix.split("|").map((s) => s.trim()), bonne: 0, ...(aide ? { aide } : {}) }), // la bonne réponse en premier
    o: (fr, phrase, ...intrus) => ({ type: "ordre", consigne: "Remets les mots dans l'ordre", fr, mots: phrase.split(" "), intrus }),
    e: (fr, reponses, indice) => ({ type: "ecrire", consigne: "Écris en espagnol", fr, reponses: reponses.split("|").map((s) => s.trim()), indice }),
    dial: (titre, allure, qui, lignes, qs) => ({ titre, allure, voix: voix(qui), lignes: couper(lignes), questions: questions(qs) }),
    lect: (titre, en, fr, qs) => ({ titre, en, fr, questions: questions(qs) }),
    redac: (titre, mots, consigne, points, modele, modeleFr) => ({ titre, mots, consigne, points, modele, modeleFr }),
    // Missions (comme en A2). choix : [réplique, réaction, traduction] si elle convient ; ["!réplique", réaction, explication] sinon.
    dit: (en, fr) => ({ qui: "guide", en, fr }),
    choix: (...c) => ({ qui: "moi", choix: c.map(([en, reaction, x]) => (en[0] === "!" ? { en: en.slice(1), ok: false, reaction, explication: x } : { en, ok: true, reaction, fr: x })) }),
    libre: (consigne, modele, exemple, reaction, fr) => ({ qui: "moi", libre: { consigne, modele, exemple, reaction, fr } }),
    par: (guide, ligne) => ({ ...ligne, par: guide }),
  };
})();
