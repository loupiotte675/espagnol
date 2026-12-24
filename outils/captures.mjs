// Captures d'écran pour contrôler le design :   node outils/captures.mjs dossier "#/ville/B1" "#/quartier/bureau" …
// Tout est ouvert. Options avant les adresses : --petit (360 × 640), --nuit, --long (page entière), --ici (la quantité faite : première leçon seulement)
import { createRequire } from "node:module"; import fs from "node:fs"; import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const [dossier, ...reste] = process.argv.slice(2), opt = reste.filter((x) => x.startsWith("--")), liens = reste.filter((x) => !x.startsWith("--"));
fs.mkdirSync(dossier, { recursive: true });
const { url, fermer } = await serveur(), nav = await chromium.launch(), petit = opt.includes("--petit");
const page = await nav.newPage({ viewport: petit ? { width: 360, height: 640 } : { width: 412, height: 915 }, reducedMotion: "reduce", serviceWorkers: "block" });
page.on("pageerror", (e) => console.log("ERREUR", e.message));
if (opt.includes("--nuit")) await page.clock.setFixedTime(new Date(2026, 11, 22, 23, 0)); else await page.clock.setFixedTime(new Date(2026, 11, 22, 14, 0));
await page.goto(url); await page.waitForSelector(".ville");
const tout = await page.evaluate(() => { const D = { lecons: {}, missions: {}, tests: {}, cartes: {}, jours: ["2026-12-21", "2026-12-22"], reglages: { muet: false, sons: false }, vu: {} }; window.__contenu.forEach((q) => { q.lecons.forEach((l) => { D.lecons[l.id] = { score: 100 }; }); D.missions[q.id] = {}; D.vu["entree-" + q.id] = "2026-12-22"; }); window.VILLES.forEach((v) => { D.tests[v.id] = { score: 80 }; }); return JSON.stringify(D); });
await page.evaluate((t) => localStorage.setItem("espagnol", t), tout); await page.reload();
let i = 0;
for (const l of liens) { await page.evaluate((h) => { location.hash = h; }, l); await page.waitForTimeout(700); await page.screenshot({ path: `${dossier}/${++i}${petit ? "p" : ""}.png`, fullPage: opt.includes("--long") }); }
await nav.close(); fermer();
