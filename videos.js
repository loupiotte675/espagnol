// « Mes séries » (onglet Histoires) : regarder ses propres vidéos avec leurs sous-titres espagnols.
// Le fichier est lu directement dans le téléphone (URL.createObjectURL) : rien n'est envoyé, rien n'est copié.
// On garde seulement, dans D.videos, où on s'est arrêté dans chaque vidéo.
window.VIDEOS = (A) => {
  "use strict";
  const { $, esc, ICONE, iso, route, bip, toast, muet, boutonSon } = A;
  const app = $("#app");
  const IC = {
    film: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9v6l5-3z" fill="currentColor"/></svg>`,
    texte: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 11h4M14 11h3M7 15h7M17 15h.01"/></svg>`,
    pause: `<svg viewBox="0 0 24 24"><path d="M8.5 5v14M15.5 5v14" stroke-width="3.4"/></svg>`,
    recule: `<svg viewBox="0 0 24 24"><path d="M4 5v5h5"/><path d="M4.6 10A8 8 0 1 1 4 13.500"/><text x="12.200" y="16.200" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor" stroke="none">5</text></svg>`,
    repete: `<svg viewBox="0 0 24 24"><path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/></svg>`,
    plein: `<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`,
  };
  const ouvert = { film: null, texte: null, repliques: [] }; // les fichiers choisis restent en main tant que l'appli est ouverte
  const memoire = () => (A.D().videos ||= {});
  const heure = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
  const nomCourt = (n) => n.replace(/\.[a-z0-9]{2,4}$/i, "").replace(/[._]+/g, " ").trim();

  // ───────────── Les sous-titres : .srt ou .vtt, dans tous les encodages courants ─────────────
  function decoder(octets) {
    const o = new Uint8Array(octets);
    if (o[0] === 0xff && o[1] === 0xfe) return new TextDecoder("utf-16le").decode(octets);
    if (o[0] === 0xfe && o[1] === 0xff) return new TextDecoder("utf-16be").decode(octets);
    try { return new TextDecoder("utf-8", { fatal: true }).decode(octets); } catch (e) { return new TextDecoder("windows-1252").decode(octets); }
  }
  const secondes = (t) => t.trim().replace(",", ".").split(":").reduce((a, x) => a * 60 + parseFloat(x), 0);
  function lireSousTitres(texte) {
    const R = [];
    texte.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split(/\n\s*\n/).forEach((bloc) => {
      const l = bloc.split("\n"), k = l.findIndex((x) => x.includes("-->")); if (k < 0) return;
      const m = l[k].match(/([\d:.,]+)\s*-->\s*([\d:.,]+)/); if (!m) return;
      const t = l.slice(k + 1).map((x) => x.replace(/<[^>]*>|\{[^}]*\}/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim()).filter(Boolean).join("\n");
      const a = secondes(m[1]), b = secondes(m[2]); if (t && b > a) R.push({ a, b, t });
    });
    return R.sort((x, y) => x.a - y.a);
  }
  const estTexte = (f) => /\.(srt|vtt)$/i.test(f.name);
  async function prendre(fichiers) {
    for (const f of fichiers) {
      if (estTexte(f)) {
        const r = lireSousTitres(decoder(await f.arrayBuffer()));
        if (!r.length) { toast("Je ne lis rien dans ce fichier de sous-titres. Il faut un .srt ou un .vtt."); continue; }
        ouvert.texte = f; ouvert.repliques = r;
      } else if (/^video\//.test(f.type) || /\.(mp4|m4v|webm|mkv|mov|avi|3gp)$/i.test(f.name)) {
        if (ouvert.film && ouvert.film.name !== f.name && !fichiers.some(estTexte)) { ouvert.texte = null; ouvert.repliques = []; } // autre film : les anciens sous-titres ne vont plus
        ouvert.film = f;
      } else toast("Il me faut une vidéo, ou un fichier de sous-titres .srt ou .vtt.");
    }
  }

  // ───────────── Écran : choisir la vidéo ─────────────
  function ecranVideos() {
    A.plein(false); A.ongletActif("histoires");
    const recents = Object.values(memoire()).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4), { film, texte, repliques } = ouvert;
    app.innerHTML = `
      <div class="serie videos">
        <header class="couverture ecran-cine"><a class="bouton-rond" href="#/histoires" aria-label="Retour">${ICONE.retour}</a>
          <small>Mes séries</small><h1>Tes vidéos, ton rythme</h1><p>Regarde une série que tu as dans ton téléphone, et garde les mots que tu découvres.</p></header>
        <div class="vid-choix">
          <label class="vid-carte ${film ? "ok" : ""}"><i>${film ? ICONE.ok : IC.film}</i><span><b>${film ? esc(nomCourt(film.name)) : "Choisir la vidéo"}</b><small>${film ? "Touche pour en prendre une autre" : "Le format MP4 marche le mieux"}</small></span><input type="file" id="v-film" accept="video/*,.mkv,.srt,.vtt" multiple></label>
          <label class="vid-carte ${texte ? "ok" : ""}"><i>${texte ? ICONE.ok : IC.texte}</i><span><b>${texte ? esc(nomCourt(texte.name)) : "Ajouter les sous-titres espagnols"}</b><small>${texte ? `${repliques.length} répliques` : "Fichier .srt ou .vtt, si tu l'as"}</small></span><input type="file" id="v-texte" accept=".srt,.vtt,text/vtt,application/x-subrip,text/plain,application/octet-stream"></label>
          ${film ? `<a class="gros-bouton" href="#/video">${ICONE.jouer}<span>Regarder</span></a>` : ""}
          <p class="vid-prive">${ICONE.cadenas}<span>La vidéo reste dans ton téléphone. Rien n'est envoyé.</span></p>
        </div>
        ${recents.length ? `<section class="partie"><h2>Reprendre</h2><ul class="vid-recents">${recents.map((r) => `<li><b>${esc(nomCourt(r.nom))}</b><small>Arrêté à ${heure(r.t)}${r.duree ? ` sur ${heure(r.duree)}` : ""}</small></li>`).join("")}</ul><p class="aide-texte">Choisis de nouveau la même vidéo : elle reprend au bon endroit.</p></section>` : ""}
        <section class="partie"><h2>Comment t'entraîner</h2><ol class="vid-conseils"><li>Regarde 5 minutes sans sous-titres.</li><li>Reviens en arrière avec les sous-titres, et touche les mots inconnus.</li><li>Revois le passage sans rien. Tu entendras la différence.</li></ol></section>
      </div>`;
    [["#v-film", 0], ["#v-texte", 1]].forEach(([s]) => { $(s).onchange = async (ev) => { const f = [...ev.target.files]; if (!f.length) return; bip("tap"); await prendre(f); if (location.hash === "#/videos") ecranVideos(); }; });
  }

  // ───────────── Écran : le lecteur ─────────────
  const VITESSES = [1, 0.85, 0.7];
  function ecranLecteur() {
    if (!ouvert.film) return (location.hash = "#/videos");
    const { film, repliques } = ouvert, cle = `${film.name}|${film.size}`, T = A.motsATouches;
    const memo = (memoire()[cle] ||= { nom: film.name, t: 0, duree: 0, decalage: 0, date: iso() });
    const avec = repliques.length > 0, url = URL.createObjectURL(film);
    let visible = avec, k = -1, montre = -1, vit = 0, vu = 0, dernier = 0, compte = false, fini = false;
    A.plein(true);
    app.innerHTML = `
      <div class="cine">
        <div class="cine-haut"><a class="bouton-rond petit" href="#/videos" aria-label="Quitter">${ICONE.fermer}</a><b>${esc(nomCourt(film.name))}</b>${boutonSon()}<button class="bouton-rond petit" id="v-plein" aria-label="Plein écran">${IC.plein}</button></div>
        <div class="cine-image"><video id="film" playsinline preload="metadata" src="${url}"></video></div>
        <div class="cine-texte" id="v-replique" lang="es"></div>
        <div class="cine-bas">
          <div class="cine-temps"><span id="v-t">0:00</span><input type="range" id="v-barre" min="0" max="1000" value="0" aria-label="Avancer dans la vidéo"><span id="v-d">0:00</span></div>
          <div class="cine-boutons">
            <button id="v-recule"><i>${IC.recule}</i>5 s</button>
            <button id="v-repete"><i>${IC.repete}</i>Répéter</button>
            <button id="v-joue" class="principal" aria-label="Lecture">${ICONE.jouer}</button>
            <button id="v-lent"><i>${ICONE.tortue}</i><span>Lent</span></button>
            <button id="v-sous"><i>${IC.texte}</i><span></span></button>
          </div>
          ${avec ? `<div class="cine-cale"><span>Sous-titres décalés ?</span><button data-d="-0.5" aria-label="Plus tôt">− 0,5 s</button><b id="v-cale"></b><button data-d="0.5" aria-label="Plus tard">+ 0,5 s</button></div>` : ""}
        </div>
      </div>`;
    const v = $("#film"), zone = $("#v-replique"), barre = $("#v-barre"), page = $(".cine");
    const ici = () => v.currentTime - memo.decalage; // l'heure dans le fichier de sous-titres
    const chercher = () => { const t = ici(); let r = -1; for (let i = 0; i < repliques.length && repliques[i].a <= t + 0.05; i++) r = i; return r; };
    const enCours = () => k >= 0 && ici() <= repliques[k].b + 0.15;
    function afficher(force) {
      if (!avec) { if (force) zone.innerHTML = `<p class="cine-vide">Sans sous-titres : écoute, et reviens en arrière autant que tu veux.</p>`; return; }
      const cible = visible ? (enCours() || v.paused ? k : -1) : enCours() || v.paused ? -2 : -1; if (!force && cible === montre) return; montre = cible;
      if (cible === -2 && k >= 0) { zone.innerHTML = `<button class="cine-voir" id="v-voir">Voir cette phrase</button>`; $("#v-voir").onclick = () => { v.pause(); montrer(); }; }
      else if (cible >= 0) montrer(); else zone.innerHTML = "";
    }
    const montrer = () => { const r = repliques[k]; if (!r) return; zone.innerHTML = `<p data-en="${esc(r.t.replace(/\n/g, " ").replace(/^-\s*/, ""))}">${T.habiller(r.t, []).replace(/\n/g, "<br>")}</p>`; };
    const boutons = () => {
      $("#v-joue").innerHTML = v.paused ? ICONE.jouer : IC.pause; $("#v-joue").setAttribute("aria-label", v.paused ? "Lecture" : "Pause"); page.classList.toggle("joue", !v.paused);
      $("#v-lent span").textContent = vit ? `× ${String(VITESSES[vit]).replace(".", ",")}` : "Lent"; $("#v-lent").setAttribute("aria-pressed", !!vit);
      $("#v-sous span").textContent = visible ? "Cacher" : "Montrer"; $("#v-sous").setAttribute("aria-pressed", visible);
      const c = $("#v-cale"); if (c) c.textContent = memo.decalage ? `${memo.decalage > 0 ? "+" : "−"} ${String(Math.abs(memo.decalage)).replace(".", ",")} s` : "0 s";
    };
    const garder = () => { if (fini) return; memo.t = Math.floor(v.currentTime); memo.duree = Math.floor(v.duration || 0); memo.date = new Date().toISOString(); const tous = Object.entries(memoire()).sort((a, b) => (a[1].date < b[1].date ? 1 : -1)); if (tous.length > 20) A.D().videos = Object.fromEntries(tous.slice(0, 20)); A.sauver(); };
    const lancer = () => { T.fermerMot(); const p = v.play(); if (p) p.catch(() => {}); };
    const basculer = () => (v.paused ? lancer() : v.pause());
    const suivre = () => { // à chaque image ou presque : la bonne réplique, au bon moment
      if (!page.isConnected) return; const n = chercher(); if (n !== k) { k = n; afficher(true); } else afficher();
      if (!v.paused) requestAnimationFrame(suivre);
    };
    v.muted = muet(); A.rejouer(() => { v.muted = muet(); });
    v.addEventListener("loadedmetadata", () => { $("#v-d").textContent = heure(v.duration); if (memo.t > 5 && memo.t < v.duration - 20) { v.currentTime = memo.t; toast(`On reprend à ${heure(memo.t)}.`); } if (!v.videoWidth) toast("Je n'ai que le son : ton téléphone ne sait pas lire l'image de ce fichier."); });
    v.addEventListener("error", () => { if (fini) return; zone.innerHTML = `<div class="cine-erreur"><b>Ton téléphone ne sait pas lire ce fichier.</b><p>C'est souvent le cas des .mkv et des .avi. En MP4 (H.264), ça marche. Sur un ordinateur, le logiciel gratuit HandBrake fait la conversion.</p><a class="gros-bouton" href="#/videos">Choisir une autre vidéo</a></div>`; });
    v.addEventListener("timeupdate", () => { if (fini || !page.isConnected) return;
      $("#v-t").textContent = heure(v.currentTime); if (document.activeElement !== barre || !barre.dataset.glisse) barre.value = v.duration ? (v.currentTime / v.duration) * 1000 : 0; barre.style.setProperty("--p", `${barre.value / 10}%`);
      const d = v.currentTime - dernier; dernier = v.currentTime; if (d > 0 && d < 2) vu += d; if (vu > 180 && !compte) { compte = true; A.pratique(); A.sauver(); toast("3 minutes de série : ta journée compte."); } // regarder, c'est travailler
      if (v.paused) suivre();
    });
    ["play", "pause", "seeked"].forEach((e) => v.addEventListener(e, () => { if (!page.isConnected) return; boutons(); if (e !== "play") garder(); suivre(); }));
    v.addEventListener("click", basculer); $("#v-joue").onclick = basculer;
    $("#v-recule").onclick = () => { bip("tap"); v.currentTime = Math.max(0, v.currentTime - 5); lancer(); };
    $("#v-repete").onclick = () => { bip("tap"); if (!avec) { v.currentTime = Math.max(0, v.currentTime - 4); return lancer(); } if (k < 0) return toast("Pas encore de phrase à répéter."); v.currentTime = Math.max(0, repliques[k].a + memo.decalage - 0.15); lancer(); };
    $("#v-lent").onclick = () => { bip("tap"); vit = (vit + 1) % VITESSES.length; v.playbackRate = VITESSES[vit]; boutons(); };
    $("#v-sous").onclick = () => { bip("tap"); if (!avec) return toast("Ajoute d'abord un fichier de sous-titres, à l'écran d'avant."); visible = !visible; T.fermerMot(); boutons(); afficher(true); };
    barre.oninput = () => { barre.dataset.glisse = 1; if (v.duration) v.currentTime = (barre.value / 1000) * v.duration; barre.style.setProperty("--p", `${barre.value / 10}%`); }; barre.onchange = () => { delete barre.dataset.glisse; barre.blur(); };
    app.querySelectorAll(".cine-cale button").forEach((b) => { b.onclick = () => { bip("tap"); memo.decalage = Math.round((memo.decalage + +b.dataset.d) * 10) / 10; A.sauver(); boutons(); k = chercher(); afficher(true); }; });
    zone.addEventListener("click", (ev) => { const m = ev.target.closest(".m"); if (m) { v.pause(); const x = [...zone.querySelectorAll(".m")].indexOf(m); afficher(true); const el = zone.querySelectorAll(".m")[x] || m; T.montrerMot(el, [], "hugo"); } });
    $("#v-plein").onclick = () => { bip("tap"); if (document.fullscreenElement) return document.exitFullscreen(); const p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (!p) return toast("Le plein écran n'est pas possible ici."); p.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock("landscape")).catch(() => {}); };
    window.addEventListener("hashchange", () => { garder(); fini = true; v.pause(); v.removeAttribute("src"); v.load(); URL.revokeObjectURL(url); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }, { once: true });
    boutons(); afficher(true);
  }

  route(/^\/videos$/, ecranVideos);
  route(/^\/video$/, ecranLecteur, () => [A.fichier("contenu/lexique.js", () => window.LEXIQUE), A.fichier("contenu/dico-fr.js", () => window.DICO_FR)]);
  window.__videos = { lireSousTitres, decoder }; // pour les tests automatiques
};
