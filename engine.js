// Konjugation und Suche. Keine Oberfläche, kein Internet.

const LANG = { de: "Deutsch", en: "Englisch", es: "Spanisch" };

const PERSONS = {
  de: ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"],
  en: ["I", "you", "he/she/it", "we", "you", "they"],
  es: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos/ellas"],
};
// Pronomen, die beim Eintippen erkannt werden
const TYPED = {
  de: [["ich"], ["du"], ["er", "sie", "es", "man"], ["wir"], ["ihr"], ["sie"]],
  en: [["i"], ["you"], ["he", "she", "it"], ["we"], ["you"], ["they"]],
  es: [["yo"], ["tú"], ["él", "ella", "usted"], ["nosotros", "nosotras"], ["vosotros", "vosotras"], ["ellos", "ellas", "ustedes"]],
};

const TENSES = {
  es: {
    pres: { name: "Presente", use: "Gegenwart: was man gerade oder regelmäßig macht" },
    fut: { name: "Futuro próximo", use: "ir a + Infinitiv: was man gleich oder bald macht" },
    perf: { name: "Pretérito perfecto", use: "haber + Partizip: hoy, esta semana, ya, todavía no" },
    indef: { name: "Pretérito indefinido", use: "Abgeschlossenes: ayer, el año pasado" },
    imperf: { name: "Pretérito imperfecto", use: "Gewohnheiten und Beschreibungen früher: antes, siempre" },
    subj: { name: "Presente de subjuntivo", use: "Nach espero que, quiero que, es importante que, para que, ojalá. Regel: yo-Form ohne -o, dann -e bei -ar und -a bei -er/-ir" },
  },
  en: {
    pres: { name: "Simple present", use: "Regelmäßiges: every day, always, often" },
    prog: { name: "Present progressive", use: "Was gerade passiert: now, at the moment" },
    past: { name: "Simple past", use: "Abgeschlossenes: yesterday, last week, ago" },
    going: { name: "going-to-future", use: "Pläne und Absichten" },
    will: { name: "will-future", use: "Vermutungen und spontane Entscheidungen" },
    perf: { name: "Present perfect", use: "have/has + 3. Form: already, yet, ever, since" },
  },
  de: {
    pres: { name: "Präsens" },
    perf: { name: "Perfekt" },
    prat: { name: "Präteritum" },
    fut: { name: "Futur" },
  },
};
const TENSE_DEFAULT = { es: ["pres", "fut"], en: ["pres", "prog", "past", "going", "will"], de: ["pres", "perf", "prat", "fut"] };

const TENSE_MAP = {
  "de>es": { pres: ["pres"], perf: ["perf", "indef"], prat: ["imperf", "indef"], fut: ["fut"] },
  "de>en": { pres: ["pres", "prog"], perf: ["past", "perf"], prat: ["past"], fut: ["going", "will"] },
  "es>de": { pres: ["pres"], perf: ["perf"], indef: ["perf", "prat"], imperf: ["prat"], fut: ["fut"], subj: ["pres"] },
  "en>de": { pres: ["pres"], prog: ["pres"], past: ["perf", "prat"], perf: ["perf"], will: ["fut"], going: ["fut"] },
};

/* ---------- Spanisch ---------- */
const ES_END = {
  pres: { ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"] },
  indef: { ar: ["é", "aste", "ó", "amos", "asteis", "aron"], er: ["í", "iste", "ió", "imos", "isteis", "ieron"] },
  imperf: { ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"], er: ["ía", "ías", "ía", "íamos", "íais", "ían"] },
  strong: ["e", "iste", "o", "imos", "isteis", "ieron"],
};
const ES_REFL = ["me", "te", "se", "nos", "os", "se"];
const ES_IR = ["voy", "vas", "va", "vamos", "vais", "van"];
const ES_HABER = ["he", "has", "ha", "hemos", "habéis", "han"];

function changeStem(stem, rule) {
  if (!rule) return stem;
  const [from, to] = rule.split(">");
  const i = stem.lastIndexOf(from);
  return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + from.length);
}

function esCore(base, irr) {
  const kind = base.slice(-2).replace("í", "i");
  const kind2 = kind === "ar" ? "ar" : "er";
  const stem = base.slice(0, -2);
  const pres = irr.pres ? irr.pres.split(" ") : ES_END.pres[kind].map((e, p) =>
    p === 0 && irr.yo ? irr.yo : (p === 3 || p === 4 ? stem : changeStem(stem, irr.s)) + e);
  let indef;
  if (irr.indef) indef = irr.indef.split(" ");
  else if (irr.i) indef = ES_END.strong.map(e => irr.i + e);
  else indef = ES_END.indef[kind2].map((e, p) => {
    if (p === 0 && kind === "ar") {
      if (stem.endsWith("c")) return stem.slice(0, -1) + "qué";
      if (stem.endsWith("g")) return stem + "ué";
      if (stem.endsWith("z")) return stem.slice(0, -1) + "cé";
    }
    return (p === 2 || p === 5 ? changeStem(stem, irr.g) : stem) + e;
  });
  const imperf = irr.imp ? irr.imp.split(" ") : ES_END.imperf[kind2].map(e => stem + e);
  const ger = irr.ger || changeStem(stem, irr.g) + (kind === "ar" ? "ando" : "iendo");
  const part = irr.part || stem + (kind === "ar" ? "ado" : "ido");
  return { pres, indef, imperf, subj: esSubj(kind, stem, pres[0], irr), ger, part };
}

function esSubj(kind, stem, yo, irr) {
  if (irr.subj) return irr.subj.split(" ");
  const root = yo.slice(0, -1);
  // Stammwechsler: bei nosotros/vosotros kein Wechsel, bei -ir der kleine (durmamos, pidamos)
  const weak = irr.s && !irr.yo ? (kind === "ir" ? changeStem(stem, irr.g) : stem) : root;
  const spell = s => kind !== "ar" ? s : s.endsWith("c") ? s.slice(0, -1) + "qu" : s.endsWith("g") ? s + "u" : s.endsWith("z") ? s.slice(0, -1) + "c" : s;
  return (kind === "ar" ? ["e", "es", "e", "emos", "éis", "en"] : ["a", "as", "a", "amos", "áis", "an"])
    .map((e, p) => spell(p === 3 || p === 4 ? weak : root) + e);
}

function conjEs(lemma) {
  if (lemma === "gustar") {
    const pro = ["me", "te", "le", "nos", "os", "les"];
    const mk = f => pro.map(p => p + " " + f);
    return {
      forms: { pres: mk("gusta(n)"), fut: mk("va(n) a gustar"), perf: mk("ha(n) gustado"), indef: mk("gustó (gustaron)"), imperf: mk("gustaba(n)"), subj: mk("guste(n)") },
      odd: {}, ger: "gustando", part: "gustado", noPronoun: true,
      persons: ["a mí", "a ti", "a él/ella", "a nosotros", "a vosotros", "a ellos/ellas"],
    };
  }
  const [first, ...rest] = lemma.split(" ");
  const tail = rest.length ? " " + rest.join(" ") : "";
  const refl = first.endsWith("se");
  const base = refl ? first.slice(0, -2) : first;
  const irr = ES_IRR[first] || ES_IRR[base] || {};
  const c = esCore(base, irr), plain = esCore(base, {});
  const r = p => (refl ? ES_REFL[p] + " " : "");
  // estar sentado: in der Mehrzahl sentados
  const end = p => p > 2 ? tail.replace(/(sentad|tumbad)o$/, "$1os") : tail;
  const wrap = list => list.map((f, p) => r(p) + f + end(p));
  const odd = {};
  for (const t of ["pres", "indef", "imperf", "subj"]) odd[t] = c[t].map((f, p) => f !== plain[t][p]);
  return {
    forms: {
      pres: wrap(c.pres),
      fut: ES_IR.map((v, p) => `${v} a ${base}${refl ? ES_REFL[p] : ""}${end(p)}`),
      perf: ES_HABER.map((h, p) => `${r(p)}${h} ${c.part}${end(p)}`),
      indef: wrap(c.indef),
      imperf: wrap(c.imperf),
      subj: wrap(c.subj),
    },
    odd,
    ger: (refl ? c.ger.replace(/([ae])ndo$/, (_, v) => (v === "a" ? "á" : "é") + "ndose") : c.ger) + tail,
    part: c.part,
  };
}

/* ---------- Englisch ---------- */
const EN_DOUBLE = ["get", "run", "swim", "put", "cut", "sit", "win", "begin", "forget", "travel", "hug", "stop", "chat", "plan", "set", "hit", "forbid", "prefer"];
const EN_NO_PROG = ["can", "should", "have to", "like", "know", "want", "need", "believe", "hate", "love", "understand", "cost", "hear", "mean", "belong", "prefer", "exist", "seem"];
const EN_EXTRA = { drive: ["drove", "driven"] };

const enThird = v => v === "have" ? "has" : /(s|sh|ch|x|o)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s";
const enIng = v => EN_DOUBLE.includes(v) ? v + v.slice(-1) + "ing" : v.endsWith("ie") ? v.slice(0, -2) + "ying" : /[^e]e$/.test(v) && v !== "be" ? v.slice(0, -1) + "ing" : v + "ing";
const enEd = v => v.endsWith("e") ? v + "d" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ied" : v + "ed";

function conjEn(lemma, past, pp) {
  const all = f => [0, 1, 2, 3, 4, 5].map(f);
  const [v, ...restA] = lemma.split(" ");
  const rest = restA.length ? " " + restA.join(" ") : "";
  const be = ["am", "are", "is", "are", "are", "are"], was = ["was", "were", "was", "were", "were", "were"];
  const have = ["have", "have", "has", "have", "have", "have"];
  if (lemma === "can") return { forms: {
    pres: all(() => "can"), past: all(() => "could"), perf: all(p => have[p] + " been able to"),
    going: all(p => be[p] + " going to be able to"), will: all(() => "will be able to") }, odd: {}, parts: ["can", "could", "been able to"] };
  if (lemma === "should") return { forms: { pres: all(() => "should") }, odd: {}, parts: ["should"] };
  const isBe = v === "be";
  const irregular = isBe || !!past || !!EN_EXTRA[lemma];
  const [p2, p3] = isBe ? [null, "been" + rest] : past ? [past, pp || past] : EN_EXTRA[lemma] || [enEd(v) + rest, enEd(v) + rest];
  const forms = {
    pres: all(p => isBe ? be[p] + rest : (p === 2 ? enThird(v) : v) + rest),
    prog: all(p => `${be[p]} ${enIng(v)}${rest}`),
    past: all(p => isBe ? was[p] + rest : p2),
    going: all(p => `${be[p]} going to ${lemma}`),
    will: all(() => "will " + lemma),
    perf: all(p => `${have[p]} ${p3}`),
  };
  if (EN_NO_PROG.includes(lemma) || (isBe && rest)) delete forms.prog;
  const odd = { past: all(() => irregular), pres: all(p => isBe || (v === "have" && p === 2)) };
  return { forms, odd, parts: [lemma, isBe ? "was/were" + rest : p2, p3] };
}

/* ---------- Deutsch ---------- */
const DE_REFL = ["mich", "dich", "sich", "uns", "euch", "sich"];
const DE_ALT = {
  "an/fangen": ["fäng", "fing", "angefangen", "h"], "an/sehen": ["sieh", "sah", "angesehen", "h"],
  "rennen": ["", "rannte", "gerannt", "s"], "stellen": ["", "stellte", "gestellt", "h"],
  "probieren": ["", "probierte", "probiert", "h"], "kaputt/machen": ["", "machte", "kaputtgemacht", "h"],
};

function conjDe(spec, lemma, stem2, prat, part, aux) {
  const refl = spec.startsWith("sich ");
  let core = refl ? spec.slice(5) : spec, extra = "";
  let infinitive = core.replace("/", core.startsWith("spazieren") ? " " : "");
  if (core.includes("/")) [extra, core] = core.split("/");
  else if (lemma !== spec && lemma.endsWith(" " + core)) { extra = lemma.slice(0, -core.length - 1); infinitive = lemma; }
  const stem = core.endsWith("en") ? core.slice(0, -2) : core.slice(0, -1);
  const e = s => /[td]$|(ch|ff|g|t)[mn]$/.test(s) ? "e" : "";
  const st = s => /(s|ß|z|x)$/.test(s) ? "t" : e(s) + "st";
  const pres = DE_PRES[core] ? DE_PRES[core].split(" ") : [
    stem + "e", (stem2 || stem) + st(stem2 || stem), (stem2 || stem) + e(stem2 || stem) + "t", core, stem + e(stem) + "t", core];
  const past = prat.endsWith("e")
    ? [prat, prat + "st", prat, prat + "n", prat + "t", prat + "n"]
    : [prat, prat + (/[tdsß]$/.test(prat) ? "est" : "st"), prat, prat + "en", prat + (/[td]$/.test(prat) ? "et" : "t"), prat + "en"];
  const r = p => (refl ? " " + DE_REFL[p] : "");
  const x = extra ? " " + extra : "";
  const px = extra && !part.replace(" ", "").startsWith(extra.replace(" ", "")) ? x : "";
  const auxF = DE_PRES[aux === "s" ? "sein" : "haben"].split(" "), werden = DE_PRES.werden.split(" ");
  const simple = list => list.map((f, p) => f + r(p) + x);
  return { forms: {
    pres: simple(pres),
    perf: auxF.map((a, p) => `${a}${r(p)}${px} ${part}`),
    prat: simple(past),
    fut: werden.map((w, p) => `${w}${r(p)} ${infinitive}`),
  }, odd: {} };
}

/* ---------- Daten einlesen ---------- */
const split = s => s.split(";").map(x => x.trim()).filter(Boolean);
const noHint = s => s.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();

function norm(s) {
  return noHint(s.toLowerCase()).replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[’´`']/g, "").replace(/[¿?¡!.,:;"„“”…()]/g, " ").replace(/\s+/g, " ").trim();
}
const raw = s => noHint(s.toLowerCase()).replace(/[¿?¡!.,:;"„“”…]/g, " ").replace(/\s+/g, " ").trim();
const ART = { de: /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|sich) (?=.)/, en: /^(the|a|an|to) (?=.)/, es: /^(el|la|los|las|un|una|unos|unas) (?=.)/ };
const noArt = (s, l) => s.replace(ART[l], "");

const ENTRIES = [];   // {topic, later, de[], en[], es[], hint, verb?}
const TOPICS = [];
const VERBS = { es: new Map(), en: new Map(), de: new Map() }; // Infinitiv -> {lemma, conj, entries[]}
let FORMS = { de: new Map(), en: new Map(), es: new Map() };   // Form -> [{verb, tense, p}]
let WORDS = { de: new Map(), en: new Map(), es: new Map() };   // Schlüssel -> [{entry, text}]

function addWord(entry) {
  for (const l of ["de", "en", "es"]) for (const text of entry[l]) {
    for (const key of new Set([norm(text), noArt(norm(text), l)])) {
      if (!key) continue;
      if (!WORDS[l].has(key)) WORDS[l].set(key, []);
      WORDS[l].get(key).push({ entry, text });
    }
  }
}

function addVerb(lang, lemma, conj, entry) {
  let v = VERBS[lang].get(lemma);
  if (!v) {
    v = { lang, lemma, conj, entries: [] };
    VERBS[lang].set(lemma, v);
    for (const [tense, list] of Object.entries(conj.forms)) list.forEach((form, p) => {
      const f = norm(form), keys = [f];
      if (!conj.noPronoun) for (const pro of TYPED[lang][p]) {
        const pr = norm(pro);
        keys.push(pr + " " + f);
        if (lang === "de") { const i = f.indexOf(" "); keys.push(i < 0 ? `${f} ${pr}` : `${f.slice(0, i)} ${pr}${f.slice(i)}`); }
      }
      if (tense === "subj") keys.push(...keys.map(k => "que " + k));
      for (const k of new Set(keys)) {
        if (!FORMS[lang].has(k)) FORMS[lang].set(k, []);
        FORMS[lang].get(k).push({ verb: v, tense, p, bare: k === f });
      }
    });
  }
  v.entries.push(entry);
  return v;
}

function loadVerbs() {
  for (let line of (VERBS_RAW.trim() + "\n" + VERBS_RAW_2.trim()).split("\n")) {
    const later = line.startsWith("+");
    const f = (later ? line.slice(1) : line).split("|");
    if (f.length !== 10) throw new Error("Verbzeile fehlerhaft: " + line);
    const [de, stem2, prat, part, aux, en, past, pp, es, hint] = f;
    const entry = { topic: "Verben", later, de: [], en: split(en), es: split(es), hint, verb: { de: [], en: [], es: [] } };
    split(de).forEach((d, i) => {
      const [name, base] = d.split("=");
      const spec = noHint(base || name);
      const label = name.replace("/", "");
      entry.de.push(label);
      const g = i === 0 ? [stem2, prat, part, aux] : DE_ALT[spec];
      // Gleiches Wort, anderer Hinweis (z. B. spielen) teilt sich ein Verb
      entry.verb.de.push(addVerb("de", noHint(label), conjDe(spec, noHint(base ? name : spec), ...g), entry));
    });
    entry.en.forEach((e, i) => { const l = noHint(e); entry.verb.en.push(addVerb("en", l, conjEn(l, i ? "" : past, i ? "" : pp), entry)); });
    entry.es.forEach(s => { const l = noHint(s); entry.verb.es.push(addVerb("es", l, conjEs(l), entry)); });
    ENTRIES.push(entry); addWord(entry);
  }
}

function loadWords() {
  let topic = "", adjectives = false;
  for (let line of (WORDS_RAW + WORDS_RAW_2).trim().split("\n")) {
    line = line.trim();
    if (!line) continue;
    if (line.startsWith("#")) { adjectives = line.endsWith("*"); topic = line.slice(1).replace("*", "").trim(); if (!TOPICS.includes(topic)) TOPICS.push(topic); continue; }
    const later = line.startsWith("+");
    const f = (later ? line.slice(1) : line).split("|");
    if (f.length !== 3) throw new Error("Wortzeile fehlerhaft: " + line);
    const entry = { topic, later, de: split(f[0]), en: split(f[1]), es: split(f[2]), hint: "" };
    if (adjectives) entry.es = entry.es.flatMap(w => /^\S+o$/.test(w) ? [w, w.slice(0, -1) + "a"] : [w]);
    ENTRIES.push(entry); addWord(entry);
  }
}

// Umgangssprache und Synonyme zeigen auf das einfache Wort: heulen -> weinen
function addSynonym(label, target, entry) {
  const key = norm(label);
  if (!WORDS.de.has(key)) WORDS.de.set(key, []);
  if (WORDS.de.get(key).some(h => h.entry === entry)) return;
  WORDS.de.get(key).push({ entry, text: `${label} (= ${target})`, syn: true });
  (entry.syn = entry.syn || []).push(label);
}
function loadSynonyms() {
  for (const line of SYN_VERBS.trim().split("\n")) {
    const [spec, stem2, prat, part, aux, target] = line.split("|"), v = VERBS.de.get(target);
    if (!v) { console.error("Synonym ohne Ziel: " + line); continue; }
    const label = spec.replace("/", ""), conj = conjDe(spec, spec, stem2, prat, part, aux);
    for (const entry of [...v.entries]) { addVerb("de", label, conj, entry); addSynonym(label, target, entry); }
  }
  const bare = s => noHint(s).replace(/^(der|die|das) /, "");
  for (const line of SYN_WORDS.trim().split("\n")) {
    const [left, right] = line.split(">").map(x => x.trim());
    const hits = (WORDS.de.get(noArt(norm(right), "de")) || WORDS.de.get(norm(right)) || []).filter(h => !h.syn);
    const hit = hits.find(h => h.text.replace(/^(der|die|das) /, "") === right) || hits.find(h => bare(h.text) === bare(right)) || hits[0];
    if (!hit) { console.error("Synonym ohne Ziel: " + line); continue; }
    for (const label of split(left)) addSynonym(label, bare(right), hit.entry);
  }
}
// haber ist Hilfsverb: nachschlagbar, aber keine Übersetzung für „ich habe ein Buch“
function loadHaber() {
  const entry = { topic: "Verben", later: true, de: ["haben (Hilfsverb)"], en: [], es: ["haber"], hint: "nur für Zeiten wie he comido = ich habe gegessen; hay = es gibt; besitzen heißt tener",
    verb: { de: [VERBS.de.get("haben")], en: [], es: [] } };
  entry.verb.es.push(addVerb("es", "haber", conjEs("haber"), entry));
  ENTRIES.push(entry); addWord(entry);
}
loadWords(); loadVerbs(); loadHaber(); loadSynonyms(); TOPICS.push("Verben");

let OWN = [];
function setOwnWords(list) { // [{de,en,es}]
  for (const l of ["de", "en", "es"]) for (const [k, arr] of WORDS[l]) {
    const kept = arr.filter(x => !x.entry.own);
    if (kept.length) WORDS[l].set(k, kept); else WORDS[l].delete(k);
  }
  OWN = list.map(w => ({ topic: "Eigene Wörter", own: true, later: false, de: split(w.de || ""), en: split(w.en || ""), es: split(w.es || ""), hint: "" }));
  OWN.forEach(addWord);
  // Eigene Wörter zuerst zeigen
  for (const l of ["de", "en", "es"]) for (const arr of WORDS[l].values()) arr.sort((a, b) => !!b.entry.own - !!a.entry.own);
}

/* ---------- Suche ---------- */
function exactWords(q, from, to) {
  const n = norm(q), r = raw(q), seen = new Set(), out = [];
  for (const k of [n, noArt(n, from)]) for (const hit of WORDS[from].get(k) || []) {
    if (seen.has(hit.entry) || !hit.entry[to].length) continue;
    seen.add(hit.entry);
    const t = raw(hit.text);
    out.push({ ...hit, same: t === r && !hit.syn ? 2 : noArt(t, from) === noArt(r, from) ? (hit.syn ? 0.5 : 1) : 0 });
  }
  // Exakte Schreibweise (mit Akzent/Umlaut) zuerst, "später"-Wörter zuletzt
  return out.sort((a, b) => b.same - a.same || a.entry.later - b.entry.later || !!b.entry.own - !!a.entry.own || !!b.entry.verb - !!a.entry.verb);
}

function formHits(q, from, to, active) {
  const out = [], seen = new Set(), shown = new Set(), n = norm(q);
  for (const { verb, tense, p, bare } of FORMS[from].get(n) || []) {
    // Grundform: steht schon als Wort da. Englisch ohne Pronomen: eine Person genügt.
    if (tense === "pres" && norm(verb.lemma) === n) continue;
    if (from === "en" && bare) { const id = verb.lemma + tense; if (shown.has(id)) continue; shown.add(id); }
    // hable und hablé trennen: gleiche Schreibweise mit Akzent zuerst
    const src = raw(verb.conj.forms[tense][p]), typed = raw(q), exact = typed === src || typed.endsWith(" " + src);
    const targets = TENSE_MAP[`${from}>${to}`][tense];
    const known = targets.filter(t => active[to].includes(t));
    for (const entry of verb.entries) for (const tv of entry.verb[to].slice(0, 2)) {
      const usable = known.filter(t => tv.conj.forms[t]);
      const locked = !usable.length;
      for (const t of locked ? targets.slice(0, 1) : usable) {
        const form = tv.conj.forms[t] && tv.conj.forms[t][p];
        const id = `${tv.lemma}|${t}|${p}`;
        if (!form || seen.has(id)) continue;
        seen.add(id);
        out.push({ verb: tv, from: verb, form, tense: t, srcTense: tense, p, locked, exact, hint: entry.hint, later: entry.later });
      }
    }
  }
  return out.sort((a, b) => a.locked - b.locked || b.exact - a.exact || a.later - b.later);
}

// Endungen abschneiden: Mehrzahl, weibliche Formen, gebeugte Adjektive
function baseForms(q, lang) {
  const s = noArt(raw(q), lang), c = [];
  const cut = (re, to = "") => { if (re.test(s)) { const x = s.replace(re, to); if (x.length > 2) c.push(x); } };
  if (lang === "es") { cut(/s$/); cut(/ces$/, "z"); cut(/es$/); cut(/as?$/, "o"); cut(/iones$/, "ión"); }
  if (lang === "en") { cut(/ies$/, "y"); cut(/s$/); cut(/es$/); }
  if (lang === "de") for (const e of ["e", "n", "en", "er", "ern", "es", "em", "s", "nen"]) cut(new RegExp(e + "$"));
  return c;
}

function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1]));
    prev = row;
  }
  return prev[b.length];
}

function samePrefix(a, b) { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; }

function similar(q, from, to, limit = 8) {
  const n = noArt(norm(q), from);
  if (n.length < 2) return [];
  const max = n.length < 4 ? 0 : n.length < 8 ? 1 : 2, hits = [], seen = new Set();
  for (const [k, arr] of WORDS[from]) {
    let score = k.startsWith(n) ? 1 + (k.length - n.length) / 100 : k.includes(" " + n) ? 2 : -1;
    if (score < 0 && max) { const d = distance(n, k, max); if (d <= max) score = 2 + d; }
    if (score >= 0) for (const h of arr) hits.push({ ...h, score });
  }
  // Nichts Passendes: Wortteile (Schulgarten -> Garten), sonst die ähnlichsten Wörter
  if (!hits.length && n.length > 2 && !n.includes(" ")) {
    const loose = [];
    for (const [k, arr] of WORDS[from]) if (k.length > 3 && (n.endsWith(k) || n.startsWith(k))) for (const h of arr) loose.push({ ...h, loose: true, score: 10 - k.length / 10 });
    if (!loose.length) for (const [k, arr] of WORDS[from]) {
      const d = distance(n, k, Math.ceil(n.length / 2));
      if (d <= Math.ceil(n.length / 2)) for (const h of arr) loose.push({ ...h, loose: true, score: 20 + d - samePrefix(k, n) });
    }
    hits.push(...loose); limit = 5;
  }
  hits.sort((a, b) => a.score - b.score || a.entry.later - b.entry.later);
  return hits.filter(h => h.entry[to].length && !seen.has(h.entry) && seen.add(h.entry)).slice(0, limit);
}

function search(q, from, to, active) {
  const res = { words: exactWords(q, from, to), forms: formHits(q, from, to, active), base: null, similar: [], parts: null };
  if (!res.words.length && !res.forms.length) for (const b of baseForms(q, from)) {
    const w = exactWords(b, from, to);
    if (w.length) { res.words = w; res.base = noArt(raw(w[0].text), from); break; }
  }
  const found = res.words.length || res.forms.length;
  if (!found && norm(q).includes(" ")) res.parts = wordByWord(q, from, to, active);
  if (!res.parts) {
    const have = new Set(res.words.map(w => w.entry));
    res.similar = similar(q, from, to).filter(h => !have.has(h.entry));
  }
  return res;
}

// Längste bekannte Stücke zuerst. Das ist eine Hilfe, keine fertige Satzübersetzung.
function wordByWord(q, from, to, active) {
  const tok = q.trim().split(/\s+/), out = [];
  for (let i = 0; i < tok.length;) {
    let hit = null, len = Math.min(6, tok.length - i);
    for (; len > 0; len--) {
      const s = tok.slice(i, i + len).join(" ");
      const w = exactWords(s, from, to), f = formHits(s, from, to, active);
      if (w.length && (w[0].same || !f.length)) hit = w[0].entry[to].slice(0, 2).join(" / ");
      else if (f.length) hit = f[0].form;
      else if (len === 1) for (const b of baseForms(s, from)) {
        const x = exactWords(b, from, to);
        if (x.length) { hit = x[0].entry[to][0]; break; }
      }
      if (hit) break;
    }
    if (!len) len = 1;
    out.push({ src: tok.slice(i, i + len).join(" "), to: hit });
    i += len;
  }
  return out;
}
