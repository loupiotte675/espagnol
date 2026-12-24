// Petit serveur local pour les tests (aucune dépendance).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const RACINE = path.resolve(import.meta.dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".txt": "text/plain" };
export const serveur = (port = 0) => new Promise((pret) => {
  const s = http.createServer((q, r) => {
    const f = path.join(RACINE, decodeURIComponent(new URL(q.url, "http://x").pathname).replace(/\/$/, "/index.html"));
    if (!f.startsWith(RACINE) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "Content-Type": (TYPES[path.extname(f)] || "application/octet-stream") + "; charset=utf-8", "Cache-Control": "no-store" }); fs.createReadStream(f).pipe(r);
  });
  s.listen(port, () => pret({ url: `http://localhost:${s.address().port}/`, fermer: () => s.close() }));
});
