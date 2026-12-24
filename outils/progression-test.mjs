// Vérifie que la progression ne se perd jamais : leçon quittée, rejouée, deux fenêtres, mise à jour, stockage vidé ou plein.
//   node outils/progression-test.mjs [dossier pour les captures]
import { createRequire } from "node:module";
import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const dossier = process.argv[2], { url, fermer } = await serveur(), nav = await chromium.launch();
const ok = (nom, c) => { console.log(`${c ? "✓" : "✗"} ${nom}`); if (!c) process.exitCode = 1; };
const soucis = [];
const ouvrir = async (ctx) => { const p = await ctx.newPage(); p.on("pageerror", (e) => soucis.push(e.message)); await p.goto(url); await p.waitForSelector(".ville"); await p.waitForTimeout(400); return p; };
const nouveau = () => nav.newContext({ viewport: { width: 412, height: 915 }, reducedMotion: "reduce", serviceWorkers: "block" });
const lire = (p, k = "espagnol") => p.evaluate((x) => JSON.parse(localStorage.getItem(x) || "null"), k);
const aller = async (p, h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(500); while (await p.$(".scene [data-passer]")) { await p.click(".scene .gros-bouton"); await p.waitForTimeout(300); } };
const photo = (p, n) => dossier && p.screenshot({ path: `${dossier}/${n}.png` });
const base = (plus) => ({ lecons: {}, missions: {}, cartes: {}, jours: ["2026-12-20"], semaines: {}, tests: {}, textes: {}, vu: {}, reglages: { vitesse: 0.9, sons: false, voix: "", muet: true }, ...plus });
const partir = async (d) => { const c = await nouveau(), p = await ouvrir(c); await p.evaluate((x) => { localStorage.setItem("espagnol", JSON.stringify(x)); }, d); await p.reload(); await p.waitForSelector(".ville"); await p.waitForTimeout(1200); return [c, p]; };

{ // 1. leçon quittée au milieu, appli fermée
  const [c, p] = await partir(base());
  const id = await p.evaluate(() => window.__contenu[0].lecons[0].id);
  await aller(p, `#/lecon/${id}`);
  // On avance de trois étapes sans rien réussir : on répond ce qui vient.
  const avancer = () => p.evaluate(async () => { const d = (ms) => new Promise((r) => setTimeout(r, ms)), vis = (e) => e && !e.disabled && e.offsetParent; const av = JSON.stringify(localStorage.getItem("espagnol-encours"));
    for (let i = 0; i < 80 && JSON.stringify(localStorage.getItem("espagnol-encours")) === av; i++) {
      const bas = [...document.querySelectorAll(".lecteur-bas .gros-bouton")].find(vis); if (bas) bas.click(); else { const b = [...document.querySelectorAll(".lecteur-corps button:not([data-dire]):not(.indice):not([data-touche])")].filter(vis); if (b.length) b[i % b.length].click(); const ch = document.querySelector(".lecteur-corps input"); if (ch) { ch.value = "zzz"; ch.dispatchEvent(new Event("input", { bubbles: true })); } }
      await d(60);
    } });
  for (let i = 0; i < 3; i++) await avancer();
  const pos = ((await lire(p, "espagnol-encours")) || {})[`lecon/${id}`]?.pos;
  ok(`la partie en cours est notée (étape ${pos})`, pos === 3);
  const etape = await p.textContent(".lecteur-corps");
  await p.close(); const p2 = await ouvrir(c);
  ok("l'accueil propose de reprendre", /Reprendre/.test(await p2.textContent(".cs-tag"))); await photo(p2, "accueil");
  await aller(p2, "#/quartier/cafe"); ok("la leçon est marquée « En cours »", /En cours/.test(await p2.textContent(".liste-lecons"))); await photo(p2, "quartier");
  await aller(p2, `#/lecon/${id}`); ok("elle reprend à la même étape", (await p2.textContent(".lecteur-corps")).slice(0, 30) === etape.slice(0, 30) && !!(await p2.$(".reprise"))); await photo(p2, "lecon");
  await p2.click("#recommencer"); await p2.waitForTimeout(300); ok("« Recommencer » repart du début", !(await p2.$(".reprise")) && !((await lire(p2, "espagnol-encours")) || {})[`lecon/${id}`]);
  await c.close();
}
{ // 2. mission quittée au milieu
  const ctx0 = await partir(base()); const lecons = await ctx0[1].evaluate(() => Object.fromEntries(window.__contenu[0].lecons.map((l) => [l.id, { date: "2026-12-20", score: 95 }]))); await ctx0[0].close();
  const [c, p] = await partir(base({ lecons }));
  await aller(p, "#/mission/cafe"); await p.waitForSelector(".mission-bas .choix-b, .mission-bas input");
  const bon = await p.evaluate(() => window.__contenu[0].mission.lignes.find((l) => l.qui === "moi"));
  if (bon.choix) await p.click(`.choix-b[data-k="${bon.choix.findIndex((x) => x.ok)}"]`); else { await p.fill("#libre", bon.libre.exemple); await p.click("#envoyer"); }
  await p.waitForTimeout(500); await p.waitForSelector(".mission-bas .choix-b, .mission-bas input"); const n = await p.$$eval(".msg", (x) => x.length);
  await p.reload(); await p.waitForTimeout(600); while (await p.$(".scene .gros-bouton")) { await p.click(".scene .gros-bouton"); await p.waitForTimeout(300); }
  await p.waitForSelector(".mission-bas .choix-b, .mission-bas input");
  ok(`la mission reprend avec sa conversation (${n} bulles)`, (await p.$$eval(".msg", (x) => x.length)) === n && n > 1); await p.evaluate(() => scrollTo(0, 0)); await photo(p, "mission");
  await c.close();
}
{ // 3. rejouer ne fait rien perdre
  const [c, p] = await partir(base({ lecons: { "cafe-1": { date: "2026-12-20", score: 100 }, "cafe-2": { date: "2026-12-20", score: 90 } } }));
  const id = await p.evaluate(() => window.__contenu[0].lecons[0].id), d = await lire(p); d.lecons[id] = { date: "2026-12-20", score: 100 };
  await p.evaluate((x) => localStorage.setItem("espagnol", JSON.stringify(x)), d); await p.reload(); await p.waitForSelector(".ville"); await p.waitForTimeout(1200);
  await aller(p, `#/lecon/${id}`); // on se place à la dernière étape, avec tout faux
  await p.evaluate((k) => { const e = window.__serie, h = window.PROGRESSION; h.enCours.garder(k, { marque: h.empreinte(e), pos: e.length - 1, premiers: 0, verifs: 9, faits: e.length - 1, ratees: [], duree: 1000, part: 0.9 }); }, `lecon/${id}`);
  await p.reload(); await p.waitForTimeout(700); while (await p.$(".scene .gros-bouton")) { await p.click(".scene .gros-bouton"); await p.waitForTimeout(300); }
  // On répond n'importe quoi jusqu'à l'écran de fin.
  for (let i = 0; i < 40 && !/refaite/.test(await p.textContent("#app")); i++) {
    if (await p.$("#cacher")) await p.click("#cacher");
    else if (await p.$("#suite")) await p.click("#suite");
    else if (await p.$(".choix-b:not([disabled])")) await p.click(".choix-b");
    else if (await p.$("#saisie:not([disabled])")) { await p.fill("#saisie", "zzz"); await p.click("#verifier"); }
    await p.waitForTimeout(100);
  }
  const fini = /refaite/.test(await p.textContent("#app")), a = await lire(p);
  ok("leçon rejouée avec un moins bon score : l'ancien 100 % reste", fini && a.lecons[id].score === 100 && a.lecons["cafe-2"].score === 90);
  await c.close();
}
{ // 4. deux fenêtres ouvertes
  const [c, p] = await partir(base()), q = await ouvrir(c);
  await q.evaluate(() => { const d = JSON.parse(localStorage.getItem("espagnol")); d.lecons["cafe-1"] = { date: "2026-12-21", score: 88 }; d.cartes.hola = { en: "hola", fr: "bonjour", boite: 2, vues: 3, ok: 3, prochaine: "2026-12-30" }; localStorage.setItem("espagnol", JSON.stringify(d)); });
  await aller(p, "#/quartier/gare"); await aller(p, "#/plus"); await p.click('[data-sons="1"]');
  const a = await lire(p); ok("une vieille fenêtre n'écrase plus la progression de l'autre", a.lecons["cafe-1"]?.score === 88 && a.cartes.hola?.boite === 2 && a.reglages.sons === true);
  await aller(p, "#/"); await aller(q, "#/"); await q.waitForTimeout(500);
  await q.evaluate(() => { window.__n = 0; addEventListener("storage", () => window.__n++); }); await q.waitForTimeout(1000);
  ok("les deux fenêtres se calment (pas de va-et-vient sans fin)", (await q.evaluate(() => window.__n)) === 0 && (await lire(q)).reglages.sons === true);
  await c.close();
}
{ // 5. place vidée par le navigateur ou par une autre appli, puis place pleine, puis données abîmées
  const [c, p] = await partir(base({ lecons: { "cafe-1": { date: "2026-12-20", score: 77 } } })); await p.waitForTimeout(1000);
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1500);
  ok("place vidée : la copie de secours rend la progression", (await lire(p)).lecons["cafe-1"]?.score === 77);
  await p.evaluate(() => { let s = "x".repeat(1e6); for (;;) { try { localStorage.setItem("autre" + Math.random(), s); } catch (e) { if (s.length < 2) break; s = s.slice(0, s.length / 2 | 0); } } });
  await p.evaluate(() => { const o = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === "espagnol") throw new DOMException("plein", "QuotaExceededError"); return o.call(this, k, v); }; });
  await aller(p, "#/flemme"); await aller(p, "#/plus"); await p.click('[data-vitesse="0.7"]'); await p.waitForTimeout(600);
  const copie = JSON.parse(await p.evaluate(() => window.PROGRESSION.lireCopie())); ok("place pleine : la copie de secours continue", copie.reglages.vitesse === 0.7 && copie.lecons["cafe-1"].score === 77);
  await p.evaluate(() => { localStorage.clear(); }); await p.reload(); await p.waitForTimeout(500); await p.evaluate(() => { localStorage.setItem("espagnol", "{abîmé"); });
  await p.reload(); await p.waitForTimeout(1500); ok("données abîmées : la copie de secours prend le relais", (await lire(p)).lecons["cafe-1"]?.score === 77);
  await c.close();
}
{ // 6. tout est ouvert dès le départ, et l'accueil suit l'ordre choisi
  const [c, p] = await partir(base());
  ok("aucun cadenas dans la ville", (await p.$$(".lieu.ferme")).length === 0 && (await p.$$(".lieu:not(.avenir)")).length === 9); await photo(p, "tout-ouvert");
  await aller(p, "#/quartier/hotel"); ok("les 5 leçons et la mission sont ouvertes", (await p.$$(".lecon-ligne[href]")).length === 6);
  await aller(p, "#/mission/meteo"); ok("la dernière mission s'ouvre", !!(await p.$(".ecran-mission")));
  await aller(p, "#/test/A1"); ok("le test s'ouvre", !!(await p.$(".lecteur")));
  await aller(p, "#/lecon/hotel-3"); await aller(p, "#/"); ok("l'accueil propose la suite de l'hôtel", /Bellavista/.test(await p.textContent(".dock")));
  await c.close();
}

{ // 7. roman et série quittés au milieu (en silencieux, puis avec une voix simulée)
  const suivi = (p, k) => lire(p, "espagnol-encours").then((x) => (x || {})[k]);
  const rouvrir = async (c, p, h) => { await p.close(); const n = await ouvrir(c); await aller(n, h); await n.waitForTimeout(400); return n; };
  const repondre = async (p) => { await p.click(".choix-b"); await p.click("#suite"); await p.waitForTimeout(150); };
  let [c, p] = await partir(base());
  await aller(p, "#/roman/1"); await p.evaluate(() => scrollTo(0, document.querySelectorAll(".pr-bloc")[6].offsetTop + 10)); await p.waitForTimeout(900);
  const y = await p.evaluate(() => scrollY); p = await rouvrir(c, p, "#/roman/1");
  const y2 = await p.evaluate(() => scrollY); ok(`le chapitre reprend au même paragraphe (${Math.round(y)} → ${Math.round(y2)})`, y > 300 && Math.abs(y - y2) < 90 && !!(await p.$(".reprise"))); await photo(p, "chapitre");
  await aller(p, "#/roman"); ok("la liste dit « Reprendre »", /Reprendre le chapitre 1/.test(await p.textContent(".couverture")));
  await aller(p, "#/roman/1"); await p.click("#recommencer"); await p.waitForTimeout(700); ok("« Recommencer » remonte au début du chapitre", (await p.evaluate(() => scrollY)) === 0 && !(await suivi(p, "roman/1")));
  await p.click("#pr-fin"); await repondre(p); const pos = (await suivi(p, "roman/1/q"))?.pos; p = await rouvrir(c, p, "#/roman/1");
  ok("les questions du chapitre reprennent aussi", pos === 1 && !!(await p.$(".lecteur .reprise"))); await c.close();

  [c, p] = await partir(base()); await aller(p, "#/episode/1"); // en silencieux : on lit
  await p.evaluate(() => { const l = document.querySelectorAll(".ep-ligne")[8]; scrollTo(0, l.getBoundingClientRect().top + scrollY - 80); }); await p.waitForTimeout(900);
  const e1 = await p.evaluate(() => scrollY); p = await rouvrir(c, p, "#/episode/1"); ok("l'épisode reprend à la même réplique", e1 > 300 && Math.abs(e1 - (await p.evaluate(() => scrollY))) < 90); await photo(p, "episode-lu");
  await p.click("#ep-suite"); while (!(await p.$(".page-serie"))) await repondre(p);
  const note = (await suivi(p, "episode/1"))?.note; p = await rouvrir(c, p, "#/episode/1"); ok(`l'épisode reprend à la deuxième écoute, score gardé (${note} %)`, (await p.getAttribute(".page-serie", "data-etape")) === "3" && (await suivi(p, "episode/1")).note === note);
  await p.click("#ep-suite"); await p.waitForTimeout(300); ok("épisode fini : plus rien en cours", !(await suivi(p, "episode/1")) && !!(await lire(p)).serie.vus[1]); await c.close();

  // Une fausse voix qui parle vite, pour vérifier l'écoute.
  // Sans les enregistrements, qui se jouent à leur vraie vitesse (outils/voix-test.mjs s'en occupe).
  c = await nouveau(); await c.addInitScript(() => { Object.defineProperty(window, "VOIX_ENREGISTREES", { value: new Proxy({}, { set: () => true }) }); let t; const v = [{ name: "ES", lang: "es-ES", localService: true, default: true }]; Object.defineProperty(window, "speechSynthesis", { value: { getVoices: () => v, addEventListener() {}, cancel() { clearTimeout(t); }, speak(u) { t = setTimeout(() => u.onend && u.onend({}), 40); }, pause() {}, resume() {} } }); window.SpeechSynthesisUtterance = function (x) { this.text = x; }; });
  p = await ouvrir(c); const tout = await p.evaluate((d) => { window.__contenu.forEach((q) => { q.lecons.forEach((l) => { d.lecons[l.id] = { score: 100, date: "2026-12-20" }; }); if (!q.boss) d.missions[q.id] = { date: "2026-12-20" }; }); window.VILLES.forEach((v) => { if (v.id !== "C1") d.tests[v.id] = { score: 80, date: "2026-12-20" }; }); d.reglages.muet = false; localStorage.setItem("espagnol", JSON.stringify(d)); return true; }, base());
  await p.reload(); await p.waitForSelector(".ville"); await p.waitForTimeout(1200);
  for (const [h, k] of [["#/episode/1", "episode/1"]]) {
    await aller(p, h); await p.click("#ep-jouer"); await p.waitForTimeout(700); await p.click("#ep-jouer"); await p.waitForTimeout(100);
    const la = (await suivi(p, k)).k; p = await rouvrir(c, p, h); const l = await p.evaluate(() => parseFloat(document.querySelector(".pr-barre i").style.width)); await photo(p, k.replace("/", "-"));
    await p.click("#ep-jouer"); await p.waitForTimeout(150); const apres = (await suivi(p, k)).k; await p.click("#ep-jouer");
    ok(`${k} : l'écoute continue à la même réplique (${la} → ${apres})`, la > 3 && l > 0 && apres >= la && apres < la + 8);
  }
  await aller(p, "#/roman/1"); await p.click("#pr-jouer"); await p.waitForFunction(() => { const x = JSON.parse(localStorage.getItem("espagnol-encours") || "{}"); return JSON.stringify(x).match(/"ecoute":([3-9])/); }, null, { timeout: 30000 }); await p.click("#pr-jouer"); /* de vraies voix, à leur vraie vitesse */ await p.waitForTimeout(400); const s1 = (await suivi(p, "roman/1")).ecoute; p = await rouvrir(c, p, "#/roman/1");
  ok("le chapitre écouté propose « Reprendre l'écoute »", s1 > 2 && /Reprendre l'écoute/.test(await p.textContent("#pr-jouer"))); await p.click("#pr-jouer"); await p.waitForTimeout(150); const s2 = (await suivi(p, "roman/1")).ecoute; ok(`et repart de la même phrase (${s1} → ${s2})`, s2 >= s1 && s2 < s1 + 8);
  await c.close();
}
ok("aucune erreur", !soucis.length); soucis.forEach((s) => console.log("   ", s));
await nav.close(); fermer(); process.exit();
