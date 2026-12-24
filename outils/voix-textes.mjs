// Trouve tout seul l'espagnol que l'appli dit à voix haute dans une ville, avec la voix qui le dit et le paquet de sons où le ranger.
// Il suit les mêmes chemins que l'appli : s'il y a un nouvel endroit où elle parle (dire, direSuite, data-dire), l'ajouter ici.
// outils/voix-test.mjs écoute l'appli pour de vrai et signale ce qui manquerait.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
export const RACINE = path.resolve(import.meta.dirname, "..");

export const ORDRE = ["A1", "A2", "B1", "B2", "C1", "C2"];
// Ce qu'il faut enregistrer pour une ville : ce que la même voix a déjà dit dans une ville d'avant n'est pas refait.
export function textesDe(niveau) {
  const r = textesTous(niveau), deja = new Set(ORDRE.slice(0, ORDRE.indexOf(niveau)).flatMap((n) => textesTous(n).textes.map((t) => `${t.voix}|${t.cle}`)));
  return { ...r, textes: r.textes.filter((t) => !deja.has(`${t.voix}|${t.cle}`)) };
}
const faits = {};
const textesTous = (niveau) => (faits[niveau] ||= chercherTextes(niveau));
function chercherTextes(niveau) {
  const window = {}; window.window = window;
  const bac = vm.createContext({ window, console });
  const charger = (f) => vm.runInContext(fs.readFileSync(path.join(RACINE, f), "utf8"), bac, { filename: f });
  ["contenu/guides.js", "contenu/villes.js", "contenu/entrees.js", "decoupe.js", "lecons.js"].forEach(charger);
  const ville = window.VILLES.find((v) => v.id === niveau); ville.fichiers.forEach(charger);
  const nv = niveau.toLowerCase();
  const { cleVoix, phrasesLecture, espagnol } = window.TEXTES_VOIX, { GUIDES } = window;

  const sortie = new Map(); // « voix|clé » → { voix, cle, texte, paquet }
  const francais = new Set();
  const dit = (paquet, voix, texte) => {
    if (!texte || !texte.trim()) return;
    const cle = cleVoix(texte), k = `${voix}|${cle}`, deja = sortie.get(k); if (!cle) return;
    // Le même texte existe avec et sans majuscules ou point : on enregistre la forme la plus soignée.
    const soin = (t) => (/[.!?]$/.test(t) ? 2 : 0) + (/[a-zñáéíóú]/.test(t) ? 1 : 0);
    if (!deja) sortie.set(k, { voix, cle, texte: texte.trim(), paquet }); else if (soin(texte) > soin(deja.texte)) deja.texte = texte.trim();
  };
  const mots = (p, g, liste) => liste.forEach((m) => { dit(p, g, m.en); dit(p, g, m.ex); });
  function etape(p, g, e) {
    g = e.guide || g;
    if (e.exemple) dit(p, g, e.exemple.en);
    if (e.type === "decouverte") mots(p, g, e.mots);
    if (e.type === "qcm") { dit(p, g, e.audio); const b = e.choix[e.bonne]; if (espagnol(b, e.choix)) dit(p, g, b); else francais.add(b); }
    if (["ecoute", "dictee", "parler"].includes(e.type)) dit(p, g, e.en);
    if (e.type === "parler") e.en.split(" ").forEach((m) => dit(p, g, m.replace(/[.,!?¡¿]/g, "")));
    if (e.type === "ecrire" || e.type === "trou") dit(p, g, e.reponses[0]);
    if (e.type === "ordre") dit(p, g, e.mots.join(" "));
    if (e.type === "paires") e.paires.forEach(([en]) => dit(p, g, en));
    if (e.type === "dialogue") e.lignes.forEach(([qui, en]) => dit(p, e.voix[qui], en));
    if (e.type === "lecture") phrasesLecture(e.en).forEach((x) => dit(p, g, x));
  }
  // Ce qui sert partout : accueils, bravo, oups, essai des réglages.
  if (niveau === "A1") {
    Object.entries(GUIDES).forEach(([k, g]) => [g.bonjour[0], ...g.bravo, ...g.oups, "¡Hola otra vez!", "¿Perdón?"].forEach((t) => dit("commun", k, t)));
    dit("commun", "hugo", "¡Hola! Mucho gusto. ¡Bienvenido a la ciudad!");
    ["hola", "por favor", "gracias"].forEach((t) => dit("commun", "hugo", t)); // mot du jour quand le carnet est vide
  }
  const quartiers = window[`QUARTIERS_${niveau}`] || [];
  ville.quartiers.map((id) => quartiers.find((q) => q.id === id)).forEach((q) => {
    const E = window.ENTREES[q.id], p = q.id;
    if (E) { dit(p, q.guide, E.entree[0]); dit(p, q.guide, E.mission[0]); }
    if (q.bonjour) dit(p, q.guide, q.bonjour[0]);
    window.LECONS.preparer({ ...q, niveau }).forEach((l) => l.etapes.forEach((e) => etape(p, q.guide, e)));
    ((q.mission || {}).lignes || []).forEach((l) => {
      const g = l.par || q.guide;
      if (l.qui === "guide") dit(p, g, l.en);
      (l.choix || []).forEach((c) => { dit(p, "hugo", c.en); dit(p, g, c.reaction); });
      if (l.libre) dit(p, g, l.libre.reaction);
    });
  });
  (window.TESTS[niveau] || []).forEach((e) => etape(`test-${nv}`, "hugo", e));
  return { textes: [...sortie.values()], francais: [...francais], VOIX: { ...window.GUIDES, ...window.VOIX } };
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const { textes, francais } = textesDe(process.argv[2] || "A1"), par = {};
  textes.forEach((t) => { (par[t.paquet] ||= [0, 0]); par[t.paquet][0]++; par[t.paquet][1] += t.texte.length; });
  console.table(par); console.log(textes.length, "phrases,", textes.reduce((a, t) => a + t.texte.length, 0), "signes");
  if (process.argv.includes("--tout")) console.log(textes.map((t) => `${t.paquet}|${t.voix}|${t.texte}`).join("\n") + "\nFRANÇAIS\n" + francais.join("\n"));
}
