// Retrouve la traduction d'un mot rencontré dans le roman ou un épisode (« dijeron » → decir, dire).
// Sources, dans l'ordre : outils/lexique-manuel.txt, les mots des leçons et des packs, puis toutes leurs formes (verbes conjugués, pluriels, féminins…).
// Les verbes sont conjugués largement (toutes les variantes possibles) : une forme en trop ne gêne pas, une forme absente se verrait.
const cle = (s) => s.toLowerCase().trim();
export const MOT = /\p{L}+/gu;
const nu = (s) => s.replace(/[áéíóú]/g, (c) => "aeiou"["áéíóú".indexOf(c)]);
const IRR = { // verbes vraiment irréguliers : formes qui ne se fabriquent pas
  ser: "soy eres es somos sois son fui fuiste fue fuimos fuisteis fueron era eras éramos erais eran sea seas seamos seáis sean fuera fueras fuéramos fuesen fuese sé",
  estar: "estoy estás está están estuve estuviste estuvo estuvimos estuvisteis estuvieron esté estés estén estuviera estuvieras estuvieran estuviese",
  ir: "voy vas va vamos vais van iba ibas íbamos ibais iban vaya vayas vayamos vayan yendo ido ve vete id idos",
  haber: "he has ha hemos habéis han había habías habíamos habían hubo hubiera hubieras hubiéramos hubieran hubiese hubiesen haya hayas hayamos hayan habrá habrán habría habrían habré hay habido habiendo",
  hacer: "hago hice hiciste hizo hicimos hicisteis hicieron haga hagas hagamos hagan haré harás hará haremos harán haría harían haz hecho hecha hechos hechas hiciera hicieran hiciese",
  decir: "digo dices dice decís dicen dije dijiste dijo dijimos dijisteis dijeron diga digas digamos digan diré dirás dirá diremos dirán diría dirían di dicho dicha dichos diciendo dijera dijeran dijese",
  poder: "puedo puedes puede pueden pude pudiste pudo pudimos pudisteis pudieron pueda puedas puedan podré podrás podrá podremos podrán podría podrías podríamos podrían pudiendo pudiera pudieras pudieran",
  poner: "pongo puse pusiste puso pusimos pusieron ponga pongas pongan pondré pondrás pondrá pondremos pondrán pondría pondrían pon puesto puesta puestos puestas pusiera pusieran",
  querer: "quiero quieres quiere quieren quise quisiste quiso quisimos quisieron querré querrá querrán querría querrían quisiera quisieras quisieran quisiese",
  saber: "sé supe supiste supo supimos supieron sepa sepas sepamos sepan sabré sabrás sabrá sabremos sabrán sabría sabrían supiera supieras supieran",
  tener: "tengo tienes tiene tienen tuve tuviste tuvo tuvimos tuvisteis tuvieron tenga tengas tengamos tengan tendré tendrás tendrá tendremos tendrán tendría tendrías tendrían ten tuviera tuvieras tuvieran tuviese",
  traer: "traigo traje trajiste trajo trajimos trajeron traiga traigas traigan trayendo traído traída traídos trajera trajeran",
  venir: "vengo vienes viene vienen vine viniste vino vinimos vinisteis vinieron venga vengas vengan vendré vendrás vendrá vendremos vendrán vendría vendrían ven viniendo viniera vinieras vinieran",
  ver: "veo ves ve vemos veis ven vi viste vio vimos visteis vieron veía veías veíamos veían vea veas veamos vean viendo visto vista vistos vistas viera vieras vieran",
  dar: "doy das da damos dais dan di diste dio dimos disteis dieron dé des den daba dado dando diera dieran",
  salir: "salgo salga salgas salgan saldré saldrás saldrá saldremos saldrán saldría saldrían sal",
  valer: "valgo valga valdrá valdría", caber: "quepo cupo cupieron quepa cabrá cabría", caer: "caigo cayó cayeron caiga caigan cayendo caído caída caídos caídas cayera", oír: "oigo oyes oye oímos oyen oí oíste oyó oyeron oiga oigan oyendo oído oída oyera",
  andar: "anduve anduvo anduvieron", conducir: "conduje condujo condujeron", reír: "río ríes ríe ríen rio rieron riendo ría", morir: "muerto muerta muertos muertas", volver: "vuelto vuelta vueltos", romper: "roto rota rotos rotas", abrir: "abierto abierta abiertos abiertas", escribir: "escrito escrita escritos escritas", cubrir: "cubierto cubierta cubiertos cubiertas", resolver: "resuelto resuelta", freír: "frito", oler: "huelo huele huelen", jugar: "juego juegas juega juegan jugué",
};
const COMPOSES = [["poner", /^(?:pro|su|com|ex|im|o|dis|inter|ante|re)(?=poner$)/], ["tener", /^(?:man|con|ob|de|sos|re|entre)(?=tener$)/], ["decir", /^(?:contra|pre|mal|ben)(?=decir$)/], ["venir", /^(?:inter|con|pre|pro)(?=venir$)/], ["hacer", /^(?:des|re)(?=hacer$)/], ["volver", /^(?:de|en|re)(?=volver$)/], ["cubrir", /^(?:des|en)(?=cubrir$)/], ["escribir", /^(?:des|in|sub)(?=cribir$|escribir$)/], ["traer", /^(?:a|dis|ex|con|re)(?=traer$)/]];
const T = { // terminaisons
  a: "o as a amos áis an é aste ó asteis aron aba abas ábamos abais aban e es emos éis en ara aras áramos arais aran ase ases ásemos asen ando ado ada ados adas ad".split(" "),
  e: "o es e emos imos éis ís en í iste ió isteis ieron yó yeron ía ías íamos íais ían a as amos áis an iera ieras iéramos ierais ieran iese iesen yera yeran iendo yendo ido ida idos idas ído ída ídos ídas ed id eron era eran".split(" "),
};
const FUTUR = "é ás á emos éis án ía ías íamos íais ían".split(" ");
function racines(r, ar) {
  const s = new Set([r]), der = (re, x) => { const i = [...r.matchAll(re)].at(-1); if (i) s.add(r.slice(0, i.index) + x + r.slice(i.index + 1)); };
  der(/e/g, "ie"); der(/o/g, "ue"); if (!ar) { der(/e/g, "i"); der(/o/g, "u"); } // pedir, dormir
  der(/u/g, "ue"); der(/i/g, "í"); der(/u/g, "ú"); der(/i/g, "ie");
  for (const x of [...s]) for (const [re, y] of [[/c$/, "qu"], [/g$/, "gu"], [/z$/, "c"], ...(ar ? [] : [[/g$/, "j"], [/duc$/, "duj"]]), [/gu$/, "g"], [/c$/, "z"], [/c$/, "zc"], [/gu$/, "gü"], [/u$/, "uy"], [/([ln])$/, "$1g"], [/qu$/, "c"], [/ñ$/, "ñ"]]) if (re.test(x)) s.add(x.replace(re, y));
  return s;
}
export function conjuguer(inf) {
  const f = new Set(), v = inf.replace(/se$/, "").replace(/([aeií])r$/, "$1r"), m = v.match(/^(.*)([aeií])r$/); if (!m) return f;
  f.add(v); f.add(v + "se");
  if (IRR[v]) IRR[v].split(" ").forEach((x) => f.add(x));
  COMPOSES.forEach(([b, re]) => { if (v !== b && re.test(v)) { const p = v.match(re)[0]; IRR[b].split(" ").forEach((x) => { f.add(p + x); f.add(p + nu(x)); }); } });
  racines(m[1], m[2] === "a").forEach((r) => T[m[2] === "a" ? "a" : "e"].forEach((t) => f.add(r + t))); FUTUR.forEach((t) => { f.add(nu(v) + t); });
  return f;
}
const CLITIQUES = /(?:(?:me|te|se|nos|os)?(?:lo|la|los|las)|me|te|se|le|les|nos|os)$/;
export function fabriquer({ manuel, mots }) {
  const base = new Map(), formes = new Map(), main = new Set(), nues = new Map();
  // Manuel : « forme, autre forme = mot espagnol | français » ou « mot = français ».
  manuel.split("\n").filter((l) => l.trim() && l[0] !== "#").forEach((l) => {
    const i = l.indexOf("="), gauche = l.slice(0, i).split(",").map(cle), droite = l.slice(i + 1).split("|").map((s) => s.trim());
    const [en, fr] = droite.length > 1 ? droite : [gauche[0], droite[0]];
    gauche.forEach((g) => { main.add(g); if (!base.has(g)) base.set(g, { en, fr }); });
  });
  mots.forEach((m) => { const k = cle(m.en).replace(/[¿?¡!…]/g, "").trim(); if (!k.includes(" ") && !base.has(k)) base.set(k, { en: m.en, fr: m.fr }); });
  const noms = new Set([...base].filter(([, m]) => !/\b(je|j'|il|elle|ils|tu|nous|on)\b|^\(|'ai|il a\b/i.test(m.fr)).map(([, m]) => m));
  const verbes = [...base].filter(([k, m]) => /(?:[aeií]r)(?:se)?$/.test(k) && k.length > 1 && !/^(?:un|le|la|l'|celui)\b/.test(m.fr) && !["mujer", "ayer", "lugar", "mar", "bar", "azúcar", "hogar", "alrededor", "placer", "pilar", "altar", "collar", "taller", "alfiler", "militar", "familiar", "particular", "popular", "celular", "olivar", "lunar", "alquiler", "primer", "cualquier", "solar", "titular", "auxiliar", "similar", "singular"].includes(k));
  verbes.sort((a, b) => /se$/.test(a[0]) - /se$/.test(b[0])).forEach(([k, m]) => conjuguer(k).forEach((f) => { if (!formes.has(f)) formes.set(f, m); }));
  Object.entries(IRR).forEach(([v, l]) => { const m = base.get(v); if (m) l.split(" ").forEach((f) => formes.set(f, m)); });
  formes.forEach((m, f) => { if (!nues.has(nu(f))) nues.set(nu(f), m); });
  const regles = [[/ces$/, "z"], [/s$/, ""], [/es$/, ""], [/ones$/, "ón"], [/anes$/, "án"], [/ines$/, "ín"], [/eses$/, "és"], [/a$/, "o"], [/as$/, "o"], [/os$/, "a"], [/o$/, "a"], [/a$/, ""], [/as$/, ""], [/ona$/, "ón"], [/ora$/, "or"], [/esa$/, "és"],
    [/amente$/, "o"], [/mente$/, ""], [/(?:c)?it([oa])$/, "$1"], [/(?:c)?it([oa])s$/, "$1"], [/ecit[oa]s?$/, "e"], [/cit[oa]s?$/, ""], [/quit([oa])s?$/, "c$1"], [/ísim([oa])s?$/, "$1"], [/ísim[oa]s?$/, "o"], [/ísim[oa]s?$/, "e"]];
  function trouver(forme) {
    const f = cle(forme); if (main.has(f)) return base.get(f); if (base.has(f)) return base.get(f);
    for (const [re, x] of [[/s$/, ""], [/es$/, ""], [/ces$/, "z"], [/as?$/, "o"]]) if (f.length > 3 && re.test(f)) { const n = base.get(f.replace(re, x)); if (n && noms.has(n)) return n; } // « cosas » est un nom, pas une forme de coser
    if (formes.has(f)) return formes.get(f);
    for (const [re, x] of regles) if (f.length > 2 && re.test(f)) { const g = f.replace(re, x); if (g !== f && base.has(g) && !/[aeií]r(?:se)?$/.test(g)) return base.get(g); }
    let g = f; const c = f.match(CLITIQUES); // « dímelo », « sentarse », « mirándola »
    if (c && f.length - c[0].length > 2) { g = f.slice(0, -c[0].length); if (/r$|ndo$|[áéíóú]/.test(g)) { const x = formes.get(g) || nues.get(nu(g)) || nues.get(nu(g) + "s"); if (x) return x; } }
    return null;
  }
  return { trouver, base };
}
