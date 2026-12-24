// Essaie « Mes séries » dans un vrai navigateur, avec une vidéo et des sous-titres fabriqués.
//   node outils/videos-test.mjs video.webm sous-titres.srt [dossier de captures]
import { createRequire } from "node:module"; import fs from "node:fs"; import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright"), [film, srt, dossier] = process.argv.slice(2);
const { url, fermer } = await serveur(), nav = await chromium.launch(); let rates = 0;
const ok = (t, x) => { console.log(x ? "✓" : "✗", t); if (!x) rates++; };
for (const [w, h, n] of [[360, 640, "p"], [412, 915, "g"], [800, 360, "couche"]]) {
  const page = await nav.newPage({ viewport: { width: w, height: h }, serviceWorkers: "block" }), erreurs = [], sorties = []; page.on("pageerror", (e) => erreurs.push(e.message)); page.on("request", (r) => { if (!r.url().startsWith(url) && !/^(blob|data):/.test(r.url())) sorties.push(r.url()); });
  const photo = async (nom) => { if (dossier) { fs.mkdirSync(dossier, { recursive: true }); await page.screenshot({ path: `${dossier}/${n}-${nom}.png` }); } };
  const T = (s) => page.textContent(s), temps = () => page.evaluate(() => document.querySelector("#film").currentTime), aller = async (t) => { await page.evaluate((x) => { const v = document.querySelector("#film"); v.pause(); v.currentTime = x; }, t); await page.waitForTimeout(350); };
  await page.goto(url + "#/videos"); await page.waitForSelector(".vid-carte"); await photo("1-choix");
  await page.setInputFiles("#v-film", film); await page.waitForSelector(".vid-carte.ok"); await page.setInputFiles("#v-texte", srt); await page.waitForFunction(() => document.querySelectorAll(".vid-carte.ok").length === 2); await photo("2-pret");
  await page.click('a[href="#/video"]'); await page.waitForSelector("#film"); await page.waitForFunction(() => document.querySelector("#film").readyState >= 2);
  await aller(2); ok(`${n} : la réplique s'affiche au bon moment`, /forense/.test(await T("#v-replique"))); await photo("3-lecteur");
  ok(`${n} : rien ne dépasse`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && document.querySelector(".cine-bas").getBoundingClientRect().bottom <= innerHeight + 1));
  await page.click('.m:text-is("Esperando")'); await page.waitForSelector(".mot-panneau"); await photo("4-mot"); await page.click("#mp-garder"); await page.click("#mp-fermer");
  await aller(6); ok(`${n} : la réplique suivante`, /chirimbolando/.test(await T("#v-replique")));
  await page.click('.m:text-is("chirimbolando")'); await page.fill("#mp-sens", "bidouiller"); await photo("5-inconnu"); await page.click(".mp-libre button"); await page.click("#mp-fermer");
  const cartes = await page.evaluate(() => JSON.parse(localStorage.getItem("espagnol")).cartes); ok(`${n} : les deux mots sont au carnet, avec leur phrase`, cartes.esperar && cartes.chirimbolando && /servidor/.test(cartes.chirimbolando.ex));
  await page.click("#v-sous"); ok(`${n} : sous-titres cachés`, !/chirim/.test(await T("#v-replique"))); await page.click("#v-voir"); ok(`${n} : on peut voir une phrase`, /chirim/.test(await T("#v-replique"))); await page.click("#v-sous");
  await aller(8); await page.click("#v-repete"); await page.waitForTimeout(300); const r = await temps(); ok(`${n} : répéter revient au début de la phrase (${r.toFixed(1)})`, r > 4.7 && r < 6);
  await aller(22); await page.click("#v-recule"); await page.waitForTimeout(200); const q = await temps(); ok(`${n} : reculer de 5 secondes (${q.toFixed(1)})`, q > 16.9 && q < 18); await page.click("#v-lent"); ok(`${n} : ralentir`, (await page.evaluate(() => document.querySelector("#film").playbackRate)) === 0.85);
  if (n !== "couche") { await aller(4.4); await page.click('[data-d="-0.5"]'); await page.waitForTimeout(100); ok(`${n} : recaler les sous-titres`, /− 0,5/.test(await T("#v-cale"))); }
  await aller(30); await page.evaluate(() => { location.hash = "#/videos"; }); await page.waitForSelector(".vid-recents"); ok(`${n} : la reprise est notée`, /0:30/.test(await T(".vid-recents"))); await page.click('a[href="#/video"]'); await page.waitForTimeout(700); ok(`${n} : elle reprend au bon endroit`, Math.abs((await temps()) - 30) < 1.5);
  ok(`${n} : rien ne sort du téléphone`, !sorties.length); ok(`${n} : aucune erreur ${erreurs.join(" ")}`, !erreurs.length); await page.close();
}
await nav.close(); fermer(); process.exit(rates ? 1 : 0);
