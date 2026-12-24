// Écoute pour de vrai les voix enregistrées, en 412 × 915, avec puis sans internet : une leçon et un dialogue en entier.
//   node outils/voix-test.mjs [dossier pour les captures]        (environ 2 minutes : tout est joué à sa vraie vitesse)
// Vérifie aussi : le cache des sons, les caches des autres applis, le bouton lent, le mode silencieux, la pause, et la voix de secours.
import { createRequire } from "node:module"; import fs from "node:fs"; import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const dossier = process.argv[2]; if (dossier) fs.mkdirSync(dossier, { recursive: true });
const nav = await chromium.launch(), soucis = [];
const ok = (nom, c, plus = "") => { console.log(`${c ? "✓" : "✗"} ${nom}${plus ? ` (${plus})` : ""}`); if (!c) process.exitCode = 1; };
const attendre = async (f, ms, quoi) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await new Promise((r) => setTimeout(r, 100)); } console.log(`  trop long : ${quoi}`); return false; };
const photo = (p, n) => dossier && p.screenshot({ path: `${dossier}/${n}.png` });
const sauvegarde = { lecons: { "cafe-1": { date: "2026-12-20", score: 90 } }, missions: {}, cartes: { hola: { en: "hola", fr: "bonjour", ex: "", exfr: "", q: "cafe", boite: 3, prochaine: "2026-12-20", vues: 5, ok: 4 } }, jours: ["2026-12-20"], reglages: { vitesse: 0.9, sons: false, voix: "", muet: false }, vu: { "q-cafe": true } };

// Une page qui note tout ce qui se joue : les enregistrements (texte, durée réelle) et la voix du téléphone.
async function ouvrir(url, { plus = "" } = {}) {
  const ctx = await nav.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  page.on("pageerror", (e) => soucis.push(e.message));
  await page.addInitScript(() => {
    window.__joues = []; window.__telephone = [];
    const vrai = window.Audio; window.Audio = function (...a) { const x = new vrai(...a); window.__audio = x; x.addEventListener("playing", () => window.__joues.push({ t0: performance.now(), duree: x.duration, rythme: x.playbackRate, hauteur: x.preservesPitch })); x.addEventListener("ended", () => { const j = window.__joues.at(-1); if (j) j.fin = performance.now(); }); return x; };
    if (window.speechSynthesis) window.speechSynthesis.speak = (u) => { window.__telephone.push(u.text); setTimeout(() => { if (u.onstart) u.onstart(); setTimeout(() => u.onend && u.onend(), 50); }); };
  });
  await page.goto(url + "manifest.webmanifest"); // même adresse, avant l'appli : une autre appli a déjà ses caches, et l'ancienne version aussi
  await page.evaluate(async ([d]) => { localStorage.setItem("espagnol", JSON.stringify(d)); await (await caches.open("cuisine-v9")).put("/autre", new Response("à garder")); await (await caches.open("espagnol-v0")).put("/vieux", new Response("à jeter")); await (await caches.open("espagnol-voix")).put("voix/vieux-00000000.bin", new Response("à jeter")); }, [sauvegarde]);
  await page.goto(url + plus); await page.waitForSelector(".ville"); return { ctx, page };
}
const aller = async (p, h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(400); };
const etat = (p) => p.evaluate(() => ({ joues: window.__joues, telephone: window.__telephone, parle: !!document.querySelector(".portrait.parle"), marche: !window.__audio.paused }));
const vider = (p) => p.evaluate(() => { window.__joues.length = 0; window.__telephone.length = 0; });
const entiers = (joues, rythme = 1) => joues.length > 0 && joues.every((j) => j.fin && (j.fin - j.t0) / 1000 > (j.duree / j.rythme) * 0.85 - 0.12 && Math.abs(j.rythme - rythme) < 0.01);

async function essai(nom, page) {
  // Une leçon entière, avec ses sons.
  await vider(page); await aller(page, "#/lecon/cafe-1"); if (await page.$(".scene")) { await page.waitForTimeout(1200); await page.click(".scene .gros-bouton"); }
  await page.waitForSelector(".lecteur-corps > *"); const etapes = await page.evaluate(() => window.__serie.map((e) => ({ type: e.type, bonne: e.bonne, rep: (e.reponses || [])[0], en: e.en, mots: e.mots, paires: (e.paires || []).length })));
  let aToucher = 0;
  for (const e of etapes) {
    await page.waitForTimeout(450);
    if (e.type === "dialogue" || e.type === "lecture") { await page.click("#ok"); continue; } // le dialogue entier est écouté plus bas
    if (e.type === "explication" || e.type === "decouverte") {
      for (const b of (await page.$$(".lecteur-corps .exemple-en, .lecteur-corps .carte-mot-d")).slice(0, 2)) { await b.click(); aToucher++; await page.waitForTimeout(120); await attendre(async () => !(await etat(page)).marche, 8000, "un mot"); }
      await page.click("#ok, #compris"); continue;
    }
    await attendre(async () => !(await etat(page)).marche, 8000, "la phrase");
    if (e.type === "qcm" || e.type === "ecoute") await page.click(`.choix-b[data-i="${e.bonne}"]`);
    else if (e.type === "ordre") { for (const m of e.mots) await page.evaluate((x) => [...document.querySelectorAll(".reserve .tuile:not(.prise)")].find((t) => t.textContent === x).click(), m); await page.click("#verifier"); }
    else if (e.type === "paires") for (let i = 0; i < e.paires; i++) { await page.click(`.paire[data-cote=en][data-i="${i}"]`); await page.click(`.paire[data-cote=fr][data-i="${i}"]`); }
    else { if (e.type === "parler" && await page.$("#autre")) { await page.click("#autre"); } if (e.type === "parler") await page.click("#cacher"); await page.fill("#saisie", e.rep || e.en); await page.click("#verifier"); }
    await page.waitForSelector("#suite"); await page.waitForTimeout(150); await attendre(async () => !(await etat(page)).marche, 8000, "la réponse"); await page.click("#suite");
  }
  await page.waitForSelector(".fin"); await page.waitForTimeout(700); await attendre(async () => !(await etat(page)).marche, 8000, "le bravo");
  let s = await etat(page); ok(`${nom} : une leçon entière`, s.joues.length >= aToucher + 5 && !s.telephone.length, `${s.joues.length} sons, ${s.telephone.length} au téléphone`);
  // Un dialogue entier.
  await vider(page); const lignes = await page.evaluate(async () => { const q = window.__contenu[0], l = q.lecons.find((x) => x.etapes.some((e) => e.type === "dialogue")), e = l.etapes.find((x) => x.type === "dialogue"); window.__dialogue = l.id; return { n: e.lignes.length, i: l.etapes.indexOf(e), id: l.id }; });
  await page.evaluate(({ id, i }) => { const x = JSON.parse(localStorage.getItem("espagnol-encours") || "{}"); window.__reprise = [id, i, x]; }, lignes);
  await page.evaluate((id) => { const E = window.PROGRESSION, q = window.__contenu[0], l = q.lecons.find((x) => x.id === id), i = l.etapes.findIndex((e) => e.type === "dialogue"); E.enCours.garder(`lecon/${id}`, { marque: E.empreinte(l.etapes), pos: i, premiers: 0, verifs: 0, faits: i, ratees: [], duree: 0, part: 0.5 }); }, lignes.id);
  await aller(page, "#/"); await aller(page, `#/lecon/${lignes.id}`); await page.waitForSelector(".dialogue"); await page.click("#dlg-texte");
  await attendre(async () => (await etat(page)).joues.length >= 2, 15000, "la deuxième réplique"); await page.waitForTimeout(200); await photo(page, `${nom}-dialogue`);
  const parlant = await page.$$eval(".dlg-ligne.parle", (x) => x.length);
  await attendre(async () => { const x = await etat(page); return x.joues.length === lignes.n && !x.marche; }, 60000, "le dialogue");
  s = await etat(page); ok(`${nom} : un dialogue entier`, s.joues.length === lignes.n && entiers(s.joues) && !s.telephone.length && parlant === 1, `${s.joues.length} répliques sur ${lignes.n}`);
  // Le bouton lent : plus lent, même hauteur.
  await vider(page); await page.click("#dlg-lent"); await attendre(async () => (await etat(page)).joues.length, 5000, "le lent"); s = await etat(page);
  ok(`${nom} : le bouton lent ralentit sans changer la hauteur`, Math.abs(s.joues[0].rythme - 0.6667) < 0.01 && s.joues[0].hauteur === true);
  // Le mode silencieux coupe tout de suite.
  await page.click(".bouton-muet"); await page.waitForTimeout(150); s = await etat(page); const avant = s.joues.length; await page.waitForTimeout(2500); s = await etat(page);
  ok(`${nom} : le mode silencieux coupe le son`, !s.marche && s.joues.length === avant && !s.parle); await page.click(".bouton-muet"); await page.waitForTimeout(700); await aller(page, "#/"); s = await etat(page); ok(`${nom} : quitter l'écran coupe le son`, !s.marche);
}

async function avecInternet() {
  const { url, fermer } = await serveur(), { ctx, page } = await ouvrir(url); await essai("avec internet", page); await ctx.close(); fermer();
}
async function sansInternet() {
  const { url, fermer } = await serveur(), { ctx, page } = await ouvrir(url);
  await page.evaluate(() => navigator.serviceWorker.ready); const ordre = [];
  ok("tous les sons de la ville en cours, et seulement ceux-là, se rangent dans le téléphone", await attendre(async () => page.evaluate((o) => { const { paquets, dansLeTel } = window.SONS.etat; const a1 = Object.keys(paquets).filter((n) => paquets[n].niveau === "A1"); return dansLeTel.size === a1.length && a1.every((n) => dansLeTel.has(n)); }, ordre), 60000, "le téléchargement"), await page.evaluate(() => [...window.SONS.etat.dansLeTel].slice(0, 4).join(", ") + "…"));
  ok("le quartier en cours arrive en premier", await page.evaluate(() => [...window.SONS.etat.dansLeTel][0] === "cafe"));
  await page.waitForTimeout(1500); const cles = await page.evaluate(() => caches.keys()), sons = await page.evaluate(async () => (await (await caches.open("espagnol-voix")).keys()).map((r) => r.url.split("/").pop())), app = await page.evaluate(async () => { const c = (await caches.keys()).find((k) => /^espagnol-v\d+$/.test(k)); return (await (await caches.open(c)).keys()).filter((r) => r.url.includes("/voix/")).length; });
  ok("caches : l'autre appli intacte, l'ancienne version partie, les sons à part", cles.includes("cuisine-v9") && !cles.includes("espagnol-v0") && cles.includes("espagnol-voix") && !sons.includes("vieux-00000000.bin") && !app, cles.join(", "));
  await ctx.setOffline(true); fermer(); await page.reload(); await page.waitForSelector(".ville"); await page.evaluate(() => window.SONS.pret);
  const D = await page.evaluate(() => JSON.parse(localStorage.getItem("espagnol"))); ok("la progression est gardée", D.lecons["cafe-1"].score === 90 && D.cartes.hola.boite === 3);
  await essai("sans internet", page); await ctx.close();
}
async function secours() {
  const { url, fermer } = await serveur(), { ctx, page } = await ouvrir(url); await page.evaluate(() => window.SONS.pret);
  await page.click("h1"); const dis = async (texte, voix) => { await vider(page); await page.evaluate(([t, v]) => { const b = document.createElement("button"); b.dataset.dire = t; b.dataset.guide = v; document.body.appendChild(b); b.click(); b.remove(); }, [texte, voix]); await page.waitForTimeout(1500); return etat(page); };
  let s = await dis("Quiero un café solo.", "pablo"); ok("la bonne voix manque : la même phrase par une autre", s.joues.length === 1 && !s.telephone.length);
  s = await dis("Esta frase no está grabada.", "hugo"); ok("aucun enregistrement : la voix du téléphone", !s.joues.length && s.telephone.length === 1);
  // La hauteur de la voix, mesurée sur le son qui sort : la même à vitesse normale et au ralenti.
  const h = await page.evaluate(async () => {
    const ctx = new AudioContext(), src = ctx.createMediaElementSource(window.__audio), an = ctx.createAnalyser(); an.fftSize = 4096; src.connect(an).connect(ctx.destination); await ctx.resume();
    const mesurer = async (rythme) => {
      const hz = []; let fini = false; window.SONS.jouer("¡Hola! Mucho gusto. ¡Bienvenido a la ciudad!", "hugo", { rythme, debut() {}, fin() { fini = true; }, coupe() { fini = true; }, secours() { fini = true; } });
      const d = new Float32Array(4096); while (!fini) { await new Promise((r) => setTimeout(r, 30)); an.getFloatTimeDomainData(d); let e = 0; for (const x of d) e += x * x; if (e / 4096 < 0.002) continue; let mieux = 0, ou = 0; for (let l = Math.floor(ctx.sampleRate / 300); l < ctx.sampleRate / 70; l++) { let c = 0; for (let i = 0; i < 2048; i++) c += d[i] * d[i + l]; if (c > mieux) { mieux = c; ou = l; } } hz.push(ctx.sampleRate / ou); }
      return hz.sort((a, b) => a - b)[hz.length >> 1];
    };
    return [await mesurer(1), await mesurer(0.6667)];
  });
  ok("au ralenti, la voix n'est pas plus grave", Math.abs(h[1] / h[0] - 1) < 0.12, h.map((x) => `${Math.round(x)} Hz`).join(" → "));
  await aller(page, "#/plus"); await photo(page, "reglages"); await vider(page); await page.evaluate(() => { const s = document.querySelector("#voix"); s.onchange({ target: s }); }); await page.waitForTimeout(300); s = await etat(page); ok("réglages : le choix de voix fait entendre la voix de secours", s.telephone.length === 1 && !s.joues.length);
  await ctx.close();
  // Jamais téléchargé, et plus de réseau : le téléphone parle quand même.
  const b = await ouvrir(url); await b.page.evaluate(() => window.SONS.pret); await b.page.evaluate(async () => { window.SONS.etat.dansLeTel.clear(); await caches.delete("espagnol-voix"); }); await b.ctx.setOffline(true); await b.page.click("h1"); await vider(b.page);
  await b.page.evaluate(() => { const x = document.createElement("button"); x.dataset.dire = "Quiero un café solo."; x.dataset.guide = "lucia"; document.body.appendChild(x); x.click(); }); await b.page.waitForTimeout(800); s = await etat(b.page); ok("sons pas encore téléchargés et pas d'internet : la voix du téléphone", s.telephone.length === 1);
  await b.ctx.close(); fermer();
}
await Promise.all([avecInternet(), sansInternet(), secours()].map((p) => p.catch((e) => { ok(`erreur : ${e.message.split("\n")[0]}`, false); })));
ok("aucune erreur dans l'appli", !soucis.length); soucis.slice(0, 5).forEach((s) => console.log("   ", s));
await nav.close();
