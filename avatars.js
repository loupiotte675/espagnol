// Les avatars : des personnages dessinés, tous fabriqués avec les mêmes pièces (peau, cheveux, coiffure, haut, accessoire).
// Nouveau personnage : lui donner un « avatar » dans contenu/guides.js. Coiffures : long, chignon, boucles, carre, queue (femmes ou hommes), court, meche, frise, chauve.
(() => {
  "use strict";
  const melange = (c, vers, t) => { const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), a = h(c), b = h(vers); return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  const rond = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  // Chaque coiffure : ce qui passe derrière la tête, et ce qui passe devant.
  const COIFFURES = {
    long: (c, o) => [`<path d="M24 46C22 20 36 11 50 11s28 9 26 35c0 12 3 22 6 32-7 6-15 6-20 3H38c-5 3-13 3-20-3 3-10 6-20 6-32z" fill="${o}"/>`,
      `<path d="M28 46c0-10 5-16 13-20 6 7 16 11 30 11 1 3 1 6 1 9 3-17-6-32-22-32S25 29 28 46z" fill="${c}"/>`],
    chignon: (c, o) => [`${rond(50, 10, 10, o)}<path d="M28 48C26 26 36 15 50 15s24 11 22 33z" fill="${o}"/>`,
      `<path d="M28 46c1-12 8-19 22-21 14 2 21 9 22 21 3-20-7-32-22-32S25 26 28 46z" fill="${c}"/><path d="M42 5q8-5 15 1" stroke="${melange(c, "#ffffff", 0.25)}" stroke-width="2" fill="none" stroke-linecap="round"/>`],
    boucles: (c, o) => [[[27, 34, 11], [22, 48, 11], [22, 62, 11], [28, 73, 9], [73, 34, 11], [78, 48, 11], [78, 62, 11], [72, 73, 9], [50, 20, 15]].map(([x, y, r]) => rond(x, y, r, o)).join(""),
      [[33, 27, 9], [43, 20, 10], [56, 19, 10], [67, 27, 9], [28, 37, 6], [72, 37, 6]].map(([x, y, r]) => rond(x, y, r, c)).join("")],
    carre: (c, o) => [`<path d="M23 66C20 30 30 11 50 11s30 19 27 55c-6 4-12 4-16 1H39c-4 3-10 3-16-1z" fill="${o}"/>`,
      `<path d="M29 41c6-3 12-4 21-4s15 1 21 4c2-17-7-28-21-28S27 24 29 41z" fill="${c}"/>`],
    queue: (c, o) => [`<path d="M68 22c17 0 20 18 14 40-3-7-9-9-13-22z" fill="${o}"/><path d="M28 46C26 24 36 14 50 14s24 10 22 32z" fill="${o}"/>`,
      `<path d="M28 45c3-10 10-16 24-17 8 2 15 7 20 17 3-20-7-32-22-32S25 25 28 45z" fill="${c}"/>`],
    court: (c, o) => [`<path d="M28 44C26 22 37 13 50 13s24 9 22 31z" fill="${o}"/>`,
      `<path d="M28 44c0-8 2-13 6-16 10 3 22 2 32-1 4 4 6 9 6 17 5-19-3-34-22-34S23 25 28 44z" fill="${c}"/>`],
    meche: (c, o) => [`<path d="M28 44C26 22 37 13 50 13s24 9 22 31z" fill="${o}"/>`,
      `<path d="M28 43c0-7 2-11 5-14 13 3 24-1 32-8 4 5 7 12 7 22 6-17 1-31-13-34-5-4-21-4-28 5-6 6-6 18-3 29z" fill="${c}"/>`],
    frise: (c, o) => [`<path d="M28 44C26 22 37 13 50 13s24 9 22 31z" fill="${o}"/>`,
      [[31, 32, 6], [35, 23, 7], [44, 17, 8], [55, 16, 8], [65, 22, 7], [69, 32, 6], [50, 24, 7]].map(([x, y, r]) => rond(x, y, r, c)).join("")],
    chauve: (c, o) => ["", `<path d="M28 48c-2-6-2-11 0-15 2 3 3 7 3 13zM72 48c2-6 2-11 0-15-2 3-3 7-3 13z" fill="${o}"/>`],
  };
  window.avatarSVG = (a) => {
    const { peau, cheveux, haut, coiffure } = a, ombre = melange(peau, "#a04a2a", 0.22), fonce = melange(cheveux, "#1a0d18", 0.28), pli = melange(haut, "#1d1040", 0.25);
    const [derriere, devant] = COIFFURES[coiffure](cheveux, fonce);
    return `<svg viewBox="0 0 100 100" class="avatar-svg" aria-hidden="true">
      ${derriere}
      <path d="M8 104c1-20 18-27 42-27s41 7 42 27z" fill="${haut}"/><path d="M22 104c0-7 1-11 3-15M78 104c0-7-1-11-3-15" stroke="${pli}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M41 62h18v15q-9 10-18 0z" fill="${ombre}"/>
      ${a.col ? `<path d="M41 75l9 10-8 7-8-14zM59 75l-9 10 8 7 8-14z" fill="#fff"/>` : `<path d="M39 77q11 12 22 0" stroke="${pli}" stroke-width="3" fill="none" stroke-linecap="round"/>`}
      ${rond(29, 48, 4.5, ombre)}${rond(71, 48, 4.5, ombre)}
      <path d="M30 42c0-14 8-21 20-21s20 7 20 21c0 17-8 28-20 28S30 59 30 42z" fill="${peau}"/>
      ${a.barbe ? `<path d="M30 46c1 6 3 8 7 9 4-3 9-4 13-4s9 1 13 4c4-1 6-3 7-9 1 17-8 27-20 27S29 63 30 46z" fill="${cheveux}"/>` : ""}
      ${devant}
      ${a.boucles ? rond(29, 56, 2.2, "#ffd166") + rond(71, 56, 2.2, "#ffd166") : ""}
      <path d="M37 39q4-3 8-1M55 38q4-2 8 1" stroke="${melange(cheveux, "#1a0d18", 0.45)}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <g class="yeux"><ellipse cx="41.500" cy="46" rx="3.100" ry="3.900" fill="#2a1a2e"/><ellipse cx="58.500" cy="46" rx="3.100" ry="3.900" fill="#2a1a2e"/>${rond(42.6, 44.6, 1.1, "#fff")}${rond(59.6, 44.6, 1.1, "#fff")}</g>
      ${a.lunettes ? `<g fill="#fff" fill-opacity=".18" stroke="${a.lunettes}" stroke-width="2"><circle cx="41.500" cy="46" r="7"/><circle cx="58.500" cy="46" r="7"/><path d="M48.500 45q1.500-1 3 0M34.500 45l-4-1M65.500 45l4-1" fill="none"/></g>` : ""}
      <path d="M49 51q1.500 2.500 3 .4" stroke="${ombre}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="36.500" cy="54" rx="4" ry="2.500" fill="#ff6b7d" opacity=".32"/><ellipse cx="63.500" cy="54" rx="4" ry="2.500" fill="#ff6b7d" opacity=".32"/>
      <path d="M43 57q7 8.500 14 0z" fill="#8c2f3a"/><path d="M44.600 57.700h10.800q-1 1.900-5.400 1.900t-5.400-1.900z" fill="#fff"/>
    </svg>`;
  };
})();
