const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Gespeicherte Einstellungen (nur auf diesem Gerät) ---------- */
const state = Object.assign({ lang: "es", reverse: false, tenses: TENSE_DEFAULT, own: [], tab: "translate" },
  JSON.parse(localStorage.getItem("vokabeln") || "{}"));
state.tenses = { ...TENSE_DEFAULT, ...state.tenses, de: TENSE_DEFAULT.de };
const save = () => localStorage.setItem("vokabeln", JSON.stringify(state));
setOwnWords(state.own);

const press = (box, attr, value) => document.querySelectorAll(`${box} button`).forEach(b => b.setAttribute("aria-pressed", b.dataset[attr] === value));

/* ---------- Vorlesen: nutzt die Stimmen des Geräts ---------- */
const VOICE = { es: "es-ES", en: "en-GB", de: "de-DE" };
const ICON_SAY = '<svg viewBox="0 0 24 24"><path d="M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
const sayBtn = (text, lang) => `<button class="say" data-say="${esc(noHint(text))}" data-l="${lang}" aria-label="Vorlesen: ${esc(noHint(text))}">${ICON_SAY}</button>`;
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b && "speechSynthesis" in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(b.dataset.say);
    u.lang = VOICE[b.dataset.l]; u.rate = 0.9;
    speechSynthesis.speak(u);
  }
  const v = e.target.closest("[data-verb]");
  if (v) openVerb(v.dataset.l, v.dataset.verb);
  const s = e.target.closest("[data-search]");
  if (s) { $("#q").value = s.dataset.search; if (s.dataset.flip) { state.reverse = !state.reverse; save(); } renderTranslate(); scrollTo(0, 0); }
});

/* ---------- Bereiche ---------- */
function showTab(name) {
  state.tab = name; save();
  document.querySelectorAll("main > section").forEach(s => s.hidden = s.id !== "tab-" + name);
  document.querySelectorAll("nav button").forEach(b => b.dataset.tab === name ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  ({ translate: renderTranslate, verbs: renderVerbs, practice: startPractice, more: renderMore })[name]();
  scrollTo(0, 0);
}
document.querySelectorAll("nav button").forEach(b => b.onclick = () => { if (b.dataset.tab === "verbs") currentVerb = null; showTab(b.dataset.tab); });

/* ---------- Übersetzen ---------- */
const direction = () => state.reverse ? [state.lang, "de"] : ["de", state.lang];
const laterTag = '<span class="tag later">kommt meist später</span>';

function wordCard(group, from, to) {
  const { text, entries } = group;
  const lines = [], verbs = new Set();
  entries.forEach(e => {
    e[to].forEach((t, i) => lines.push(`<div class="tr ${lines.length ? "alt" : ""}"><span>${esc(t)}</span>${sayBtn(t, to)}</div>`
      + (i === e[to].length - 1 && e.hint ? `<div class="src">${esc(e.hint)}</div>` : "")));
    if (e.verb) e.verb[state.lang].forEach(v => verbs.add(v.lemma));
  });
  return `<div class="card"><div class="src">${esc(text)} ${entries.every(e => e.later) ? laterTag : ""}</div>${lines.join("")}
    ${[...verbs].map(l => `<button class="link" data-verb="${esc(l)}" data-l="${state.lang}">${esc(l)} konjugieren ›</button>`).join("<br>")}</div>`;
}

function resultsHtml(q, from, to) {
  const r = search(q, from, to, state.tenses);
  let h = "";
  if (r.base) h += `<p class="note">Grundform: ${esc(r.base)}</p>`;
  // Gleiche Ausgangswörter zu einer Karte zusammenfassen
  const groups = new Map();
  for (const w of r.words) {
    if (!groups.has(w.text)) groups.set(w.text, { text: w.text, entries: [] });
    groups.get(w.text).entries.push(w.entry);
  }
  h += [...groups.values()].map(g => wordCard(g, from, to)).join("");

  const open = r.forms.filter(f => !f.locked), locked = r.forms.filter(f => f.locked);
  const formCard = f => {
    const c = f.verb.conj, pro = c.noPronoun ? "" : PERSONS[to][f.p];
    return `<div class="card"><div class="src">${esc(f.from.lemma)} → ${esc(f.verb.lemma)} <span class="tag">${from === "es" ? TENSES.es[f.srcTense].name : TENSES[to][f.tense].name}</span> ${f.later ? laterTag : ""}</div>
      <div class="tr"><span><span class="pro">${esc(pro)}</span> ${esc(f.form)}</span>${sayBtn(f.form, to)}</div>
      ${f.hint ? `<div class="src">${esc(f.hint)}</div>` : ""}
      <button class="link" data-verb="${esc((to === "de" ? f.from : f.verb).lemma)}" data-l="${state.lang}">Alle Formen ›</button></div>`;
  };
  h += open.map(formCard).join("");
  if (locked.length) h += `<p class="note">Dafür braucht man ${[...new Set(locked.map(f => TENSES[to][f.tense].name))].join(" oder ")}. Diese Zeitform ist bei dir noch nicht angehakt. Das änderst du unter Einstellungen.</p>`;

  if (r.parts) {
    h += `<h3>Wort für Wort, kein fertiger Satz</h3><div class="chips">${r.parts.map(p =>
      `<div class="chip ${p.to ? "" : "miss"}"><small>${esc(p.src)}</small>${p.to ? esc(p.to) : "nicht gefunden"}</div>`).join("")}</div>
      <p class="note" style="margin-top:12px">Reihenfolge und Endungen musst du selbst anpassen.</p>`;
  }
  if (r.similar.length) h += `<h3>${h ? "Ähnliche Einträge" : r.similar[0].loose ? `„${esc(q)}“ ist nicht dabei. Das kommt am nächsten` : "Meintest du"}</h3><ul class="rows">${r.similar.map(s =>
    `<li><button data-search="${esc(s.text)}"><span>${esc(s.text)}</span><em>${esc(s.entry[to][0])}</em></button></li>`).join("")}</ul>`;
  return { html: h, direct: r.words.length + r.forms.length > 0 && !r.base };
}

function renderTranslate() {
  const [from, to] = direction(), q = $("#q").value.trim();
  press("#pair", "lang", state.lang);
  $("#dirFrom").textContent = LANG[from]; $("#dirTo").textContent = LANG[to];
  $("#q").placeholder = from === "de" ? "Deutsches Wort eingeben" : from === "es" ? "Spanisches Wort eingeben" : "Englisches Wort eingeben";
  if (!norm(q)) {
    const ex = { "de>es": ["wohnen", "ich gehe", "das Fahrrad"], "es>de": ["vivir", "tengo", "la bicicleta"], "de>en": ["wohnen", "ich ging", "das Fahrrad"], "en>de": ["live", "I went", "bike"] }[`${from}>${to}`];
    $("#results").innerHTML = `<p class="note">Du kannst einzelne Wörter, Verbformen und kurze Redewendungen eingeben, zum Beispiel:</p>
      <div class="chips">${ex.map(x => `<button class="chip" data-search="${x}">${x}</button>`).join("")}</div>`;
    return;
  }
  const r = resultsHtml(q, from, to);
  let h = r.html;
  if (!r.direct) {
    const o = search(q, to, from, state.tenses);
    if (o.words.length || o.forms.length) h = `<button class="link" data-search="${esc(q)}" data-flip="1">„${esc(q)}“ gibt es auf ${LANG[to]}. Richtung tauschen ›</button>` + h;
  }
  $("#results").innerHTML = h || `<p class="note">„${esc(q)}“ ist noch nicht dabei. Unter Einstellungen kannst du das Wort selbst eintragen.</p>`;
}
$("#q").oninput = renderTranslate;
$("#pair").onclick = e => { if (e.target.dataset.lang) { state.lang = e.target.dataset.lang; save(); renderTranslate(); } };
$("#swap").onclick = () => { state.reverse = !state.reverse; save(); renderTranslate(); $("#q").focus(); };

/* ---------- Verben ---------- */
let currentVerb = null;
function openVerb(lang, lemma) { state.lang = lang; currentVerb = lemma; showTab("verbs"); }
const meanings = v => [...new Set(v.entries.flatMap(e => e.de))];

function verbHtml(v) {
  const c = v.conj, act = state.tenses[v.lang].filter(t => c.forms[t]);
  const order = Object.keys(TENSES[v.lang]).filter(t => act.includes(t));
  const persons = c.persons || PERSONS[v.lang];
  const extra = v.lang === "es"
    ? [["gerundio", c.ger], ["participio", c.part]].filter((_, i) => i === 0 || act.includes("perf")).map(([n, f]) => `${n}: ${esc(f)}`).join(", ")
    : c.parts.map(esc).join(" – ");
  const hints = [...new Set(v.entries.map(e => e.hint).filter(Boolean))];
  return `<button class="link" id="back">‹ Alle Verben</button>
    <div class="vhead"><h2>${esc(v.lemma)}</h2>${sayBtn(v.lemma, v.lang)}</div>
    <p style="margin:0">${esc(meanings(v).join(", "))}</p>
    <p class="note" style="margin:0">${extra}</p>
    ${hints.map(x => `<p class="note" style="margin:0">${esc(x)}</p>`).join("")}
    <div class="tenses">${order.map(t => `<div class="card"><h4>${TENSES[v.lang][t].name}</h4><p class="note">${TENSES[v.lang][t].use}</p>
      <table>${c.forms[t].map((f, p) => `<tr><td>${persons[p]}</td><td class="${c.odd[t] && c.odd[t][p] ? "odd" : ""}">${esc(f)}</td></tr>`).join("")}</table></div>`).join("")}</div>
    ${order.length ? '<p class="note" style="margin-top:12px"><span class="odd">Farbige</span> Formen sind unregelmäßig.</p>' : '<p class="note">Für dieses Verb ist keine deiner Zeitformen angehakt.</p>'}`;
}

function renderVerbs() {
  press("#verbLang", "lang", state.lang);
  const v = currentVerb && VERBS[state.lang].get(currentVerb);
  if (v) {
    $("#verbView").innerHTML = verbHtml(v);
    $("#back").onclick = () => { currentVerb = null; renderVerbs(); };
    return;
  }
  const n = norm($("#vq").value);
  let list = [...VERBS[state.lang].values()].filter(v => !n || norm(v.lemma).includes(n) || v.entries.some(e => [...e.de, ...(e.syn || [])].some(m => norm(m).includes(n)))
    || (FORMS[state.lang].get(n) || []).some(f => f.verb === v));
  list.sort((a, b) => (norm(b.lemma) === n) - (norm(a.lemma) === n) || a.lemma.localeCompare(b.lemma, state.lang));
  $("#verbView").innerHTML = list.length ? `<ul class="rows">${list.map(v =>
    `<li><button data-verb="${esc(v.lemma)}" data-l="${state.lang}"><span>${esc(v.lemma)}</span><em>${esc(meanings(v).slice(0, 3).join(", "))}</em></button></li>`).join("")}</ul>`
    : '<p class="note">Dieses Verb ist nicht dabei.</p>';
}
$("#vq").oninput = () => { currentVerb = null; renderVerbs(); };
$("#verbLang").onclick = e => { if (e.target.dataset.lang) { state.lang = e.target.dataset.lang; currentVerb = null; save(); renderVerbs(); } };

/* ---------- Üben ---------- */
const P = { mode: "words", topic: "Begrüßung & Alltag", dir: "to", tense: "pres", queue: [], total: 0, right: 0 };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function startPractice() {
  const L = state.lang;
  press("#pMode", "mode", P.mode); press("#pLang", "lang", L);
  if (P.mode === "words") {
    const pool = (P.topic === "Eigene Wörter" ? OWN : ENTRIES.filter(e => e.topic === P.topic)).filter(e => !e.later && e[L].length && e.de.length);
    P.queue = shuffle([...pool]).slice(0, 15);
  } else {
    if (!state.tenses[L].includes(P.tense)) P.tense = state.tenses[L][0];
    const verbs = [...VERBS[L].values()].filter(v => v.conj.forms[P.tense] && !v.conj.noPronoun && !v.entries.every(e => e.later));
    P.queue = shuffle(verbs).slice(0, 10).map(verb => ({ verb, p: Math.floor(Math.random() * 6) }));
  }
  P.total = P.queue.length; P.right = 0;
  practiceStep();
}

function practiceControls() {
  const L = state.lang;
  if (P.mode === "words") return `<div class="bar"><select id="pTopic" aria-label="Thema" style="flex:1 1 220px;width:auto">${[...(OWN.length ? ["Eigene Wörter"] : []), ...TOPICS].map(t => `<option ${t === P.topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
    <button class="swap" id="pDir">${P.dir === "to" ? `Deutsch <b>→</b> ${LANG[L]}` : `${LANG[L]} <b>→</b> Deutsch`}</button></div>`;
  return `<select id="pTense" aria-label="Zeitform">${Object.keys(TENSES[L]).filter(t => state.tenses[L].includes(t)).map(t => `<option value="${t}" ${t === P.tense ? "selected" : ""}>${TENSES[L][t].name}</option>`).join("")}</select>`;
}

function practiceStep() {
  const L = state.lang, box = $("#practice"), item = P.queue[0];
  let h = practiceControls();
  if (!item) h += P.total
    ? `<div class="card flash"><div class="big">Runde geschafft</div><p class="note" style="margin:10px auto 18px">${P.right} von ${P.total} gleich beim ersten Mal gewusst.</p><button class="primary" id="again">Neue Runde</button></div>`
    : '<p class="note" style="margin-top:14px">Hier gibt es nichts zu üben. Wähle ein anderes Thema oder hake unter Einstellungen eine Zeitform an.</p>';
  else {
    h += `<div class="count"><span>Noch ${P.queue.length}</span><span>${P.right} gewusst</span></div>`;
    if (P.mode === "words") {
      const [a, b] = P.dir === "to" ? ["de", L] : [L, "de"];
      h += `<div class="card flash"><div class="big">${esc(item[a].join(", "))}</div><div class="ans" id="ans" hidden>${esc(item[b].join(", "))}</div></div>
        <div class="actions" id="ask"><button class="primary" id="flip">Lösung zeigen</button></div>
        <div class="actions" id="rate" hidden><button class="second" id="no">Nochmal</button><button class="primary" id="yes">Gewusst</button></div>`;
    } else h += `<div class="card flash"><div class="src">${esc(meanings(item.verb)[0])}</div><div class="big">${esc(item.verb.lemma)}</div>
      <form id="cform"><label class="src" for="cin">${esc(PERSONS[L][item.p])} …</label><input id="cin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" style="margin-top:6px">
      <p id="cres" role="status" style="margin:14px 0"></p><button class="primary" style="width:100%" id="cbtn">Prüfen</button></form></div>`;
  }
  box.innerHTML = h;
  const next = ok => { const it = P.queue.shift(); if (ok) { if (!it.missed) P.right++; } else P.queue.splice(3, 0, { ...it, missed: true }); practiceStep(); };
  if ($("#pTopic")) { $("#pTopic").onchange = e => { P.topic = e.target.value; startPractice(); }; $("#pDir").onclick = () => { P.dir = P.dir === "to" ? "from" : "to"; startPractice(); }; }
  if ($("#pTense")) $("#pTense").onchange = e => { P.tense = e.target.value; startPractice(); };
  if ($("#again")) $("#again").onclick = startPractice;
  if ($("#flip")) {
    $("#flip").onclick = () => { $("#ans").hidden = false; $("#ask").hidden = true; $("#rate").hidden = false; };
    $("#yes").onclick = () => next(true); $("#no").onclick = () => next(false);
  }
  if ($("#cform")) {
    let done = null;
    $("#cform").onsubmit = e => {
      e.preventDefault();
      if (done !== null) return next(done);
      const val = $("#cin").value.trim(), right = item.verb.conj.forms[P.tense][item.p];
      if (!val) return;
      const typed = val.toLowerCase().replace(/\s+/g, " ").normalize("NFC"), pro = TYPED[L][item.p].map(x => x + " ");
      const bare = pro.reduce((s, x) => s.startsWith(x) ? s.slice(x.length) : s, typed);
      done = norm(bare) === norm(right);
      $("#cres").innerHTML = bare === right.toLowerCase() ? '<b class="good">Richtig</b>'
        : done ? `<b class="good">Richtig</b>, aber achte auf den Akzent: <b>${esc(right)}</b>`
        : `<b class="bad">Nicht ganz.</b> Richtig ist: <b>${esc(right)}</b>`;
      $("#cin").readOnly = true; $("#cbtn").textContent = "Weiter";
    };
  }
}
$("#pMode").onclick = e => { if (e.target.dataset.mode) { P.mode = e.target.dataset.mode; startPractice(); } };
$("#pLang").onclick = e => { if (e.target.dataset.lang) { state.lang = e.target.dataset.lang; save(); startPractice(); } };

/* ---------- Einstellungen ---------- */
function renderMore() {
  $("#tenseSettings").innerHTML = ["es", "en"].map(l => `<h3>${LANG[l]}</h3><div class="box">${Object.entries(TENSES[l]).map(([k, t]) =>
    `<label class="check"><input type="checkbox" data-l="${l}" value="${k}" ${state.tenses[l].includes(k) ? "checked" : ""}><span>${t.name}<small>${t.use}</small></span></label>`).join("")}</div>`).join("");
  $("#ownList").innerHTML = state.own.map((w, i) => `<li><span>${esc(w.de)}<em>${esc([w.es, w.en].filter(Boolean).join(" / "))}</em></span><button class="del" data-i="${i}" aria-label="${esc(w.de)} löschen">Löschen</button></li>`).join("");
  offlineStatus();
}
$("#tenseSettings").onchange = e => {
  const { l } = e.target.dataset, k = e.target.value;
  state.tenses[l] = e.target.checked ? [...state.tenses[l], k] : state.tenses[l].filter(x => x !== k);
  save();
};
$("#ownForm").onsubmit = e => {
  e.preventDefault();
  const w = Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, v.trim()]));
  if (!w.de || !(w.es || w.en)) { $("#ownMsg").textContent = "Trag das deutsche Wort und mindestens eine Übersetzung ein."; return; }
  state.own.unshift(w); save(); setOwnWords(state.own); e.target.reset(); renderMore();
  $("#ownMsg").textContent = `„${w.de}“ ist gespeichert.`;
};
$("#ownList").onclick = e => {
  if (!e.target.dataset.i) return;
  const [w] = state.own.splice(+e.target.dataset.i, 1);
  save(); setOwnWords(state.own); renderMore(); $("#ownMsg").textContent = `„${w.de}“ ist gelöscht.`;
};

async function offlineStatus() {
  const el = $("#offline");
  if (!("caches" in window) || !("serviceWorker" in navigator)) { el.textContent = "Noch nicht offline nutzbar. Die App muss einmal über eine https-Adresse geöffnet werden."; return; }
  const ready = await caches.match("./") && await caches.match("app.js") && await caches.match("words.js");
  el.innerHTML = ready ? '<b class="good">Bereit.</b> Die ganze App ist auf diesem Gerät gespeichert und läuft ohne Internet. Wortschatz: ' + ENTRIES.length.toLocaleString("de-DE") + " Einträge."
    : "Wird gerade gespeichert. Lass die App mit Internet kurz offen und schau dann noch einmal hier nach.";
}
if ("serviceWorker" in navigator) {
  // Neue Version übernehmen, aber nicht mitten in einer Eingabe
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => { if (!$("#q").value) location.reload(); });
  navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => setTimeout(offlineStatus, 500)).catch(() => {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
}

showTab(state.tab);
