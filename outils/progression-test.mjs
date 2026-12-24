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
ok("aucune erreur", !soucis.length); soucis.forEach((s) => console.log("   ", s));
await nav.close(); fermer(); process.exit();
