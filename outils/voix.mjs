// Enregistre l'espagnol que l'appli dit à voix haute, avec les voix Kokoro. Seulement ce qui est nouveau ou modifié.
//   node outils/voix.mjs A1            enregistre ce qui manque, puis fabrique voix/*.bin et contenu/voix-a1.js
//   node outils/voix.mjs A1 --voir     dit seulement ce qui serait enregistré
//   node outils/voix.mjs A1 --ecouter dossier   sort chaque son dans son propre fichier (pour les contrôler)
// Installation (une fois) : un dossier ~/kokoro (ou la variable KOKORO) avec
//   modele/kokoro-v1.0.onnx et modele/voices-v1.0.bin : https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
//   venv/ : python3 -m venv venv && venv/bin/pip install kokoro-onnx      (il faut aussi ffmpeg)
// Le modèle ne va jamais dans le dépôt.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import crypto from "node:crypto"; import { spawn } from "node:child_process";
import { RACINE, textesDe } from "./voix-textes.mjs";

// Une voix Kokoro par personnage, toujours la même. e = espagnole ; f = femme, m = homme.
// Kokoro n'a que 3 voix espagnoles : les autres sont un mélange de deux voix (« voix:part+voix:part »). L'accent vient des sons (« es » dans voix.py), pas de la voix.
// Dans un même dialogue, jamais deux voix proches.
const KOKORO = {
  lucia: "ef_dora", mateo: "em_alex", carmen: "ef_dora:0.5+af_bella:0.5", hugo: "em_alex:0.4+im_nicola:0.6",
  pablo: "em_alex:0.4+am_puck:0.6", ana: "ef_dora:0.4+af_heart:0.6", javier: "em_santa:0.5+bm_george:0.5", marta: "ef_dora:0.3+if_sara:0.7", diego: "em_santa:0.4+am_michael:0.6", elena: "ef_dora:0.4+bf_isabella:0.6",
  leo: "em_alex:0.5+bm_lewis:0.5", farero: "em_santa:0.3+bm_daniel:0.7", aurelio: "em_alex:0.3+am_onyx:0.7", narrateur: "em_santa", ecran: "am_onyx",
};
const VITESSE = 0.95;
const RECETTE = 1; // à augmenter si voix.py change le son : tout est alors réenregistré

// Ce qui est envoyé à la voix. Le texte affiché, lui, ne change pas.
const aDire = (t) => t
  .replace(/[“”"«»]/g, "").replace(/[’‘]/g, "'").replace(/_{3,}/g, "...").replace(/\s*…\s*(?=[?!])/g, "")
  .replace(/(\d+)\s?€/g, (_, n) => `${n} ${n === "1" ? "euro" : "euros"}`)
  .replace(/\b0?(\d{1,2}):00\b/g, "$1").replace(/\b0?(\d{1,2}):(\d\d)\b/g, "$1 y $2")
  .replace(/\bSr\./g, "señor").replace(/\bSra\./g, "señora")
  .replace(/^…\s*/, "").replace(/…/g, "...").trim();

// Des mots que la voix lirait mal. [si le texte contient, dans les sons, remplacer par, sauf si le texte contient]
const SONS = [
  [/ll/i, "ʎ", "ʝ"], // « llamo » se dit « yamo », comme presque partout aujourd'hui
];
const enSons = (t) => SONS.filter(([si, , , sauf]) => si.test(t) && !(sauf && sauf.test(t))).map(([, de, vers]) => [de, vers]);

const niveau = (process.argv[2] || "").toUpperCase(); if (!/^[ABC][12]$/.test(niveau)) { console.error("Quelle ville ? Par exemple : node outils/voix.mjs A1"); process.exit(1); }
const nv = niveau.toLowerCase(), INDEX = path.join(RACINE, `contenu/voix-${nv}.js`), ETAT = path.join(RACINE, `outils/voix-etat-${nv}.json`), DOSSIER = path.join(RACINE, "voix");
const { textes } = textesDe(niveau);
const sansVoix = [...new Set(textes.map((t) => t.voix))].filter((v) => !KOKORO[v]);
if (sansVoix.length) { console.error(`Pas de voix Kokoro pour ${sansVoix.join(", ")} : les ajouter dans KOKORO (outils/voix.mjs).`); process.exit(1); }
textes.forEach((t) => {
  t.dit = aDire(t.texte); t.sons = enSons(t.dit); t.kokoro = KOKORO[t.voix];
  t.signature = crypto.createHash("sha1").update(JSON.stringify([RECETTE, t.kokoro, VITESSE, t.dit, t.sons])).digest("hex").slice(0, 10);
});

// Les sons déjà enregistrés, repris tels quels si rien n'a changé.
const anciens = new Map(), etat = fs.existsSync(ETAT) ? JSON.parse(fs.readFileSync(ETAT, "utf8")) : {};
if (fs.existsSync(INDEX)) {
  const window = {}; new Function("window", fs.readFileSync(INDEX, "utf8"))(window);
  Object.entries(window.VOIX_ENREGISTREES[niveau].paquets).forEach(([, p]) => {
    const f = path.join(DOSSIER, p.fichier); if (!fs.existsSync(f)) return;
    const octets = fs.readFileSync(f); let ou = 0;
    Object.entries(p.sons).forEach(([voix, liste]) => liste.split("\n").forEach((l) => { const [cle, n] = l.split("|"); anciens.set(`${voix}|${cle}`, octets.subarray(ou, ou += +n)); }));
  });
}
const id = (t) => `${t.voix}|${t.cle}`;
if (process.argv.includes("--ecouter")) {
  const d = process.argv[process.argv.indexOf("--ecouter") + 1]; fs.mkdirSync(d, { recursive: true });
  const liste = textes.filter((t) => anciens.has(id(t))).map((t, i) => { const f = `${String(i).padStart(5, "0")}.opus`; fs.writeFileSync(path.join(d, f), anciens.get(id(t))); return { fichier: f, voix: t.voix, texte: t.texte, dit: t.dit, paquet: t.paquet }; });
  fs.writeFileSync(path.join(d, "liste.json"), JSON.stringify(liste)); console.log(`${liste.length} sons dans ${d}`); process.exit(0);
}
const neufs = textes.filter((t) => !anciens.has(id(t)) || etat[id(t)] !== t.signature);
console.log(`${textes.length} phrases en ${niveau}, ${neufs.length} à enregistrer.`);
if (process.argv.includes("--voir")) { neufs.slice(0, 40).forEach((t) => console.log(`  ${t.voix} : ${t.dit}`)); process.exit(0); }

// Beaucoup de phrases d'un coup (une ville entière) : « --liste fichier » sort le travail pour le faire sur d'autres machines, « --reprendre dossier » reprend les sons, nommés <signature>.opus.
const option = (x) => (process.argv.includes(x) ? process.argv[process.argv.indexOf(x) + 1] : null), nomSon = (t) => `${t.signature}.opus`;
if (option("--liste")) { fs.writeFileSync(option("--liste"), JSON.stringify(neufs.map((t) => ({ voix: t.kokoro, texte: t.dit, vitesse: VITESSE, sons: t.sons, sortie: nomSon(t) })))); process.exit(0); }
if (option("--reprendre")) { neufs.forEach((t) => { const f = path.join(option("--reprendre"), nomSon(t)); if (fs.existsSync(f)) { const o = fs.readFileSync(f); if (o.length < 300) throw new Error(`Son vide : ${t.texte}`); anciens.set(id(t), o); } }); neufs.splice(0, neufs.length, ...neufs.filter((t) => !anciens.has(id(t)) || !fs.existsSync(path.join(option("--reprendre"), nomSon(t))))); console.log(`${neufs.length} encore à enregistrer ici.`); }
if (neufs.length) {
  const base = process.env.KOKORO || path.join(os.homedir(), "kokoro"), python = path.join(base, "venv/bin/python"), modele = path.join(base, "modele");
  if (!fs.existsSync(python) || !fs.existsSync(path.join(modele, "kokoro-v1.0.onnx"))) { console.error(`Kokoro n'est pas installé dans ${base}. Voir en tête de ce fichier.`); process.exit(1); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "voix-")), n = Math.min(neufs.length, Math.max(1, os.cpus().length));
  neufs.forEach((t, i) => { t.sortie = path.join(tmp, `${i}.opus`); });
  let faits = 0;
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise((oui, non) => {
    const f = path.join(tmp, `travail-${k}.json`);
    fs.writeFileSync(f, JSON.stringify(neufs.filter((_, i) => i % n === k).map((t) => ({ voix: t.kokoro, texte: t.dit, vitesse: VITESSE, sons: t.sons, sortie: t.sortie }))));
    const p = spawn(python, [path.join(RACINE, "outils/voix.py"), modele, f], { stdio: ["ignore", "pipe", "inherit"] });
    p.stdout.on("data", (d) => { const avant = faits; faits += String(d).split("\n").length - 1; if (Math.floor(faits / 250) > Math.floor(avant / 250)) console.log(`  ${faits} / ${neufs.length}`); });
    p.on("close", (c) => (c ? non(new Error(`voix.py s'est arrêté (${c})`)) : oui()));
  })));
  neufs.forEach((t) => { const o = fs.readFileSync(t.sortie); if (o.length < 300) throw new Error(`Son vide : ${t.texte}`); anciens.set(id(t), o); });
  fs.rmSync(tmp, { recursive: true });
}

// Un fichier par quartier (les sons bout à bout), et l'index : pour chaque voix, « phrase|nombre d'octets » dans l'ordre du fichier.
fs.mkdirSync(DOSSIER, { recursive: true });
const paquets = {}, gardes = new Set();
for (const nom of new Set(textes.map((t) => t.paquet))) {
  const sons = {}, morceaux = [], siens = textes.filter((t) => t.paquet === nom);
  for (const voix of new Set(siens.map((t) => t.voix))) sons[voix] = siens.filter((t) => t.voix === voix).map((t) => { const o = anciens.get(id(t)); morceaux.push(o); return `${t.cle}|${o.length}`; }).join("\n");
  const tout = Buffer.concat(morceaux), fichier = `${nom}-${crypto.createHash("sha1").update(tout).digest("hex").slice(0, 8)}.bin`; // le nom change avec le contenu : jamais un vieux son avec un nouvel index
  if (!fs.existsSync(path.join(DOSSIER, fichier))) fs.writeFileSync(path.join(DOSSIER, fichier), tout);
  gardes.add(fichier); paquets[nom] = { fichier, octets: tout.length, sons };
}
// Les fichiers de cette ville qui ne servent plus.
if (fs.existsSync(INDEX)) (fs.readFileSync(INDEX, "utf8").match(/"fichier":"([^"]+)"/g) || []).map((x) => x.slice(11, -1)).filter((f) => !gardes.has(f)).forEach((f) => fs.rmSync(path.join(DOSSIER, f), { force: true }));
const genres = Object.fromEntries(Object.entries(KOKORO).map(([k, v]) => [k, v[1]]));
fs.writeFileSync(INDEX, `// Fabriqué par outils/voix.mjs : ne pas modifier à la main.\n(window.VOIX_ENREGISTREES ||= {}).${niveau} = ${JSON.stringify({ genres, paquets })};\n`);
fs.writeFileSync(ETAT, JSON.stringify(Object.fromEntries(textes.map((t) => [id(t), t.signature])), null, 0).replace(/,"/g, ',\n"') + "\n");
const poids = Object.values(paquets).reduce((a, p) => a + p.octets, 0);
Object.entries(paquets).forEach(([k, p]) => console.log(`  ${k.padEnd(14)} ${(p.octets / 1e6).toFixed(2)} Mo`));
console.log(`${textes.length} phrases, ${(poids / 1e6).toFixed(1)} Mo en tout.`);
