// Contrôle du roman, de la série et des packs de mots ; fabrique contenu/sommaire-histoires.js et contenu/lexique.js.
// Chapitre : { titre, fr, texte, mots, questions } (voir l'en-tête de contenu/roman-a1.js).
// Épisode  : { titre, fr, resume, allure, voix: "A=marta, B=diego", scenes: [{ lieu: "ES | FR", lignes: "A | es | fr" }], questions, mots }.
import fs from "node:fs"; import path from "node:path"; import { fabriquer, MOT } from "./lexique.mjs";
export function controler({ window, charger, lire, existe, faute, alerte, vus, cle, plein, RACINE, G, VOIX }) {
  const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"], info = { roman: [], serie: [] }, textes = [], bilan = { chapitres: 0, episodes: 0, motsHistoires: 0, packs: 0, motsPacks: 0, parNiveau: {} };
  const lignes = (t) => t.trim().split("\n").map((l) => l.trim()).filter(Boolean);
  const phrases = (t) => t.replace(/\b(Mr|Mrs|Ms|Dr|M|Mme|St)\./g, "$1").replace(/\.\.\./g, "…").split(/(?<=[.!?…](?:["”]|\s?»)?)\s+(?!»)/).length;
  const verifierMots = (t, ou, corps, niveau, n) => window.LECONS.lireMots(t).forEach((m) => {
    if (![m.en, m.fr, m.ex, m.exfr].every(plein)) return faute(ou, `mot incomplet : ${m.en}`);
    const k = cle(m.en); if (vus.has(k)) { if (/roman|série/.test(vus.get(k).ou)) faute(ou, `mot en double : ${m.en} (déjà dans ${vus.get(k).ou})`); return; } // déjà dans une leçon : la carte est la même, on ne la compte pas deux fois
    vus.set(k, { ...m, ou, niveau }); bilan.motsHistoires++; bilan.parNiveau[niveau] = (bilan.parNiveau[niveau] || 0) + 1;
    if (!window.LECONS.trouDans(m)) alerte(ou, `« ${m.en} » n'est pas tel quel dans sa phrase : ${m.ex}`);
  });
  const verifierQuestions = (t, ou, min) => { const q = lignes(t).map((l) => l.split("|").map((x) => x.trim())); if (q.length < min) faute(ou, `${q.length} question(s) au lieu de ${min}`); q.forEach((x) => { if (x.length < 3 || !x.every(plein) || new Set(x.slice(1)).size !== x.length - 1) faute(ou, `question mal écrite : ${x.join(" | ")}`); }); };

  NIVEAUX.forEach((niv) => {
    const f = `contenu/roman-${niv.toLowerCase()}.js`; if (existe(f)) { charger(f);
      window.ROMAN[niv].forEach((c, i) => {
        const ou = `roman ${niv} ${i + 1} (${c.titre})`; let mots = 0;
        c.texte.trim().split(/\n\s*\n/).forEach((b) => {
          const l = lignes(b), en = l.filter((x) => x[0] !== "="), fr = l.filter((x) => x[0] === "="), ecran = en.every((x) => x[0] === ">");
          if (!en.length) return faute(ou, `paragraphe sans espagnol : ${b}`);
          if (!ecran && fr.length !== 1) return faute(ou, `il faut une traduction : ${en[0].slice(0, 60)}`);
          if (!ecran && en.length !== 1) faute(ou, `un paragraphe = une ligne : ${en[1].slice(0, 60)}`);
          if (!ecran && Math.abs(phrases(en[0]) - phrases(fr[0].slice(1))) > 0) { bilan.decales = (bilan.decales || 0) + 1; if (process.argv.includes("--phrases")) console.log(ou, "|", en[0], "|", fr[0]); }
          textes.push(...en); mots += en.join(" ").split(/\s+/).length;
        });
        verifierQuestions(c.questions, ou, 3); verifierMots(c.mots, ou, c.texte, niv);
        info.roman.push({ niveau: niv, titre: c.titre, fr: c.fr, min: Math.max(3, Math.round(mots / { A1: 65, A2: 75, B1: 90, B2: 105, C1: 120, C2: 125 }[niv])) }); bilan.chapitres++; bilan.motsRoman = (bilan.motsRoman || 0) + mots;
      });
    }
    const g = `contenu/serie-${niv.toLowerCase()}.js`; if (existe(g)) { charger(g);
      window.SERIE[niv].forEach((e, i) => {
        const ou = `série ${niv} ${i + 1} (${e.titre})`, v = Object.fromEntries(e.voix.split(",").map((x) => x.trim().split("="))); let mots = 0;
        if (!plein(e.resume) || !plein(e.fr)) faute(ou, "sans résumé ou titre français");
        e.scenes.forEach((s) => { if (!/\|/.test(s.lieu)) faute(ou, `lieu sans traduction : ${s.lieu}`); textes.push(s.lieu.split("|")[0]);
          lignes(s.lignes).forEach((l) => { const x = l.split("|").map((y) => y.trim()); if (x.length !== 3 || !x.every(plein)) return faute(ou, `réplique incomplète : ${l}`); if (!G[v[x[0]]] && !VOIX[v[x[0]]]) faute(ou, `voix inconnue : ${x[0]}`); textes.push(x[1]); mots += x[1].split(/\s+/).length; }); });
        verifierQuestions(e.questions, ou, 5); verifierMots(e.mots, ou, "", niv);
        info.serie.push({ niveau: niv, titre: e.titre, fr: e.fr, min: Math.max(3, Math.round((mots / 130) * 2.2)) }); bilan.episodes++; bilan.motsSerie = (bilan.motsSerie || 0) + mots;
      });
    }
  });

  const ecrire = (f, t) => fs.writeFileSync(path.join(RACINE, f), `// Fabriqué par outils/construire.mjs : ne pas modifier à la main.\n${t}`);
  // Les packs de mots : 20 mots chacun, aucun déjà vu ailleurs, et tous leurs exercices ont une bonne réponse.
  info.packs = [];
  NIVEAUX.forEach((niv) => {
    const f = `contenu/packs-${niv.toLowerCase()}.js`; if (!existe(f)) return; charger(f);
    window.PACKS[niv].forEach((p, i) => {
      const ou = `pack ${niv} ${i + 1} (${p.titre})`, mots = window.LECONS.lireMots(p.mots); if (mots.length !== 20) faute(ou, `${mots.length} mots au lieu de 20`);
      mots.forEach((m) => {
        if (![m.en, m.fr, m.ex, m.exfr].every(plein)) return faute(ou, `mot incomplet : ${m.en}`);
        const k = cle(m.en); if (vus.has(k)) return faute(ou, `mot en double : ${m.en} (déjà dans ${vus.get(k).ou || vus.get(k)})`);
        vus.set(k, { ...m, ou, niveau: niv }); bilan.motsPacks++; bilan.parNiveau[niv] = (bilan.parNiveau[niv] || 0) + 1;
        if (!window.LECONS.trouDans(m)) faute(ou, `« ${m.en} » n'est pas tel quel dans sa phrase`);
      });
      window.LECONS.pack(p, niv).forEach((e) => {
        if (e.choix && (!plein(e.choix[e.bonne]) || new Set(e.choix).size !== e.choix.length || e.choix.length < 3)) faute(ou, `choix mal faits : ${e.en}`);
        if (e.reponses && !e.reponses.every(plein)) faute(ou, "réponse vide");
        if (e.type === "paires" && e.paires.length < 4) faute(ou, "moins de 4 paires");
      });
      info.packs.push({ niveau: niv, titre: p.titre, icone: p.icone }); bilan.packs++;
    });
  });
  // Le lexique : la traduction de chaque mot du roman et de la série.
  const { trouver } = fabriquer({ manuel: lire("outils/lexique-manuel.txt"), mots: [...vus.values()] });
  const sortie = [], manque = new Set();
  new Set(textes.join("\n").match(MOT).map((m) => m.toLowerCase().replace(/[’‘]/g, "'"))).forEach((f) => { const m = trouver(f); if (!m) manque.add(f); else sortie.push(`${f}|${cle(m.en) === f ? "" : m.en}|${m.fr}`); });
  const vrais = [...manque];
  if (vrais.length) faute("lexique", `${vrais.length} mot(s) sans traduction (outils/lexique-manuel.txt) : ${vrais.slice(0, process.env.TOUT ? 1e4 : 60).join(" ")}`);
  ecrire("contenu/lexique.js", `window.LEXIQUE = ${JSON.stringify(sortie.sort().join("\n"))};\n`);
  ecrire("contenu/sommaire-histoires.js", `window.INFO_HISTOIRES = ${JSON.stringify(info)};\n`);
  // Pour « Mes séries » : toutes les formes courantes que l'appli sait traduire, en plus du lexique (chargé seulement avec le lecteur vidéo).
  const tout = fabriquer({ manuel: lire("outils/lexique-manuel.txt"), mots: [...vus.values()] }).trouver, deja = new Set(sortie.map((l) => l.split("|")[0])), plus = [];
  new Set([...`${window.DICO}`.toLowerCase().split(/\s+/), ...[...vus.keys()].filter((k) => !k.includes(" "))]).forEach((f) => { if (!f || deja.has(f)) return; const m = tout(f); if (m) plus.push(`${f}|${cle(m.en) === f ? "" : m.en}|${m.fr}`); });
  ecrire("contenu/dico-fr.js", `window.DICO_FR = ${JSON.stringify(plus.sort().join("\n"))};\n`); bilan.dicoVideos = plus.length + sortie.length;
  bilan.lexique = sortie.length; return bilan;
}
