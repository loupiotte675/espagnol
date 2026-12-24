// Fabrique les exercices à partir des leçons au format compact (contenu/a1-*.js, a2-*.js, b1-*.js…).
// Utilisé par l'appli (app.js) et par le contrôle automatique (outils/construire.mjs).
(function () {
  "use strict";
  // ───────────── Contenu : assemblage des quartiers et des leçons ─────────────
  // Les leçons au format compact (contenu/a1-*.js, a2-*.js) sont transformées ici en suite d'exercices.
  function lireMots(txt) {
    return txt.trim().split("\n").map((x) => { const [en, fr, ex, exfr] = x.split("|").map((s) => s.trim()); return { en, fr, ex, exfr }; });
  }
  const echapRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function trouDans(m) { // la phrase d'exemple avec le mot remplacé par ___
    if (!m.ex) return null;
    const re = new RegExp(`(^|[^\\p{L}])(${echapRe(m.en.replace(/[?¿!¡…]/g, "").trim())})(?=[^\\p{L}]|$)`, "iu");
    const t = m.ex.match(re); if (!t) return null;
    const i = t.index + t[1].length;
    return { phrase: m.ex.slice(0, i) + "___" + m.ex.slice(i + t[2].length), reponse: t[2] };
  }
  function construireLecon(l) {
    const mots = lireMots(l.mots), E = [];
    const notion = (n) => { if (!n) return; E.push({ type: "explication", texte: n.texte, exemple: n.exemple }); E.push(...(n.exos || [])); };
    const nb = Math.ceil(mots.length / 6), taille = Math.ceil(mots.length / nb);
    for (let k = 0; k < nb; k++) {
      const g = mots.slice(k * taille, (k + 1) * taille);
      E.push({ type: "decouverte", titre: nb > 1 ? `${l.titre} (${k + 1}/${nb})` : l.titre, mots: g });
      const frs = [...new Set(g.map((m) => m.fr))];
      const cible = g[k % g.length];
      E.push({ type: "ecoute", en: cible.en, consigne: "Écoute. Ça veut dire quoi ?", choix: [cible.fr, ...frs.filter((f) => f !== cible.fr).slice(0, 2)], bonne: 0 });
      const avecTrou = g.map(trouDans).map((t, i) => t && i !== k % g.length ? { t, m: g[i] } : null).filter(Boolean);
      if (k % 2 === 0 && avecTrou.length) { const { t, m } = avecTrou[avecTrou.length - 1]; E.push({ type: "trou", consigne: "Complète la phrase", phrase: t.phrase, fr: m.exfr, reponses: [t.reponse, m.en] }); }
      else { const m = g[g.length - 1]; E.push({ type: "ecrire", consigne: "Écris en espagnol", fr: m.fr, reponses: [m.en.replace(/[?¿!¡…]/g, "").trim()], indice: `Ça commence par « ${m.en.replace(/[¿¡]/g, "").slice(0, 2)}… »` }); }
      if (k === 0) notion(l.notions[0]);
      if (k === 1 || (k === 0 && nb === 1)) notion(l.notions[1]);
    }
    const p = [0, 3, 6, 9, 12].map((i) => mots[i % mots.length]).filter((m, i, t) => t.findIndex((x) => x.fr === m.fr || x.en === m.en) === i);
    const court = (m) => m.fr.replace(/\s*\([^)]*\)/g, "").split(",")[0].trim() || m.fr; // sans les précisions entre parenthèses
    const relier = p.filter((m, i) => p.findIndex((x) => court(x) === court(m)) === i);
    if (relier.length >= 4) E.push({ type: "paires", consigne: "Relie chaque mot à sa traduction", paires: relier.map((m) => [m.en, court(m)]) });
    const phrases = mots.filter((m) => m.ex && m.ex.split(" ").length >= 4 && m.ex.split(" ").length <= 7);
    if (phrases.length) {
      const o = phrases[phrases.length - 1], intrus = mots.find((m) => !m.en.includes(" ") && !o.ex.toLowerCase().includes(m.en.toLowerCase()));
      E.push({ type: "ordre", consigne: "Remets les mots dans l'ordre", fr: o.exfr, mots: o.ex.split(" "), intrus: intrus ? [intrus.en] : [] });
      const d = phrases.find((m) => m !== o && m.ex.split(" ").length <= 5) || phrases[0];
      if (d !== o) E.push({ type: "dictee", en: d.ex, consigne: "Écoute et écris la phrase" });
    }
    if (l.dialogue) { E.push({ type: "dialogue", ...l.dialogue }); l.dialogue.questions.forEach(([q, choix]) => E.push({ type: "qcm", consigne: q, choix, bonne: 0 })); }
    if (l.lecture) { E.push({ type: "lecture", ...l.lecture }); l.lecture.questions.forEach(([q, choix]) => E.push({ type: "qcm", consigne: q, choix, bonne: 0 })); }
    if (l.redaction) E.push({ type: "redaction", ...l.redaction });
    return { id: l.id, titre: l.titre, sousTitre: l.sousTitre, etapes: E };
  }
  // Deux phrases à dire par leçon : une courte au milieu, une plus longue avant le dialogue.
  // Toujours une phrase déjà vue, et jamais une phrase demandée plus tard (elle donnerait la réponse).
  function ajouterOral(etapes) {
    const cle = (s) => s.toLowerCase().replace(/[^\p{L} ]/gu, "").trim();
    const dicible = (s) => { const m = s.split(" "); return m.length >= 2 && m.length <= 7 && /^[\p{L} ,.!?¡¿-]+$/u.test(s) && m.slice(1).every((x) => /^[¡¿]?\p{Ll}/u.test(x)); }; // les noms propres sont mal reconnus
    const vues = [], demandees = new Map();
    etapes.forEach((e, i) => {
      const voir = (en, fr) => { if (en && fr && dicible(en)) vues.push({ en, fr, i, n: en.split(" ").length }); };
      if (e.type === "decouverte") e.mots.forEach((m) => voir(m.ex, m.exfr));
      if (e.type === "explication" && e.exemple) voir(e.exemple.en, e.exemple.fr);
      if (e.type === "ecoute") voir(e.en, e.choix[e.bonne]);
      if (e.type === "ordre") { voir(e.mots.join(" "), e.fr); demandees.set(cle(e.mots.join(" ")), i); }
      if (e.type === "dictee") demandees.set(cle(e.en), i);
      if (e.type === "ecrire") e.reponses.forEach((r) => demandees.set(cle(r), i));
      if (e.type === "trou") e.reponses.forEach((r) => demandees.set(cle(e.phrase.replace("___", r)), i));
    });
    const lecture = etapes.findIndex((e) => e.type === "dialogue" || e.type === "lecture"), fin = lecture < 0 ? etapes.length : lecture;
    let milieu = Math.round(fin * 0.45);
    while (milieu < fin && ["explication", "decouverte"].includes(etapes[milieu - 1].type)) milieu++;
    const choisir = (place, ideal, sauf) => vues
      .filter((c) => c.i < place && !(demandees.get(cle(c.en)) >= place) && cle(c.en) !== sauf)
      .sort((a, b) => Math.abs(a.n - ideal) - Math.abs(b.n - ideal) || b.i - a.i)[0];
    const a = choisir(milieu, 3), b = choisir(fin, 5, a && cle(a.en));
    const suite = [...etapes], exo = (c) => ({ type: "parler", en: c.en, fr: c.fr });
    if (b) suite.splice(fin, 0, exo(b));
    if (a) suite.splice(milieu, 0, exo(a));
    return suite;
  }
  // Toutes les leçons d'un quartier, prêtes à jouer.
  const preparer = (q) => [...q.lecons, ...((window.LECONS_PLUS || {})[q.id] || [])].map((l) => (l.etapes ? l : construireLecon(l))).map((l) => ({ ...l, etapes: ajouterOral(l.etapes) }));
  // Un pack de mots (contenu/packs-*.js) : quatre groupes de 5 mots, et trois exercices par groupe.
  function pack(p) {
    const suite = [], { etapes } = construireLecon({ titre: p.titre, mots: p.mots, notions: [] });
    let groupe = [];
    const deja = new Set(), encore = () => { // un mot du groupe pas encore demandé
      const m = groupe.find((x) => !deja.has(x.en) && trouDans(x)); groupe = []; if (!m) return;
      const t = trouDans(m); suite.push({ type: "trou", consigne: "Complète la phrase", phrase: t.phrase, fr: m.exfr, reponses: [t.reponse, m.en] });
    };
    etapes.forEach((e) => {
      if (e.type === "decouverte") { encore(); groupe = e.mots; } else if (e.type === "paires") encore();
      if (e.type === "ecoute") deja.add(e.en); if (e.reponses) e.reponses.forEach((r) => deja.add(r));
      suite.push(e);
    });
    return suite;
  }
  window.LECONS = { preparer, pack, trouDans, lireMots };
})();
