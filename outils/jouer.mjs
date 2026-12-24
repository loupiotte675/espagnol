// Joue toute l'appli dans un vrai navigateur, comme un élève parfait : chaque leçon et chaque mission jusqu'au bout.
//   node outils/jouer.mjs                 tout
//   node outils/jouer.mjs bureau appels   seulement ces quartiers
//   node outils/jouer.mjs B1              seulement cette ville (avec son test, ses chapitres et ses épisodes)
//   node outils/jouer.mjs roman-A1 serie-B1 packs-A1   seulement ces histoires
//   node outils/jouer.mjs A1 --son        pareil avec le son : signale chaque texte dit à voix haute, ou à toucher, qui n'a pas d'enregistrement
// Vérifie : fin atteinte, 100 % possible, aucune erreur, rien ne dépasse de l'écran (360 px).
import { createRequire } from "node:module";
import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const son = process.argv.includes("--son"), filtre = process.argv.slice(2).filter((x) => x !== "--son"), dits = new Set();
const { url, fermer } = await serveur();
const nav = await chromium.launch();
const soucis = []; let n = 0, liste = null;
// Plusieurs onglets en parallèle, chacun prend le quartier suivant.
async function onglet() {
const contexte = await nav.newContext({ viewport: { width: 360, height: 640 }, reducedMotion: "reduce", serviceWorkers: "block" });
const page = await contexte.newPage(); let ou = "";
page.on("pageerror", (e) => soucis.push(`${ou} : ${e.message}`));
page.on("console", (m) => { if (m.type() === "error") soucis.push(`${ou} : ${m.text()}`); });
await page.addInitScript(() => {
  const vrai = window.setTimeout; window.setTimeout = (f, ms, ...a) => vrai(f, ms > 1500 ? ms : (ms || 0) / 30, ...a); // les pauses passent vite
  localStorage.setItem("espagnol", JSON.stringify({ reglages: { muet: true, sons: false } }));
});
if (son) await page.exposeFunction("__dit", (x) => dits.add(x));
await page.goto(url); await page.waitForSelector(".ville");
// Tout est ouvert : on fait comme si tout était déjà réussi.
await page.evaluate((muet) => {
  const D = { roman: { lus: Object.fromEntries(window.INFO_HISTOIRES.roman.map((c, i) => [i + 1, "2020-01-01"])), taille: 19 }, serie: { vus: {} }, lecons: {}, missions: {}, tests: {}, jours: ["2026-01-01"], reglages: { muet, sons: false }, vu: {} };
  window.__contenu.forEach((q) => { q.lecons.forEach((l) => { D.lecons[l.id] = { score: 100 }; }); D.missions[q.id] = {}; });
  window.VILLES.forEach((v) => { D.tests[v.id] = { score: 80 }; });
  sessionStorage.setItem("tout", JSON.stringify(D));
}, !son);
await page.addInitScript(() => { const t = sessionStorage.getItem("tout"); if (t) localStorage.setItem("espagnol", t); });
await page.reload(); await page.waitForSelector(".ville");
if (son) await page.evaluate(async () => { // chaque phrase est « dite » d'un coup, et notée si elle n'a pas d'enregistrement
  await window.SONS.pret; const vus = new Set();
  window.__noter = (texte, voix) => { if (!window.TEXTES_VOIX.cleVoix(texte)) return; const k = `${voix}|${texte}`; if (vus.has(k)) return; vus.add(k); window.__dit(`${window.SONS.connaitVoix(texte, voix) ? "bon" : window.SONS.connait(texte) ? "autre" : "RIEN"}|${k}`); };
  window.SONS.jouer = (texte, voix, o) => { window.__noter(texte, voix); setTimeout(() => { o.debut(); setTimeout(o.fin); }); };
  const voir = (el) => { if (el.nodeType === 1) [el, ...el.querySelectorAll("[data-dire]")].forEach((x) => { if (x.dataset.dire) window.__noter(x.dataset.dire, x.dataset.guide || "hugo"); }); };
  new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach(voir))).observe(document.body, { childList: true, subtree: true });
});
await page.evaluate((son) => {
  const $ = (s) => document.querySelector(s), dort = (ms) => new Promise((r) => { const c = new MessageChannel(); if (ms) return setTimeout(r, ms * 30); c.port1.onmessage = r; c.port2.postMessage(0); });
  const attendre = async (s, quoi) => { for (let i = 0; i < 600; i++) { const e = typeof s === "string" ? $(s) : s(); if (e) return e; await dort(5); } throw new Error("rien trouvé : " + quoi + " " + s); };
  const ecrire = (el, t) => { el.value = t; el.dispatchEvent(new Event("input", { bubbles: true })); };
  const large = []; const mesurer = (nom) => { if (document.documentElement.scrollWidth > innerWidth + 1) large.push(nom); };
  window.__etape = async (e, nom) => {
    const corps = await attendre(() => { const c = $(".lecteur-corps"); return c && c.children.length && !c.dataset.fait && c; }, "corps");
    corps.dataset.fait = 1; mesurer(`${nom} ${e.type}`);
    const saisir = async (t) => { ecrire(await attendre("#saisie"), t); (await attendre("#verifier")).click(); };
    if (e.type === "qcm" || e.type === "ecoute") $(`.choix-b[data-i="${e.bonne}"]`).click();
    else if (e.type === "ecrire" || e.type === "trou") await saisir(e.reponses[0]);
    else if (son && e.type === "dictee") await saisir(e.en);
    else if (e.type === "dictee" || e.type === "parler") { if (son && $("#autre")) $("#autre").click(); (await attendre("#cacher")).click(); await saisir(e.en); }
    else if (e.type === "ordre") { for (const m of e.mots) [...document.querySelectorAll(".reserve .tuile:not(.prise)")].find((t) => t.textContent === m).click(); $("#verifier").click(); }
    else if (e.type === "paires") e.paires.forEach((p, i) => { $(`.paire[data-cote=en][data-i="${i}"]`).click(); $(`.paire[data-cote=fr][data-i="${i}"]`).click(); });
    else if (e.type === "redaction") { ecrire($("#texte"), e.modele); $("#corriger").click(); const f = [...document.querySelectorAll(".fautes li")].map((x) => x.textContent); if (f.length) throw new Error(`fausse alerte sur le modèle « ${e.titre} » : ${f.join(" / ")}`); (await attendre("#ok")).click(); return; }
    else { $("#ok, #compris").click(); return; }
    (await attendre("#suite")).click();
  };
  window.__lecon = async (id) => {
    large.length = 0;
    const q = window.__contenu.find((x) => x.lecons.some((l) => l.id === id));
    await window.__chargerVille(q.ville); $("#app").innerHTML = ""; location.hash = `#/lecon/${id}`;
    await attendre(".lecteur, .scene"); if ($(".scene")) $(".scene .gros-bouton").click();
    const l = q.lecons.find((x) => x.id === id);
    for (const e of l.etapes) await window.__etape(e, id);
    await attendre(".fin", "fin"); const score = $(".fin-stats b").textContent;
    if (score !== "100 %") throw new Error(`score ${score}`);
    return large.slice();
  };
  window.__mission = async (id) => {
    large.length = 0;
    const q = window.__contenu.find((x) => x.id === id);
    await window.__chargerVille(q.ville); $("#app").innerHTML = ""; location.hash = `#/mission/${id}`;
    (await attendre(".scene .gros-bouton")).click();
    await attendre(".ecran-mission");
    for (const l of q.mission.lignes) {
      if (l.qui === "guide") continue;
      if (l.choix) { const b = await attendre(() => $(".mission-bas .choix"), "choix"); mesurer(id); b.querySelector(`[data-k="${l.choix.findIndex((c) => c.ok)}"]`).click(); await attendre(() => !b.isConnected); }
      else { const c = await attendre("#libre"); mesurer(id); ecrire(c, l.libre.exemple); $("#envoyer").click(); await attendre(() => !c.isConnected); }
    }
    await attendre(".fin, .scene-fin", "fin de mission"); return large.slice();
  };
}, son);
await page.evaluate(() => {
  window.__test = async (niveau) => {
    await window.__chargerVille(niveau); document.querySelector("#app").innerHTML = ""; window.__serie = null; location.hash = `#/test/${niveau}`;
    while (!window.__serie || !document.querySelector(".lecteur-corps")) await new Promise((r) => setTimeout(r, 100));
    for (const e of window.__serie) await window.__etape(e, `test ${niveau}`);
    while (!document.querySelector(".fin")) await new Promise((r) => setTimeout(r, 100));
    const score = document.querySelector(".fin-stats b").textContent; if (score !== "100 %") throw new Error(`score ${score}`);
    return [];
  };
});
await page.evaluate(() => { // les histoires : un chapitre ou un épisode du début à la fin
  const attendre = async (s) => { for (let i = 0; i < 300; i++) { const e = document.querySelector(s); if (e) return e; await new Promise((r) => setTimeout(r, 100)); } throw new Error("rien trouvé : " + s); };
  window.__histoire = async (type, n) => {
    const large = []; document.querySelector("#app").innerHTML = ""; window.__serie = null; location.hash = `#/${type}/${n}`;
    const bouton = await attendre(type === "roman" ? "#pr-fin" : "#ep-suite"); if (document.documentElement.scrollWidth > innerWidth + 1) large.push(`${type} ${n}`);
    const toucher = async () => { const mots = document.querySelectorAll(".m"); if (mots.length < 50) throw new Error("pas de mots à toucher"); mots[20].click(); await attendre(".mot-panneau .mp-fr"); };
    const auSon = window.__noter && type === "episode"; // avec le son, la première écoute se fait sans texte : on l'écoute en entier
    const ecouterTout = async () => { document.querySelector("#ep-jouer").click(); while (!/Fin de l'épisode/.test(document.querySelector(".poste-lieu").textContent)) await new Promise((r) => setTimeout(r, 50)); };
    if (auSon) await ecouterTout(); else await toucher();
    if (type === "roman" && !document.querySelector(".m.neuf")) throw new Error("aucun mot nouveau souligné");
    if (window.__noter && type === "roman") { // tout le chapitre écouté
      document.querySelector("#mp-fermer").click(); const b = document.querySelector("#pr-jouer"); b.click(); await attendre(".lu-la"); while (/Pause/.test(b.textContent)) await new Promise((r) => setTimeout(r, 100));
    }
    bouton.click(); while (!window.__serie) await new Promise((r) => setTimeout(r, 50));
    for (const e of window.__serie) await window.__etape(e, `${type} ${n}`);
    if (type === "episode") {
      const fini = await attendre('.page-serie[data-etape="3"] #ep-suite');
      if (auSon) { await ecouterTout(); await toucher(); }
      fini.click();
    }
    await attendre(".fin"); const score = document.querySelector(".fin-stats b").textContent; if (score !== "100 %") throw new Error(`score ${score}`); return large;
  };
});
await page.evaluate(() => { // les packs de mots
  window.__pack = async (id) => {
    document.querySelector("#app").innerHTML = ""; window.__serie = null; location.hash = `#/pack/${id}`; while (!window.__serie || !document.querySelector(".lecteur-corps")) await new Promise((r) => setTimeout(r, 30));
    for (const e of window.__serie) await window.__etape(e, `pack ${id}`);
    while (!document.querySelector(".fin")) await new Promise((r) => setTimeout(r, 30)); const s = document.querySelector(".fin-stats").innerText; if (!/^100 %/.test(s) || !/\+20/.test(s)) throw new Error(`fin : ${s}`); return [];
  };
});
const tous = await page.evaluate(() => window.__contenu.map((q) => ({ id: q.id, ville: q.ville, lecons: q.lecons.map((l) => l.id) }))); const histoires = await page.evaluate(() => ["roman", "serie"].flatMap((k) => ["A1", "A2", "B1", "B2", "C1", "C2"].map((v) => ({ id: `${k}-${v}`, ville: v, type: k === "roman" ? "roman" : "episode", ns: window.INFO_HISTOIRES[k].map((c, i) => (c.niveau === v ? i + 1 : 0)).filter(Boolean) })).filter((x) => x.ns.length)));
const packs = await page.evaluate(() => ["A1", "A2", "B1", "B2", "C1", "C2"].map((v) => ({ id: `packs-${v}`, ville: v, packs: window.INFO_HISTOIRES.packs.filter((p) => p.niveau === v).map((p, i) => `${v}-${i + 1}`) })));
const essais = await page.evaluate(() => window.VILLES.filter((v) => (v.quartiers || []).length && !(v.prevus || []).length).map((v) => v.id)); liste ||= [...tous, ...essais.map((v) => ({ id: `test-${v}`, ville: v, test: v })), ...histoires, ...packs];
const connus = new Set([...liste, ...tous, ...histoires, ...packs, ...essais.map((v) => ({ id: `test-${v}`, ville: v }))].flatMap((x) => [x.id, x.ville])); filtre.filter((x) => !connus.has(x)).forEach((x) => soucis.push(`« ${x} » n'existe pas : rien n'a été joué pour ce nom`));
const essai = async (nom, f) => { ou = nom; try { const large = await f(); if (large.length) soucis.push(`${nom} : dépasse de l'écran (${large.slice(0, 3).join(", ")})`); n++; } catch (e) { soucis.push(`${nom} : ${e.message.split("\n")[0]}`); } };
for (let q; (q = liste.shift());) {
  if (filtre.length && !filtre.includes(q.id) && !filtre.includes(q.ville)) continue;
  if (q.ns) { for (const n of q.ns) await essai(`${q.type} ${n}`, () => page.evaluate(([t, n]) => window.__histoire(t, n), [q.type, n])); continue; }
  if (q.packs) { for (const p of q.packs) await essai(`pack ${p}`, () => page.evaluate((id) => window.__pack(id), p)); continue; }
  if (q.test) { await essai(`test ${q.test}`, () => page.evaluate((v) => window.__test(v), q.test)); continue; }
  for (const l of q.lecons) await essai(l, () => page.evaluate((id) => window.__lecon(id), l));
  await essai(`mission ${q.id}`, () => page.evaluate((id) => window.__mission(id), q.id));
}
await contexte.close();
}
await Promise.all(Array.from({ length: 4 }, onglet));
await nav.close(); fermer();
console.log(`${n} leçons, missions et tests joués jusqu'au bout.`);
if (son) {
  const par = (k) => [...dits].filter((x) => x.startsWith(k)).map((x) => x.slice(k.length + 1)), rien = par("RIEN"), autre = par("autre");
  console.log(`${dits.size} textes à voix haute : ${par("bon").length} avec leur voix, ${autre.length} dits par une autre voix enregistrée, ${rien.length} sans enregistrement.`);
  if (autre.length) console.log("  autre voix, par exemple :", autre.slice(0, 5).join(" · ")); rien.forEach((x) => soucis.push(`sans enregistrement : ${x}`));
}
if (soucis.length) { console.error(`${soucis.length} souci(s) :`); [...new Set(soucis)].slice(0, 40).forEach((s) => console.error("  ✗", s)); process.exit(1); }
console.log("Aucun souci.");
