// Appli d'espagnol : une ville à explorer, quartier par quartier.
// JS sans framework, comme les autres applis. Tout est stocké dans le téléphone (localStorage).
(function () {
  "use strict";
  const app = document.getElementById("app");
  const tabbar = document.getElementById("tabbar");
  const G = window.GUIDES, VOIX = window.VOIX || {}, VILLES = window.VILLES;
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ───────────── Contenu : chargé ville par ville ─────────────
  // Au démarrage, seulement le sommaire (noms des quartiers et des leçons, contenu/sommaire.js, fabriqué par outils/construire.mjs).
  // Les leçons d'une ville arrivent quand on en a besoin ; hors ligne, elles sortent du cache du téléphone.
  const { trouDans } = window.LECONS;
  const Q = window.SOMMAIRE.map((q) => ({ ...q, lecons: q.lecons.map((l) => ({ ...l })) }));
  const villeDe = (q) => VILLES.find((v) => v.id === q.ville);
  window.__contenu = Q; // pour les tests automatiques
  const scripts = {};
  const chargerScript = (src) => (scripts[src] ||= new Promise((oui, non) => {
    const s = document.createElement("script"); s.src = src; s.async = false;
    s.onload = oui; s.onerror = () => { delete scripts[src]; s.remove(); non(new Error(src)); };
    document.head.appendChild(s);
  }));
  const villesPretes = {};
  const villePrete = (id) => villesPretes[id] === true;
  function chargerVille(id) {
    if (villesPretes[id]) return Promise.resolve(villesPretes[id]);
    return (villesPretes[id] = Promise.all(VILLES.find((v) => v.id === id).fichiers.map(chargerScript)).then(() => {
      (window[`QUARTIERS_${id}`] || []).forEach((brut) => {
        const q = Q.find((x) => x.id === brut.id); if (q) Object.assign(q, brut, { ville: id, lecons: window.LECONS.preparer(brut) });
      });
      suivreCartes(id); villesPretes[id] = true;
    }).catch((e) => { delete villesPretes[id]; throw e; }));
  }
  window.__chargerVille = chargerVille;
  const motsDe = (q) => q.lecons.flatMap((l) => (l.etapes || []).filter((e) => e.type === "decouverte").flatMap((e) => e.mots));

  // ───────────── Données ─────────────
  const P = window.PROGRESSION, CLE = P.CLE, enCours = P.enCours;
  const DEFAUT = { lecons: {}, missions: {}, cartes: {}, jours: [], semaines: {}, tests: {}, textes: {}, reglages: { vitesse: 0.9, sons: true, voix: "", muet: false }, vu: {} };
  const lireBrut = () => { try { return localStorage.getItem(CLE); } catch (e) { return null; } };
  const comprendre = (t) => { try { const x = JSON.parse(t); return x && typeof x === "object" ? x : null; } catch (e) { return null; } };
  let brut = lireBrut(); // ce que le téléphone contenait à notre dernier passage
  if (brut && !comprendre(brut)) try { localStorage.setItem(CLE + "-abime", brut); } catch (e) { /* illisible et pas de place : tant pis */ }
  let D = Object.assign(structuredClone(DEFAUT), comprendre(brut));
  D.reglages = Object.assign({}, DEFAUT.reglages, D.reglages);
  // Un prénom ou une phrase a changé dans les leçons : les cartes déjà rangées dans le carnet suivent, sans perdre leur progression.
  function suivreCartes(ville) {
    const phrases = new Map(Q.filter((q) => q.ville === ville).flatMap(motsDe).filter((m) => m.ex).map((m) => [m.en, m]));
    Object.values(D.cartes).forEach((c) => { const m = phrases.get(c.en); if (m && c.ex) { c.ex = m.ex; c.exfr = m.exfr; } });
  }
  // Une autre fenêtre de l'appli a avancé entre-temps : on réunit les deux, au lieu d'écraser la sienne.
  // Réglages : le dernier changement gagne, d'où qu'il vienne.
  let dernier = null, reglagesVus = JSON.stringify(D.reglages); // la dernière progression connue des deux côtés
  function rattraper() {
    const la = lireBrut(); if (la === brut) return false;
    brut = la; const x = comprendre(la); if (!x) { dernier = null; return false; }
    if (x.reglages && JSON.stringify(D.reglages) === reglagesVus) Object.assign(D.reglages, x.reglages);
    P.reunir(D, x); reglagesVus = JSON.stringify(D.reglages); return true;
  }
  let copieAFaire = null, stockageOk = true;
  function copier() {
    clearTimeout(copieAFaire); copieAFaire = null;
    P.ecrireCopie(JSON.stringify(D)).catch(() => { if (!stockageOk) alerteStockage(); });
  }
  let alerteDite = false;
  function alerteStockage() {
    if (alerteDite) return; alerteDite = true;
    toast("Attention : ce navigateur ne garde pas ta progression. Ouvre l'appli dans Chrome, hors navigation privée.", 9000);
  }
  function sauver() {
    const ailleurs = rattraper(), t = JSON.stringify(D);
    if (!ailleurs && t === dernier) return; // rien de neuf : ne pas réveiller les autres fenêtres pour rien
    reglagesVus = JSON.stringify(D.reglages);
    try { localStorage.setItem(CLE, t); brut = dernier = t; stockageOk = true; } catch (e) { stockageOk = false; } // plein ou bloqué : la copie de secours prend le relais
    if (!copieAFaire) copieAFaire = setTimeout(copier, stockageOk ? 800 : 0);
  }

  // ───────────── Dates (vraie date du téléphone) ─────────────
  const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const ajout = (jours, d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() + jours); return iso(x); };
  const ecart = (a, b) => Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5);
  function semaine(d = new Date()) {
    const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const j = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - j);
    const debut = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
    return { an: x.getUTCFullYear(), num: Math.ceil(((x - debut) / 864e5 + 1) / 7) };
  }
  const cleSemaine = () => { const s = semaine(); return `${s.an}-S${s.num}`; };
  const statsSemaine = () => (D.semaines[cleSemaine()] ||= { ecoutes: 0, cartes: 0, jours: 0, ecrits: 0, lecons: 0 });
  function moment() {
    const h = new Date().getHours();
    if (h >= 5 && h < 9) return { cle: "aube", salut: "Buenos días" };
    if (h >= 9 && h < 14) return { cle: "jour", salut: "Buenos días" };
    if (h >= 14 && h < 18) return { cle: "jour", salut: "Buenas tardes" };
    if (h >= 18 && h < 21) return { cle: "soir", salut: "Buenas tardes" }; // en Espagne, « tardes » dure jusqu'à la nuit
    return { cle: "nuit", salut: "Buenas noches" };
  }

  // Jour pratiqué : on note la date, sans jamais culpabiliser.
  function pratique() {
    const j = iso();
    if (!D.jours.includes(j)) { D.jours.push(j); statsSemaine().jours++; }
    sauver(); noterPourRappel(); P.proteger();
  }
  // La chaîne pardonne : jusqu'à 2 jours de repos d'affilée ne la cassent pas.
  function chaine() {
    const jours = [...new Set(D.jours)].sort();
    if (!jours.length) return 0;
    const auj = iso();
    if (ecart(jours[jours.length - 1], auj) > 3) return 0;
    let n = 1;
    for (let i = jours.length - 1; i > 0; i--) { if (ecart(jours[i - 1], jours[i]) <= 3) n++; else break; }
    return n;
  }
  const faitAujourdhui = () => D.jours.includes(iso());

  // ───────────── Outils ─────────────
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const melange = (t) => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hasard = (t) => t[Math.floor(Math.random() * t.length)];
  const ICONE = {
    muet: `<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>`,
    micro: `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/></svg>`,
    son: `<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
    tortue: `<svg viewBox="0 0 24 24"><path d="M4 15c0-4 3.5-7 8-7s8 3 8 7z"/><path d="M20 13h1.5a1.5 1.5 0 0 0 0-3H19M6 15l-1 3M18 15l1 3M9 8l1.5 7M15 8l-1.5 7M4.5 12h15"/></svg>`,
    fermer: `<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    retour: `<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>`,
    cadenas: `<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
    ok: `<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>`,
    jouer: `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,
    flamme: `<svg viewBox="0 0 24 24"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.5 2 1.5 3 3 3-1-3-1-6 0-8.5z"/></svg>`,
    canape: `<svg viewBox="0 0 24 24"><path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2"/></svg>`,
    etoile: `<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>`,
    ampoule: `<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>`,
  };

  // ───────────── Mode silencieux ─────────────
  // Quand on ne peut ni écouter ni parler : aucun son, et chaque exercice d'écoute devient un exercice de lecture.
  const muet = () => !!D.reglages.muet;
  let rejouer = null; // réaffiche l'exercice en cours dans l'autre mode, s'il n'est pas encore répondu
  const boutonSon = () => `<button class="bouton-rond bouton-muet" data-muet aria-pressed="${muet()}" aria-label="Mode silencieux">${muet() ? ICONE.muet : ICONE.son}</button>`;
  const consigneLue = (c) => c.replace(/^Écoute et écris.*/, "Lis, retiens, puis écris de mémoire").replace(/^Écoute/, "Lis").replace(" entends-tu", " est-ce");
  function basculerMuet() {
    D.reglages.muet = !muet(); sauver();
    if (muet()) taire();
    couperMicro(); if (!muet()) oralEcrit = false;
    document.body.classList.toggle("muet", muet());
    $$(".bouton-muet").forEach((b) => { b.outerHTML = boutonSon(); });
    toast(muet() ? "Mode silencieux : aucun son, tout se lit." : "Le son est revenu.");
    if (rejouer) rejouer();
  }
  document.body.classList.toggle("muet", muet());

  // ───────────── Voix espagnole : les enregistrements (voix.js), et la synthèse du téléphone en secours ─────────────
  const SONS = window.SONS, { espagnol, phrasesLecture } = window.TEXTES_VOIX;
  const synth = window.speechSynthesis;
  let voixListe = [];
  const chargerVoix = () => { if (synth) voixListe = synth.getVoices().filter((v) => /^es[-_]/i.test(v.lang)); };
  if (synth) { chargerVoix(); synth.onvoiceschanged = chargerVoix; }
  function choisirVoix(lang) {
    if (D.reglages.voix) { const v = voixListe.find((x) => x.name === D.reglages.voix); if (v) return v; }
    const l = lang.toLowerCase().replace("_", "-");
    return voixListe.find((v) => v.lang.toLowerCase().replace("_", "-") === l && /google/i.test(v.name))
      || voixListe.find((v) => v.lang.toLowerCase().replace("_", "-") === l)
      || voixListe.find((v) => /google/i.test(v.name)) || voixListe[0];
  }
  const sansVoix = () => { if (synth || !SONS.vide) return false; toast("Pas de voix sur ce téléphone. Installe « Synthèse vocale Google » dans le Play Store."); return true; };
  let parole = 0; // change à chaque nouvelle phrase : ce qui était prévu après l'ancienne est oublié
  let remplacee = null; // prévient une lecture en cours (roman, série) qu'une autre phrase a pris sa place
  function taire() { parole++; const r = remplacee; remplacee = null; SONS.taire(); if (synth) synth.cancel(); parle(null); if (r) r(); }
  // Dit une phrase : l'enregistrement s'il existe, sinon la voix du téléphone. telephone : ne pas chercher d'enregistrement.
  // fin : la phrase est dite. coupe : elle a été arrêtée de l'extérieur (un appel, une autre appli).
  // remplace : une autre phrase, ou un silence, a pris sa place.
  function prononcer(texte, guide, { lent, vitesse, telephone, debut, fin, coupe, remplace = null } = {}) {
    taire(); remplacee = remplace; const t = parole, encore = (f) => () => { if (t === parole) f(); };
    const commence = encore(() => { parle(guide); if (debut) debut(); }), finit = encore(() => { parle(null); if (fin) fin(); }), arrete = encore(() => { parle(null); if (coupe) coupe(); });
    const secours = encore(() => {
      if (!synth) { sansVoix(); return arrete(); }
      const u = enonce(texte, guide, lent, vitesse); u.onstart = commence; u.onend = finit; u.onerror = arrete; synth.speak(u);
    });
    if (telephone) secours(); else SONS.jouer(texte, guide, { rythme: (lent ? 0.6 : vitesse || D.reglages.vitesse) / 0.9, debut: commence, fin: finit, coupe: arrete, secours }); // 0.9 : la vitesse « Normale »
    return t;
  }
  function dire(texte, guide, lent) {
    if (muet() || sansVoix()) return;
    prononcer(texte, guide, { lent });
    statsSemaine().ecoutes++; sauver();
  }
  // La guide qui parle s'anime (son cadre pulse) tant que sa voix joue.
  const parle = (guide) => $$(".portrait").forEach((p) => p.classList.toggle("parle", p.dataset.guide === guide));
  function enonce(texte, guide, lent, vitesse) {
    const g = G[guide] || VOIX[guide] || G.hugo;
    const u = new SpeechSynthesisUtterance(texte.replace(/…/g, "..."));
    u.lang = g.voix.lang;
    // Les figurants gardent leur accent : la voix choisie dans les réglages ne s'applique qu'aux guides.
    const v = VOIX[guide] ? (voixListe.find((x) => x.lang.toLowerCase().replace("_", "-") === g.voix.lang.toLowerCase()) || choisirVoix(g.voix.lang)) : choisirVoix(g.voix.lang);
    if (v) u.voice = v;
    u.rate = lent ? 0.6 : vitesse || D.reglages.vitesse; u.pitch = g.voix.pitch;
    return u;
  }
  // Un dialogue entier, réplique après réplique, chacune avec sa voix.
  const PAUSE = 260; // la respiration entre deux répliques
  // Une conversation ou un chapitre pas encore enregistré en entier : tout à la voix du téléphone, pour qu'un personnage ne change pas de voix en route.
  const auTelephone = (lignes) => lignes.some((l) => !SONS.connait(l.texte));
  async function direSuite(lignes, { lent, vitesse, auDebut, aLaFin } = {}) {
    if (muet() || sansVoix()) return;
    taire(); let t = parole; await SONS.pret; if (t !== parole) return;
    const telephone = auTelephone(lignes);
    const suivante = (i) => {
      const { texte, voix } = lignes[i];
      t = prononcer(texte, voix, { lent, vitesse, telephone, debut: () => { if (auDebut) auDebut(i); }, coupe: () => { if (aLaFin) aLaFin(); }, fin: () => {
        if (i === lignes.length - 1) { if (aLaFin) aLaFin(); } else setTimeout(() => { if (t === parole) suivante(i + 1); }, telephone ? 0 : PAUSE);
      } });
    };
    suivante(0);
    statsSemaine().ecoutes += lignes.length; sauver();
  }

  // ───────────── Micro : reconnaissance vocale du navigateur ─────────────
  // Dans Chrome, la voix est transcrite par le service de Google : il faut en général internet.
  const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
  let micro = null; // écoute en cours
  let oralEcrit = false; // « Je ne peux pas parler » : l'oral passe à l'écrit jusqu'à la fin de la leçon
  function couperMicro() {
    if (!micro) return;
    const r = micro; micro = null; clearTimeout(r.garde);
    r.onstart = r.onresult = r.onerror = r.onend = null;
    try { r.abort(); } catch (e) { /* déjà arrêté */ }
  }
  // fin({ textes, erreur }) est appelée une seule fois ; textes = ce que le téléphone a cru entendre, du plus au moins probable.
  function ecouterMoi({ lang, debut, enDirect, fin }) {
    couperMicro(); taire();
    const r = new Reco(); let textes = [], erreur = "";
    r.lang = lang; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    const finir = () => { if (micro !== r) return; couperMicro(); fin({ textes, erreur }); };
    r.onstart = debut;
    // Android répète parfois les résultats : seul le dernier compte, et on ne juge qu'à la fin.
    r.onresult = (ev) => {
      const t = [...ev.results[ev.results.length - 1]].map((a) => a.transcript.trim()).filter(Boolean);
      if (t.length) { textes = t; enDirect(t[0]); }
    };
    r.onerror = (ev) => { erreur = ev.error; };
    r.onend = finir;
    r.garde = setTimeout(finir, 15000); // au cas où le téléphone ne répond jamais
    micro = r;
    try { r.start(); } catch (e) { erreur = "start"; finir(); }
  }

  // ───────────── Petits sons et vibrations ─────────────
  let audioCtx;
  function bip(type) {
    if (navigator.vibrate) navigator.vibrate(type === "ok" ? 12 : type === "ko" ? [25, 40, 25] : 8);
    if (!D.reglages.sons || muet()) return;
    try {
      audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      const notes = type === "ok" ? [660, 880] : type === "fini" ? [523, 659, 784, 1047] : type === "ko" ? [300, 240] : [520];
      notes.forEach((f, i) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain(), t = audioCtx.currentTime + i * 0.09;
        o.type = type === "ko" ? "triangle" : "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + 0.25);
      });
    } catch (e) { /* pas de son, tant pis */ }
  }

  function toast(msg, duree = 2600) {
    $$(".toast").forEach((x) => x.remove());
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.classList.add("sort"), duree); setTimeout(() => t.remove(), duree + 400);
  }
  function confettis() {
    if (reduit) return;
    const box = document.createElement("div"); box.className = "confettis";
    const couleurs = ["#ff7a59", "#ffd166", "#2d9cdb", "#9b51e0", "#1fc59a", "#ff5a8a"];
    for (let i = 0; i < 60; i++) {
      const s = document.createElement("i");
      s.style.cssText = `left:${Math.random() * 100}%;background:${hasard(couleurs)};animation-delay:${Math.random() * 0.4}s;animation-duration:${1.6 + Math.random() * 1.2}s;transform:rotate(${Math.random() * 360}deg)`;
      box.appendChild(s);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3500);
  }

  // ───────────── Guides : portrait vivant + bulle qui s'écrit ─────────────
  function portrait(cle, taille = "m") {
    const g = G[cle] || G.hugo;
    return `<div class="portrait taille-${taille}" style="--c:${g.couleur}" data-guide="${cle}">
      <div class="portrait-in">${window.avatarSVG(g.avatar)}</div>
    </div>`;
  }
  // Les guides d'un quartier : une seule en général, les quatre à la fête.
  const guidesDe = (q) => q.guides || [q.guide];
  const nomsDe = (q) => { const n = guidesDe(q).map((k) => G[k].nom); return n.length > 1 ? `${n.slice(0, -1).join(", ")} et ${n[n.length - 1]}` : n[0]; };
  const ronds = (cles, taille) => cles.map((k) => portrait(k, taille)).join("");
  const insecable = (s) => s.replace(/« /g, "«\u00a0").replace(/ (»|[!?:;](?![^<]*>))/g, "\u00a0$1"); // jamais un « ? » tout seul à la ligne
  function guideBulle(cle, html, { en, taille = "m", classe = "" } = {}) {
    return `<div class="guide ${classe}" data-guide="${cle}">
      ${portrait(cle, taille)}
      <div class="bulle" style="--c:${G[cle].couleur}">
        <div class="bulle-nom">${G[cle].nom}</div>
        ${en ? `<button class="bulle-en" data-dire="${esc(en)}" data-guide="${cle}">${ICONE.son}<span>${esc(en)}</span></button>` : ""}
        <div class="tape" data-texte="${esc(insecable(html))}"></div>
      </div>
    </div>`;
  }
  // Fait « taper » le texte des bulles (on peut toucher pour tout afficher d'un coup).
  function animerBulles(racine = app) {
    $$(".tape[data-texte]", racine).forEach((el) => {
      const html = el.dataset.texte; el.removeAttribute("data-texte");
      if (reduit) { el.innerHTML = html; return; }
      const morceaux = html.match(/<[^>]+>|&[a-z#0-9]+;|[\s\S]/g) || [];
      let i = 0; el.innerHTML = ""; el.classList.add("en-cours");
      const finir = () => { clearInterval(t); el.innerHTML = html; el.classList.remove("en-cours"); };
      const t = setInterval(() => { i += 2; el.innerHTML = morceaux.slice(0, i).join(""); if (i >= morceaux.length) finir(); }, 24);
      el.closest(".bulle")?.addEventListener("click", finir, { once: true });
    });
  }
  // ───────────── Le guide en grand : entrée d'un quartier, début et fin d'une mission ─────────────
  const ENTREES = window.ENTREES || {};
  const enGrand = (q) => { const cles = guidesDe(q); return `<div class="debouts n${cles.length} en-rond">${ronds(cles, "geant")}</div>`; };
  function sceneGuide(q, [en, fr], bouton, suite) {
    plein(true);
    app.innerHTML = `
      <div class="scene" style="--c:${q.couleur}">
        ${decorLieu(q.dessin, true)}
        <div class="scene-haut"><button class="bouton-rond petit" data-passer aria-label="Passer">${ICONE.fermer}</button>${boutonSon()}</div>
        <button class="scene-bulle" data-dire="${esc(en)}" data-guide="${q.guide}"><small>${esc(nomsDe(q))}</small><b>${esc(en)}</b><span>${esc(insecable(fr))}</span></button>
        ${enGrand(q)}
        <button class="gros-bouton" data-passer>${bouton}</button>
      </div>`;
    const sc = $(".scene");
    sc.addEventListener("click", (e) => { // un appui n'importe où suffit pour passer, sauf sur la bulle (réécouter) et le haut-parleur
      if (e.target.closest(".scene-bulle, [data-muet]")) return;
      e.stopPropagation(); bip("tap"); taire(); rejouer = null; suite(); window.scrollTo(0, 0);
    });
    rejouer = () => dire(en, q.guide);
    setTimeout(() => { if (sc.isConnected) dire(en, q.guide); }, 450);
  }
  // Une seule fois par quartier et par jour.
  const noterEntree = (q) => { D.vu["entree-" + q.id] = iso(); sauver(); };
  function entrer(q, suite) {
    if (!ENTREES[q.id] || D.vu["entree-" + q.id] === iso()) return false;
    noterEntree(q); sceneGuide(q, ENTREES[q.id].entree, "Entrer", suite); return true;
  }

  function reagir(ok, cible) {
    (cible ? [cible] : $$(".portrait")).forEach((p) => {
      p.classList.remove("saute", "secoue"); void p.offsetWidth;
      p.classList.add(ok ? "saute" : "secoue");
      if (ok && !reduit) {
        for (let i = 0; i < 6; i++) {
          const e = document.createElement("span"); e.className = "etincelle";
          e.style.setProperty("--a", `${i * 60 + Math.random() * 30}deg`); p.appendChild(e);
          setTimeout(() => e.remove(), 800);
        }
      }
    });
  }

  // ───────────── Progression ─────────────
  const lecon = (id) => { for (const q of Q) for (const l of q.lecons) if (l.id === id) return { q, l }; return null; };
  const quartier = (id) => Q.find((q) => q.id === id);
  const nbFaites = (q) => q.lecons.filter((l) => D.lecons[l.id]).length;
  // Tout est ouvert : quartiers, leçons, missions et test se font dans l'ordre qu'on veut.
  const quartierFini = (q) => !!D.missions[q.id];
  // Ce que l'accueil propose : la suite du dernier quartier visité, puis les quartiers d'après, puis ceux qu'on a sautés.
  function prochaineEtape() {
    const ici = Math.max(0, Q.findIndex((q) => q.id === D.dernier));
    for (const q of [...Q.slice(ici), ...Q.slice(0, ici)]) {
      const reste = q.lecons.filter((x) => !D.lecons[x.id]);
      if (reste.length) return { type: "lecon", q, l: reste.find((x) => enTrain(`lecon/${x.id}`)) || reste[0] };
      if (!D.missions[q.id]) return { type: "mission", q };
    }
    return null;
  }

  // Révision espacée (façon Anki) : chaque mot monte de boîte quand on le sait.
  const INTERVALLES = [0, 1, 2, 4, 8, 16, 32, 64];
  const cartesDues = () => Object.values(D.cartes).filter((c) => c.prochaine <= iso());
  function ajouterMots(q, l) {
    let n = 0;
    l.etapes.filter((e) => e.type === "decouverte").forEach((e) => e.mots.forEach((m) => {
      if (!D.cartes[m.en]) { D.cartes[m.en] = { en: m.en, fr: m.fr, ex: m.ex || "", exfr: m.exfr || "", q: q.id, boite: 0, prochaine: iso(), vues: 0, ok: 0 }; n++; }
    }));
    return n;
  }
  function noterCarte(c, ok) {
    c.vues++;
    if (ok) { c.ok++; c.boite = Math.min(c.boite + 1, INTERVALLES.length - 1); c.prochaine = ajout(INTERVALLES[c.boite]); }
    else { c.boite = Math.max(0, c.boite - 2); c.prochaine = iso(); }
    statsSemaine().cartes++;
  }

  // ───────────── Vérification des réponses tapées ─────────────
  // norm : sans accents ni ponctuation, pour juger large. exact : garde les accents et le ñ, pour les faire remarquer.
  const nettoyer = (s) => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"«»()¡¿…]/g, " ").replace(/\s+/g, " ").trim();
  const exact = (s) => nettoyer(s).normalize("NFC");
  const norm = (s) => nettoyer(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  // En espagnol, la fin du mot change le sens (hablo, habla, guapo, guapa…) : là, une lettre fausse est une vraie erreur.
  // Une lettre de travers au milieu d'un mot long, elle, n'est qu'une faute de frappe.
  const frappe = (juste, tape) => juste === tape || (juste.length > 4 && juste.at(-1) === tape.at(-1) && distance(juste, tape) === 1);
  // Renvoie "ok", "accent" (juste, mais un accent ou un ñ manque), "presque" (petite faute de frappe) ou "non".
  function comparer(saisie, reponses) {
    const s = norm(saisie); if (!s) return "non";
    if (reponses.some((r) => exact(r) === exact(saisie))) return "ok";
    if (reponses.some((r) => norm(r) === s)) return "accent";
    const mots = s.split(" ");
    if (reponses.some((r) => { const j = norm(r).split(" "); return norm(r).replace(/ /g, "") === s.replace(/ /g, "") || (j.length === mots.length && j.every((m, i) => frappe(m, mots[i])) && j.filter((m, i) => m !== mots[i]).length <= 2); })) return "presque";
    return "non";
  }
  // La réponse la plus proche de ce qui a été tapé, pour montrer la bonne écriture de cette phrase-là.
  const plusProche = (saisie, reponses) => reponses.find((r) => norm(r) === norm(saisie)) || reponses[0];
  window.__comparer = comparer; window.__norm = norm; // pour les tests automatiques

  // ───────────── Correction des petits textes ─────────────
  // Les règles (fautes typiques de francophones) sont dans contenu/ecrit.js, les mots courants dans contenu/dico.js.
  const droit = (t) => t.replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').normalize("NFC");
  const compterMots = (t) => (t.match(/[\p{L}\d]+/gu) || []).length;
  const sansAccent = (m) => m.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let dico = null, dicoLecons = null, dicoNu = null, dicoTaille = "";
  function chargerDico() {
    const taille = `${Object.keys(villesPretes).length}/${Q.filter((q) => q.lecons.some((l) => l.etapes)).length}/${Object.keys(D.cartes).length}`;
    if (dico && taille === dicoTaille) return; // une autre ville s'est chargée depuis : ses mots comptent aussi
    dicoTaille = taille;
    dicoLecons = new Set(); // les mots vus dans l'appli passent en premier dans les suggestions
    const voir = (t) => (String(t).toLowerCase().match(/\p{L}+/gu) || []).forEach((m) => dicoLecons.add(m));
    Q.forEach((q) => q.lecons.forEach((l) => (l.etapes || []).forEach((e) => {
      if (e.type === "decouverte") e.mots.forEach((m) => { voir(m.en); voir(m.ex || ""); });
      if (e.type === "dialogue") e.lignes.forEach((x) => voir(x[1]));
      if (e.type === "lecture") voir(e.en);
      if (e.type === "redaction") voir(e.modele);
    })));
    Object.values(D.cartes).forEach((c) => { voir(c.en); voir(c.ex || ""); }); // et ceux du carnet (packs, histoires, vidéos)
    dico = new Set([...(window.DICO || "").split(" "), ...dicoLecons]);
    dicoNu = new Map(); [...dico].reverse().forEach((m) => { const n = sansAccent(m); if (n !== m) dicoNu.set(n, m); });
  }
  // Le pronom collé (dímelo, comprarlo, viéndola) et les adverbes en -mente ne sont pas tous dans la liste.
  const motConnu = (m) => dico.has(m) || /mente$/.test(m) && [m.slice(0, -5), m.slice(0, -6) + "o"].some((x) => dico.has(x))
    || [/(me|te|se|nos|os)?(lo|la|los|las|le|les)$/, /(me|te|se|nos|os)$/].some((re) => { const r = m.replace(re, ""); return r !== m && r.length > 1 && (dico.has(r) || dico.has(sansAccent(r)) || dico.has(sansAccent(r).replace(/ndo$/, "ndo"))); })
    || /s$/.test(m) && (dico.has(m.slice(0, -1)) || dico.has(m.slice(0, -2)));
  function motProche(m) {
    const max = m.length <= 4 ? 1 : 2; let mieux = null, note = 99;
    const inverse = (x) => x.length === m.length && [...m].filter((c, i) => c !== x[i]).length === 2 && [...m].sort().join() === [...x].sort().join(); // deux lettres échangées
    dico.forEach((x) => {
      if (x.length < 3 || Math.abs(x.length - m.length) > max) return;
      const d = inverse(x) ? 1 : distance(m, x); if (d > max) return;
      const n = d * 2 + (dicoLecons.has(x) ? 0 : 1.5) + (x[0] === m[0] ? 0 : 1); if (n < note) { note = n; mieux = x; }
    });
    return mieux;
  }
  // Renvoie les fautes repérées : { debut, fin, mieux, pourquoi }, dans l'ordre du texte.
  function relire(brut) {
    const t = droit(brut), fautes = [], maj = (x) => x[0].toUpperCase() + x.slice(1);
    const libre = (a, b) => !fautes.some((f) => a < f.fin && b > f.debut);
    const noter = (debut, fin, mieux, pourquoi) => { if (libre(debut, fin) && mieux !== t.slice(debut, fin)) fautes.push({ debut, fin, mieux, pourquoi }); };
    const avantDe = (i) => t.slice(0, i).split(/[.!?\n]/).pop();
    (window.REGLES_ECRIT || []).forEach(({ re, mieux, pourquoi, sauf }) => {
      for (const m of t.matchAll(re)) {
        const avant = avantDe(m.index); if (sauf && sauf.test(avant)) continue;
        let x = typeof mieux === "function" ? mieux(m) : mieux.replace(/\$(\d)/g, (_, k) => m[k] || "");
        if (/^[¿¡]?\p{Lu}/u.test(m[0])) x = maj(x);
        noter(m.index, m.index + m[0].length, x, pourquoi);
      }
    });
    // Les points à l'envers : une question commence par ¿, une exclamation par ¡.
    for (const m of t.matchAll(/([^.!?¿¡\n…]*)([?!])/g)) {
      const ouvre = m[2] === "?" ? "¿" : "¡", i = m.index, avant = t.slice(0, i).match(/[¿¡]\s*$/);
      if (avant || !m[1].trim()) continue;
      const mot = m[1].match(/[\p{L}\d]+/u); if (!mot) continue;
      noter(i + mot.index, i + mot.index + mot[0].length, ouvre + mot[0], m[2] === "?" ? "En espagnol, une question commence aussi par un point à l'envers : ¿…?" : "En espagnol, une exclamation commence aussi par un point à l'envers : ¡…!");
    }
    chargerDico();
    for (const m of t.matchAll(/\p{L}+/gu)) {
      const mot = m[0], bas = mot.toLowerCase(), debutPhrase = !avantDe(m.index).replace(/[¿¡"«\s-]/g, ""), nom = /^\p{Lu}/u.test(mot);
      if (mot.length < 3 || (nom && !debutPhrase) || Object.values({ ...G, ...VOIX }).some((g) => g.nom === mot) || motConnu(bas)) continue; // les noms propres passent
      const nu = dicoNu.get(sansAccent(bas)) || (dico.has(sansAccent(bas)) ? sansAccent(bas) : null);
      if (nu) { noter(m.index, m.index + mot.length, nom ? maj(nu) : nu, "Attention à l'accent (ou au ñ) : c'est l'écriture juste de ce mot."); continue; }
      const p = motProche(bas); if (nom && (!p || distance(bas, p) > 1)) continue;
      noter(m.index, m.index + mot.length, p ? `${p} ?` : "?", p ? "Je ne connais pas ce mot. C'est peut-être une faute de frappe." : "Je ne connais pas ce mot espagnol. Vérifie-le, ou dis-le avec un mot plus simple.");
    }
    for (const m of t.matchAll(/(^|[.!?]\s+|\n\s*)([¿¡]?)(\p{Ll}\p{L}*)/gu)) { const a = m.index + m[1].length, x = m[2] + m[3]; noter(a, a + x.length, m[2] + maj(m[3]), "Une phrase commence par une majuscule."); }
    for (const m of t.matchAll(/([\p{L}\d]+) +([!?])/gu)) noter(m.index, m.index + m[0].length, m[1] + m[2], "En espagnol, pas d'espace avant ! et ?.");
    const f = t.trimEnd(), derniere = f.split(/[.!?\n]/).pop().trim();
    if (derniere && !/[.!?…)"]$/.test(f) && derniere.split(" ").length > 3) { const der = derniere.split(" ").pop(); noter(f.length - der.length, f.length, `${der}.`, "N'oublie pas le point à la fin de la phrase."); }
    return fautes.sort((a, b) => a.debut - b.debut);
  }
  window.__relire = relire; // pour les tests automatiques


  // ───────────── Vérification de l'oral ─────────────
  // Le téléphone écrit « 2 peras » pour « dos peras » ou « ola » pour « hola » : à l'oreille c'est pareil, donc c'est juste.
  const UNITES = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte veintiuno veintidos veintitres veinticuatro veinticinco veintiseis veintisiete veintiocho veintinueve".split(" ");
  const DIZAINES = "treinta cuarenta cincuenta sesenta setenta ochenta noventa".split(" ");
  const enLettres = (n) => (n < 30 ? UNITES[n] : n < 100 ? DIZAINES[Math.floor(n / 10) - 3] + (n % 10 ? " y " + UNITES[n % 10] : "") : n === 100 ? "cien" : n < 200 ? "ciento " + enLettres(n - 100) : String(n));
  // Les lettres qui s'entendent pareil : v = b, le h est muet, ll = y. Et « un » vaut « uno ».
  const oreille = (m) => (m === "un" ? "uno" : m.replace(/ch/g, "#").replace(/h/g, "").replace(/#/g, "ch").replace(/v/g, "b").replace(/ll/g, "y"));
  const sons = (s) => norm(String(s).replace(/(\d+)\s?€/g, "$1 euros").replace(/(\d{1,2}):00/g, "$1").replace(/(\d{1,2}):(\d\d)/g, "$1 y $2").replace(/[-–]/g, " ")).replace(/\b\d{1,3}\b/g, (n) => enLettres(+n)).split(" ").filter(Boolean).map(oreille);
  // Pour chaque mot de la phrase : a-t-il été reconnu, dans l'ordre ? (plus longue suite commune)
  function motsReconnus(phrase, entendu) {
    const mots = phrase.split(" "), A = mots.flatMap((m, i) => sons(m).map((t) => ({ t, i }))), B = sons(entendu);
    const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
    for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i].t === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const ok = mots.map(() => true);
    for (let i = 0, j = 0; i < A.length; i++) {
      while (j < B.length && A[i].t !== B[j] && L[i][j + 1] === L[i][j]) j++;
      if (j < B.length && A[i].t === B[j]) j++; else ok[A[i].i] = false;
    }
    return ok;
  }

  // ───────────── Navigation ─────────────
  const routes = [];
  const route = (re, f, besoins) => routes.push([re, f, besoins]);
  function naviguer() {
    taire();
    couperMicro();
    rejouer = null;
    $$(".confettis, .toast").forEach((x) => x.remove());
    const h = location.hash.slice(1) || "/";
    const [re, f, besoins] = routes.find(([x]) => x.test(h)), args = h.match(re).slice(1);
    const ouvrir = () => { f(...args); window.scrollTo(0, 0); };
    const manque = (besoins ? besoins(...args) : []).filter(Boolean), tour = ++navigation;
    if (!manque.length) return ouvrir();
    // Le contenu se charge : presque instantané depuis le cache, sinon un petit écran d'attente.
    const attente = setTimeout(() => { if (tour === navigation) app.innerHTML = `<div class="attente" role="status"><i></i><i></i><i></i><span class="sr">Chargement</span></div>`; }, 200);
    Promise.all(manque.map((x) => x())).then(() => { clearTimeout(attente); if (tour === navigation) ouvrir(); }, () => {
      clearTimeout(attente); if (tour !== navigation) return;
      plein(false); app.innerHTML = `<div class="page-vide">${guideBulle("hugo", "Cette partie n'est pas encore dans ton téléphone. Connecte-toi à internet une fois, et elle marchera ensuite partout.", { taille: "xl" })}<button class="gros-bouton" id="reessayer">Réessayer</button><a class="gros-bouton secondaire" href="#/">Retour à la ville</a></div>`;
      animerBulles(); $("#reessayer").onclick = naviguer;
    });
  }
  // Ce qu'il faut charger avant d'ouvrir un écran : rien si c'est déjà là.
  let navigation = 0, histoires = null, packs = null;
  const ville = (id) => (id && !villePrete(id) ? () => chargerVille(id) : null);
  const fichier = (src, pret) => (pret() ? null : () => chargerScript(src));
  const villeQ = (id) => (quartier(id) || {}).ville, villeL = (id) => (lecon(id) || { q: {} }).q.ville;
  function plein(on) { document.body.classList.toggle("plein-ecran", on); }
  function ongletActif(nom) {
    $$("#tabbar a").forEach((a) => a.classList.toggle("actif", a.dataset.tab === nom));
    const n = cartesDues().length, b = $("#badge-revision");
    b.textContent = n > 99 ? "99+" : n; b.hidden = !n;
  }

  let dernierConseil = 0;
  // Délégation : boutons « écouter » partout dans l'appli.
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-dire]");
    const p = e.target.closest(".portrait"); if (p && !e.target.closest("a")) { bip("tap"); reagir(true, p); } // toucher une guide la fait réagir
    if (e.target.closest("[data-muet]")) { basculerMuet(); bip("tap"); return; }
    if (b && muet() && Date.now() - dernierConseil > 60000) { dernierConseil = Date.now(); toast("Mode silencieux : touche le haut-parleur barré pour remettre le son."); }
    if (b) { e.stopPropagation(); b.classList.remove("joue"); void b.offsetWidth; b.classList.add("joue"); dire(b.dataset.dire, b.dataset.guide || "hugo", b.hasAttribute("data-lent")); }
  });

  // ───────────── Écran : la ville ─────────────
  const villeFinie = (v) => { const qs = Q.filter((q) => q.ville === v.id); return !(v.prevus || []).length && qs.length > 0 && qs.every((q) => D.missions[q.id]); };
  const testReussi = (v) => (D.tests[v.id] || {}).score >= 70;
  const villeOuverte = (v) => { return Q.some((q) => q.ville === v.id); };
  function villeCourante() {
    const s = prochaineEtape(); if (s) return s.q.ville;
    const v = VILLES.filter((x) => Q.some((q) => q.ville === x.id)); return (v.find((x) => !testReussi(x)) || v[v.length - 1]).id; // tout est fini : la dernière ville jouable
  }
  function ecranVille(idVille) {
    plein(false); ongletActif("ville");
    const V = VILLES.find((v) => v.id === idVille) || VILLES.find((v) => v.id === villeCourante());
    const vIdx = VILLES.indexOf(V), suivanteV = VILLES[vIdx + 1];
    const m = moment(), nuit = m.cle === "nuit", ch = chaine(), dues = cartesDues().length;
    const suite = prochaineEtape();
    const date = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const defi = defiSemaine(), sd = statsSemaine();
    const valeur = defi.stat === "jours" ? D.jours.filter((j) => { const d = new Date(j + "T12:00"), s = semaine(d), t = semaine(); return s.an === t.an && s.num === t.num; }).length : sd[defi.stat] || 0;
    const prog = Math.min(valeur, defi.cible);
    const jouables = Q.map((q) => ({ ...q, ouvert: true, fini: quartierFini(q), avancement: (nbFaites(q) + (D.missions[q.id] ? 1 : 0)) / (q.lecons.length + 1) })).filter((q) => q.ville === V.id);
    const tous = [...jouables, ...(V.prevus || []).map((q, i) => ({ ...q, id: `prevu-${i}`, niveau: V.id, avenir: true }))];
    // Dernier arrêt de la ville : la gare centrale (test de niveau, puis train pour la ville suivante).
    const fin = V.prevus && V.prevus.length ? null : { id: "train", nom: testReussi(V) ? (suivanteV ? `Train pour ${suivanteV.nom}` : "Toutes les villes !") : `Test de niveau ${V.id}`,
      situation: testReussi(V) ? (suivanteV ? `Niveau ${suivanteV.id}` : "Bravo") : "Quand tu veux", niveau: V.id, dessin: "train", couleur: V.couleur, train: true,
      ouvert: true, fini: testReussi(V), avancement: (D.tests[V.id] || {}).score / 100 || 0 };
    if (fin) tous.push(fin);

    // Message de Hugo selon le contexte, sans jamais culpabiliser.
    const dernier = [...D.jours].sort().pop();
    let msg;
    if (!D.jours.length) msg = "Bienvenue en ville ! Tout est ouvert : fais les quartiers dans l'ordre que tu veux. Pour débuter, le café est le plus facile.";
    else if (faitAujourdhui()) msg = "C'est bon pour aujourd'hui, bravo. Si tu as envie, une petite révision ne fait jamais de mal.";
    else if (dernier && ecart(dernier, iso()) > 3) msg = "Content de te revoir ! Pas de souci pour la pause, on reprend tranquillement là où tu t'étais arrêté.";
    else if (!D.vu[cleSemaine()]) msg = `Nouveau cette semaine : le défi « ${defi.titre} ». ${defi.texte} !`;
    else msg = "Même une minute, ça compte. Le mode flemme est là pour les jours sans.";
    D.vu[cleSemaine()] = true; sauver();

    const ferme = !villeOuverte(V);
    const texteGuide = ferme && jouables.length ? `Voici ${V.nom}, la ville du niveau ${V.id}. Le train part de ${VILLES[vIdx - 1].nom} : termine ses missions, réussis le test ${VILLES[vIdx - 1].id}, et tu arrives ici !` : ferme ? `${V.nom} (niveau ${V.id}) arrive avec la vague ${V.vague || ""}. Voici les quartiers prévus : pour l'instant, on explore ${VILLES[0].nom} !` : msg;
    let dock; // la prochaine étape, toujours sous le pouce
    if (suite) {
      const mission = suite.type === "mission", titre = mission ? suite.q.mission.titre.replace(/^(Mission|Boss final) : /, "") : suite.l.titre;
      dock = { href: mission ? `#/mission/${suite.q.id}` : `#/lecon/${suite.l.id}`, c: suite.q.couleur, tag: suite.q.boss ? "Boss final · 8 min" : mission ? "Mission du quartier" : "Prochaine leçon · 5 min", titre: titre[0].toUpperCase() + titre.slice(1), lieu: suite.q.nom };
      const part = enTrain(`${dock.href.slice(2)}/q`) || enTrain(dock.href.slice(2)); if (part) dock.tag = `Reprendre · ${part} % fait`;
    } else {
      const aTester = VILLES.find((v) => villeFinie(v) && !testReussi(v));
      if (aTester) dock = { href: `#/test/${aTester.id}`, c: "#1fa37e", tag: "Fin de la ville · 10 min", titre: `Test de niveau ${aTester.id}`, lieu: `Gare centrale de ${aTester.nom}` };
      else { const n = VILLES.findIndex((v) => v.id === niveauEstime()), apres = VILLES[n + 1]; dock = { href: "#/revision", c: "#1fa37e", tag: `Ville ${VILLES[n].id} terminée`, titre: `Bravo, tu es ${VILLES[n].id} !`, lieu: apres ? `${apres.nom} (${apres.id}) arrive bientôt` : "Révise quand tu veux" }; }
    }

    app.innerHTML = `
      <section class="ville ciel-${m.cle}">
        <div class="ciel-deco" aria-hidden="true">
          ${nuit ? Array.from({ length: 26 }, (_, i) => `<i class="etoile-ciel" style="left:${(i * 53) % 100}%;top:${(i * 37) % 260}px;animation-delay:${i * 0.3}s"></i>`).join("") : ""}
          <div class="astre"></div><div class="nuage n1"></div><div class="nuage n2"></div><div class="nuage n3"></div>
        </div>
        <header class="haut-ville">
          <div>
            <p class="date">${date}</p>
            <h1>¡${m.salut}!</h1>
          </div>
          ${boutonSon()}
          <div class="chaine ${faitAujourdhui() ? "faite" : ""}" title="Jours de pratique d'affilée (jours de repos inclus)">
            ${ICONE.flamme}<b>${ch}</b><span>${ch > 1 ? "jours" : "jour"}</span>
          </div>
        </header>
        <div class="barre-villes">
          <div class="ville-titre"><h2>${esc(V.nom)}</h2><p>Niveau ${V.id} · ${V.mots} mots</p></div>
          <nav class="villes" aria-label="Les villes">${VILLES.map((v) => `<a class="ville-puce ${v === V ? "actuelle" : ""} ${villeOuverte(v) ? "" : "fermee"}" href="#/ville/${v.id}" style="--c:${v.couleur}" aria-label="${esc(v.nom)}, niveau ${v.id}"><b>${v.id}</b></a>`).join(`<i class="rail" aria-hidden="true"></i>`)}</nav>
        </div>
        <div class="accueil-guide">${guideBulle("hugo", texteGuide, { taille: "l" })}</div>
        ${carteVille(tous, { nuit, suite })}
        <div class="dock">
          <a class="carte-suite" href="${dock.href}" style="--c:${dock.c}">
            <span class="cs-tag">${esc(dock.tag)}</span><b>${esc(dock.titre)}</b><span class="cs-lieu">${esc(dock.lieu)}</span>
            <span class="cs-jouer">${ICONE.jouer}</span>
          </a>
          <a class="bouton-flemme" href="#/flemme" aria-label="Mode flemme, 1 minute">${ICONE.canape}<b>Flemme</b><small>1 min</small></a>
        </div>
      </section>
      <section class="sous-ville">
        <div class="carte-defi">
          <div class="defi-tete"><span class="pastille">Défi de la semaine</span><span class="defi-fin">${joursRestants()} j restants</span></div>
          <h2>${esc(defi.titre)}</h2>
          <p>${esc(defi.texte)}</p>
          <div class="jauge grande"><i style="width:${(prog / defi.cible) * 100}%"></i></div>
          <p class="defi-compte">${prog} / ${defi.cible}${prog >= defi.cible ? " · Réussi !" : ""}</p>
        </div>
        <a class="bouton-revision" href="#/revision">${ICONE.etoile}<span><b>${dues} carte${dues > 1 ? "s" : ""} à réviser</b><small>${dues ? "Les mots reviennent juste avant que tu les oublies" : "Rien à revoir aujourd'hui, tout est à jour"}</small></span></a>
        ${motDuJour()}
      </section>`;
    animerBulles();
    allerAuQuartier();
    $$(".ville-puce.fermee").forEach((el) => el.addEventListener("click", () => bip("tap")));
    $$(".lieu[data-ferme]").forEach((el) => el.addEventListener("click", () => {
      bip("tap"); el.classList.remove("secoue"); void el.offsetWidth; el.classList.add("secoue");
      toast(`Niveau ${el.dataset.ferme} : ce quartier arrive dans une prochaine vague.`);
    }));
  }
  // La carte : une ville en 3D isométrique. Tout est placé sur une grille de 412 unités de large (1 u = largeur / 412).
  // La route descend en zigzag ; chaque quartier est dans le creux d'un virage, une fois à gauche, une fois à droite.
  const PAS = 192, DEPART = -6;
  function carteVille(tous, { nuit, suite }) {
    const n = tous.length, H = DEPART + PAS * n + 150;
    const relief = `M0 26Q90 40 200 28T412 26V${H}H0z`; // le bord de la colline, sous le ciel
    const virage = (k) => [k % 2 ? 372 : 40, DEPART + PAS * k];
    const centre = (i) => [i % 2 ? 293 : 119, DEPART + PAS * (i + 1)];
    let rues = "", flanerie = "", fleurs = "";
    for (let k = 0; k <= n; k++) { const [x, y] = virage(k), [u, v] = virage(k + 1), s = Math.sign(u - x); rues += `M${x - s * 70} ${y - 40.4}L${u + s * 70} ${v + 40.4}`; }
    const ici = tous.findIndex((q) => (suite && suite.q.id === q.id) || (!suite && q.train && !q.fini));
    const chemin = tous.every((q) => q.avenir) ? "" : Array.from({ length: n + 2 }, (_, k) => virage(k).join(" ")).join("L");
    // Arbres et fleurs dans les creux libres, toujours aux mêmes endroits.
    const poser = (x, y, s) => { flanerie += `<g transform="translate(${x} ${y})">${arbreVille(nuit, s)}</g>`; };
    for (let i = 0; i < n; i++) {
      const c = DEPART + PAS * (i + 1), m = (x) => (i % 2 ? 412 - x : x);
      [[14, i ? -104 : -76, 1.2], [252, -34, 0.95], [282, 2, 1.25], [246, 28, 0.9], [306, 8, 0.8], [16, 112, 1.1]].forEach(([x, y, s]) => poser(m(x), c + y, s));
      [[34, -86], [60, -104], [262, 12], [236, 4], [30, 96], [268, -18]].forEach(([x, y], j) => { fleurs += `<circle cx="${m(x)}" cy="${c + y}" r="2.6" fill="${["#ffffff", "#ffd166", "#ff8fb1"][(i + j) % 3]}"/>`; });
    }
    // Voitures : elles roulent à droite, comme en Espagne.
    const autos = [[0, "#ff5a5f"], [1, "#ffd166"], [3, "#4fb3ff"], [4, "#ffffff"], [6, "#c77dff"], [7, "#ff8a3d"]].filter(([k]) => k <= n).map(([k, c], j) => {
      const [x, y] = virage(k), droite = k % 2 === 0, dx = droite ? -5 : -5, dy = droite ? 9 : -9;
      return `<g transform="translate(${x - (droite ? 70 : -70) + dx} ${y - 40.4 + dy})"><g class="auto ${droite ? "vers-droite" : "vers-gauche"}" style="animation-duration:${9 + j * 1.7}s;animation-delay:${-j * 3.1}s"><g ${droite ? "" : 'transform="scale(-1 1)"'}>${voitureVille(c, nuit)}</g></g></g>`;
    }).join("");
    return `<div class="carte-ville" style="--h:${H}">
      <svg class="sol" viewBox="0 0 412 ${H}" aria-hidden="true">
        <defs><pattern id="p-sol" width="55.4" height="32" patternUnits="userSpaceOnUse"><path d="M27.7 0L55.4 16L27.7 32L0 16z" fill="#fff" opacity=".1"/></pattern><clipPath id="c-sol"><path d="${relief}"/></clipPath></defs>
        <path d="M0 40V14Q60 -8 130 10T270 6T412 12V40z" class="colline"/>
        <g clip-path="url(#c-sol)"><rect width="412" height="${H}" class="terrain"/><rect width="412" height="${H}" fill="url(#p-sol)"/>${fleurs}
        <path d="${rues}" class="rue-ombre" transform="translate(0 6)"/><path d="${rues}" class="rue-trottoir"/><path d="${rues}" class="rue-fond"/><path d="${rues}" class="rue-ligne"/>
        ${chemin ? `<path d="M${chemin}" class="rue-faite"/>` : ""}
        ${autos}</g>
        ${[[118, 34, 0.7], [146, 30, 0.9], [176, 31, 0.7], [232, 33, 0.8], [330, 30, 0.8], [356, 28, 1], [384, 29, 0.75]].map(([x, y, s]) => `<g transform="translate(${x} ${y})">${arbreVille(nuit, s)}</g>`).join("")}${flanerie}
      </svg>
      ${tous.map((q, i) => {
        const [x, y] = centre(i), clos = q.avenir || !q.ouvert, actuel = i === ici;
        const href = q.train ? (q.fini && suivanteDe(q) ? `#/ville/${suivanteDe(q)}` : `#/test/${q.niveau}`) : `#/quartier/${q.id}`;
        return `<a class="lieu ${q.avenir ? "avenir" : clos ? "ferme" : q.fini ? "fini" : "ouvert"} ${q.boss ? "boss" : ""} ${q.train ? "gare-centrale" : ""} ${actuel ? "actuel" : ""}"
            style="--x:${x};--y:${y};--c:${q.couleur};--d:${Math.min(i, 5) * 0.07}s;z-index:${i + 1}" ${clos ? `role="link" aria-disabled="true" data-ferme="${q.niveau}"` : `href="${href}"`}>
          <div class="lieu-dessin">${batiment(q.dessin, nuit)}</div>
          ${clos ? `<span class="lieu-badge">${ICONE.cadenas}</span>` : q.fini ? `<span class="lieu-badge fait">${ICONE.ok}</span>` : ""}
          ${actuel ? `<span class="lieu-guide">${portrait(q.guide || "hugo", "s")}</span>` : ""}
          <div class="lieu-etiquette"><b>${esc(q.nom)}</b>
            ${clos ? `<small>${esc(q.situation)}</small>` : `<span class="jauge"><i style="width:${Math.round(q.avancement * 100)}%"></i></span>`}</div>
        </a>`;
      }).join("")}
    </div>`;
  }
  const suivanteDe = (q) => { const v = VILLES[VILLES.findIndex((x) => x.id === q.niveau) + 1]; return v && villeOuverte(v) ? v.id : null; };
  // À l'ouverture, on voit d'abord l'accueil, puis la carte glisse jusqu'au quartier en cours s'il est plus bas.
  let dejaGlisse = false;
  function allerAuQuartier() {
    const el = $(".lieu.actuel"); if (!el) return;
    const aller = (doux) => { const b = el.getBoundingClientRect(), y = b.top + window.scrollY - 170; if (b.bottom > window.innerHeight - 190) window.scrollTo({ top: y, behavior: doux && !reduit ? "smooth" : "auto" }); };
    if (dejaGlisse) { requestAnimationFrame(() => aller(false)); return; }
    dejaGlisse = true;
    const t = setTimeout(() => { if (el.isConnected && window.scrollY < 10) aller(true); }, 2600);
    window.addEventListener("touchstart", () => clearTimeout(t), { once: true, passive: true });
  }

  const defiSemaine = () => { const s = semaine(), i = s.num + s.an, L = window.DEFIS, d = L[i % L.length]; return muet() && d.stat === "ecoutes" ? L[(i + 1) % L.length] : d; }; // pas de défi d'écoute en silencieux
  const joursRestants = () => 8 - (new Date().getDay() || 7);
  function motDuJour() {
    const mots = Object.values(D.cartes);
    const source = mots.length ? mots : [{ en: "hola", fr: "bonjour" }, { en: "por favor", fr: "s'il te plaît" }, { en: "gracias", fr: "merci" }];
    const n = Math.floor(new Date(iso() + "T12:00").getTime() / 864e5);
    const m = source[n % source.length];
    return `<div class="carte-mot"><span class="pastille douce">Mot du jour</span>
      <button class="mot-gros" data-dire="${esc(m.en)}">${ICONE.son}<b>${esc(m.en)}</b></button><p>${esc(m.fr)}</p></div>`;
  }

  // ───────────── Écran : un quartier ─────────────
  function ecranQuartier(id) {
    const q = quartier(id); if (!q) return (location.hash = "#/");
    if (entrer(q, () => ecranQuartier(id))) return;
    plein(false); ongletActif("ville");
    const g = G[q.guide], m = moment();
    const chezElle = Q.find((x) => x.guide === q.guide) === q; // son propre quartier, ou un autre lieu où on la recroise
    const cleVu = (q.bonjour ? "bonjour-" : "q-") + q.id, premiere = !D.vu[cleVu];
    D.vu[cleVu] = true; sauver();
    const accueil = q.bonjour || (chezElle ? g.bonjour : ["¡Hola otra vez!", `On se retrouve ici ! Au programme : ${q.situation[0].toLowerCase()}${q.situation.slice(1)}.`]);
    const mots = motsDe(q);
    app.innerHTML = `
      <div class="page-quartier" style="--c:${q.couleur}">
      <section class="quartier-tete ciel-${m.cle}">
        <div class="ciel-deco" aria-hidden="true"><div class="nuage n1"></div><div class="nuage n2"></div></div>
        <a class="bouton-rond retour" href="#/" aria-label="Retour à la ville">${ICONE.retour}</a>
        <span class="qt-compte">${q.boss ? "Boss final" : `${nbFaites(q)} / ${q.lecons.length} leçons`}</span>
        <div class="qt-dessin">${batiment(q.dessin, m.cle === "nuit")}</div>
      </section>
      <div class="qt-texte"><span class="niveau">${q.niveau}</span><h1>${esc(q.nom)}</h1><p>${esc(q.situation)}</p></div>
      <div class="quartier-guide">${guideBulle(q.guide, premiere ? accueil[1] : hasard([q.boss ? "Mets ton casque, coupe tout le reste, et écoute." : "On continue ? Chaque leçon dure à peu près 5 minutes.", "Prêt ? Je t'attends à l'intérieur.", "Tu progresses vite. On enchaîne ?"]), { en: accueil[0], taille: "xl" })}</div>
      <ol class="liste-lecons">
        ${q.lecons.map((l, i) => {
          const fait = !!D.lecons[l.id];
          return `<li><a class="lecon-ligne ${fait ? "faite" : ""} " href="#/lecon/${l.id}" style="--c:${q.couleur};--d:${i * 0.06}s">
            <span class="ll-num">${fait ? ICONE.ok : i + 1}</span>
            <span class="ll-texte"><b>${esc(l.titre)}</b><small>${enTrain(`lecon/${l.id}`) ? `En cours · ${enTrain(`lecon/${l.id}`)} %` : `${esc(l.sousTitre)} · 5 min`}</small></span>
            ${enTrain(`lecon/${l.id}`) ? `<span class="ll-refaire">Reprendre</span>` : fait ? `<span class="ll-refaire">Refaire</span>` : `<span class="ll-go">${ICONE.jouer}</span>`}
          </a></li>`;
        }).join("")}
        <li><a class="lecon-ligne mission ${D.missions[q.id] ? "faite" : ""} " href="#/mission/${q.id}" style="--c:${q.couleur};--d:.2s">
          <span class="ll-num">${D.missions[q.id] ? ICONE.ok : ICONE.etoile}</span>
          <span class="ll-texte"><b>${esc(q.mission.titre)}</b><small>${enTrain(`mission/${q.id}`) || enTrain(`mission/${q.id}/q`) ? `En cours · ${enTrain(`mission/${q.id}/q`) || enTrain(`mission/${q.id}`)} %` : q.boss ? "Un épisode de 8 minutes, puis 15 questions" : "Une vraie conversation avec " + nomsDe(q)}</small></span>
          <span class="ll-go">${ICONE.jouer}</span>
        </a></li>
      </ol>
      ${q.boss ? "" : `<section class="carnet">
        <h2>Les mots du quartier</h2>
        <p class="aide-texte">${muet() ? "Relis-les quand tu veux." : "Touche un mot pour l'entendre."}</p>
        <div class="grille-mots">${mots.map((w) => `<button class="mot ${D.cartes[w.en] ? "connu" : ""}" data-dire="${esc(w.en)}" data-guide="${q.guide}"><b>${esc(w.en)}</b><small>${esc(w.fr)}</small></button>`).join("")}</div>
      </section>`}
      </div>`;
    animerBulles();
  }

  // ───────────── Lecteur de leçon ─────────────
  const VERIFIABLES = ["qcm", "ecoute", "ecrire", "dictee", "ordre", "paires", "trou"];
  function ecranLecon(id) {
    const trouve = lecon(id); if (!trouve) return (location.hash = "#/");
    const { q, l } = trouve; D.dernier = q.id; sauver();
    if (entrer(q, () => ecranLecon(id))) return;
    jouerSerie({ q, guide: q.guide, etapes: l.etapes, titre: l.titre, cle: `lecon/${l.id}`, fin: (res) => {
      const nouveaux = ajouterMots(q, l);
      const deja = !!D.lecons[l.id];
      D.lecons[l.id] = { date: iso(), score: Math.max(res.precision, (D.lecons[l.id] || {}).score || 0) }; // rejouer ne fait jamais baisser
      statsSemaine().lecons++; pratique();
      ecranFin({ q, guide: q.guide, titre: deja ? "Leçon refaite !" : "Leçon terminée !", lignes: [
        [`${res.precision} %`, "de bonnes réponses du premier coup"],
        [nouveaux ? `+${nouveaux}` : "✓", nouveaux ? "mots dans ton carnet de révision" : "mots déjà dans ton carnet"],
        [res.duree, "minutes"],
      ], retour: `#/quartier/${q.id}` });
    } });
  }

  // Joue une suite d'étapes. Les exercices ratés reviennent une fois à la fin.
  let sansRetour = false; // dans un test, une question ratée ne revient pas : on ne le promet pas
  // cle : si on quitte au milieu, la partie reprend à la même étape (sans cle, elle repart du début).
  function jouerSerie(serie) {
    const { q, guide, etapes, fin, sansRattrapage, decor, retour, cle } = serie;
    sansRetour = !!sansRattrapage;
    plein(true); oralEcrit = false;
    const file = etapes.map((e, i) => ({ e, i, rattrapage: false }));
    window.__serie = etapes; // pour les tests automatiques
    const total = file.length;
    let pos = 0, premiers = 0, verifs = 0, faits = 0;
    let debut = Date.now();
    const ratees = new Set();
    const marque = cle && P.empreinte(etapes), avant = enCours.lire(cle);
    const reprise = !!avant && avant.marque === marque && avant.pos > 0 && avant.pos < total + avant.ratees.length;
    if (reprise) {
      ({ pos, premiers, verifs, faits } = avant); debut -= avant.duree;
      avant.ratees.forEach((i) => { ratees.add(i); file.push({ e: etapes[i], i, rattrapage: true }); });
    }
    const noterOu = () => { if (cle && pos) enCours.garder(cle, { marque, pos, premiers, verifs, faits, ratees: [...ratees], duree: Date.now() - debut, part: faits / total, ...(serie.tirage ? { etapes } : {}) }); };

    app.innerHTML = `
      <div class="lecteur" style="--c:${decor === "salon" ? G.hugo.couleur : q.couleur}">
        ${decorLieu(decor || q.dessin)}
        <div class="lecteur-haut">
          <a class="bouton-rond petit" href="${retour || `#/quartier/${q.id}`}" aria-label="Quitter">${ICONE.fermer}</a>
          <div class="barre"><i></i></div>
          ${boutonSon()}
        </div>
        ${reprise ? bandeReprise() : ""}
        <div class="lecteur-corps"></div>
        <div class="lecteur-bas"></div>
      </div>`;
    if (reprise) $("#recommencer").onclick = () => { bip("tap"); taire(); enCours.oublier(cle); if (serie.recommencer) serie.recommencer(); else jouerSerie(serie); };
    let corps = $(".lecteur-corps");
    const bas = $(".lecteur-bas"), barre = $(".barre i");

    function avancer() {
      if (pos >= file.length) {
        const duree = Math.max(1, Math.round((Date.now() - debut) / 60000));
        enCours.oublier(cle);
        return fin({ precision: verifs ? Math.round((premiers / verifs) * 100) : 100, duree });
      }
      const { e, rattrapage } = file[pos];
      barre.style.width = `${(Math.min(faits, total) / total) * 100}%`;
      // Un corps neuf à chaque étape : aucun écouteur ni état ne traîne d'un exercice à l'autre.
      const neuf = document.createElement("div"); neuf.className = "lecteur-corps entre";
      corps.replaceWith(neuf); corps = neuf; bas.innerHTML = "";
      ETAPES[e.type]({ e, q, guide: e.guide || guide, corps, bas, rattrapage, termine: (ok, note = VERIFIABLES.includes(e.type)) => { // note : l'exercice compte dans le score
        couperMicro();
        if (note && !rattrapage) { verifs++; if (ok) premiers++; }
        if (note && !ok && !rattrapage && !sansRattrapage && !ratees.has(file[pos].i)) { ratees.add(file[pos].i); file.push({ e, i: file[pos].i, rattrapage: true }); }
        if (!rattrapage) faits++;
        pos++; const b = $(".reprise"); if (b) b.remove();
        noterOu(); avancer();
      } });
      animerBulles(corps);
    }
    rejouer = () => { if (pos < file.length && !$(".feuille", bas) && (["ecoute", "dictee", "parler", "dialogue", "decouverte", "lecture"].includes(file[pos].e.type) || file[pos].e.audio)) avancer(); };
    avancer();
  }

  const bandeReprise = () => `<div class="reprise"><span>Tu reprends où tu en étais</span><button id="recommencer">Recommencer</button></div>`;
  const enTrain = (cle) => { const x = enCours.lire(cle); return x ? Math.max(1, Math.round((x.part || 0) * 100)) : 0; };

  // Feuille de résultat qui glisse depuis le bas, avec la réaction du guide.
  function feuille(bas, { ok, presque, guide, bonne, explication, suite, muet }) {
    const g = G[guide];
    bip(ok ? "ok" : "ko"); reagir(ok);
    bas.innerHTML = `
      <div class="feuille ${ok ? "ok" : "ko"}">
        <div class="feuille-tete">${ok ? ICONE.ok : ICONE.ampoule}<b>${esc(ok ? (presque ? "Presque parfait !" : hasard(g.bravo)) : hasard(g.oups))}</b></div>
        ${presque ? `<p>${presque === "accent" ? "C'est juste ! Regarde bien les accents" : "Attention à l'orthographe"} : <b>${esc(bonne)}</b></p>` : ""}
        ${!ok && bonne ? `<p>Bonne réponse : ${muet ? `<b>${esc(bonne)}</b>` : `<button class="lien-son" data-dire="${esc(bonne)}" data-guide="${guide}">${ICONE.son}<b>${esc(bonne)}</b></button>`}</p>` : ""}
        ${explication ? `<p class="feuille-expli">${explication}</p>` : ""}
        ${!ok ? `<p class="feuille-note">${sansRetour ? "Pas grave : on continue." : "Pas grave : on la revoit à la fin."}</p>` : ""}
        <button class="gros-bouton ${ok ? "vert" : "orange"}" id="suite">Continuer</button>
      </div>`;
    $("#suite").onclick = () => { bip("tap"); suite(); };
    $("#suite").focus({ preventScroll: true });
  }
  const boutonVerifier = (bas, texte = "Vérifier") => { bas.innerHTML = `<button class="gros-bouton" id="verifier" disabled>${texte}</button>`; return $("#verifier"); };
  const ligneGuide = (guide, html, en) => guideBulle(guide, muet() ? consigneLue(html) : html, { en, taille: "l", classe: "compact" });
  const champ = (id, place) => `<input id="${id}" class="champ" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(place)}" enterkeyhint="done">`;
  // Les lettres espagnoles à portée de pouce, sous le champ. On garde le clavier ouvert.
  const touches = () => `<div class="touches" aria-label="Lettres espagnoles">${[..."áéíóúñ¿¡"].map((c) => `<button type="button" data-touche="${c}">${c}</button>`).join("")}</div>`;
  document.addEventListener("pointerdown", (e) => { if (e.target.closest("[data-touche]")) e.preventDefault(); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-touche]"), i = b && $("#saisie, #libre, #texte"); if (!i || i.disabled) return;
    const a = i.selectionStart ?? i.value.length, z = i.selectionEnd ?? a; bip("tap");
    i.setRangeText(b.dataset.touche, a, z, "end"); i.focus({ preventScroll: true }); i.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const aLire = (en) => `<div class="a-lire">${esc(en)}</div>`;
  const ecouteur = (en, guide) => muet() ? aLire(en) : `<div class="ecouteur"><button class="gros-son" data-dire="${esc(en)}" data-guide="${guide}" aria-label="Écouter">${ICONE.son}</button><button class="son-lent" data-dire="${esc(en)}" data-guide="${guide}" data-lent aria-label="Écouter lentement">${ICONE.tortue}</button></div>`;

  const nomVoix = (k) => (G[k] || VOIX[k] || {}).nom || k;
  const avatarVoix = (k) => { const v = G[k] || VOIX[k]; return `<div class="portrait taille-xs" style="--c:${v.couleur}" data-guide="${k}"><div class="portrait-in">${window.avatarSVG(v.avatar)}</div></div>`; }; // les figurants aussi ont leur avatar
  const ETAPES = {
    // Écoute d'un dialogue : texte caché, on peut l'afficher après (et la traduction).
    dialogue({ e, guide, corps, bas, termine }) {
      const lignes = e.lignes.map(([qui, en, fr]) => ({ voix: e.voix[qui], texte: en, fr }));
      corps.innerHTML = `${ligneGuide(guide, muet() ? "Lis la conversation. Touche « Traduction » si tu bloques." : "Écoute la conversation. Le texte est caché : essaie de comprendre à l'oreille, tu pourras l'afficher ensuite.")}
        <div class="dialogue">
          <div class="dlg-tete"><span class="pastille douce">Dialogue</span><b>${esc(e.titre)}</b></div>
          <div class="dlg-boutons" ${muet() ? "hidden" : ""}><button class="gros-son" id="dlg-jouer" aria-label="Écouter le dialogue">${ICONE.son}</button><button class="son-lent" id="dlg-lent" aria-label="Écouter lentement">${ICONE.tortue}</button></div>
          <ol class="dlg-lignes ${muet() ? "" : "cache"}">${lignes.map((l, i) => `<li class="dlg-ligne ${G[l.voix] ? "" : "autre"}" data-i="${i}">${avatarVoix(l.voix)}<div class="dlg-bulle"><small>${esc(nomVoix(l.voix))}</small><button class="dlg-en" data-dire="${esc(l.texte)}" data-guide="${l.voix}">${esc(l.texte)}</button><span class="dlg-fr">${esc(l.fr)}</span></div></li>`).join("")}</ol>
          <div class="dlg-options"><button class="indice" id="dlg-texte" ${muet() ? "hidden" : ""}>Afficher le texte</button><button class="indice" id="dlg-fr" ${muet() ? "" : "hidden"}>Traduction</button></div>
        </div>`;
      const ol = $(".dlg-lignes", corps);
      const jouer = (lent) => direSuite(lignes, { lent, vitesse: D.reglages.vitesse * (e.allure || 1), auDebut: (i) => { $$(".dlg-ligne", ol).forEach((x, k) => x.classList.toggle("parle", k === i)); }, aLaFin: () => $$(".dlg-ligne", ol).forEach((x) => x.classList.remove("parle")) });
      $("#dlg-jouer", corps).onclick = () => jouer(false);
      $("#dlg-lent", corps).onclick = () => jouer(true);
      $("#dlg-texte", corps).onclick = (ev) => { ol.classList.remove("cache"); ev.currentTarget.remove(); $("#dlg-fr", corps).hidden = false; };
      $("#dlg-fr", corps).onclick = () => ol.classList.toggle("avec-fr");
      setTimeout(() => jouer(false), 500);
      bas.innerHTML = `<button class="gros-bouton" id="ok">${muet() ? "J'ai lu" : "J'ai écouté"} : aux questions !</button>`;
      $("#ok").onclick = () => { bip("tap"); taire(); termine(true); };
    },
    // Petit texte à lire : chaque phrase s'écoute, traduction à la demande.
    lecture({ e, guide, corps, bas, termine }) {
      const phrases = phrasesLecture(e.en);
      corps.innerHTML = `${ligneGuide(guide, muet() ? "À toi de lire ! Prends ton temps." : "À toi de lire ! Touche une phrase pour l'entendre si besoin.")}
        <article class="lecture"><span class="pastille douce">Lecture</span><h3>${esc(e.titre)}</h3>
          <p class="lec-en">${phrases.map((p) => `<button class="lec-phrase" data-dire="${esc(p)}" data-guide="${guide}">${esc(p)}</button>`).join(" ")}</p>
          <p class="lec-fr" hidden>${esc(e.fr)}</p>
          <button class="indice" id="lec-fr">Voir la traduction</button></article>`;
      $("#lec-fr", corps).onclick = (ev) => { $(".lec-fr", corps).hidden = false; ev.currentTarget.remove(); };
      bas.innerHTML = `<button class="gros-bouton" id="ok">J'ai lu : aux questions !</button>`;
      $("#ok").onclick = () => { bip("tap"); termine(true); };
    },
    // Petit texte à écrire : une liste de choses à dire, puis une correction expliquée. Rien à écouter, rien à dire à voix haute.
    redaction({ e, guide, corps, bas, termine }) {
      const garde = D.textes[e.titre], depart = !e.noter && garde && !garde.fini ? garde.t : "";
      const aide = `Écris ${e.mots} mots ou plus, avec des phrases simples. ${e.noter ? "Pense à tout ce qui est dans la liste." : "Je relis et je t'explique tes fautes."}`;
      corps.innerHTML = `${ligneGuide(guide, aide)}
        <div class="carte-question redaction">
          <div class="dlg-tete"><span class="pastille douce">Petit texte</span><b>${esc(e.titre)}</b></div>
          <p class="red-consigne">${esc(e.consigne)}</p>
          <ul class="red-points">${e.points.map(([quoi, , exemple]) => `<li><i>${ICONE.ok}</i><span>${esc(quoi)}<small hidden>${esc(exemple)}</small></span></li>`).join("")}</ul>
          ${e.noter ? "" : `<button class="indice" id="red-aide">${ICONE.ampoule} Des idées pour démarrer ?</button>`}
          <textarea id="texte" class="champ-texte" rows="6" lang="es" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="Écris en espagnol…" aria-label="Ton texte en espagnol">${esc(depart)}</textarea>
          ${touches()}
          <p class="red-compte" aria-live="polite"></p>
        </div>
        <div class="red-retour"></div>`;
      const zone = $("#texte", corps), retour = $(".red-retour", corps), points = $$(".red-points li", corps), compte = $(".red-compte", corps);
      let ecrit = false, attente;
      const garder = (fini) => { D.textes[e.titre] = { t: zone.value, date: iso(), fini }; sauver(); };
      const etat = () => {
        const n = compterMots(zone.value);
        compte.innerHTML = `<b>${n}</b> mot${n > 1 ? "s" : ""} sur ${e.mots}${n >= e.mots ? " : c'est la bonne longueur" : ""}`; compte.classList.toggle("bon", n >= e.mots);
        const b = $("#corriger"); if (b) b.disabled = n < 5;
      };
      const boutonCorriger = () => { bas.innerHTML = `<button class="gros-bouton" id="corriger" disabled>${e.noter ? "Rendre mon texte" : "Corriger mon texte"}</button>`; $("#corriger").onclick = corriger; etat(); };
      zone.oninput = () => { if (!$("#corriger")) boutonCorriger(); etat(); if (!e.noter) { clearTimeout(attente); attente = setTimeout(() => garder(false), 500); } };
      $("#red-aide", corps)?.addEventListener("click", (ev) => { $$(".red-points small", corps).forEach((x) => { x.hidden = false; }); ev.currentTarget.remove(); });
      function corriger() {
        clearTimeout(attente); zone.blur();
        const t = zone.value.trim(), n = norm(t), fautes = relire(t, e.familier);
        const trouves = e.points.map(([, re, , brut]) => new RegExp(re, "i").test(n) && (!brut || t.includes(brut)));
        points.forEach((li, i) => { li.className = trouves[i] ? "oui" : "non"; $("small", li).hidden = trouves[i]; });
        const manque = trouves.filter((x) => !x).length, court = compterMots(t) < e.mots, ok = !manque && !court;
        bip(ok ? "ok" : "ko"); reagir(ok, $(".portrait", corps));
        if (ok && !ecrit) { ecrit = true; statsSemaine().ecrits++; }
        if (!e.noter) garder(ok);
        const vus = fautes.slice(0, 8); let relu = "", k = 0;
        fautes.forEach((f) => { relu += esc(t.slice(k, f.debut)) + `<mark>${esc(t.slice(f.debut, f.fin))}</mark>`; k = f.fin; });
        relu += esc(t.slice(k));
        const bilan = ok ? (fautes.length ? "Tout y est ! Regarde juste les petites fautes." : "Tout y est, et je ne vois aucune faute. Bravo !")
          : [manque ? `Il manque ${manque === 1 ? "une chose" : `${manque} choses`} de la liste.` : "", court ? `Ton texte est un peu court : vise ${e.mots} mots.` : ""].filter(Boolean).join(" ");
        retour.innerHTML = `<section class="carte-question corrige ${ok ? "ok" : "ko"}">
          <h3>${ok ? ICONE.ok : ICONE.ampoule}<span>${bilan}</span></h3>
          ${fautes.length ? `<p class="red-relu">${relu}</p>
            <ol class="fautes">${vus.map((f) => `<li><p><s>${esc(t.slice(f.debut, f.fin))}</s> <b>${esc(f.mieux)}</b></p><small>${esc(f.pourquoi)}</small></li>`).join("")}</ol>
            ${fautes.length > vus.length ? `<p class="aide-texte">Et ${fautes.length - vus.length} autre${fautes.length - vus.length > 1 ? "s" : ""} : corrige déjà celles-ci.</p>` : ""}` : ""}
          <p class="aide-texte">Je repère les fautes les plus courantes, pas toutes. Compare avec l'exemple.</p>
          <button class="indice" id="red-modele">Voir un texte d'exemple</button>
        </section>`;
        $("#red-modele", retour).onclick = (ev) => {
          ev.currentTarget.outerHTML = `<div class="red-modele"><p class="lec-en">${phrasesLecture(e.modele).map((p) => `<button class="lec-phrase" data-dire="${esc(p)}" data-guide="${guide}">${esc(p)}</button>`).join(" ")}</p><p class="lec-fr">${esc(e.modeleFr)}</p></div>`;
        };
        bas.innerHTML = `${!e.noter && (!ok || fautes.length) ? `<button class="gros-bouton discret" id="ameliorer">Améliorer mon texte</button>` : ""}<button class="gros-bouton" id="ok">Continuer</button>`;
        $("#ameliorer")?.addEventListener("click", () => { bip("tap"); boutonCorriger(); zone.focus({ preventScroll: true }); zone.scrollIntoView({ block: "center", behavior: reduit ? "auto" : "smooth" }); });
        // Dans une leçon, un texte réussi compte dans le score ; un texte incomplet n'enlève rien.
        $("#ok").onclick = () => { bip("tap"); if (!e.noter) garder(true); termine(ok, !!e.noter || ok); };
        if (e.noter) zone.readOnly = true;
        requestAnimationFrame(() => window.scrollTo({ top: retour.getBoundingClientRect().top + window.scrollY - 76, behavior: reduit ? "auto" : "smooth" }));
      }
      boutonCorriger();
    },
    explication({ e, guide, corps, bas, termine }) {
      corps.innerHTML = `${guideBulle(guide, e.texte, { taille: "xl", classe: "grande-bulle" })}
        ${e.exemple ? `<div class="exemple"><span class="pastille douce">${esc(e.exemple.titre || "Exemple")}</span>
          <button class="exemple-en" data-dire="${esc(e.exemple.en)}" data-guide="${guide}">${ICONE.son}<b>${esc(e.exemple.en)}</b></button>
          <p>${esc(e.exemple.fr)}</p></div>` : ""}`;
      bas.innerHTML = `<button class="gros-bouton" id="compris">J'ai compris</button>`;
      $("#compris").onclick = () => { bip("tap"); termine(true); };
    },
    decouverte({ e, guide, corps, bas, termine }) {
      const phrases = e.mots.some((m) => m.ex);
      corps.innerHTML = `${ligneGuide(guide, `Nouveaux mots : <b>${esc(e.titre)}</b>. ${muet() ? `Lis chaque mot${phrases ? ", puis sa phrase" : ""}.` : `Touche chaque carte pour l'écouter${phrases ? ", puis la phrase pour l'entendre en situation" : ""}.`}`)}
        <div class="cartes-decouverte ${phrases ? "avec-phrases" : ""}">${e.mots.map((m, i) => phrases
          ? `<div class="carte-phrase" style="--d:${i * 0.05}s"><button class="carte-mot-d" data-dire="${esc(m.en)}" data-guide="${guide}"><span class="cmd-son">${ICONE.son}</span><b>${esc(m.en)}</b><small>${esc(m.fr)}</small></button>
              <button class="cp-phrase" data-dire="${esc(m.ex)}" data-guide="${guide}"><span>${esc(m.ex)}</span><small>${esc(m.exfr)}</small></button></div>`
          : `<button class="carte-mot-d" style="--d:${i * 0.06}s" data-dire="${esc(m.en)}" data-guide="${guide}">
          <span class="cmd-son">${ICONE.son}</span><b>${esc(m.en)}</b><small>${esc(m.fr)}</small></button>`).join("")}</div>`;
      bas.innerHTML = `<button class="gros-bouton" id="ok">Continuer</button>`;
      $$(".carte-mot-d", corps).forEach((b) => b.addEventListener("click", () => b.classList.add("ecoutee")));
      $("#ok").onclick = () => { bip("tap"); termine(true); };
    },
    qcm({ e, guide, corps, bas, termine }) {
      const ordre = melange(e.choix.map((c, i) => i));
      corps.innerHTML = `${ligneGuide(guide, esc(e.consigne))}
        ${e.audio ? ecouteur(e.audio, guide) : ""}
        <div class="choix">${ordre.map((i) => `<button class="choix-b" data-i="${i}">${esc(e.choix[i])}</button>`).join("")}</div>`;
      choixImmediat({ e, guide, corps, bas, termine, bonneTexte: e.choix[e.bonne] });
    },
    ecoute({ e, guide, corps, bas, termine }) {
      const ordre = melange(e.choix.map((c, i) => i));
      corps.innerHTML = `${ligneGuide(guide, esc(muet() && e.muet ? e.muet.consigne : e.consigne))}<div class="carte-question">${ecouteur(muet() && e.muet ? e.muet.texte : e.en, guide)}</div>
        <div class="choix">${ordre.map((i) => `<button class="choix-b" data-i="${i}">${esc(e.choix[i])}</button>`).join("")}</div>`;
      setTimeout(() => dire(e.en, guide), 350);
      choixImmediat({ e, guide, corps, bas, termine, bonneTexte: e.choix[e.bonne], apres: muet() ? "" : `On a entendu : <b>${esc(e.en)}</b>` });
    },
    ecrire({ e, guide, corps, bas, termine }) {
      corps.innerHTML = `${ligneGuide(guide, esc(e.consigne))}
        <div class="carte-question"><div class="a-traduire">${esc(e.fr)}</div>
        ${champ("saisie", "Écris en espagnol…")}${touches()}
        ${e.indice ? `<button class="indice" id="indice">${ICONE.ampoule} Un indice ?</button>` : ""}</div>`;
      saisieVerifiee({ guide, corps, bas, termine, reponses: e.reponses, ecrit: true });
      $("#indice")?.addEventListener("click", (ev) => { ev.currentTarget.outerHTML = `<p class="indice-texte">${esc(e.indice)}</p>`; });
    },
    dictee({ e, guide, corps, bas, termine }) {
      if (muet()) return memoire(e.en, guide, corps, bas, () => saisieVerifiee({ guide, corps, bas, termine, reponses: [e.en], ecrit: true }));
      corps.innerHTML = `${ligneGuide(guide, esc(e.consigne))}<div class="carte-question">${ecouteur(e.en, guide)}${champ("saisie", "Ce que tu entends…")}${touches()}</div>`;
      setTimeout(() => dire(e.en, guide), 350);
      saisieVerifiee({ guide, corps, bas, termine, reponses: [e.en], ecrit: true });
    },
    trou({ e, guide, corps, bas, termine }) {
      const [avant, apres] = e.phrase.split("___");
      corps.innerHTML = `${ligneGuide(guide, esc(e.consigne))}
        <div class="carte-question"><div class="phrase-trou">${esc(avant)}<input id="saisie" class="champ-trou" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="Mot manquant">${esc(apres)}</div>
        <p class="traduction">${esc(e.fr)}</p>${touches()}</div>`;
      saisieVerifiee({ guide, corps, bas, termine, reponses: e.reponses, ecrit: true, phrase: e.phrase });
    },
    ordre({ e, guide, corps, bas, termine }) {
      const tuiles = melange([...e.mots, ...(e.intrus || [])]);
      corps.innerHTML = `${ligneGuide(guide, esc(e.consigne))}
        <div class="carte-question"><div class="a-traduire">${esc(e.fr)}</div>
        <div class="zone-reponse" aria-label="Ta phrase"></div></div>
        <div class="reserve">${tuiles.map((t, i) => `<button class="tuile" data-i="${i}">${esc(t)}</button>`).join("")}</div>`;
      const zone = $(".zone-reponse", corps), verif = boutonVerifier(bas);
      const choisies = [];
      corps.addEventListener("click", (ev) => {
        const t = ev.target.closest(".tuile"); if (!t) return;
        bip("tap");
        const i = +t.dataset.i;
        if (t.parentElement === zone) { choisies.splice(choisies.indexOf(i), 1); $(`.reserve .tuile[data-i="${i}"]`, corps).classList.remove("prise"); t.remove(); }
        else if (!t.classList.contains("prise")) {
          choisies.push(i); t.classList.add("prise");
          const c = t.cloneNode(true); c.classList.remove("prise"); c.classList.add("pose"); zone.appendChild(c);
        }
        verif.disabled = !choisies.length;
      });
      verif.onclick = () => {
        const ok = norm(choisies.map((i) => tuiles[i]).join(" ")) === norm(e.mots.join(" "));
        corps.classList.add("verrou"); zone.classList.add(ok ? "juste" : "faux");
        feuille(bas, { ok, guide, bonne: e.mots.join(" "), suite: () => termine(ok) });
        if (ok) dire(e.mots.join(" "), guide);
      };
    },
    // Dire la phrase au micro : mots reconnus en vert, les autres en orange. Jamais de pénalité.
    parler({ e, guide, corps, bas, termine }) {
      const parEcrit = () => { memoire(e.en, guide, corps, bas, () => saisieVerifiee({ guide, corps, bas, termine: (ok) => termine(ok, true), reponses: [e.en], ecrit: true })); };
      if (muet() || oralEcrit || !Reco || !navigator.onLine) return parEcrit();
      const passerEcrit = () => { bip("tap"); couperMicro(); oralEcrit = true; parEcrit(); animerBulles(corps); };
      const boutonBas = (texte, action) => { bas.innerHTML = `<button class="gros-bouton discret" id="autre">${texte}</button>`; $("#autre").onclick = action; };
      corps.innerHTML = `${ligneGuide(guide, "À toi de parler ! Écoute, puis touche le micro et dis la phrase.")}
        <div class="carte-question oral">
          <div class="oral-mots">${e.en.split(" ").map((m) => `<button class="oral-mot" data-dire="${esc(m.replace(/[.,!?¡¿]/g, ""))}" data-guide="${guide}">${esc(m)}</button>`).join(" ")}</div>
          <p class="traduction">${esc(e.fr)}</p>
          <div class="oral-boutons">
            <button class="son-lent" data-dire="${esc(e.en)}" data-guide="${guide}" aria-label="Écouter">${ICONE.son}</button>
            <button class="gros-son micro" id="micro" aria-label="Parler">${ICONE.micro}</button>
            <button class="son-lent" data-dire="${esc(e.en)}" data-guide="${guide}" data-lent aria-label="Écouter lentement">${ICONE.tortue}</button>
          </div>
          <p class="oral-etat" aria-live="polite"></p>
        </div>`;
      const bouton = $("#micro", corps), etat = $(".oral-etat", corps), mots = $$(".oral-mot", corps);
      const dis = (html) => { etat.innerHTML = html; };
      let essais = 0;
      dis(D.vu.micro ? "Touche le micro pour parler" : "Touche le micro pour parler.<small>Chrome envoie ta voix à Google pour l'écrire. L'appli ne l'enregistre pas.</small>");
      boutonBas("Je ne peux pas parler", passerEcrit);
      setTimeout(() => { if (bouton.isConnected && !micro) dire(e.en, guide); }, 350);
      // Un mot touché pendant que le micro écoute serait entendu par le micro : on arrête d'abord.
      const repos = () => { bouton.classList.remove("ecoute"); bouton.setAttribute("aria-label", "Parler"); };
      $$("[data-dire]", corps).forEach((b) => b.addEventListener("click", () => { if (micro) { couperMicro(); repos(); dis("Touche le micro pour parler"); } }));
      bouton.onclick = () => {
        if (micro) { try { micro.stop(); } catch (x) { /* déjà arrêté */ } return; } // deuxième appui : j'ai fini
        if (navigator.vibrate) navigator.vibrate(12);
        bouton.classList.add("ecoute"); bouton.setAttribute("aria-label", "J'ai fini"); mots.forEach((m) => m.classList.remove("juste", "faux"));
        dis("Un instant…");
        ecouterMoi({ lang: (G[guide] || G.hugo).voix.lang, debut: () => dis("Je t'écoute… parle !"), enDirect: (t) => dis(`« ${esc(t)} »`), fin: juger });
      };
      function juger({ textes, erreur }) {
        repos();
        if (!textes.length) {
          if (["not-allowed", "service-not-allowed"].includes(erreur)) { dis("Le micro est bloqué.<small>Dans Chrome : Paramètres › Paramètres des sites › Micro, puis autorise " + location.hostname + ".</small>"); boutonBas("Faire à l'écrit", passerEcrit); }
          else if (["network", "language-not-supported", "audio-capture", "start"].includes(erreur)) { dis(erreur === "network" ? "Il faut internet pour cet exercice.<small>Réessaie, ou fais-le à l'écrit.</small>" : "Le micro ne répond pas.<small>Réessaie, ou fais-le à l'écrit.</small>"); boutonBas("Faire à l'écrit", passerEcrit); }
          else dis("Je n'ai rien entendu. Réessaie, un peu plus fort.");
          return;
        }
        D.vu.micro = true; essais++;
        const compte = (r) => r.filter(Boolean).length;
        const { t, r } = textes.map((x) => ({ t: x, r: motsReconnus(e.en, x) })).reduce((a, b) => (compte(b.r) > compte(a.r) ? b : a));
        mots.forEach((m, i) => m.classList.add(r[i] ? "juste" : "faux"));
        if (r.every(Boolean)) {
          const s = statsSemaine(); s.oraux = (s.oraux || 0) + 1; sauver();
          dis("Tous les mots sont compris !"); corps.classList.add("verrou"); bouton.disabled = true;
          feuille(bas, { ok: true, guide, suite: () => termine(true) });
          return;
        }
        sauver(); reagir(false); if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
        const aucun = !r.some(Boolean);
        dis(`J'ai entendu : « ${esc(t)} »<small>${essais >= 3 ? "Tu as bien essayé. Continue quand tu veux." : aucun ? "Réécoute la phrase, puis réessaie." : "Touche un mot orange pour l'écouter, puis réessaie."}</small>`);
        boutonBas("Continuer", () => { bip("tap"); termine(true); });
      }
    },
    paires({ e, guide, corps, bas, termine }) {
      const gauche = melange(e.paires.map((p, i) => i)), droite = melange(e.paires.map((p, i) => i));
      corps.innerHTML = `${ligneGuide(guide, esc(e.consigne))}
        <div class="paires"><div class="col">${gauche.map((i) => `<button class="paire" data-cote="en" data-i="${i}">${esc(e.paires[i][0])}</button>`).join("")}</div>
        <div class="col">${droite.map((i) => `<button class="paire" data-cote="fr" data-i="${i}">${esc(e.paires[i][1])}</button>`).join("")}</div></div>`;
      let sel = null, erreurs = 0, trouvees = 0;
      corps.addEventListener("click", (ev) => {
        const b = ev.target.closest(".paire"); if (!b || b.classList.contains("trouvee")) return;
        if (b.dataset.cote === "en") dire(e.paires[b.dataset.i][0], guide);
        if (!sel || sel.dataset.cote === b.dataset.cote) { $$(".paire.sel", corps).forEach((x) => x.classList.remove("sel")); sel = b; b.classList.add("sel"); bip("tap"); return; }
        if (sel.dataset.i === b.dataset.i) {
          [sel, b].forEach((x) => { x.classList.remove("sel"); x.classList.add("trouvee"); });
          bip("ok"); trouvees++;
          if (trouvees === e.paires.length) { const ok = erreurs === 0; setTimeout(() => feuille(bas, { ok: true, guide, explication: ok ? "" : `${erreurs} petite${erreurs > 1 ? "s" : ""} erreur${erreurs > 1 ? "s" : ""} en route, mais tout est relié !`, suite: () => termine(ok) }), 250); }
        } else {
          erreurs++; bip("ko");
          [sel, b].forEach((x) => { x.classList.remove("sel"); x.classList.remove("secoue"); void x.offsetWidth; x.classList.add("secoue"); });
        }
        sel = null;
      });
    },
  };

  // La dictée en silencieux : on lit la phrase, on la cache, puis on l'écrit de mémoire.
  function memoire(en, guide, corps, bas, ensuite) {
    corps.innerHTML = `${ligneGuide(guide, "Lis, retiens, puis écris de mémoire")}<div class="carte-question">${aLire(en)}</div>`;
    bas.innerHTML = `<button class="gros-bouton" id="cacher">C'est retenu, je l'écris</button>`;
    $("#cacher").onclick = () => { bip("tap"); $(".carte-question", corps).innerHTML = champ("saisie", "De mémoire…") + touches(); ensuite(); };
  }
  function choixImmediat({ e, guide, corps, bas, termine, bonneTexte, apres }) {
    corps.addEventListener("click", (ev) => {
      const b = ev.target.closest(".choix-b"); if (!b || corps.classList.contains("verrou")) return;
      corps.classList.add("verrou");
      const ok = +b.dataset.i === e.bonne;
      b.classList.add(ok ? "juste" : "faux");
      if (!ok) $(`.choix-b[data-i="${e.bonne}"]`, corps).classList.add("juste");
      feuille(bas, { ok, guide, muet: e.type === "ecoute" || !espagnol(bonneTexte, e.choix), bonne: ok ? "" : bonneTexte, explication: [apres, e.aide].filter(Boolean).join("<br>"), suite: () => termine(ok) });
    });
  }
  function saisieVerifiee({ guide, corps, bas, termine, reponses, ecrit }) {
    const input = $("#saisie", corps), verif = boutonVerifier(bas);
    input.addEventListener("input", () => { verif.disabled = !input.value.trim(); });
    input.addEventListener("keydown", (ev) => { if (ev.key === "Enter" && !verif.disabled) verif.click(); });
    setTimeout(() => input.focus({ preventScroll: true }), 400);
    verif.onclick = () => {
      const r = comparer(input.value, reponses), ok = r !== "non";
      input.disabled = true; input.classList.add(ok ? "juste" : "faux");
      if (ok && ecrit) statsSemaine().ecrits++;
      feuille(bas, { ok, presque: ["presque", "accent"].includes(r) && r, guide, bonne: ok ? plusProche(input.value, reponses) : reponses[0], suite: () => termine(ok) });
      if (ok) dire(reponses[0], guide);
      input.blur();
    };
  }

  // ───────────── Fin de leçon / mission ─────────────
  function ecranFin({ q, guide, titre, lignes, retour, encore, mission }) { // encore : pas encore réussi, on encourage sans crier victoire
    plein(true); bip("fini"); if (!encore) confettis();
    const g = G[guide], cri = encore ? "¡Sigue así!" : hasard(g.bravo);
    app.innerHTML = `
      <div class="fin" style="--c:${q ? q.couleur : g.couleur}">
        <div class="fin-guide ${mission && q.guides ? "groupe" : ""}">${ronds(mission ? guidesDe(q) : [guide], "xl")}</div>
        <h1>${esc(titre)}</h1>
        <p class="fin-en"><button class="lien-son" data-dire="${esc(cri)}" data-guide="${guide}">${ICONE.son}<b>${esc(cri)}</b></button> ${mission && q.guides ? "Tes guides sont fiers de toi" : `${esc(g.nom)} ${encore ? "croit en toi" : `est ${g.elle ? "fière" : "fier"} de toi`}`}.</p>
        <div class="fin-stats">${lignes.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
        <a class="gros-bouton blanc" href="${retour}">Continuer</a>
      </div>`;
    setTimeout(() => { if ($(".fin")) { reagir(true); dire(cri, guide); } }, 500); // déjà parti ailleurs : on se tait
  }

  // ───────────── Mission : une vraie conversation ─────────────
  function ecranMission(id) {
    const q = quartier(id); if (!q) return (location.hash = "#/");
    D.dernier = q.id; sauver();
    if (!ENTREES[q.id]) return jouerMission(q);
    noterEntree(q); sceneGuide(q, ENTREES[q.id].mission, "Commencer", () => jouerMission(q));
  }
  function jouerMission(q) {
    plein(true);
    const g = G[q.guide];
    let traduire = false, erreurs = 0;
    const cle = `mission/${q.id}`, marque = P.empreinte(q.mission.lignes), avant = enCours.lire(cle);
    const reprise = avant && avant.marque === marque && avant.i > 0 ? avant : null;
    const messages = []; // la conversation déjà faite, pour la retrouver en revenant
    app.innerHTML = `
      <div class="ecran-mission" style="--c:${q.couleur}">
        <div class="mission-haut">
          <a class="bouton-rond petit" href="#/quartier/${q.id}" aria-label="Quitter">${ICONE.fermer}</a>
          <div class="mission-titre"><small>${esc(q.mission.lieu)}</small><b>${esc(q.mission.titre)}</b></div>
          ${boutonSon()}
          <button class="bascule" id="traduire" aria-pressed="false">FR</button>
        </div>
        <div class="mission-scene">${decorLieu(q.dessin)}${q.guides ? `<div class="mission-groupe">${ronds(q.guides, "m")}</div>` : portrait(q.guide, "xl")}<div class="mission-nom"><b>${q.guides ? "Tous les quatre" : g.nom}</b><small>${esc(q.mission.role || g.role)}</small></div></div>
        ${reprise ? bandeReprise() : ""}
        <div class="fil" aria-live="polite"></div>
        <div class="mission-bas"></div>
      </div>`;
    const fil = $(".fil"), bas = $(".mission-bas");
    $("#traduire").onclick = (ev) => { traduire = !traduire; ev.currentTarget.setAttribute("aria-pressed", traduire); $(".ecran-mission").classList.toggle("avec-fr", traduire); };
    const defile = () => requestAnimationFrame(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduit ? "auto" : "smooth" }));
    const dansBulle = (en, fr, qui, texte) => `${q.guides ? `<span class="msg-qui">${portrait(qui, "xs")}${esc(G[qui].nom)}</span>` : ""}<button class="msg-en" data-dire="${esc(en)}" data-guide="${qui}">${ICONE.son}${texte}</button>${fr ? `<small class="msg-fr">${esc(fr)}</small>` : ""}`;
    const bulleGuide = (en, fr, qui = q.guide) => new Promise((res) => {
      messages.push(["guide", en, fr, qui]);
      const t = document.createElement("div"); t.className = "msg guide-msg ecrit"; t.innerHTML = `<span class="points"><i></i><i></i><i></i></span>`;
      fil.appendChild(t); defile();
      setTimeout(() => {
        t.classList.remove("ecrit");
        t.innerHTML = dansBulle(en, fr, qui, `<span class="tape" data-texte="${esc(en)}"></span>`);
        animerBulles(t); dire(en, qui); defile(); setTimeout(res, 300);
      }, reduit ? 50 : 700);
    });
    const bulleMoi = (en) => { messages.push(["moi", en]); const m = document.createElement("div"); m.className = "msg moi-msg"; m.textContent = en; fil.appendChild(m); defile(); };
    const conseil = (txt) => { messages.push(["conseil", txt]); const c = document.createElement("div"); c.className = "msg conseil"; c.innerHTML = `${ICONE.ampoule}<span>${esc(txt)}</span>`; fil.appendChild(c); defile(); };

    let i = 0;
    if (reprise) {
      ({ i, erreurs } = reprise);
      reprise.messages.forEach(([type, a, b, c]) => {
        if (type === "moi") return bulleMoi(a);
        if (type === "conseil") return conseil(a);
        const t = document.createElement("div"); t.className = "msg guide-msg"; t.innerHTML = dansBulle(a, b, c, `<span>${esc(a)}</span>`); fil.appendChild(t); messages.push([type, a, b, c]);
      });
      $("#recommencer").onclick = () => { bip("tap"); taire(); enCours.oublier(cle); jouerMission(q); };
    }
    async function suite() {
      if (!fil.isConnected) return; // on a quitté pendant que la guide parlait : la mission reprendra ici
      if (i >= q.mission.lignes.length) {
        const premiere = !D.missions[q.id]; enCours.oublier(cle);
        D.missions[q.id] = { date: iso(), erreurs: premiere ? erreurs : Math.min(erreurs, D.missions[q.id].erreurs ?? erreurs) }; statsSemaine().lecons++; pratique();
        const idx = Q.indexOf(q), prochain = Q[idx + 1] && Q[idx + 1].ville === q.ville ? Q[idx + 1] : null, test = !prochain && villeFinie(villeDe(q)) && !testReussi(villeDe(q));
        setTimeout(() => ecranFin({ q, guide: q.guide, mission: true, titre: "Mission réussie !", lignes: [
          [String(q.mission.lignes.filter((l) => l.qui === "moi").length), "répliques en espagnol"],
          [erreurs ? String(erreurs) : "0", erreurs ? "petites gaffes (ça arrive à tout le monde)" : "gaffe : parfait"],
          ...(premiere && test ? [["Test", `de niveau ${q.ville} : à toi de jouer !`]] : []),
        ], retour: premiere && (prochain || test) ? "#/" : `#/quartier/${q.id}` }), 600);
        return;
      }
      const l = q.mission.lignes[i++];
      if (l.qui === "moi" && messages.length) enCours.garder(cle, { marque, i: i - 1, erreurs, messages, part: (i - 1) / q.mission.lignes.length });
      if (l.qui === "guide") { await bulleGuide(l.en, l.fr, l.par); suite(); return; }
      if (l.choix) {
        setTimeout(defile, 50);
        bas.innerHTML = `<p class="ta-reponse">Ta réponse</p><div class="choix">${melange(l.choix.map((c, k) => k)).map((k) => `<button class="choix-b" data-k="${k}">${esc(l.choix[k].en)}</button>`).join("")}</div>`;
        bas.onclick = async (ev) => {
          const b = ev.target.closest(".choix-b"); if (!b || b.disabled) return;
          const c = l.choix[+b.dataset.k];
          bas.onclick = null; const b2 = $(".reprise"); if (b2) b2.remove(); bulleMoi(c.en); dire(c.en, "hugo"); bas.innerHTML = "";
          bip(c.ok ? "ok" : "ko"); reagir(c.ok);
          await new Promise((r) => setTimeout(r, 600));
          await bulleGuide(c.reaction, c.fr, l.par);
          if (c.explication) conseil(c.explication);
          if (!c.ok) { erreurs++; i--; setTimeout(suite, 400); return; }
          suite();
        };
      } else if (l.libre) {
        setTimeout(defile, 50);
        bas.innerHTML = `<p class="ta-reponse">${esc(l.libre.consigne)}</p><div class="ligne-saisie">${champ("libre", "En espagnol…")}<button class="gros-bouton rond" id="envoyer" aria-label="Envoyer" disabled>${ICONE.jouer}</button></div>${touches()}`;
        const input = $("#libre"), env = $("#envoyer");
        setTimeout(() => input.focus({ preventScroll: true }), 300);
        input.oninput = () => { env.disabled = !input.value.trim(); };
        input.onkeydown = (ev) => { if (ev.key === "Enter" && !env.disabled) env.click(); };
        env.onclick = async () => {
          const val = input.value.trim(), ok = new RegExp(l.libre.modele, "i").test(norm(val));
          const b2 = $(".reprise"); if (b2) b2.remove(); bas.innerHTML = ""; bulleMoi(val); bip(ok ? "ok" : "ko"); reagir(ok);
          await new Promise((r) => setTimeout(r, 500));
          if (ok) { statsSemaine().ecrits++; await bulleGuide(l.libre.reaction, l.libre.fr, l.par); suite(); }
          else { erreurs++; await bulleGuide("¿Perdón?", "", l.par); conseil(`Essaie par exemple : ${l.libre.exemple}`); i--; setTimeout(suite, 300); }
        };
      }
    }
    setTimeout(suite, 500);
  }

  // ───────────── Révision espacée en jeu ─────────────
  function ecranRevision() {
    plein(false); ongletActif("revision");
    const dues = cartesDues(), toutes = Object.values(D.cartes);
    const parBoite = [0, 0, 0, 0];
    toutes.forEach((c) => parBoite[c.boite >= 5 ? 3 : c.boite >= 3 ? 2 : c.boite >= 1 ? 1 : 0]++);
    const demain = toutes.filter((c) => c.prochaine === ajout(1)).length;
    app.innerHTML = `
      <header class="entete" style="--c:#1fa37e"><div><h1>Révision</h1><p>Les mots reviennent juste avant que tu les oublies.</p></div></header>
      <div class="rev-guide">${guideBulle("hugo", !toutes.length ? "Ton carnet est vide pour l'instant. Termine une leçon : ses mots arrivent ici." : dues.length ? `${dues.length} mot${dues.length > 1 ? "s" : ""} t'attend${dues.length > 1 ? "ent" : ""} aujourd'hui. Environ ${Math.max(1, Math.round(dues.length / 6))} minute${dues.length > 9 ? "s" : ""}.` : `Rien à réviser aujourd'hui, tout est à jour !${demain ? ` Demain : ${demain} mot${demain > 1 ? "s" : ""}.` : ""}`, { taille: "xl" })}</div>
      <div class="rev-actions">
        ${dues.length ? `<a class="gros-bouton" href="#/jeu/dues">Réviser ${Math.min(dues.length, 15)} carte${dues.length > 1 ? "s" : ""}</a>` : ""}
        ${toutes.length >= 4 ? `<a class="gros-bouton ${dues.length ? "secondaire" : ""}" href="#/jeu/libre">Entraînement libre</a>` : ""}
        ${Reco && !muet() && phrasesOrales().length >= 3 ? `<a class="gros-bouton secondaire" href="#/parler">${ICONE.micro} Parler : 5 phrases</a>` : ""}
        ${!toutes.length ? `<a class="gros-bouton" href="#/">Aller à la première leçon</a>` : ""}
      </div>
      
      ${packs.carte()}
      <section class="boites">
        <h2>Ton carnet : ${toutes.length} mot${toutes.length > 1 ? "s" : ""}</h2>
        <div class="boites-grille">
          ${[["Nouveaux", "#ff7a59"], ["En cours", "#ffb648"], ["Bien partis", "#2d9cdb"], ["Maîtrisés", "#1fa37e"]].map(([t, c], k) => `<div class="boite" style="--c:${c}"><b>${parBoite[k]}</b><span>${t}</span></div>`).join("")}
        </div>
        <div class="liste-carnet">${toutes.sort((a, b) => a.en.localeCompare(b.en)).map((c) => `<button class="mot-ligne" data-dire="${esc(c.en)}"><span><b>${esc(c.en)}</b><small>${esc(c.fr)}</small></span><i class="niv niv-${Math.min(c.boite, 7)}" aria-label="Niveau ${c.boite}"></i></button>`).join("")}</div>
      </section>`;
    animerBulles();
  }

  // Entraînement à l'oral : 5 phrases du carnet à dire au micro.
  const phrasesOrales = () => Object.values(D.cartes).filter((c) => c.ex && c.exfr && c.ex.split(" ").length <= 7 && /^[\p{L} ,.!?¡¿-]+$/u.test(c.ex));
  function ecranParler() {
    const cartes = melange(phrasesOrales()).slice(0, 5); if (!cartes.length) return (location.hash = "#/revision");
    const avant = statsSemaine().oraux || 0;
    jouerSerie({ q: Q[0], guide: "hugo", titre: "Parler", decor: "salon", retour: "#/revision", etapes: cartes.map((c) => ({ type: "parler", en: c.ex, fr: c.exfr })), fin: ({ duree }) => {
      pratique();
      const dites = (statsSemaine().oraux || 0) - avant;
      ecranFin({ guide: "hugo", titre: "Bien parlé !", lignes: [[`${dites}/${cartes.length}`, "phrases comprises en entier"], [String(duree), "minute(s), ta journée compte"]], retour: "#/revision" });
    } });
  }

  // Une session de jeu : cartes variées selon le niveau de chaque mot.
  function jeuCartes(mode) {
    let cartes;
    if (mode === "flemme") {
      cartes = melange(cartesDues()).slice(0, 4);
      if (cartes.length < 4) cartes = cartes.concat(melange(Object.values(D.cartes).filter((c) => !cartes.includes(c))).slice(0, 4 - cartes.length));
      if (cartes.length < 4) return flemmeDecouverte();
    } else if (mode === "dues") cartes = melange(cartesDues()).slice(0, 15);
    else cartes = melange(Object.values(D.cartes)).slice(0, 10);
    if (!cartes.length) return (location.hash = "#/revision");

    plein(true);
    const tous = Object.values(D.cartes);
    const file = cartes.map((c) => ({ c, deja: false }));
    let pos = 0, combo = 0, bons = 0;
    const debut = Date.now();
    app.innerHTML = `
      <div class="jeu">
        ${decorLieu("salon")}
        <div class="lecteur-haut">
          <a class="bouton-rond petit" href="${mode === "flemme" ? "#/" : "#/revision"}" aria-label="Quitter">${ICONE.fermer}</a>
          <div class="barre"><i></i></div>
          ${boutonSon()}
          <div class="combo" aria-live="polite"></div>
        </div>
        <div class="jeu-guide">${portrait("hugo", "l")}<span class="jeu-titre">${mode === "flemme" ? "Mode flemme · 1 minute" : "Révision"}</span></div>
        <div class="jeu-corps"></div>
        <div class="lecteur-bas"></div>
      </div>`;
    const corps = $(".jeu-corps"), bas = $(".lecteur-bas"), barre = $(".barre i"), comboEl = $(".combo");

    function suivante() {
      barre.style.width = `${(Math.min(pos, cartes.length) / cartes.length) * 100}%`;
      if (pos >= file.length) return finJeu();
      const { c } = file[pos];
      const leurres = melange(tous.filter((x) => x.en !== c.en && x.fr !== c.fr)).slice(0, 2);
      // Plus le mot est connu, plus l'exercice demande de le produire soi-même.
      const type = c.boite <= 0 ? "ecoute-fr" : c.boite === 1 ? hasard(["ecoute-fr", "fr-en"]) : c.boite === 2 ? hasard(["fr-en", "ecrire"]) : hasard(muet() ? ["ecrire"] : ["ecrire", "dictee", "ecrire"]);
      corps.innerHTML = ""; bas.innerHTML = "";
      const carte = document.createElement("div"); carte.className = "carte-jeu entre"; corps.appendChild(carte);
      const repondre = (ok, bonne, presque, ecrit) => {
        if (!file[pos].deja) { noterCarte(c, ok); if (ok) bons++; }
        if (!ok && !file[pos].deja) file.push({ c, deja: true });
        combo = ok ? combo + 1 : 0;
        comboEl.innerHTML = combo >= 2 ? `<span class="combo-in">x${combo}</span>` : "";
        sauver();
        feuille(bas, { ok, guide: "hugo", presque, bonne: ok ? ecrit : bonne, muet: true, suite: () => { pos++; suivante(); } });
        carte.classList.add(ok ? "gagne" : "rate");
      };
      if (type === "ecoute-fr" || type === "fr-en") {
        const vers = type === "ecoute-fr" ? "fr" : "en";
        const options = melange([c, ...leurres]);
        carte.innerHTML = type === "ecoute-fr"
          ? `<p class="cj-consigne">Que veut dire…</p><button class="cj-mot" data-dire="${esc(c.en)}">${ICONE.son}<b>${esc(c.en)}</b></button>${c.ex ? `<button class="cj-phrase" data-dire="${esc(c.ex)}">${esc(c.ex)}</button>` : ""}`
          : `<p class="cj-consigne">Comment dit-on en espagnol…</p><div class="cj-mot fr"><b>${esc(c.fr)}</b></div>${c.exfr ? `<p class="cj-phrase">${esc(c.exfr)}</p>` : ""}`;
        if (leurres.length < 2) { // carnet trop petit : on passe en mode « je savais »
          carte.innerHTML += `<button class="retourner">Voir la réponse</button>`;
          $(".retourner", carte).onclick = (ev) => { ev.currentTarget.outerHTML = `<p class="cj-reponse">${esc(vers === "fr" ? c.fr : c.en)}</p>`; bas.innerHTML = `<div class="duo-boutons"><button class="gros-bouton orange" id="non">Pas su</button><button class="gros-bouton vert" id="oui">Je savais</button></div>`; $("#non").onclick = () => repondre(false, c.en); $("#oui").onclick = () => repondre(true); };
        } else {
          carte.innerHTML += `<div class="choix">${options.map((o) => `<button class="choix-b" data-en="${esc(o.en)}">${esc(vers === "fr" ? o.fr : o.en)}</button>`).join("")}</div>`;
          carte.addEventListener("click", (ev) => {
            const b = ev.target.closest(".choix-b"); if (!b || carte.classList.contains("verrou")) return;
            carte.classList.add("verrou");
            const ok = b.dataset.en === c.en; b.classList.add(ok ? "juste" : "faux");
            if (!ok) carte.querySelector(`.choix-b[data-en="${CSS.escape(c.en)}"]`).classList.add("juste");
            dire(c.en, "hugo"); repondre(ok, ok ? "" : `${c.en} = ${c.fr}`);
          });
        }
        if (type === "ecoute-fr") setTimeout(() => dire(c.en, "hugo"), 300);
      } else {
        const dictee = type === "dictee";
        carte.innerHTML = dictee
          ? `<p class="cj-consigne">Écoute et écris le mot</p>${ecouteur(c.en, "hugo")}${champ("saisie", "En espagnol…")}${touches()}`
          : `<p class="cj-consigne">Écris en espagnol</p><div class="cj-mot fr"><b>${esc(c.fr)}</b></div>${c.exfr ? `<p class="cj-phrase">${esc(c.exfr)}</p>` : ""}${champ("saisie", "En espagnol…")}${touches()}`;
        if (dictee) setTimeout(() => dire(c.en, "hugo"), 300);
        const input = $("#saisie", carte), verif = boutonVerifier(bas);
        setTimeout(() => input.focus({ preventScroll: true }), 350);
        input.oninput = () => { verif.disabled = !input.value.trim(); };
        input.onkeydown = (ev) => { if (ev.key === "Enter" && !verif.disabled) verif.click(); };
        verif.onclick = () => {
          const reps = [c.en.replace(/[…?¿!¡]/g, "").trim()];
          const r = comparer(input.value, reps), ok = r !== "non";
          input.disabled = true; input.classList.add(ok ? "juste" : "faux"); input.blur();
          if (ok) statsSemaine().ecrits++;
          dire(c.en, "hugo"); repondre(ok, ok ? "" : `${c.en} = ${c.fr}`, r !== "ok" && ok ? r : "", c.en);
        };
      }
    }
    rejouer = () => { if (pos < file.length && !$(".feuille", bas)) suivante(); };
    function finJeu() {
      pratique();
      const prochains = Object.values(D.cartes).filter((x) => x.prochaine > iso()).sort((a, b) => a.prochaine.localeCompare(b.prochaine));
      const quand = prochains[0] ? ecart(iso(), prochains[0].prochaine) : 0;
      ecranFin({ guide: "hugo", titre: mode === "flemme" ? "Minute validée !" : "Révision terminée !", lignes: [
        [`${bons}/${cartes.length}`, "cartes sues du premier coup"],
        [String(Math.max(1, Math.round((Date.now() - debut) / 60000))), "minute(s), ta journée compte"],
        [quand <= 1 ? "Demain" : `${quand} j`, "prochaine révision"],
      ], retour: mode === "flemme" ? "#/" : "#/revision" });
    }
    suivante();
  }

  // Mode flemme sans carnet : on découvre 3 mots et on les écoute.
  function flemmeDecouverte() {
    const suite = prochaineEtape();
    const q = suite ? suite.q : Q[0];
    const l = suite && suite.l ? suite.l : q.lecons[0];
    const mots = l.etapes.find((e) => e.type === "decouverte").mots.slice(0, 3);
    jouerSerie({ q, guide: "hugo", titre: "Mode flemme", decor: "salon", etapes: [
      { type: "decouverte", titre: "3 mots, c'est tout", mots },
      { type: "ecoute", en: mots[0].en, consigne: "Écoute. Ça veut dire quoi ?", choix: [mots[0].fr, mots[1].fr, mots[2].fr], bonne: 0 },
    ], fin: () => {
      mots.forEach((m) => { if (!D.cartes[m.en]) D.cartes[m.en] = { en: m.en, fr: m.fr, q: q.id, boite: 0, prochaine: ajout(1), vues: 0, ok: 0 }; });
      pratique();
      ecranFin({ q, guide: "hugo", titre: "Minute validée !", lignes: [["3", "nouveaux mots dans ton carnet"], ["1", "minute, ta journée compte"]], retour: "#/" });
    } });
  }

  // ───────────── Test de niveau de fin de ville ─────────────
  function ecranTest(niveau) {
    const V = VILLES.find((v) => v.id === niveau); if (!V) return (location.hash = "#/");
    const qs = Q.filter((q) => q.ville === V.id);
    if (!qs.length || !(window.TESTS[V.id] || []).length) return (location.hash = "#/");
    const cle = `test/${V.id}`, avant = enCours.lire(cle); // un test quitté au milieu reprend avec les mêmes questions
    const mots = melange(qs.flatMap(motsDe));
    const avecEx = mots.filter((m) => m.ex);
    const banque = window.TESTS[V.id] || [], tirer = (type) => melange(banque.filter((e) => e.type === type))[0], ecrit = tirer("redaction"), ecoute = tirer("dialogue");
    const etapes = [{ type: "explication", texte: `Le test de niveau ${V.id} : ${ecoute ? "une vingtaine de questions, une conversation à écouter et un texte à écrire," : `20 questions${ecrit ? " et un petit texte à écrire," : ""}`} sur tout ce que tu as vu à ${V.nom}. Pas de stress : pas de deuxième chance pendant le test, mais tu peux le repasser quand tu veux. À 70 % de bonnes réponses, tu es ${V.id} et le train t'attend !` }];
    mots.slice(0, 6).forEach((m, i) => { const autres = [...new Set(mots.slice(6).map((x) => x.fr))].filter((f) => f !== m.fr); etapes.push({ type: "ecoute", en: m.en, consigne: "Écoute. Ça veut dire quoi ?", choix: [m.fr, autres[i * 2], autres[i * 2 + 1]], bonne: 0 }); });
    avecEx.map((m) => ({ m, t: trouDans(m) })).filter((x) => x.t).slice(6, 11).forEach(({ m, t }) => etapes.push({ type: "trou", consigne: "Complète la phrase", phrase: t.phrase, fr: m.exfr, reponses: [t.reponse, m.en] }));
    melange(banque.filter((e) => !["redaction", "dialogue"].includes(e.type))).slice(0, V.id > "A2" ? 8 : 5).forEach((e) => etapes.push(e));
    const courtes = avecEx.filter((m) => m.ex.split(" ").length <= 6);
    courtes.slice(0, 2).forEach((m) => etapes.push({ type: "dictee", en: m.ex, consigne: "Écoute et écris la phrase" }));
    courtes.slice(2, 4).forEach((m) => etapes.push({ type: "ordre", consigne: "Remets les mots dans l'ordre", fr: m.exfr, mots: m.ex.split(" ") }));
    if (ecoute) { etapes.push(ecoute); ecoute.questions.forEach(([x, choix]) => etapes.push({ type: "qcm", consigne: x, choix, bonne: 0 })); }
    if (ecrit) etapes.push({ ...ecrit, noter: true });
    const q0 = { ...qs[qs.length - 1], couleur: V.couleur }, suivante = VILLES[VILLES.indexOf(V) + 1], prete = suivante && Q.some((q) => q.ville === suivante.id);
    jouerSerie({ q: q0, guide: "hugo", etapes: (avant && avant.etapes) || etapes, titre: `Test ${V.id}`, cle, tirage: true, recommencer: () => ecranTest(niveau), sansRattrapage: true, decor: "train", fin: (res) => {
      const avant = D.tests[V.id];
      if (!avant || res.precision >= avant.score) D.tests[V.id] = { score: res.precision, date: iso() };
      pratique();
      const ok = res.precision >= 70, presque = res.precision >= 55;
      ecranFin({ q: { ...q0, couleur: V.fonce || V.couleur }, guide: "hugo", encore: !ok, titre: ok ? `Tu es ${V.id} !` : presque ? `Presque ${V.id} !` : `En route vers ${V.id}`, lignes: [
        [`${res.precision} %`, "de bonnes réponses"],
        [ok ? "Validé" : "70 %", ok ? `niveau ${V.id} estimé` : "pour valider le niveau"],
        [ok ? (suivante ? "Train" : "Bravo") : "Révise", ok ? (prete ? `prêt à partir pour ${suivante.nom}` : suivante ? `${suivante.nom} arrive à la prochaine vague` : "tout est fini") : "puis retente le test quand tu veux"],
      ], retour: ok && prete ? `#/ville/${suivante.id}` : "#/" });
    } });
  }
  function niveauEstime() {
    let n = null; for (const v of VILLES) { if (testReussi(v)) n = v.id; else break; } return n;
  }

  // ───────────── Progrès ─────────────
  function ecranProgres() {
    plein(false); ongletActif("progres");
    const toutesLecons = Q.flatMap((q) => q.lecons), faites = toutesLecons.filter((l) => D.lecons[l.id]).length;
    const missions = Q.filter((q) => D.missions[q.id]).length;
    const est = niveauEstime(), vc = VILLES.find((v) => v.id === villeCourante()), qv = Q.filter((q) => q.ville === vc.id);
    const pv = Math.round(((qv.reduce((a, q) => a + nbFaites(q) + (D.missions[q.id] ? 1 : 0), 0) + (testReussi(vc) ? 1 : 0)) / (qv.reduce((a, q) => a + q.lecons.length + 1, 0) + 1)) * 100);
    const cartes = Object.values(D.cartes), maitrises = cartes.filter((c) => c.boite >= 4).length;
    const cumul = Object.values(D.semaines).reduce((a, s) => { for (const k in s) a[k] = (a[k] || 0) + s[k]; return a; }, {});
    const comp = [
      ["Lire", Math.min(100, Math.round((faites / Q.filter((q) => VILLES.findIndex((v) => v.id === q.ville) <= VILLES.indexOf(vc)).flatMap((q) => q.lecons).length) * 100))],
      ["Écrire", Math.min(100, Math.round(((cumul.ecrits || 0) / 120) * 100))],
      ["Écouter", Math.min(100, Math.round(((cumul.ecoutes || 0) / 200) * 100))],
      ["Parler", Math.min(100, Math.round(((cumul.oraux || 0) / 100) * 100))],
    ];
    // Calendrier des 5 dernières semaines (lundi → dimanche).
    const auj = new Date(), lundi = new Date(auj); lundi.setDate(auj.getDate() - ((auj.getDay() || 7) - 1) - 28);
    const cases = Array.from({ length: 35 }, (_, k) => { const d = new Date(lundi); d.setDate(lundi.getDate() + k); const j = iso(d); return { j, fait: D.jours.includes(j), futur: j > iso(), auj: j === iso() }; });
    const niveaux = ["A1", "A2", "B1", "B2", "C1", "C2"];
    app.innerHTML = `
      <header class="entete"><div><h1>Tes progrès</h1><p>Objectif : une série sans sous-titres.</p></div></header>
      <section class="chemin-niveaux">
        ${niveaux.map((n) => `<div class="niv-etape ${n === vc.id ? "en-cours" : ""} ${D.tests[n] && D.tests[n].score >= 70 ? "valide" : ""}"><span>${n}</span>${n === vc.id ? `<i style="--p:${pv}%"></i>` : ""}</div>`).join(`<b class="niv-trait"></b>`)}
        <p class="niv-estime">${est ? `Niveau estimé : <b>tu es ${est}</b>` : `Niveau estimé : <b>en route vers ${vc.id}</b>`}</p>
        <p>${esc(vc.nom)} (${vc.id}) : <b>${pv} %</b> du chemin${D.tests[vc.id] ? ` · meilleur test : ${D.tests[vc.id].score} %` : ""}</p>
      </section>
      <section class="tuiles-stats">
        <div><b>${chaine()}</b><span>jours d'affilée<br><small>(repos inclus)</small></span></div>
        <div><b>${new Set(D.jours).size}</b><span>jours de pratique au total</span></div>
        <div><b>${cartes.length}</b><span>mots dans ton carnet</span></div>
        <div><b>${maitrises}</b><span>mots maîtrisés</span></div>
      </section>
      <section class="carte-blanche">
        <h2>Ce mois-ci</h2>
        <div class="calendrier">${["L", "M", "M", "J", "V", "S", "D"].map((j) => `<span class="cal-tete">${j}</span>`).join("")}${cases.map((c) => `<span class="cal ${c.fait ? "fait" : ""} ${c.futur ? "futur" : ""} ${c.auj ? "auj" : ""}" title="${c.j}"></span>`).join("")}</div>
        <p class="aide-texte">Les jours vides ne sont pas des échecs : ce sont des jours de repos.</p>
      </section>
      <section class="carte-blanche">
        <h2>Compétences</h2>
        ${comp.map(([t, p]) => `<div class="competence"><div><b>${t}</b><span>${p} %</span></div><div class="jauge"><i style="width:${p}%"></i></div></div>`).join("")}
      </section>`;
  }

  // ───────────── Plus : réglages, sauvegarde, crédits ─────────────
  function ecranPlus() {
    plein(false); ongletActif("plus");
    app.innerHTML = `
      <header class="entete" style="--c:#2d7fd1"><div><h1>Réglages</h1><p>Tout reste dans ton téléphone.</p></div></header>
      <section class="carte-blanche">
        <h2>La voix espagnole</h2>
        <p class="aide-texte">Des voix enregistrées en espagnol d'Espagne. Celles de tes villes ouvertes se rangent dans le téléphone et marchent hors ligne. S'il en manque une, la synthèse vocale prend le relais.</p>
        <div class="segment">${[["0.7", "Lente"], ["0.9", "Normale"], ["1.05", "Rapide"]].map(([v, t]) => `<button data-vitesse="${v}" class="${String(D.reglages.vitesse) === v ? "oui" : ""}">${t}</button>`).join("")}</div>
        <label class="etiquette" for="voix">Voix de secours</label>
        <select id="voix" class="champ"><option value="">Automatique (espagnole)</option>${voixListe.map((v) => `<option ${D.reglages.voix === v.name ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select>
        <button class="gros-bouton secondaire" data-dire="¡Hola! Mucho gusto. ¡Bienvenido a la ciudad!" data-guide="hugo">${ICONE.son} Tester la voix</button>
      </section>
      <section class="carte-blanche">
        <h2>Mode silencieux</h2>
        <p class="aide-texte">Pour le bus, le bureau ou le soir : aucun son, aucun micro. Les exercices où tu écoutes ou parles se font à lire ou à écrire. Tu peux aussi le changer avec le haut-parleur, à l'accueil et dans les leçons.</p>
        <div class="segment">${[["0", "Avec le son"], ["1", "Silencieux"]].map(([v, x]) => `<button data-silence="${v}" class="${(muet() ? "1" : "0") === v ? "oui" : ""}">${x}</button>`).join("")}</div>
      </section>
      <section class="carte-blanche">
        <h2>Sons et vibrations</h2>
        <div class="segment">${[["1", "Activés"], ["0", "Coupés"]].map(([v, t]) => `<button data-sons="${v}" class="${(D.reglages.sons ? "1" : "0") === v ? "oui" : ""}">${t}</button>`).join("")}</div>
      </section>
      <section class="carte-blanche" id="carte-rappel"></section>
      <section class="carte-blanche">
        <h2>Sauvegarde</h2>
        <p class="aide-texte">Pour changer de téléphone : enregistre un fichier, puis récupère-le sur l'autre appareil.</p>
        <button class="gros-bouton" id="sauver">Enregistrer une sauvegarde</button>
        <label class="gros-bouton secondaire">Récupérer une sauvegarde<input type="file" id="fichier" accept="application/json,.json" hidden></label>
      </section>
      <section class="carte-blanche">
        <h2>Les guides</h2>
        ${Object.entries(G).map(([k, g]) => `<div class="guide-ligne">${portrait(k, "s")}<div><b>${g.nom}</b><small>${esc(g.roles || g.role)}</small></div></div>`).join("")}
        <a class="lien" href="#/credits">Crédits</a>
      </section>`;
    carteRappel();
    $$("[data-vitesse]").forEach((b) => (b.onclick = () => { D.reglages.vitesse = +b.dataset.vitesse; sauver(); ecranPlus(); }));
    $$("[data-silence]").forEach((b) => (b.onclick = () => { if ((b.dataset.silence === "1") !== muet()) { basculerMuet(); ecranPlus(); } }));
    $$("[data-sons]").forEach((b) => (b.onclick = () => { D.reglages.sons = b.dataset.sons === "1"; sauver(); ecranPlus(); }));
    $("#voix").onchange = (e) => { D.reglages.voix = e.target.value; sauver(); if (!muet() && !sansVoix()) prononcer("¡Hola! Mucho gusto. ¡Bienvenido a la ciudad!", "hugo", { telephone: true }); }; // on entend la voix choisie
    $("#sauver").onclick = () => {
      const blob = new Blob([JSON.stringify({ appli: "espagnol", date: iso(), donnees: D })], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `espagnol-sauvegarde-${iso()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $("#fichier").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then((t) => {
        const s = JSON.parse(t);
        if (s.appli !== "espagnol" || !s.donnees) throw new Error();
        if (!confirm(`Remplacer ta progression par la sauvegarde du ${s.date} ?`)) return;
        D = Object.assign(structuredClone(DEFAUT), s.donnees); D.reglages = Object.assign({}, DEFAUT.reglages, D.reglages); brut = lireBrut(); sauver(); copier(); toast("Sauvegarde récupérée !"); location.hash = "#/";
      }).catch(() => alert("Ce fichier n'est pas une sauvegarde de l'appli Espagnol."));
    };
  }

  // ───────────── Rappel du soir ─────────────
  // Le service worker n'a pas accès à localStorage : on lui laisse la date du dernier jour pratiqué dans un petit cache.
  function noterPourRappel() {
    try { caches.open("espagnol-etat").then((c) => c.put("dernier-jour", new Response([...D.jours].sort().pop() || ""))).catch(() => {}); } catch (e) { /* pas de cache ici (aperçu) : pas de rappel non plus */ }
  }
  noterPourRappel();
  const CLE_RAPPEL = "espagnol-rappel"; // à part : ce code est propre à ce téléphone, il ne va pas dans la sauvegarde
  const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const attendre = (p, ms) => Promise.race([p, new Promise((_, non) => setTimeout(() => non(new Error("délai")), ms))]);
  async function activerRappel() {
    if (!("Notification" in window) || !("serviceWorker" in navigator)) throw new Error("Ce navigateur ne gère pas les notifications. Ouvre l'appli avec Chrome.");
    if (await Notification.requestPermission() !== "granted") throw new Error("Les notifications sont bloquées pour l'appli. Autorise-les dans les paramètres de Chrome, puis réessaie.");
    const reg = await attendre(navigator.serviceWorker.ready, 8000).catch(() => { throw new Error("L'appli doit être ouverte en ligne une première fois pour activer le rappel."); });
    try { await reg.periodicSync.register("rappel", { minInterval: 12 * 36e5 }); } catch (e) { /* réservé à l'appli installée sur Chrome */ }
    if (!reg.pushManager) throw new Error("Ce navigateur ne gère pas les rappels. Ouvre l'appli avec Chrome.");
    const cles = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const publique = await crypto.subtle.exportKey("raw", cles.publicKey);
    const ancien = await reg.pushManager.getSubscription(); if (ancien) await ancien.unsubscribe();
    const abo = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: publique }).catch(() => { throw new Error("Le téléphone n'a pas pu s'abonner au rappel. Vérifie la connexion et réessaie."); });
    const code = btoa(JSON.stringify({ adresse: abo.endpoint, publique: b64url(publique), privee: await crypto.subtle.exportKey("jwk", cles.privateKey), fuseau: Intl.DateTimeFormat().resolvedOptions().timeZone }));
    localStorage.setItem(CLE_RAPPEL, code);
  }
  async function arreterRappel() {
    localStorage.removeItem(CLE_RAPPEL);
    const reg = await navigator.serviceWorker.getRegistration(); if (!reg) return;
    try { await reg.periodicSync.unregister("rappel"); } catch (e) { /* pas disponible */ }
    const abo = reg.pushManager && await reg.pushManager.getSubscription(); if (abo) await abo.unsubscribe();
  }
  function carteRappel(erreur) {
    const box = $("#carte-rappel"); if (!box) return;
    let code = null; try { code = localStorage.getItem(CLE_RAPPEL); } catch (e) { /* stockage bloqué */ }
    box.innerHTML = `<h2>Rappel du soir</h2>
      <p class="aide-texte">Entre 20 h et 22 h, à une heure qui change, et seulement si tu n'as rien fait dans la journée. Il ouvre le mode flemme.</p>
      ${erreur ? `<p class="alerte-rappel">${esc(erreur)}</p>` : ""}
      ${!code ? `<button class="gros-bouton" id="rap-oui">Activer le rappel</button>` : `
        <p class="rappel-etat">${ICONE.ok} Ce téléphone est prêt</p>
        <p class="aide-texte">Dernière étape, une seule fois : copie le code, puis colle-le sur GitHub dans un secret nommé <b>RAPPEL</b>. C'est GitHub qui envoie le rappel, même quand l'appli est fermée. Garde ce code pour toi.</p>
        <button class="gros-bouton" id="rap-code">Copier le code</button>
        <a class="gros-bouton secondaire" href="https://github.com/loupiotte675/espagnol/settings/secrets/actions/new" target="_blank" rel="noopener">Ouvrir GitHub</a>
        <button class="gros-bouton secondaire" id="rap-test">Voir un exemple</button>
        <button class="indice" id="rap-non">Arrêter le rappel</button>`}`;
    const clic = (id, f) => { const b = $(id, box); if (b) b.onclick = async () => { bip("tap"); b.disabled = true; try { await f(); } catch (e) { return carteRappel(e.message); } b.disabled = false; }; };
    clic("#rap-oui", async () => { await activerRappel(); carteRappel(); });
    clic("#rap-non", async () => { await arreterRappel(); carteRappel(); });
    clic("#rap-code", async () => { await navigator.clipboard.writeText(code); toast("Code copié. Colle-le sur GitHub."); });
    clic("#rap-test", async () => { (await navigator.serviceWorker.ready).active.postMessage("exemple-rappel"); });
  }

  function ecranCredits() {
    plein(false); ongletActif("plus");
    app.innerHTML = `<header class="entete"><a class="bouton-rond" href="#/plus" aria-label="Retour">${ICONE.retour}</a><div><h1>Crédits</h1></div></header>
      <section class="carte-blanche">
        <p>Polices : Fredoka et Nunito (SIL Open Font License). Bâtiments et décors dessinés pour l'appli. Avatars dessinés pour l'appli. Voix : Kokoro (licence Apache 2.0).</p>
        <p>Relecture des petits textes : liste de mots tirée de FrequencyWords, de Hermit Dave (CC BY-SA 4.0), triée pour l'appli et partagée sous la même licence. Roman, série et packs écrits pour l'appli.</p>
      </section>`;
  }

  route(/^\/$/, () => ecranVille());
  route(/^\/ville\/(\w+)$/, ecranVille);
  const correction = (id) => (id && id !== "A1" ? [fichier("contenu/ecrit.js", () => window.REGLES_ECRIT), fichier("contenu/dico.js", () => window.DICO)] : []); // pour les petits textes
  route(/^\/test\/(\w+)$/, ecranTest, (id) => [ville(VILLES.some((v) => v.id === id) && id), ...correction(id)]);
  route(/^\/quartier\/([\w-]+)$/, ecranQuartier, (id) => [ville(villeQ(id))]);
  route(/^\/lecon\/([\w-]+)$/, ecranLecon, (id) => [ville(villeL(id)), ...correction(villeL(id))]);
  route(/^\/mission\/([\w-]+)$/, ecranMission, (id) => [ville(villeQ(id))]);
  route(/^\/revision$/, ecranRevision);
  route(/^\/parler$/, ecranParler);
  route(/^\/jeu\/(dues|libre)$/, jeuCartes);
  route(/^\/flemme$/, () => jeuCartes("flemme"), () => [Object.keys(D.cartes).length < 4 && ville((prochaineEtape() || { q: Q[0] }).q.ville)]);
  route(/^\/progres$/, ecranProgres);
  route(/^\/plus$/, ecranPlus);
  route(/^\/credits$/, ecranCredits);
  // Les grandes parties à part (histoires.js…) : elles reçoivent les outils de l'appli et ajoutent leurs écrans.
  const OUTILS = { D: () => D, $, $$, esc, G, VOIX, VILLES, ICONE, iso, ajout, ecart, sauver, pratique, statsSemaine, villeOuverte, ajouterMots, plein, ongletActif: (n) => ongletActif(n), route, fichier, bip, toast, muet, boutonSon, dire, prononcer, taire, sansVoix, auTelephone, PAUSE, melange, guideBulle, animerBulles, decorLieu, jouerSerie, ecranFin, enCours, enTrain, bandeReprise, empreinte: P.empreinte, villeCourante, rejouer: (f) => { rejouer = f; }, confettis, ronds };
  histoires = window.HISTOIRES(OUTILS);
  packs = window.PACKS_DE_MOTS(OUTILS);
  window.VIDEOS(OUTILS);
  route(/.*/, () => ecranVille());
  window.addEventListener("hashchange", naviguer);
  window.__ecrans = routes.slice(0, -1).map(([re]) => re); // pour les tests automatiques
  naviguer();
  // La ville en cours se prépare en coulisses : la première leçon s'ouvre sans attendre.
  setTimeout(() => chargerVille(villeCourante()).catch(() => {}), 1200);
  // Les voix se rangent dans le téléphone : d'abord le quartier en cours, puis le reste des villes ouvertes.
  // Tout est débloqué, mais on ne remplit pas le téléphone d'un coup (une dizaine de Mo par ville) : seulement la ville en cours et celles où une leçon est faite.
  const preparerVoix = () => { const s = prochaineEtape(), ici = (Q.find((q) => q.id === D.dernier) || (s && s.q) || Q[0]).ville; SONS.toutPreparer([...(s ? [s.q.id] : []), "commun"], VILLES.filter((v) => v.id === ici || Q.some((q) => q.ville === v.id && q.lecons.some((l) => D.lecons[l.id]))).map((v) => v.id)); };
  setTimeout(preparerVoix, 2500);
  window.addEventListener("online", preparerVoix);
  window.addEventListener("hashchange", () => setTimeout(preparerVoix, 3000)); // une leçon dans une autre ville : ses sons aussi

  // Mise à jour quand on revient sur l'appli un autre jour (vraie date du téléphone).
  let jourAffiche = iso();
  const suivreAilleurs = () => { const avant = JSON.stringify(D); if (!rattraper()) return; dernier = JSON.stringify(D); if (dernier !== avant) { document.body.classList.toggle("muet", muet()); actualiser(); } };
  const actualiser = () => { if (!document.body.classList.contains("plein-ecran")) naviguer(); }; // jamais au milieu d'un exercice
  // L'appli est ouverte ailleurs (deux onglets, ou l'appli installée et Chrome) : les deux restent à jour.
  window.addEventListener("storage", (e) => { if (e.key === CLE || e.key === null) suivreAilleurs(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { if (copieAFaire) copier(); } else { suivreAilleurs(); preparerVoix(); } });
  // Au démarrage, la copie de secours rend ce qui manquerait (place pleine ou vidée par le navigateur).
  P.lireCopie().then((t) => {
    const x = comprendre(t); if (!x) return;
    const avant = JSON.stringify(D); if (!brut && x.reglages) Object.assign(D.reglages, x.reglages);
    P.reunir(D, x); if (JSON.stringify(D) !== avant) { sauver(); actualiser(); }
  }).catch(() => {}).then(() => { sauver(); if (D.jours.length) P.proteger(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && iso() !== jourAffiche) { jourAffiche = iso(); naviguer(); } });

  try { if (location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) { /* navigateur sans service worker : l'appli marche quand même en ligne */ }
})();
