// Les packs de mots (onglet Révision) : 20 mots par thème, du plus courant au plus rare, ouverts selon le niveau.
// Les mots sont dans contenu/packs-a1.js…, le sommaire dans contenu/sommaire-histoires.js, et les exercices sont fabriqués par LECONS.pack.
window.PACKS_DE_MOTS = (A) => {
  "use strict";
  const { $, $$, esc, ICONE, VILLES, iso, route, bip } = A;
  const app = $("#app"), INFO = (window.INFO_HISTOIRES || {}).packs || [];
  const faits = () => (A.D().packs ||= {});
  const NIVEAUX = VILLES.map((v) => ({ ...v, packs: INFO.map((p, i) => ({ ...p, i })).filter((p) => p.niveau === v.id).map((p, k) => ({ ...p, n: k + 1, id: `${v.id}-${k + 1}` })) })).filter((v) => v.packs.length);
  const ouvert = (v) => A.villeOuverte(VILLES.find((x) => x.id === v.id));
  let choisi = null; // le niveau affiché : celui du dernier pack fait, ou celui que je touche
  const enCours = () => { const ids = Object.keys(faits()), v = ids.length && NIVEAUX.findIndex((x) => ids[ids.length - 1].startsWith(`${x.id}-`)); return Math.max(0, v || 0); };
  const suivant = () => { const k = enCours(); for (const v of [...NIVEAUX.slice(k), ...NIVEAUX.slice(0, k)]) if (ouvert(v)) { const p = v.packs.find((x) => !faits()[x.id]); if (p) return { v, p }; } return null; };
  const nbFaits = () => Object.keys(faits()).length;
  const T = { // un petit dessin par thème
    abc: "M3 17l4-10 4 10M4.5 13.5h5M14 7v10h3.5a2.8 2.8 0 0 0 0-5.6H14h3a2.2 2.2 0 0 0 0-4.4z", action: "M13 3L5 14h6l-1 7 8-11h-6z", eclair: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3",
    coeur: "M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z", gens: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M17.5 14.5A6 6 0 0 1 21 20",
    maison: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5", corps: "M8 13V6.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2 7-5.500 7S7 18.500 5.500 16L4 13.300a1.500 1.500 0 0 1 2.600-1.500L8 13", repas: "M6 3v7a2.500 2.500 0 0 0 5 0V3M8.500 3v18M17 3c-2 1.500-3 4-3 7.500h3M17 3v18",
    animal: "M12 12.500c-3 0-5.500 3-5.500 5.200 0 1.800 1.500 2.300 2.800 2.300 1 0 1.700-.5 2.700-.5s1.700.5 2.700.5c1.300 0 2.800-.5 2.800-2.300 0-2.200-2.500-5.200-5.500-5.200zM5 12.500a1.300 1.800 0 1 0 0-3.600 1.300 1.800 0 0 0 0 3.600zM19 12.500a1.300 1.800 0 1 0 0-3.600 1.300 1.800 0 0 0 0 3.600zM9 8a1.400 2 0 1 0 0-4 1.400 2 0 0 0 0 4zM15 8a1.400 2 0 1 0 0-4 1.400 2 0 0 0 0 4z",
    ville: "M4 20V9l6-3v14M10 20V4l10 4v12M3 20h18M14 11h2M14 15h2", temps: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2", couleur: "M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11h.01M10.500 7.500h.01M15 7.500h.01",
    film: "M4 6h16v13H4zM4 10h16M8 6l2 4M13 6l2 4", ecole: "M2.500 9L12 5l9.500 4L12 13zM6.500 11v5c2 2 9 2 11 0v-5M21.500 9v6", bulle: "M4 5h16v11h-8l-5 4v-4H4zM8 9h8M8 12h5", loi: "M12 4v16M8 20h8M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z",
    travail: "M3.500 8h17v11h-17zM9 8V5h6v3M3.500 13h17", argent: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.500 8.800a4 4 0 1 0 0 6.400M7.500 11h5.500M7.500 13.200h5.500", sante: "M9 4h6v5h5v6h-5v5H9v-5H4V9h5z",
    nature: "M12 21v-8M12 13c-4 0-6.500-2.500-6.500-7C10 6 12 8.500 12 13zM12 15c0-3.500 2-6 6.500-6 0 4-2.500 6-6.500 6z", habits: "M8 4L3 7.500l2 4L7 10.500V20h10v-9.500l2 1 2-4L16 4c-.5 3-7.500 3-8 0z", monde: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18",
    techno: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4", sport: "M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 14v4M8 20h8", fete: "M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z",
    etoile: "M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17l-5.300 3 1.100-6L3.400 9.800l6-.8z",
  };
  const dessin = (k) => `<svg viewBox="0 0 24 24"><path d="${T[k] || T.etoile}"/></svg>`;

  // Dans Révision : la porte d'entrée, avec le prochain pack.
  function carte() {
    if (!INFO.length) return "";
    const s = suivant(), n = nbFaits();
    return `<section class="packs-porte" style="--c:${s ? s.v.couleur : "#1fa37e"}">
      <h2>Packs de mots</h2>
      <p>20 mots par thème, du plus courant au plus rare.</p>
      ${s ? `<a class="pack-suite" href="#/pack/${s.p.id}"><i>${dessin(s.p.icone)}</i><span><small>${n ? "Le suivant" : "Pour commencer"} · ${s.v.id}</small><b>${esc(s.p.titre)}</b></span>${ICONE.jouer}</a>` : ""}
      <a class="lien-packs" href="#/packs">Voir tous les packs${n ? ` (${n} fait${n > 1 ? "s" : ""} sur ${INFO.length})` : ""}</a>
    </section>`;
  }

  function ecranPacks() {
    A.plein(false); A.ongletActif("revision");
    const s = suivant();
    if (!NIVEAUX.some((v) => v.id === choisi)) choisi = s ? s.v.id : NIVEAUX[0].id;
    app.innerHTML = `
      <header class="entete" style="--c:#1fa37e"><a class="bouton-rond" href="#/revision" aria-label="Retour">${ICONE.retour}</a><div><h1>Packs de mots</h1><p>20 mots, 5 minutes. Prends celui qui te plaît.</p></div></header>
      <div class="packs"><nav class="packs-choix" aria-label="Niveau">${NIVEAUX.map((v) => `<button type="button" data-niveau="${v.id}" style="--c:${v.couleur}">${v.id}</button>`).join("")}</nav><div class="packs-liste"></div></div>`;
    const montrer = () => {
      const v = NIVEAUX.find((x) => x.id === choisi), ok = ouvert(v), n = v.packs.filter((p) => faits()[p.id]).length;
      $$("[data-niveau]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.niveau === choisi));
      $(".packs-liste").innerHTML = `<section class="packs-niveau ${ok ? "" : "ferme"}" style="--c:${v.couleur}">
          <h2><span>${ok ? `${n} fait${n > 1 ? "s" : ""} sur ${v.packs.length}` : `${v.packs.length} packs`}</span></h2>
          ${ok ? `<div class="packs-jauge"><i style="width:${(100 * n) / v.packs.length}%"></i></div><div class="packs-grille">${v.packs.map((p) => `<a class="pack ${faits()[p.id] ? "fait" : ""} ${s && s.p.id === p.id ? "suivant" : ""}" href="#/pack/${p.id}"><i>${dessin(p.icone)}</i><b>${esc(p.titre)}</b>${faits()[p.id] ? `<em>${ICONE.ok}</em>` : ""}</a>`).join("")}</div>`
            : `<p class="packs-clos">${ICONE.cadenas}<span>Ils s'ouvrent quand tu arrives à ${esc(v.nom)}.</span></p>`}
        </section>`;
    };
    $$("[data-niveau]").forEach((x) => { x.onclick = () => { choisi = x.dataset.niveau; montrer(); if (scrollY > 60) scrollTo(0, 0); }; });
    montrer();
    const el = $(".pack.suivant"); if (el && el.getBoundingClientRect().top > innerHeight - 120) el.scrollIntoView({ block: "center" });
  }

  function jouer(niv, n) {
    const v = NIVEAUX.find((x) => x.id === niv), p = v && v.packs[n - 1];
    if (v) choisi = niv;
    if (!p || !ouvert(v)) return (location.hash = "#/packs");
    const etapes = window.LECONS.pack(window.PACKS[niv][n - 1], niv), quartier = { id: "", couleur: v.couleur };
    A.jouerSerie({ q: quartier, guide: "hugo", etapes, titre: p.titre, cle: `pack/${niv}-${n}`, decor: "salon", retour: "#/packs", fin: ({ precision, duree }) => {
      const deja = !!faits()[p.id], nouveaux = A.ajouterMots(quartier, { etapes });
      faits()[p.id] = iso(); A.pratique(); A.sauver();
      A.ecranFin({ guide: "hugo", titre: deja ? "Pack refait !" : "Pack terminé !", lignes: [[`${precision} %`, "de bonnes réponses du premier coup"], [nouveaux ? `+${nouveaux}` : "✓", nouveaux ? "mots dans ton carnet de révision" : "mots déjà dans ton carnet"], [String(duree), duree > 1 ? "minutes" : "minute"]], retour: "#/packs" });
    } });
  }

  route(/^\/packs$/, ecranPacks);
  route(/^\/pack\/(\w+)-(\d+)$/, (niv, n) => jouer(niv, +n), (niv) => [NIVEAUX.some((v) => v.id === niv) && A.fichier(`contenu/packs-${niv.toLowerCase()}.js`, () => (window.PACKS || {})[niv])]);
  return { carte };
};
