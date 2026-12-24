// L'onglet « Histoires » : le roman « El tren de medianoche » et la série à écouter « Radio Faro ».
// app.js appelle window.HISTOIRES(A) au démarrage, avec ses outils. Les textes se chargent partie par partie :
//   contenu/roman-a1.js…, contenu/serie-b1.js…, et contenu/lexique.js (la traduction de chaque mot, fabriquée par outils/construire.mjs).
window.HISTOIRES = (A) => {
  "use strict";
  const { $, $$, esc, G, VOIX, ICONE, iso, ecart, route, bip, muet } = A;
  const { enPhrases, couperChapitre } = window.TEXTES_VOIX;
  const francais = (t) => esc(t).replace(/ ([!?:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"); // jamais un « ? » tout seul à la ligne
  const app = $("#app"), INFO = window.INFO_HISTOIRES || { roman: [], serie: [] };
  const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const roman = () => (A.D().roman ||= { debut: "", lus: {}, taille: 19, nuit: false });
  const serie = () => (A.D().serie ||= { vus: {} });
  const total = INFO.roman.length, unEp = (n) => INFO.serie[n - 1];
  const IC = {
    livre: `<svg viewBox="0 0 24 24"><path d="M12 6.5C10 5 7 4.5 3 5v13.5c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5V20"/></svg>`,
    radio: `<svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13.5" width="4.5" height="7" rx="1.8"/><rect x="17" y="13.5" width="4.5" height="7" rx="1.8"/></svg>`,
    film: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9v6l5-3z" fill="currentColor"/></svg>`,
    pause: `<svg viewBox="0 0 24 24"><path d="M8.5 5v14M15.5 5v14" stroke-width="3.4"/></svg>`,
    arriere: `<svg viewBox="0 0 24 24"><path d="M11 6l-6 6 6 6M19 6l-6 6 6 6"/></svg>`,
    lune: `<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>`,
    plus: `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
  };

  // ───────────── Tous les chapitres et tous les épisodes sont ouverts : je lis dans l'ordre que je veux. ─────────────
  const prochain = () => { const r = roman(); for (let n = 1; n <= total; n++) if (!r.lus[n]) return n; return 0; };

  // ───────────── Écran : Histoires ─────────────
  function ecranHistoires() {
    A.plein(false); A.ongletActif("histoires");
    const n = prochain(), ch = INFO.roman[n - 1], lus = Object.keys(roman().lus).length, vus = Object.keys(serie().vus).length;
    const ep = INFO.serie.findIndex((e, i) => !serie().vus[i + 1]) + 1;
    app.innerHTML = `
      <header class="entete" style="--c:#8a4fd8"><div><h1>Histoires</h1><p>Lire et écouter de vraies histoires, un peu chaque jour.</p></div></header>
      <div class="histoires">
        <a class="affiche roman-a" href="#/roman">
          <span class="aff-type">${IC.livre} Mon roman</span>
          <b class="aff-titre">El tren de medianoche</b>
          <p>Un horloger hérite d'une gare fermée depuis trente ans. À minuit, un train s'y arrête quand même.</p>
          <span class="aff-suite">${n ? `Chapitre ${n} : ${esc(ch.titre)}` : "Tout est lu, bravo !"}</span>
          <span class="aff-jauge"><i style="width:${(lus / total) * 100}%"></i></span><small>${lus} chapitre${lus > 1 ? "s" : ""} lu${lus > 1 ? "s" : ""} sur ${total}</small>
        </a>
        ${INFO.serie.length ? `<a class="affiche serie-a" href="#/serie">
          <span class="aff-type">${IC.radio} Ma série à écouter</span>
          <b class="aff-titre">Radio Faro</b>
          <p>Une petite radio de nuit, dans un phare. Quatre voix à l'antenne, et un auditeur qui sait trop de choses.</p>
          <span class="aff-suite">${ep ? `Épisode ${ep} : ${esc(unEp(ep).titre)}` : "Tout est écouté, bravo !"}</span>
          <span class="aff-jauge"><i style="width:${(vus / INFO.serie.length) * 100}%"></i></span><small>${vus} épisode${vus > 1 ? "s" : ""} sur ${INFO.serie.length} · à partir de B1</small>
        </a>` : ""}
        ${window.VIDEOS ? `<a class="affiche video-a" href="#/videos">
          <span class="aff-type">${IC.film} Mes séries</span>
          <b class="aff-titre">Regarde les tiennes</b>
          <p>Ouvre une vidéo de ton téléphone avec ses sous-titres espagnols, et ajoute les mots à ton carnet.</p>
          <small>Rien n'est envoyé : tout reste sur ton téléphone · à partir de B1</small>
        </a>` : ""}
      </div>`;
  }

  const part = (k) => A.enTrain(k) || A.enTrain(`${k}/q`);
  // ───────────── Écran : les chapitres du roman ─────────────
  const PARTIES = { A1: ["Partie 1", "La estación"], A2: ["Partie 2", "Los viajeros"], B1: ["Partie 3", "El reloj parado"], B2: ["Partie 4", "La vía muerta"], C1: ["Partie 5", "El horario secreto"], C2: ["Partie 6", "El último andén"] };
  function ecranRoman() {
    A.plein(false); A.ongletActif("histoires");
    const r = roman(), pro = prochain();
    app.innerHTML = `
      <div class="roman">
        <header class="couverture"><a class="bouton-rond" href="#/histoires" aria-label="Retour">${ICONE.retour}</a>
          <small>Mon roman</small><h1>El tren de medianoche</h1>
          <pre class="terminal">&gt; ESTACIÓN DE VALDELUNA
&gt; CAPÍTULOS: ${Object.keys(r.lus).length} / ${total}</pre>
          ${pro ? `<a class="gros-bouton" href="#/roman/${pro}">${ICONE.jouer}<span>${part(`roman/${pro}`) ? "Reprendre" : pro === 1 ? "Commencer" : "Lire"} le chapitre ${pro}</span></a>` : `<p class="couv-note">Tu as tout lu. Quelle histoire !</p>`}
        </header>
        <p class="aide-texte rom-aide">Tout est ouvert : lis à ton rythme. Touche n'importe quel mot pour le comprendre.</p>
        ${NIVEAUX.filter((v) => INFO.roman.some((c) => c.niveau === v)).map((v) => `<section class="partie"><h2><small>${PARTIES[v][0]} · ${v}</small>${PARTIES[v][1]}</h2><ol>
          ${INFO.roman.map((c, i) => ({ c, n: i + 1 })).filter((x) => x.c.niveau === v).map(({ c, n }) => {
            const lu = r.lus[n];
            return `<li><a class="chap ${lu ? "lu" : ""} ${n === pro ? "suivant" : ""}" href="#/roman/${n}"><i>${lu ? ICONE.ok : n}</i><span><b>${esc(c.titre)}</b><small>${part(`roman/${n}`) ? "En cours" : `${esc(c.fr)} · ${c.min} min`}</small></span></a></li>`; }).join("")}</ol></section>`).join("")}
      </div>`;
  }

  // ───────────── Les mots à toucher ─────────────
  const cle = (s) => s.toLowerCase().replace(/[’‘]/g, "'").trim();
  const echap = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let lexique = null, tailleLex = 0;
  function traduire(forme) {
    const taille = (window.LEXIQUE || "").length + (window.DICO_FR || "").length;
    if (!lexique || taille !== tailleLex) { tailleLex = taille; lexique = new Map(); [window.LEXIQUE, window.DICO_FR].filter(Boolean).join("\n").split("\n").forEach((l) => { const [f, en, fr] = l.split("|"); if (f) lexique.set(f, { en: en || f, fr }); }); }
    return lexique.get(cle(forme)) || lexique.get(cle(forme).replace(/'s$/, "")) || null;
  }
  // Chaque mot devient un bouton discret. Les mots nouveaux (ceux du chapitre) sont soulignés, même en plusieurs mots.
  function habiller(texte, neufs) {
    const re = neufs.length ? new RegExp(`(?<!\\p{L})(${neufs.map((m) => echap(m.en)).sort((a, b) => b.length - a.length).join("|")})(?!\\p{L})`, "giu") : null;
    const mot = (t) => esc(t).replace(/&#?\w+;|[\p{L}]+/gu, (m) => (m[0] === "&" ? m : `<span class="m">${m}</span>`));
    if (!re) return mot(texte);
    let s = "", i = 0;
    for (const m of texte.matchAll(re)) { s += mot(texte.slice(i, m.index)) + `<span class="m neuf">${esc(m[0])}</span>`; i = m.index + m[0].length; }
    return s + mot(texte.slice(i));
  }
  const ranger = (m, ex, exfr) => { // un mot touché rejoint le carnet, avec la phrase où on l'a trouvé
    const D = A.D(); if (D.cartes[m.en]) return false;
    D.cartes[m.en] = { en: m.en, fr: m.fr, ex: m.ex || ex || "", exfr: m.exfr || exfr || "", q: "", boite: 0, prochaine: iso(), vues: 0, ok: 0 }; A.sauver(); return true;
  };
  // Petit panneau du bas : le mot, sa traduction, l'écouter, le garder.
  function montrerMot(el, neufs, voix) {
    fermerMot(); bip("tap"); el.classList.add("touche");
    const forme = el.textContent, neuf = neufs.find((m) => cle(m.en) === cle(forme)), m = neuf || traduire(forme);
    const p = el.closest("[data-en]"), en = enPhrases(p ? p.dataset.en : ""), fr = enPhrases(p ? p.dataset.fr || "" : "");
    const k = en.findIndex((x) => new RegExp(`(?<!\\p{L})${echap(forme)}(?!\\p{L})`, "u").test(x)), court = k >= 0 && en[k].length <= 110;
    const ex = court ? en[k].replace(/[“”"]/g, "") : "", exfr = court && en.length === fr.length ? fr[k].replace(/«\s*|\s*»/g, "") : "";
    const libre = p && p.dataset.fr === undefined; // dans une vidéo : pas de traduction du paragraphe, on peut écrire la sienne
    const nomPropre = m && /^\(un nom propre\)/.test(m.fr), garde = m && !nomPropre && !/^\(|forme courte/.test(m.fr), deja = m && A.D().cartes[m.en];
    const b = document.createElement("div"); b.className = "mot-panneau"; b.setAttribute("role", "dialog");
    b.innerHTML = `<div class="mp-tete">${muet() ? "" : `<button class="gros-son petit" data-dire="${esc(forme)}" data-guide="${voix}" aria-label="Écouter le mot">${ICONE.son}</button>`}<div><b>${esc(forme)}</b>${m && cle(m.en) !== cle(forme) ? `<small>vient de « ${esc(m.en)} »</small>` : ""}</div><button class="bouton-rond petit" id="mp-fermer" aria-label="Fermer">${ICONE.fermer}</button></div>
      <p class="mp-fr">${m ? esc(nomPropre ? "C'est un nom propre." : m.fr) : libre ? "Je n'ai pas ce mot. Tu sais ce qu'il veut dire ? Écris-le pour le garder." : "Je n'ai pas ce mot. Regarde la traduction du paragraphe."}</p>
      ${garde ? `<button class="gros-bouton ${deja ? "secondaire" : "vert"}" id="mp-garder" ${deja ? "disabled" : ""}>${deja ? "Déjà dans ton carnet" : `${IC.plus} Ajouter au carnet`}</button>` : !m && libre ? `<form class="mp-libre"><input class="saisie" id="mp-sens" autocomplete="off" placeholder="En français…" aria-label="Traduction en français"><button class="gros-bouton vert">Garder</button></form>` : ""}`;
    document.body.appendChild(b);
    $("#mp-fermer").onclick = fermerMot;
    const f = $(".mp-libre"); if (f) f.onsubmit = (ev) => { ev.preventDefault(); const sens = $("#mp-sens").value.trim(); if (!sens) return $("#mp-sens").focus(); const mot = cle(forme); ranger({ en: mot, fr: sens }, ex, ""); bip("ok"); f.outerHTML = `<p class="mp-garde">« ${esc(mot)} » est dans ton carnet.</p>`; };
    const g = $("#mp-garder"); if (g && !deja) g.onclick = () => { ranger(m, ex, exfr); bip("ok"); g.textContent = "Ajouté à ton carnet"; g.disabled = true; g.className = "gros-bouton secondaire"; };
    A.dire(forme, voix);
  }
  const fermerMot = () => { $$(".mot-panneau").forEach((x) => x.remove()); $$(".m.touche").forEach((x) => x.classList.remove("touche")); };
  window.addEventListener("hashchange", fermerMot);
  // Pour les autres écrans (Mes séries) : le même panneau, les mêmes traductions.
  A.motsATouches = { habiller, montrerMot, fermerMot, ranger, traduire };

  // ───────────── Lecture à voix haute, morceau par morceau (pause, retour, reprise) ─────────────
  // morceaux : [{ texte, voix }]. Chaque morceau part quand le précédent est fini : la pause marche sur tous les téléphones.
  let enLecture = null;
  function lecteurVoix(morceaux, { vitesse = 1, change, fini, debut = 0 }) {
    let i = Math.max(0, Math.min(debut, morceaux.length - 1)), joue = false, jeton = 0, lent = false;
    const dire = async () => {
      if (muet()) return; const t = ++jeton; A.taire(); await window.SONS.pret; if (t !== jeton || !joue) return;
      const m = morceaux[i], telephone = A.auTelephone(morceaux), arrete = () => { if (t === jeton && joue) { joue = false; change(i, false); } };
      A.prononcer(m.texte, m.voix, { vitesse: A.D().reglages.vitesse * (m.allure || vitesse) * (lent ? 0.68 : 1), telephone,
        fin: () => {
          if (t !== jeton || !joue) return;
          if (i >= morceaux.length - 1) { joue = false; i = 0; change(-1, false); if (fini) fini(); return; }
          setTimeout(() => { if (t !== jeton || !joue) return; i++; change(i, true); if (t === jeton && joue) dire(); }, telephone ? 0 : A.PAUSE);
        },
        coupe: arrete, remplace: arrete });
    };
    const L = {
      jouer(k) { if (A.sansVoix()) return; if (k !== undefined) i = k; joue = true; change(i, true); dire(); },
      pause() { joue = false; jeton++; A.taire(); change(i, false); },
      bascule() { if (joue) L.pause(); else L.jouer(); },
      reculer(n = 1) { i = Math.max(0, i - n); if (joue) L.jouer(i); else change(i, false); },
      lent(x) { lent = x; if (joue) dire(); },
      arret() { joue = false; jeton++; A.taire(); enLecture = null; },
      get enCours() { return joue; }, get position() { return i; },
    };
    if (enLecture) enLecture.arret(); enLecture = L; return L;
  }
  window.addEventListener("hashchange", () => { if (enLecture) enLecture.arret(); });

  // ───────────── Reprendre un chapitre ou un épisode quitté au milieu ─────────────
  const enCours = A.enCours, HAUT = 90; // hauteur de la barre du haut
  // Où on en est dans le texte : le premier paragraphe visible, et la part déjà passée (la taille du texte peut changer).
  function suivreLecture(page, blocs, noter) {
    const ou = () => { for (let i = 0; i < blocs.length; i++) { const b = blocs[i].getBoundingClientRect(); if (b.bottom > HAUT) return { i, f: Math.min(1, Math.max(0, (HAUT - b.top) / (b.height || 1))) }; } return { i: blocs.length - 1, f: 1 }; };
    let t = null;
    const s = () => { if (!page.isConnected) return window.removeEventListener("scroll", s); if (!t) t = setTimeout(() => { t = null; if (page.isConnected) noter(ou()); }, 250); };
    setTimeout(() => window.addEventListener("scroll", s, { passive: true }), 300); // après le placement de départ
  }
  // Un peu plus haut que la place notée : la bande « Recommencer » ne cache pas la phrase où l'on reprend.
  const allerA = (page, bloc, f = 0) => { if (bloc) setTimeout(() => { if (!page.isConnected) return; const b = bloc.getBoundingClientRect(); window.scrollTo({ top: Math.max(0, scrollY + b.top + b.height * f - HAUT - 60), behavior: "instant" }); }, 0); };
  function bande(page, recommencer) {
    const texte = $(".pr-bloc, .ep-ligne", page); $(".pr-haut", page).insertAdjacentHTML("afterend", A.bandeReprise());
    const b = $(".reprise", page); if (texte) { b.classList.add("flotte"); setTimeout(() => b.remove(), 9000); } // sur un texte, elle flotte puis s'en va
    $("#recommencer", b).onclick = (ev) => { ev.stopPropagation(); bip("tap"); if (enLecture) enLecture.arret(); fermerMot(); recommencer(); window.scrollTo(0, 0); };
  }

  // ───────────── Écran : un chapitre ─────────────
  const chapitre = (n) => { const c = INFO.roman[n - 1]; return c && { ...(window.ROMAN[c.niveau][n - 1 - INFO.roman.findIndex((x) => x.niveau === c.niveau)]), niveau: c.niveau, min: c.min }; };
  function ecranChapitre(num) {
    const n = +num, r = roman(), info = INFO.roman[n - 1];
    if (!info) return (location.hash = "#/roman");
    if (!r.debut) { r.debut = iso(); A.sauver(); }
    const c = chapitre(n), neufs = window.LECONS.lireMots(c.mots), blocs = couperChapitre(c.texte);
    const cle = `roman/${n}`, marque = A.empreinte(c.texte), garde = enCours.lire(cle), avant = garde && garde.marque === marque ? garde : null;
    const effacer = () => { enCours.oublier(cle); enCours.oublier(`${cle}/q`); }, recommencer = () => { effacer(); ecranChapitre(num); };
    const auxQuestions = () => questionsPuisMots({ titre: `Chapitre ${n}`, cle: `${cle}/q`, recommencer, questions: c.questions, neufs, retour: "#/roman", couleur: "#8a4fd8", deja: !!r.lus[n], fin: () => { r.lus[n] = iso(); effacer(); }, suite: n < total ? "Le chapitre suivant t'attend." : "Fin du roman" });
    if (enCours.lire(`${cle}/q`)) return auxQuestions(); // le texte était lu, on en était aux questions
    const dur = NIVEAUX.indexOf(c.niveau) > NIVEAUX.indexOf(A.villeCourante());
    A.plein(true);
    app.innerHTML = `
      <div class="page-roman ${r.nuit ? "nuit" : ""}" style="--t:${r.taille}px">
        <div class="pr-haut"><a class="bouton-rond petit" href="#/roman" aria-label="Quitter">${ICONE.fermer}</a><div class="pr-barre"><i></i></div>
          <button class="bouton-rond petit" id="pr-taille" aria-label="Taille du texte"><b>A</b></button><button class="bouton-rond petit" id="pr-nuit" aria-label="Fond clair ou sombre">${IC.lune}</button></div>
        <article>
          <header><small>Chapitre ${n}</small><h1>${esc(c.titre)}</h1><p>${esc(c.fr)} · environ ${c.min} minutes</p></header>
          ${dur ? `<p class="pr-note">Ce chapitre est de niveau ${c.niveau}, un peu au-dessus de ta ville. Tu peux le lire en touchant les mots, ou y revenir plus tard : il ne bouge pas.</p>` : ""}
          <div class="pr-ecoute" ${muet() ? "hidden" : ""}><button class="gros-bouton secondaire" id="pr-jouer">${ICONE.son}<span>Écouter le chapitre</span></button></div>
          ${blocs.map((b, i) => `<div class="pr-bloc ${b.ecran ? "ecran" : ""}" data-i="${i}" data-en="${esc(b.en.join(" "))}" data-fr="${esc(b.fr)}">
            ${b.ecran ? `<pre class="terminal">${b.en.map((x) => `&gt; ${habiller(x, [])}`).join("\n")}</pre>` : `<p class="pr-en">${habiller(b.en[0], neufs)}</p>`}
            <span class="pr-outils">${muet() ? "" : `<button data-son aria-label="Écouter ce paragraphe">${ICONE.son}</button>`}${b.fr ? `<button data-fr-voir>Traduction</button>` : ""}</span>
            ${b.fr ? `<p class="pr-fr" hidden>${francais(b.fr)}</p>` : ""}
          </div>`).join("")}
          <footer><p>Fin du chapitre ${n}</p><button class="gros-bouton" id="pr-fin">3 questions, puis les mots</button></footer>
        </article>
      </div>`;
    const page = $(".page-roman"), barre = $(".pr-barre i"), jouerB = $("#pr-jouer");
    const avance = () => { const h = document.documentElement.scrollHeight - innerHeight; barre.style.width = `${h > 0 ? Math.min(100, (scrollY / h) * 100) : 0}%`; };
    const suivre = () => { if (!page.isConnected) return window.removeEventListener("scroll", suivre); avance(); }; window.addEventListener("scroll", suivre, { passive: true });
    // Lire tout le chapitre : phrase par phrase, le paragraphe en cours s'éclaire.
    const morceaux = blocs.flatMap((b, i) => (b.ecran ? b.en : enPhrases(b.en[0])).map((x) => ({ texte: b.ecran ? x.toLowerCase() : x, voix: b.ecran ? "ecran" : "leo", i })));
    let seul = null, ecoute = avant ? avant.ecoute || 0 : 0; // la phrase où l'écoute s'est arrêtée
    const depart = avant ? ecoute || Math.max(0, morceaux.findIndex((m) => m.i === avant.i)) : 0;
    const L = lecteurVoix(morceaux, { debut: depart, change: (k, joue) => {
      const i = k < 0 ? -1 : morceaux[k].i; if (seul !== null && joue && i !== seul) { L.pause(); return; }
      if (seul === null) { ecoute = Math.max(0, k); if (k > 0) enCours.garder(cle, { marque, i, f: 0, ecoute, part: i / blocs.length }); }
      $$(".pr-bloc", page).forEach((x) => { const la = joue && +x.dataset.i === i; if (la && !x.classList.contains("lu-la") && seul === null) x.scrollIntoView({ block: "center", behavior: "smooth" }); x.classList.toggle("lu-la", la); });
      jouerB.innerHTML = joue && seul === null ? `${IC.pause}<span>Pause</span>` : `${ICONE.son}<span>${k > 0 && seul === null ? "Reprendre l'écoute" : "Écouter le chapitre"}</span>`;
      $(".pr-ecoute", page).classList.toggle("colle", joue && seul === null);
    } });
    jouerB.onclick = () => { bip("tap"); if (seul !== null) { L.pause(); seul = null; return L.jouer(0); } L.bascule(); };
    page.addEventListener("click", (ev) => {
      const t = ev.target, bloc = t.closest(".pr-bloc");
      if (t.closest("[data-son]")) { ev.stopPropagation(); const i = +bloc.dataset.i; if (seul === i && L.enCours) { L.pause(); return; } if (L.enCours) L.pause(); seul = i; return L.jouer(morceaux.findIndex((m) => m.i === i)); }
      if (t.closest("[data-fr-voir]")) { const f = $(".pr-fr", bloc); f.hidden = !f.hidden; t.closest("button").textContent = f.hidden ? "Traduction" : "Cacher"; return bip("tap"); }
      if (t.classList.contains("m")) { if (L.enCours) L.pause(); return montrerMot(t, neufs, "leo"); }
      fermerMot();
    });
    $("#pr-taille").onclick = () => { r.taille = r.taille >= 24 ? 18 : r.taille + 2; page.style.setProperty("--t", `${r.taille}px`); A.sauver(); bip("tap"); };
    $("#pr-nuit").onclick = () => { r.nuit = !r.nuit; page.classList.toggle("nuit", r.nuit); A.sauver(); bip("tap"); };
    $("#pr-fin").onclick = () => { bip("tap"); L.arret(); auxQuestions(); };
    // On note la place à chaque instant, et on la retrouve en revenant.
    const divs = $$(".pr-bloc", page);
    suivreLecture(page, divs, ({ i, f }) => { if (i > 0 || f > 0.02) enCours.garder(cle, { marque, i, f, ecoute, part: (i + f) / divs.length }); else if (!ecoute) enCours.oublier(cle); });
    if (avant) { allerA(page, divs[avant.i], avant.f); bande(page, recommencer); if (depart > 0) $("span", jouerB).textContent = "Reprendre l'écoute"; }
  }

  // Questions, mots nouveaux au carnet, écran de fin.
  function questionsPuisMots({ cle, recommencer, titre, questions, neufs, retour, couleur, deja, fin, suite }) {
    const etapes = questions.trim().split("\n").map((l) => { const [x, ...c] = l.split("|").map((s) => s.trim()); return { type: "qcm", consigne: x, choix: c, bonne: 0 }; });
    if (neufs.length) etapes.push({ type: "decouverte", titre, mots: neufs });
    A.jouerSerie({ q: { id: "", dessin: "salon", couleur }, guide: "hugo", etapes, titre, cle, recommencer, decor: "salon", retour, fin: (res) => {
      const plus = neufs.filter((m) => ranger(m)).length; fin(); A.pratique();
      A.ecranFin({ q: { couleur }, guide: "hugo", titre: deja ? "Relu !" : "Chapitre fini !", lignes: [[`${res.precision} %`, "aux questions"], [plus ? `+${plus}` : "✓", plus ? "mots partent en révision" : "mots déjà dans ton carnet"], ["→", suite]], retour });
    } });
  }

  // ───────────── Écran : la série ─────────────
  function ecranSerie() {
    A.plein(false); A.ongletActif("histoires"); const s = serie(), pro = INFO.serie.findIndex((e, i) => !s.vus[i + 1]) + 1;
    app.innerHTML = `
      <div class="serie">
        <header class="couverture nuit-port"><a class="bouton-rond" href="#/histoires" aria-label="Retour">${ICONE.retour}</a>
          <small>Ma série à écouter</small><h1>Radio Faro</h1><p>Écoute d'abord sans texte, comme un vrai épisode. Le texte vient après.</p>
          ${pro ? `<a class="gros-bouton" href="#/episode/${pro}">${ICONE.jouer}<span>${part(`episode/${pro}`) ? "Reprendre l'épisode" : "Épisode"} ${pro}</span></a>` : `<p class="couv-note">Tu as tout écouté. Bravo !</p>`}
        </header>
        ${NIVEAUX.filter((v) => INFO.serie.some((e) => e.niveau === v)).map((v) => `<section class="partie"><h2><small>Saison ${NIVEAUX.filter((x) => INFO.serie.some((e) => e.niveau === x)).indexOf(v) + 1}</small>Niveau ${v}</h2><ol>
          ${INFO.serie.map((e, i) => ({ e, n: i + 1 })).filter((x) => x.e.niveau === v).map(({ e, n }) => { const vu = s.vus[n];
            return `<li><a class="chap ${vu ? "lu" : ""} ${n === pro ? "suivant" : ""}" href="#/episode/${n}"><i>${vu ? ICONE.ok : n}</i><span><b>${esc(e.titre)}</b><small>${part(`episode/${n}`) ? "En cours" : `${esc(e.fr)} · ${e.min} min`}</small></span></a></li>`; }).join("")}</ol></section>`).join("")}
      </div>`;
  }
  const couperEp = (e) => { const v = Object.fromEntries(e.voix.split(",").map((x) => x.trim().split("="))); return e.scenes.map((s) => ({ lieu: s.lieu, bruit: s.bruit, lignes: s.lignes.trim().split("\n").map((l) => { const [q, en, fr] = l.split("|").map((x) => x.trim()); return { voix: v[q] || q, en, fr }; }) })); };
  const nomVoix = (k) => (G[k] || VOIX[k] || {}).nom || k;
  // Ce qu'on écoute : un épisode de la série, ou le boss final du Studio TV. (x : le contenu, et ce qui change entre les deux.)
  function ecranEpisode(num) {
    const n = +num, info = INFO.serie[n - 1]; if (!info) return (location.hash = "#/serie");
    const e = window.SERIE[info.niveau][n - 1 - INFO.serie.findIndex((x) => x.niveau === info.niveau)], neufs = window.LECONS.lireMots(e.mots), s = serie(), deja = !!s.vus[n];
    ecouter({ e, neufs, cle: `episode/${n}`, nom: `Épisode ${n}`, retour: "#/serie", etapes: enQcm(e.questions), apresTexte: (note) => {
      const plus = neufs.filter((m) => ranger(m)).length; s.vus[n] = iso(); A.pratique();
      A.ecranFin({ q: { couleur: "#1c2f6b" }, guide: "hugo", titre: deja ? "Épisode réécouté !" : "Épisode fini !", lignes: [[`${note} %`, "compris du premier coup"], [plus ? `+${plus}` : "✓", plus ? "mots partent en révision" : "mots déjà dans ton carnet"], ["→", n < INFO.serie.length ? "L'épisode suivant t'attend" : "Fin de la série"]], retour: "#/serie" });
    } });
  }
  const enQcm = (t) => t.trim().split("\n").map((l) => { const [consigne, ...choix] = l.split("|").map((y) => y.trim()); return { type: "qcm", consigne, choix, bonne: 0 }; });
  function ecouter(x) {
    const { e, neufs, cle, nom, retour, etapes, debut = 1, boss, apresQuestions, apresTexte } = x;
    const marque = A.empreinte(e.scenes), effacer = () => { enCours.oublier(cle); enCours.oublier(`${cle}/q`); }, recommencer = () => { effacer(); ecouter(x); };
    const lireOu = () => { const g = enCours.lire(cle); return g && g.marque === marque ? g : null; };
    const scenes = couperEp(e), nomDe = (v) => (e.noms || {})[v] || nomVoix(v); A.plein(true);
    // Étape 1 : écouter sans texte (en silencieux : lire). Étape 2 : questions. Étape 3 : réécouter avec le texte, traduction à la demande.
    const page = (etape, reprise) => {
      const la = lireOu(), avant = la && la.etape === etape ? la : null; // la place dans cette étape
      let ligne = avant ? avant.ligne || 0 : 0, f = avant ? avant.f || 0 : 0, k0 = avant ? avant.k || 0 : 0;
      const noter = () => enCours.garder(cle, { marque, etape, k: k0, ligne, f, note, part: (etape === 1 ? 0 : 0.7) + (etape === 1 ? 0.5 : 0.3) * Math.min(1, Math.max(k0 / voixParle.length, ligne / Math.max(1, $$(".ep-ligne").length))) });
      const avecTexte = etape === 3 || muet(), voixParle = scenes.flatMap((sc, k) => [{ texte: sc.lieu.split("|")[0].trim(), voix: "narrateur", scene: k, lieu: true }, ...sc.lignes.map((l, j) => ({ texte: l.en, voix: l.voix, scene: k, ligne: j }))]);
      app.innerHTML = `
        <div class="page-serie" data-etape="${etape}" ${boss ? "data-boss" : ""}>
          <div class="pr-haut"><a class="bouton-rond petit" href="${retour}" aria-label="Quitter">${ICONE.fermer}</a><div class="pr-barre"><i></i></div>${A.boutonSon()}</div>
          <header><small>${nom} · ${etape === 1 ? (muet() ? "première lecture" : "première écoute, sans texte") : "deuxième fois, avec le texte"}</small><h1>${esc(e.titre)}</h1>${etape === 1 ? `<p>${francais(e.resume)}</p>` : `<p>${muet() ? "Relis tranquillement." : "Réécoute en suivant le texte."} Touche un mot pour le comprendre.</p>`}</header>
          ${muet() ? "" : `<div class="poste"><div class="ondes" aria-hidden="true">${"<i></i>".repeat(24)}</div><p class="poste-lieu" aria-live="polite">Appuie sur lecture</p><p class="poste-qui">&nbsp;</p>
            <div class="poste-boutons"><button class="bouton-rond" id="ep-arriere" aria-label="Reculer d'une réplique">${IC.arriere}</button><button class="gros-son" id="ep-jouer" aria-label="Lecture ou pause">${ICONE.jouer}</button><button class="bouton-rond" id="ep-lent" aria-pressed="false" aria-label="Plus lentement">${ICONE.tortue}</button></div></div>`}
          ${avecTexte ? `<div class="ep-texte">${etape === 3 || muet() ? `<button class="indice" id="ep-fr">Afficher la traduction</button>` : ""}${scenes.map((sc, k) => `<section><h2>${esc(sc.lieu.split("|")[0])}<small>${esc((sc.lieu.split("|")[1] || "").trim())}</small></h2>${sc.lignes.map((l, j) => `<div class="ep-ligne" data-l="${k}-${j}" data-en="${esc(l.en)}" data-fr="${esc(l.fr)}"><b>${esc(nomDe(l.voix))}</b><p>${habiller(l.en, neufs)}</p><p class="ep-fr" hidden>${francais(l.fr)}</p></div>`).join("")}</section>`).join("")}</div>` : `<p class="ep-conseil">Tu ne comprendras pas tout, et c'est normal. Attrape l'histoire : qui parle, où, et ce qui se passe.</p>`}
          <div class="lecteur-bas"><button class="gros-bouton" id="ep-suite">${etape === 1 ? "Aux questions !" : "J'ai fini l'épisode"}</button></div>
        </div>`;
      const P = $(".page-serie"), barre = $(".pr-barre i");
      if (!muet()) {
        const L = lecteurVoix(voixParle, { debut: k0, vitesse: e.allure || 1.2, change: (k, joue) => {
          if (k > 0) { k0 = k; noter(); }
          P.classList.toggle("joue", joue); $("#ep-jouer").innerHTML = joue ? IC.pause : ICONE.jouer;
          if (k < 0) { barre.style.width = "100%"; $(".poste-lieu").textContent = "Fin de l'épisode"; $(".poste-qui").innerHTML = "&nbsp;"; $$(".ep-ligne.parle").forEach((x) => x.classList.remove("parle")); return; }
          const m = voixParle[k]; barre.style.width = `${(k / voixParle.length) * 100}%`;
          $(".poste-lieu").textContent = scenes[m.scene].lieu.split("|")[0]; $(".poste-qui").textContent = m.lieu ? "…" : nomDe(m.voix);
          $$(".ep-ligne").forEach((x) => { const la = joue && x.dataset.l === `${m.scene}-${m.ligne}`; if (la && !x.classList.contains("parle")) x.scrollIntoView({ block: "center", behavior: "smooth" }); x.classList.toggle("parle", la); });
        } });
        if (k0) { barre.style.width = `${(k0 / voixParle.length) * 100}%`; $(".poste-lieu").textContent = scenes[voixParle[k0].scene].lieu.split("|")[0]; $(".poste-qui").textContent = "Appuie sur lecture pour continuer"; }
        $("#ep-jouer").onclick = () => { bip("tap"); L.bascule(); A.statsSemaine().ecoutes++; };
        $("#ep-arriere").onclick = () => { bip("tap"); L.reculer(); };
        $("#ep-lent").onclick = (ev) => { const b = ev.currentTarget, x = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", x); L.lent(x); bip("tap"); };
        P.addEventListener("click", (ev) => { const t = ev.target; if (t.classList.contains("m")) { L.pause(); montrerMot(t, neufs, t.closest(".ep-ligne") ? "hugo" : "hugo"); } else if (!t.closest(".poste")) fermerMot(); });
      } else P.addEventListener("click", (ev) => { if (ev.target.classList.contains("m")) montrerMot(ev.target, neufs, "hugo"); else fermerMot(); });
      $("#ep-fr")?.addEventListener("click", (ev) => { const x = $$(".ep-fr", P), cache = !x[0].hidden; x.forEach((y) => { y.hidden = cache; }); ev.currentTarget.textContent = cache ? "Afficher la traduction" : "Cacher la traduction"; });
      A.rejouer(() => page(etape)); // le bouton silencieux change la page sur place
      $("#ep-suite").onclick = () => {
        bip("tap"); if (enLecture) enLecture.arret(); fermerMot(); A.rejouer(null);
        if (etape === 1) return questions();
        effacer(); apresTexte(note);
      };
      window.scrollTo(0, 0);
      const lignes = $$(".ep-ligne", P);
      if (lignes.length) { suivreLecture(P, lignes, (o) => { ligne = o.i; f = o.f; if (ligne || f > 0.02 || k0 || etape === 3) noter(); }); if (ligne || f) allerA(P, lignes[ligne], f); }
      if (etape === 3 && !avant) noter();
      if (reprise) bande(P, recommencer);
    };
    const enRoute = lireOu();
    let note = enRoute && enRoute.note !== undefined ? enRoute.note : 100;
    const questions = () => A.jouerSerie({ q: { id: "", dessin: "salon", couleur: "#1c2f6b" }, guide: "hugo", titre: e.titre, cle: `${cle}/q`, recommencer, decor: boss ? "studio" : "salon", retour, sansRattrapage: boss, etapes, fin: (res) => { note = res.precision; if (apresQuestions) { effacer(); apresQuestions(note); } else page(3); } });
    if (enCours.lire(`${cle}/q`)) questions(); else if (enRoute) page(enRoute.etape, true); else page(debut);
  }

  const lex = () => A.fichier("contenu/lexique.js", () => window.LEXIQUE);
  const partie = (quoi, n) => { const i = INFO[quoi][n - 1], g = quoi === "roman" ? "ROMAN" : "SERIE"; return i && A.fichier(`contenu/${quoi}-${i.niveau.toLowerCase()}.js`, () => (window[g] || {})[i.niveau]); };
  route(/^\/histoires$/, ecranHistoires);
  route(/^\/roman$/, ecranRoman);
  route(/^\/roman\/(\d+)$/, ecranChapitre, (n) => [lex(), partie("roman", +n)]);
  if (INFO.serie.length) {
    route(/^\/serie$/, ecranSerie);
    route(/^\/episode\/(\d+)$/, ecranEpisode, (n) => [lex(), partie("serie", +n)]);
  }
  return { lexique: lex };
};
