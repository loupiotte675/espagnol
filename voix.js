// Les vraies voix : des enregistrements (Kokoro) rangés par quartier dans voix/, avec la voix du téléphone en secours.
// Les sons sont fabriqués par outils/voix.mjs ; les index contenu/voix-*.js disent où se trouve chaque phrase.

// ───────────── Trouver et jouer un enregistrement ─────────────
window.SONS = (() => {
  "use strict";
  const { cleVoix } = window.TEXTES_VOIX;
  const NIVEAUX = ["a1", "a2", "b1", "b2", "c1", "c2"]; // les villes déjà enregistrées (outils/voix.mjs)
  const CACHE = "espagnol-voix"; // à part, pour rester d'une version à l'autre ; sw.js le garde aussi
  const ATTENTE = 5000; // un paquet qui met plus longtemps à arriver : on parle autrement, il servira la prochaine fois
  const SILENCE = 900; // la durée d'une réplique muette (« … »)
  const paquets = {}, index = new Map(), genres = {}; // index : phrase → [{ voix, paquet, de, a }]
  const enMain = new Map(), enRoute = new Map(), dansLeTel = new Set();

  function lire({ genres: g, paquets: p }, niveau) {
    Object.assign(genres, g);
    Object.entries(p).forEach(([nom, { fichier, octets, sons }]) => {
      paquets[nom] = { fichier, octets, niveau }; let ou = 0;
      Object.entries(sons).forEach(([voix, liste]) => liste.split("\n").forEach((l) => {
        const k = l.lastIndexOf("|"), cle = l.slice(0, k), n = +l.slice(k + 1);
        if (!index.has(cle)) index.set(cle, []); index.get(cle).push({ voix, paquet: nom, de: ou, a: (ou += n) });
      }));
    });
  }
  const script = (src) => new Promise((oui, non) => { const s = document.createElement("script"); s.src = src; s.onload = oui; s.onerror = non; document.head.appendChild(s); });
  // Tous les index arrivent ensemble, mais ils se lisent dans l'ordre des villes : à égalité, c'est le son de la ville la plus ancienne (déjà dans le téléphone) qui sert.
  const pret = Promise.all(NIVEAUX.map((n) => script(`contenu/voix-${n}.js`).then(() => n.toUpperCase(), () => null)))
    .then((prets) => prets.forEach((n) => { const x = n && window.VOIX_ENREGISTREES[n]; if (x) { lire(x, n); delete window.VOIX_ENREGISTREES[n]; } })).then(ranger).catch(() => {});

  // ───── Le cache des sons ─────
  const adresse = (nom) => `voix/${paquets[nom].fichier}`;
  const cache = () => (window.caches ? caches.open(CACHE).catch(() => null) : Promise.resolve(null));
  async function ranger() { // ce qui est déjà là, et les vieux paquets remplacés à jeter
    const c = await cache(); if (!c || !Object.keys(paquets).length) return;
    const bons = new Map(Object.entries(paquets).map(([nom, p]) => [p.fichier, nom]));
    await Promise.all((await c.keys()).map((r) => { const nom = bons.get(r.url.split("/").pop()); if (nom) dansLeTel.add(nom); else return c.delete(r); }));
  }
  function chercher(nom) { // le paquet, depuis le téléphone ou internet
    if (enMain.has(nom)) return Promise.resolve(enMain.get(nom));
    if (enRoute.has(nom)) return enRoute.get(nom);
    const p = (async () => {
      const c = await cache(), url = adresse(nom), { octets } = paquets[nom];
      const la = c && await c.match(url).catch(() => null);
      let b = la ? await la.blob() : null;
      if (!b || b.size !== octets) {
        const r = await fetch(url); b = r.ok ? await r.blob() : null;
        if (!b || b.size !== octets) throw new Error(`son absent : ${nom}`);
        if (c) await c.put(url, new Response(b, { headers: { "Content-Type": "application/octet-stream" } })).then(() => dansLeTel.add(nom), () => {}); // plus de place : on joue quand même
      }
      enMain.set(nom, b); return b;
    })();
    enRoute.set(nom, p); const fini = () => enRoute.delete(nom); p.then(fini, fini); return p;
  }
  // Tout télécharger, un paquet après l'autre, les premiers d'abord. Sans réseau : on reprendra plus tard.
  // villes : seulement celles où on apprend. Les sons des autres (une dizaine de Mo par ville) attendront qu'on y arrive ; d'ici là, un son demandé arrive par internet.
  let ordre = [], villes = null, enCours = false;
  async function toutPreparer(dAbord = [], ouvertes = null) {
    await pret; ordre = dAbord; villes = ouvertes; if (enCours) return; enCours = true;
    try {
      for (;;) {
        const manque = Object.keys(paquets).filter((n) => !dansLeTel.has(n) && !enMain.has(n) && (!villes || villes.includes(paquets[n].niveau))), eco = (navigator.connection || {}).saveData;
        const nom = ordre.find((n) => manque.includes(n)) || (eco ? null : manque[0]); // économiseur de données : seulement le quartier en cours
        if (!nom || !navigator.onLine) break; await chercher(nom);
        if (dansLeTel.has(nom)) enMain.delete(nom); // rangé : inutile de le garder aussi en mémoire
      }
    } catch (e) { /* pas de réseau : au prochain passage */ }
    enCours = false;
  }

  // ───── Choisir ─────
  // D'abord la bonne voix, puis la même phrase dite par une autre (une femme pour une femme si possible).
  const choix = (texte, voix) => { const g = genres[voix], note = (x) => (x.voix === voix ? 0 : genres[x.voix] === g ? 1 : 2); return [...(index.get(cleVoix(texte)) || [])].sort((a, b) => note(a) - note(b)); };
  const aPortee = (x) => enMain.has(x.paquet) || dansLeTel.has(x.paquet);
  const delai = (p, ms) => Promise.race([p, new Promise((_, non) => setTimeout(() => non(new Error("trop long")), ms))]);
  async function son(texte, voix) {
    await pret; const liste = choix(texte, voix); if (!liste.length) return null;
    const essais = [liste[0], ...liste.slice(1).filter(aPortee)].filter((x) => aPortee(x) || navigator.onLine);
    if (!essais.length) return null;
    for (const x of essais) try { return (await delai(chercher(x.paquet), ATTENTE)).slice(x.de, x.a, "audio/ogg"); } catch (e) { /* on essaie la suivante */ }
    return null;
  }

  // ───── Jouer ─────
  const audio = new Audio(); audio.preload = "auto";
  let tour = 0, url = "";
  function taire() { tour++; audio.onplaying = audio.onended = audio.onpause = audio.onerror = null; if (!audio.paused) audio.pause(); if (url) { URL.revokeObjectURL(url); url = ""; } }
  // rythme : 1 = tel qu'enregistré. Le navigateur étire le son sans changer la hauteur de la voix.
  // coupe : un appel ou une autre appli a arrêté le son. secours : pas d'enregistrement, à la voix du téléphone de parler.
  async function jouer(texte, voix, { rythme = 1, debut, fin, coupe, secours }) {
    taire(); const t = tour;
    if (!cleVoix(texte)) { debut(); return void setTimeout(() => { if (t === tour) fin(); }, SILENCE); } // « … » : le personnage se tait, on laisse un blanc
    const b = await son(texte, voix); if (t !== tour) return;
    if (!b) return secours();
    url = URL.createObjectURL(b); let commence = false;
    audio.src = url; audio.preservesPitch = audio.webkitPreservesPitch = true; audio.defaultPlaybackRate = audio.playbackRate = Math.min(2, Math.max(0.4, rythme));
    audio.onplaying = () => { if (t === tour && !commence) { commence = true; debut(); } };
    audio.onended = () => { if (t === tour) { taire(); fin(); } };
    audio.onpause = () => { if (t === tour && !audio.ended && commence) { taire(); coupe(); } };
    audio.onerror = () => { if (t === tour) { taire(); secours(); } };
    audio.play().catch((e) => { if (t !== tour) return; taire(); if (e.name === "NotAllowedError") coupe(); else secours(); }); // pas encore touché l'écran : silence, comme avant
  }
  return { pret, jouer, taire, toutPreparer, chercher, connait: (texte) => !cleVoix(texte) || index.has(cleVoix(texte)), connaitVoix: (texte, voix) => choix(texte, voix).some((x) => x.voix === voix), get vide() { return !index.size; }, get etat() { return { paquets, dansLeTel }; } };
})();
