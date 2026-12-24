// Contrôle tout le contenu, puis fabrique ce qui en découle :
//   contenu/sommaire.js (chargé au démarrage), la liste FICHIERS de sw.js, et le lexique du roman.
// À lancer après chaque changement :   node outils/construire.mjs            (contrôle + fabrication)
//                                      node outils/construire.mjs --version  (en plus : VERSION + 1 dans sw.js)
// S'arrête avec une erreur si quelque chose ne va pas : dans ce cas, ne pas pousser.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const RACINE = path.resolve(import.meta.dirname, "..");
const lire = (f) => fs.readFileSync(path.join(RACINE, f), "utf8");
const existe = (f) => fs.existsSync(path.join(RACINE, f));
const window = {}; window.window = window;
const bac = vm.createContext({ window, console });
const charger = (f) => vm.runInContext(lire(f), bac, { filename: f });
const erreurs = [], alertes = [];
const faute = (ou, quoi) => erreurs.push(`${ou} : ${quoi}`);
const alerte = (ou, quoi) => alertes.push(`${ou} : ${quoi}`);

["contenu/guides.js", "contenu/villes.js", "contenu/entrees.js", "lecons.js", "contenu/ecrit.js", "contenu/dico.js"].forEach(charger);
const V = window.VILLES;
V.forEach((v) => (v.fichiers || []).forEach(charger));
const G = window.GUIDES, VOIX = window.VOIX;

// ───────────── Les quartiers et les leçons ─────────────
const vus = new Map(), idsLecon = new Set(), sommaire = [], motsParVille = {};
const cle = (s) => s.toLowerCase().replace(/[’]/g, "'").replace(/[?!…]/g, "").trim();
const plein = (x) => typeof x === "string" && x.trim().length > 0;
const dessins = lire("dessins.js");

function verifierEtape(e, ou) {
  const besoin = (c, quoi) => { if (!c) faute(ou, `${e.type} : ${quoi}`); };
  if (e.type === "explication") besoin(plein(e.texte) && (!e.exemple || (plein(e.exemple.en) && plein(e.exemple.fr))), "texte ou exemple vide");
  else if (e.type === "decouverte") besoin(e.mots.length, "aucun mot");
  else if (e.type === "qcm" || e.type === "ecoute") {
    besoin(plein(e.consigne), "sans consigne"); besoin(e.choix.length >= 2 && e.choix.every(plein), `choix vides (${e.consigne})`);
    besoin(e.bonne >= 0 && e.bonne < e.choix.length, `pas de bonne réponse (${e.consigne})`);
    besoin(new Set(e.choix.map((c) => c.trim())).size === e.choix.length, `deux choix identiques : ${e.consigne} ${e.choix.join(" / ")}`);
  } else if (e.type === "trou") { besoin(e.phrase.split("___").length === 2, `il faut un seul trou : ${e.phrase}`); besoin(plein(e.fr) && e.reponses.length && e.reponses.every(plein), `sans réponse ou traduction : ${e.phrase}`); }
  else if (e.type === "ecrire") besoin(plein(e.fr) && e.reponses.length && e.reponses.every(plein), `sans réponse : ${e.fr}`);
  else if (e.type === "ordre") besoin(plein(e.fr) && e.mots.length > 1 && e.mots.every(plein), `mots vides : ${e.fr}`);
  else if (e.type === "dictee" || e.type === "parler") besoin(plein(e.en), "vide");
  else if (e.type === "paires") { besoin(e.paires.length >= 3 && e.paires.flat().every(plein), "paires vides"); besoin(new Set(e.paires.map((p) => p[1])).size === e.paires.length, `deux traductions identiques : ${e.paires.map((p) => p[1])}`); }
  else if (e.type === "dialogue") { besoin(e.lignes.length >= 3, "trop court"); e.lignes.forEach((l) => { besoin(l.length === 3 && l.every(plein), `réplique incomplète : ${l.join(" | ")}`); besoin(G[e.voix[l[0]]] || VOIX[e.voix[l[0]]], `voix inconnue : ${l[0]}`); }); }
  else if (e.type === "lecture") besoin(plein(e.titre) && plein(e.en) && plein(e.fr), "texte ou traduction vide");
  else if (e.type === "redaction") verifierRedaction(e, ou);
  else faute(ou, `type inconnu : ${e.type}`);
}
// La vraie fonction de l'appli, pour juger les réponses libres comme elle.
let norm = null;
{
  const app = lire("app.js"), i = app.indexOf("  const nettoyer"), j = app.indexOf("  function distance(");
  norm = vm.runInContext(`(() => {${app.slice(i, j)}; return norm; })()`, bac);
}
function verifierRedaction(e, ou) {
  if (!plein(e.modele) || !plein(e.modeleFr)) return faute(ou, "petit texte sans modèle");
  const n = norm(e.modele), nb = e.modele.split(/\s+/).length;
  if (nb < e.mots) faute(ou, `modèle trop court (${nb} mots pour ${e.mots}) : ${e.titre}`);
  e.points.forEach(([quoi, re, ex, brut]) => { if (!new RegExp(re, "i").test(n) || (brut && !e.modele.includes(brut))) faute(ou, `le modèle ne coche pas « ${quoi} » (${e.titre})`); if (!plein(ex)) faute(ou, `point sans exemple : ${quoi}`); });
}
function verifierMission(q) {
  const m = q.mission; if (!m) return faute(q.id, "pas de mission");
  const strict = q.niveau !== "A1"; // en A1, les réactions n'ont pas toutes une traduction
  m.lignes.forEach((l, i) => {
    const ou = `${q.id} mission, réplique ${i + 1}`;
    if (l.par && !G[l.par]) faute(ou, `guide inconnu ${l.par}`);
    if (l.qui === "guide") { if (!plein(l.en) || !plein(l.fr)) faute(ou, "vide"); return; }
    if (l.choix) {
      if (!l.choix.some((c) => c.ok)) faute(ou, "aucune bonne réponse");
      l.choix.forEach((c) => { if (!plein(c.en) || !plein(c.reaction) || !(c.ok ? !strict || plein(c.fr) : plein(c.explication))) faute(ou, `choix incomplet : ${c.en}`); });
    } else if (l.libre) {
      if (!new RegExp(l.libre.modele, "i").test(norm(l.libre.exemple))) faute(ou, `l'exemple ne passe pas : ${l.libre.exemple}`);
      if (!plein(l.libre.reaction) || (strict && !plein(l.libre.fr))) faute(ou, "réaction vide");
    } else faute(ou, "ligne inconnue");
  });
  if (m.lignes.at(-1).qui === "guide" && m.lignes.filter((l) => l.qui === "moi").length < 5) alerte(q.id, "mission courte");
}

V.forEach((v) => {
  const bruts = [...(window[`QUARTIERS_${v.id}`] || [])];
  motsParVille[v.id] = 0;
  (v.quartiers || []).forEach((id) => {
    const q = bruts.find((x) => x.id === id); if (!q) return faute(v.id, `quartier introuvable : ${id}`);
    const lecons = window.LECONS.preparer(q);
    if (!G[q.guide]) faute(id, `guide inconnu ${q.guide}`);
    if (!window.ENTREES[id]) faute(id, "pas d'entrée (contenu/entrees.js)");
    if (!new RegExp(`\\b${q.dessin}: \\(`).test(dessins)) faute(id, `pas de dessin ${q.dessin}`);
    lecons.forEach((l) => {
      if (idsLecon.has(l.id)) faute(l.id, "id de leçon en double"); idsLecon.add(l.id);
      if (!plein(l.titre) || !plein(l.sousTitre)) faute(l.id, "titre vide");
      const mots = l.etapes.filter((e) => e.type === "decouverte").flatMap((e) => e.mots);
      mots.forEach((m) => {
        const k = cle(m.en || "");
        if (!plein(m.en) || !plein(m.fr)) faute(l.id, `mot incomplet : ${JSON.stringify(m)}`);
        if (!plein(m.ex) || !plein(m.exfr)) faute(l.id, `pas de phrase ou de traduction : ${m.en}`);
        if (vus.has(k)) faute(l.id, `mot en double : ${m.en} (déjà dans ${vus.get(k).ou})`); else vus.set(k, { ...m, ou: l.id, niveau: v.id });
        if (m.ex && !window.LECONS.trouDans(m)) alerte(l.id, `« ${m.en} » n'est pas tel quel dans sa phrase : ${m.ex}`);
        const phrases = (t) => (t.replace(/\b(Mr|Mrs|Ms|Dr|M)\.|\.\.\./g, "").match(/[.!?…]+(\s|$)/g) || []).length;
        if (m.ex && phrases(m.ex) !== phrases(m.exfr)) alerte(l.id, `phrase et traduction n'ont pas la même longueur : ${m.ex} | ${m.exfr}`);
      });
      motsParVille[v.id] += mots.length;
      l.etapes.forEach((e) => verifierEtape(e, l.id));
      l.n = mots.length;
    });
    verifierMission(q);
    sommaire.push({ id, nom: q.nom, situation: q.situation, niveau: q.niveau, guide: q.guide, ...(q.guides ? { guides: q.guides } : {}), ...(q.boss ? { boss: true } : {}), dessin: q.dessin, couleur: q.couleur, ville: v.id,
      mission: { titre: q.mission.titre, lieu: q.mission.lieu, role: q.mission.role },
      lecons: lecons.map((l) => ({ id: l.id, titre: l.titre, sousTitre: l.sousTitre })) });
  });
});
Object.entries(window.TESTS).forEach(([id, t]) => t.forEach((e) => verifierEtape(e, `test ${id}`)));
V.forEach((v) => { if ((v.quartiers || []).length && !(v.prevus || []).length && !(window.TESTS[v.id] || []).length) faute(v.id, "pas de test de niveau"); });

fs.writeFileSync(path.join(RACINE, "contenu/sommaire.js"), `// Fabriqué par outils/construire.mjs : ne pas modifier à la main.\nwindow.SOMMAIRE = ${JSON.stringify(sommaire)};\n`);

// ───────────── Les autres contenus (roman, épisodes, packs…) ─────────────
const suite = existe("outils/suite.mjs") ? await import("./suite.mjs") : null;
const bilan = suite ? suite.controler({ window, charger, lire, existe, faute, alerte, vus, cle, plein, RACINE, G, VOIX }) : {};

// ───────────── Les voix : chaque texte dit à voix haute a son enregistrement (outils/voix.mjs) ─────────────
const { textesDe } = await import("./voix-textes.mjs");
const la = new Set(); // une phrase déjà dite par la même voix dans une ville d'avant n'est pas refaite
for (const v of V) {
  const f = `contenu/voix-${v.id.toLowerCase()}.js`; if (!existe(f)) continue; charger(f);
  const { paquets } = window.VOIX_ENREGISTREES[v.id]; let octets = 0, n = 0;
  Object.entries(paquets).forEach(([nom, p]) => {
    const t = Object.entries(p.sons).reduce((a, [voix, l]) => a + l.split("\n").reduce((b, x) => { const k = x.lastIndexOf("|"); la.add(`${voix}|${x.slice(0, k)}`); n++; return b + +x.slice(k + 1); }, 0), 0);
    if (!existe(`voix/${p.fichier}`) || fs.statSync(path.join(RACINE, "voix", p.fichier)).size !== p.octets || t !== p.octets) faute(f, `fichier de sons absent ou abîmé : ${nom}`); octets += p.octets;
  });
  const manque = textesDe(v.id).textes.filter((t) => !la.has(`${t.voix}|${t.cle}`));
  if (manque.length) faute("voix", `${manque.length} phrase(s) ${v.id} sans enregistrement (node outils/voix.mjs ${v.id}) : ${manque.slice(0, 5).map((t) => t.texte).join(" / ")}`);
  bilan[`voix ${v.id}`] = `${n} phrases, ${(octets / 1e6).toFixed(1)} Mo`;
}

// ───────────── Le service worker : tous les fichiers de l'appli ─────────────
const parcourir = (d) => fs.readdirSync(path.join(RACINE, d), { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? parcourir(`${d}/${f.name}`) : [`${d}/${f.name}`]));
const fichiers = ["./", "index.html", "style.css", ...fs.readdirSync(RACINE).filter((f) => /\.js$/.test(f) && f !== "sw.js").sort(), ...parcourir("contenu").sort(), "manifest.webmanifest", ...parcourir("polices").sort(), ...parcourir("icones").sort()];
let sw = lire("sw.js");
sw = sw.replace(/const FICHIERS = \[[\s\S]*?\];/, `const FICHIERS = [ // liste écrite par outils/construire.mjs\n${fichiers.map((f) => `  ${JSON.stringify(f)},`).join("\n")}\n];`);
if (process.argv.includes("--version")) sw = sw.replace(/"espagnol-v(\d+)"/, (_, n) => `"espagnol-v${+n + 1}"`);
fs.writeFileSync(path.join(RACINE, "sw.js"), sw);
(lire("index.html").match(/src="([^"]+\.js)"/g) || []).forEach((s) => { const f = s.slice(5, -1); if (!fichiers.includes(f)) faute("index.html", `fichier absent : ${f}`); });

alertes.slice(0, 60).forEach((a) => console.log("  attention ·", a));
console.log(`\n${sommaire.length} quartiers, ${sommaire.reduce((a, q) => a + q.lecons.length, 0)} leçons, ${Object.values(motsParVille).reduce((a, n) => a + n, 0)} mots dans les leçons (${Object.entries(motsParVille).map(([k, n]) => `${k} ${n}`).join(", ")})`);
Object.entries(bilan).forEach(([k, n]) => console.log(`${k} : ${typeof n === "object" ? JSON.stringify(n) : n}`));
console.log(`sw.js : ${sw.match(/espagnol-v\d+/)[0]}, ${fichiers.length} fichiers`);
if (erreurs.length) { console.error(`\n${erreurs.length} erreur(s) :`); erreurs.slice(0, 80).forEach((e) => console.error("  ✗", e)); process.exit(1); }
console.log("Tout est bon.");
