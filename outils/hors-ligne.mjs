// Vérifie deux choses : l'appli marche entièrement sans réseau, et une ancienne sauvegarde s'ouvre toujours.
import { createRequire } from "node:module";
import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const { url, fermer } = await serveur();
const nav = await chromium.launch(), ctx = await nav.newContext({ viewport: { width: 412, height: 915 }, reducedMotion: "reduce" }), page = await ctx.newPage();
const soucis = []; page.on("pageerror", (e) => soucis.push(e.message));
const ok = (nom, c) => { console.log(`${c ? "✓" : "✗"} ${nom}`); if (!c) process.exitCode = 1; };
// Une sauvegarde d'une ancienne version : progression, carnet, chaîne de jours, sans les données ajoutées depuis.
const iso = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const vieille = { lecons: { "cafe-1": { date: iso(3), score: 90 }, "cafe-2": { date: iso(2), score: 80 } }, missions: {}, cartes: { hola: { en: "hola", fr: "bonjour", ex: "", exfr: "", q: "cafe", boite: 3, prochaine: iso(0), vues: 5, ok: 4 } }, jours: [iso(3), iso(2), iso(1)], semaines: {}, reglages: { vitesse: 0.9, sons: false, voix: "", muet: true } };
await page.goto(url);
await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(1500);
fermer(); await ctx.setOffline(true); // plus de serveur, plus de réseau
await page.evaluate((d) => localStorage.setItem("espagnol", JSON.stringify(d)), vieille);
await page.reload(); await page.waitForSelector(".ville");
ok("l'accueil s'ouvre hors ligne", true);
ok("la chaîne de jours est gardée", (await page.textContent(".chaine b")) === "3");
const etat = await page.evaluate(async () => {
  const r = {}; for (const v of window.VILLES.filter((x) => x.quartiers.length)) { try { await window.__chargerVille(v.id); r[v.id] = true; } catch (e) { r[v.id] = false; } } return r;
});
ok(`les villes s'ouvrent hors ligne (${Object.keys(etat).join(", ")})`, Object.values(etat).every(Boolean));
for (const [h, s] of [["#/lecon/cafe-3", ".lecteur, .scene"], ["#/revision", ".boites"], ["#/progres", ".tuiles-stats"], ["#/plus", "#carte-rappel"]]) {
  if (!(await page.evaluate((x) => window.__ecrans.some((r) => r.test(x)), h.slice(1)))) continue;
  await page.evaluate((x) => { location.hash = x; }, h);
  ok(`${h} s'ouvre hors ligne`, await page.waitForSelector(s, { timeout: 5000 }).then(() => true, () => false));
}
const D = await page.evaluate(() => JSON.parse(localStorage.getItem("espagnol")));
ok("le carnet et les leçons sont gardés", D.cartes.hola.boite === 3 && Object.keys(D.lecons).length === 2);
ok("aucune erreur", !soucis.length); soucis.forEach((s) => console.log("   ", s));
await nav.close();
