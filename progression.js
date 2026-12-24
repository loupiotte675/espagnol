// Garder la progression : une copie de secours, plusieurs fenêtres ouvertes sans s'écraser, et les parties en cours.
// La progression est dans localStorage (clé « espagnol »). Cette place est partagée avec les autres applis de la même
// adresse : si elle est pleine ou vidée, la copie de secours (IndexedDB) prend le relais.
window.PROGRESSION = (function () {
  "use strict";
  const CLE = "espagnol", CLE_COURS = "espagnol-encours";
  const objet = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});

  // ───────────── Réunir deux progressions : on garde toujours le meilleur des deux ─────────────
  // d est complété sur place (les écrans ouverts gardent leurs références). Rien n'est jamais retiré.
  function reunir(d, autre) {
    autre = objet(autre);
    const union = (nom, choisir) => {
      if (!autre[nom]) return;
      const ici = (d[nom] = objet(d[nom]));
      Object.entries(objet(autre[nom])).forEach(([k, v]) => { if (ici[k] === undefined) ici[k] = v; else if (choisir) choisir(ici, k, v); });
    };
    const recent = (a, b) => (String(objet(b).date || "") > String(objet(a).date || ""));
    const score = (ici, k, v) => { const s = Math.max(objet(ici[k]).score || 0, objet(v).score || 0); if (recent(ici[k], v)) ici[k] = v; if (s) ici[k].score = s; };
    union("lecons", score); union("tests", score);
    union("missions", (ici, k, v) => { score(ici, k, v); });
    union("cartes", (ici, k, v) => { if ((v.vues || 0) > (ici[k].vues || 0)) Object.assign(ici[k], v); });
    union("textes", (ici, k, v) => { if (recent(ici[k], v)) ici[k] = v; });
    union("videos", (ici, k, v) => { if (recent(ici[k], v)) Object.assign(ici[k], v); });
    union("semaines", (ici, k, v) => { Object.entries(objet(v)).forEach(([n, x]) => { ici[k][n] = Math.max(ici[k][n] || 0, x || 0); }); });
    union("vu", (ici, k, v) => { if (typeof v === typeof ici[k] && v > ici[k]) ici[k] = v; });
    union("packs");
    if (!d.dernier && autre.dernier) d.dernier = autre.dernier; // le dernier quartier visité
    d.jours = [...new Set([...(d.jours || []), ...(Array.isArray(autre.jours) ? autre.jours : [])])].sort();
    if (autre.roman) { const r = (d.roman ||= { ...autre.roman, lus: {} }); r.lus = { ...objet(autre.roman.lus), ...objet(r.lus) }; if (autre.roman.debut && (!r.debut || autre.roman.debut < r.debut)) r.debut = autre.roman.debut; }
    if (autre.serie) { const s = (d.serie ||= { vus: {} }); s.vus = { ...objet(autre.serie.vus), ...objet(s.vus) }; }
    return d;
  }

  // ───────────── Copie de secours (IndexedDB) ─────────────
  const ouvrir = () => new Promise((oui, non) => {
    const r = indexedDB.open("espagnol", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("copie"); r.onsuccess = () => oui(r.result); r.onerror = () => non(r.error);
  });
  let base = null;
  const magasin = async (mode, f) => {
    const b = await (base ||= ouvrir().catch((e) => { base = null; throw e; }));
    return new Promise((oui, non) => { const t = b.transaction("copie", mode), r = f(t.objectStore("copie")); t.oncomplete = () => oui(r.result); t.onerror = t.onabort = () => non(t.error); });
  };
  const lireCopie = () => magasin("readonly", (m) => m.get(CLE));
  const ecrireCopie = (texte) => magasin("readwrite", (m) => m.put(texte, CLE));

  // ───────────── Parties en cours : la leçon quittée au milieu reprend au même endroit ─────────────
  // À part de la progression, et jamais dans la sauvegarde.
  let enMemoire = {}; // si le stockage est bloqué, au moins jusqu'à la fermeture
  const tous = () => { try { return objet(JSON.parse(localStorage.getItem(CLE_COURS)) || {}); } catch (e) { return enMemoire; } };
  const poser = (o) => { enMemoire = o; try { localStorage.setItem(CLE_COURS, JSON.stringify(o)); } catch (e) { /* plein ou bloqué */ } };
  const enCours = {
    lire: (k) => (k && tous()[k]) || null,
    garder(k, v) {
      if (!k) return;
      const o = tous(); o[k] = { ...v, t: Date.now() };
      poser(Object.fromEntries(Object.entries(o).sort((a, b) => b[1].t - a[1].t).slice(0, 12))); // les 12 dernières suffisent
    },
    oublier(k) { const o = tous(); if (k && o[k]) { delete o[k]; poser(o); } },
  };
  // Le contenu a changé depuis ? Alors on repart du début, au lieu de reprendre au mauvais endroit.
  const empreinte = (x) => { const s = JSON.stringify(x); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return `${x.length}:${h}`; };

  // Demande au téléphone de ne pas effacer ces données quand il manque de place.
  const proteger = () => { try { navigator.storage.persist().catch(() => {}); } catch (e) { /* pas disponible */ } };
  return { CLE, reunir, lireCopie, ecrireCopie, enCours, empreinte, proteger };
})();
