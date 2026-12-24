// Hors ligne : tout le code, les polices et les images sont mis en cache à l'installation.
// Change VERSION à chaque mise à jour de l'appli pour que le téléphone la récupère.
const VERSION = "espagnol-v11";
const ETAT = "espagnol-etat"; // dernier jour pratiqué, écrit par l'appli pour le rappel du soir
const VOIX = "espagnol-voix"; // les voix enregistrées (voix.js les range elle-même) : gardées d'une version à l'autre
const FICHIERS = [ // liste écrite par outils/construire.mjs
  "./",
  "index.html",
  "style.css",
  "app.js",
  "avatars.js",
  "decoupe.js",
  "dessins.js",
  "histoires.js",
  "lecons.js",
  "packs.js",
  "progression.js",
  "videos.js",
  "voix.js",
  "contenu/a1-1.js",
  "contenu/a1-2.js",
  "contenu/a1-3.js",
  "contenu/a2-1.js",
  "contenu/a2-2.js",
  "contenu/a2-3.js",
  "contenu/b1-1.js",
  "contenu/b1-2.js",
  "contenu/b2-1.js",
  "contenu/b2-2.js",
  "contenu/c1-1.js",
  "contenu/c1-2.js",
  "contenu/c2-1.js",
  "contenu/c2-2.js",
  "contenu/dico-fr.js",
  "contenu/dico-licence.txt",
  "contenu/dico.js",
  "contenu/ecrit.js",
  "contenu/entrees.js",
  "contenu/guides.js",
  "contenu/lexique.js",
  "contenu/outils-contenu.js",
  "contenu/packs-a1.js",
  "contenu/packs-a2.js",
  "contenu/packs-b1.js",
  "contenu/packs-b2.js",
  "contenu/packs-c1.js",
  "contenu/packs-c2.js",
  "contenu/roman-a1.js",
  "contenu/roman-a2.js",
  "contenu/roman-b1.js",
  "contenu/roman-b2.js",
  "contenu/roman-c1.js",
  "contenu/roman-c2.js",
  "contenu/serie-b1.js",
  "contenu/serie-b2.js",
  "contenu/serie-c1.js",
  "contenu/serie-c2.js",
  "contenu/sommaire-histoires.js",
  "contenu/sommaire.js",
  "contenu/villes.js",
  "contenu/voix-a1.js",
  "contenu/voix-a2.js",
  "contenu/voix-b1.js",
  "contenu/voix-b2.js",
  "contenu/voix-c1.js",
  "contenu/voix-c2.js",
  "manifest.webmanifest",
  "polices/fredoka.woff2",
  "polices/nunito.woff2",
  "icones/icone-180.png",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "icones/icone-maskable-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then(async (c) => {
    await c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" }))); // toujours la dernière version, jamais un vieux reste du navigateur
  }).then(() => self.skipWaiting()));
});

// Les caches sont partagés avec les autres applis de loupiotte675.github.io :
// ne supprimer que les anciens caches de cette appli, ceux en « espagnol- ».
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((cles) => Promise.all(cles.filter((k) => k.startsWith("espagnol-") && k !== VERSION && k !== ETAT && k !== VOIX).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// D'abord le cache (instantané, marche sans réseau), sinon le réseau.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((rep) => {
    const u = new URL(e.request.url);
    if (rep.ok && u.origin === location.origin && !u.pathname.includes("/voix/")) { const copie = rep.clone(); caches.open(VERSION).then((c) => c.put(e.request, copie)); }
    return rep;
  })));
});

// ───────────── Rappel du soir ─────────────
// Entre 20 h et 22 h, une seule fois, et seulement si rien n'a été fait aujourd'hui.
const PHRASES = ["Une minute sur le canapé, et ta journée compte.", "Quatre petites cartes, et c'est plié.", "Hugo t'attend pour une minute, pas plus.", "Même fatigué, une minute, ça passe."];
const aujourdhui = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const montrer = () => self.registration.showNotification("T'as pas fait ton espagnol !", {
  body: PHRASES[new Date().getDate() % PHRASES.length], icon: "icones/icone-192.png", badge: "icones/icone-192.png", tag: "rappel", lang: "fr", vibrate: [60, 60, 60],
  actions: [{ action: "flemme", title: "Mode flemme · 1 min" }],
});
async function rappeler() {
  const c = await caches.open(ETAT), lire = async (k) => { const r = await c.match(k); return r ? r.text() : ""; };
  const jour = aujourdhui(), h = new Date().getHours();
  if (h < 20 || h >= 22 || await lire("dernier-jour") === jour || await lire("dernier-rappel") === jour) return false;
  await montrer();
  await c.put("dernier-rappel", new Response(jour));
  return true;
}
self.addEventListener("push", (e) => e.waitUntil(rappeler().then(async (vu) => {
  if (vu) return;
  // Chrome exige une notification à chaque envoi : quand il n'y a rien à rappeler, on l'affiche sans bruit et on la retire aussitôt.
  await self.registration.showNotification("Ciudad Viva", { tag: "rien", silent: true });
  (await self.registration.getNotifications({ tag: "rien" })).forEach((n) => n.close());
})));
self.addEventListener("periodicsync", (e) => { if (e.tag === "rappel") e.waitUntil(rappeler()); });
self.addEventListener("message", (e) => { if (e.data === "exemple-rappel") e.waitUntil(montrer()); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const lien = new URL("./#/flemme", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(async (fenetres) => {
    if (!fenetres.length) return self.clients.openWindow(lien);
    await fenetres[0].focus();
    return fenetres[0].navigate(lien).catch(() => self.clients.openWindow(lien));
  }));
});
