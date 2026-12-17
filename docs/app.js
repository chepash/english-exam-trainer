"use strict";
const KEY = "english-exam-trainer:v1";
const MIX = 20, EXAM_PARTS = 5, EXAM_SIZE = 10;
const app = document.getElementById("app");

/* ---------- банк вопросов ---------- */
const Q = {};       // id -> вопрос
const PARTS = [];   // {id, kind, title, ids}
for (const s of GRAMMAR) {
  const ids = s.q.map((q, i) => { const id = `${s.id}-${i}`; Q[id] = { ...q, id, part: s.id, kind: "g" }; return id; });
  PARTS.push({ id: s.id, kind: "g", title: s.title, ids });
}
const VOC = [];
for (const s of WORDS) {
  const ids = [];
  for (const line of s.raw.trim().split("\n")) {
    const [w, pos, grp, ru, def, ex] = line.split("|").map(x => x.trim());
    const e = { w, pos, grp, ru, def, ex, part: s.id }; VOC.push(e);
    const ans = [...ex.matchAll(/\{(.+?)\}/g)].map(x => x[1]).join(" ");
    const full = ex.replace(/[{}]/g, ""), info = `${w} — ${ru}. ${full}`;
    const base = `${s.id}:${w}`;
    Q[base + ":d"] = { t: "def", id: base + ":d", part: s.id, kind: "w", q: def, word: e, e: info };
    Q[base + ":t"] = { t: "gap", id: base + ":t", part: s.id, kind: "w", q: ex.replace(/\{.+?\}/g, "___"), hint: `${ru} · ${letters(ans)}`, a: [ans], e: info };
    ids.push(base + ":d", base + ":t");
  }
  PARTS.push({ id: s.id, kind: "w", extra: !!s.extra, title: s.title, ids });
}
function letters(a) { return a.split(" ").map(x => x[0] + "…").join(" ") + ` (${a.replace(/[^a-z]/gi, "").length} букв)`; }

/* ---------- прогресс ---------- */
let S = load(), saveFailed = false;
function blank() { return { st: {}, ses: {}, exam: null, best: null }; }
function load() { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return blank(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); saveFailed = false; } catch { saveFailed = true; } }
const done = id => S.st[id] === 1, wrong = id => S.st[id] === 0;   // 1 — последний ответ верный, 0 — неверный
const mistakes = () => Object.keys(S.st).filter(id => Q[id] && wrong(id));

/* ---------- утилиты ---------- */
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k.startsWith("on") ? el.addEventListener(k.slice(2), v) : k in el ? (el[k] = v) : el.setAttribute(k, v);
  el.append(...kids.flat().filter(x => x != null && x !== false)); return el;
}
function show(...kids) { app.replaceChildren(...kids.flat().filter(Boolean)); scrollTo(0, 0); }
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function norm(s) {
  return s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not")
    .replace(/n't\b/g, " not").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/'re\b/g, " are").replace(/\bi'm\b/g, "i am")
    .replace(/[^a-z0-9' -]/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim();
}
const bar = p => h("div", { className: "bar" }, h("i", { style: `width:${Math.round(p * 100)}%` }));

/* ---------- подбор вопросов ---------- */
// сначала новые, потом ошибки, потом уже решённые
function pick(ids, n) { const r = id => done(id) ? 2 : wrong(id) ? 1 : 0; return shuffle(ids).sort((a, b) => r(a) - r(b)).slice(0, n); }
// на одно слово — один вопрос за подход
function onePerWord(ids) {
  const by = {}; for (const id of ids) (by[id.replace(/:[dt]$/, "")] ||= []).push(id);
  return Object.values(by).map(v => pick(v, 1)[0]);
}
const all = (k, extra = false) => PARTS.filter(p => p.kind === k && !!p.extra === extra).flatMap(p => p.ids);
function makeIds(mode) {
  // смешанный подход: половина — грамматика, остальное — слова к экзамену и немного из общего словаря
  if (mode === "mix") return shuffle([...pick(all("g"), MIX / 2), ...pick(onePerWord(all("w")), MIX / 2 - 3), ...pick(onePerWord(all("w", true)), 3)]);
  if (isExam(mode)) return exam().ids[mode.slice(5)];
  if (mode === "err") return shuffle(mistakes()).slice(0, MIX);
  const p = PARTS.find(p => p.id === mode);
  return shuffle(p.kind === "w" ? onePerWord(p.ids) : p.ids);
}
// вариант экзамена сохраняется: {ids: вопросы по частям, res: ответы по частям или null}
const isExam = m => m.startsWith("exam-");
function newExam() {
  const half = EXAM_SIZE / 2, g = shuffle(all("g")), w = shuffle(onePerWord(all("w"))), cut = (a, k) => a.slice(k * half, (k + 1) * half);
  return { ids: Array.from({ length: EXAM_PARTS }, (_, k) => shuffle([...cut(g, k), ...cut(w, k)])), res: Array(EXAM_PARTS).fill(null) };
}
function exam() {
  if (!S.exam || S.exam.ids.flat().some(id => !Q[id])) resetExam(false);
  return S.exam;
}
function resetExam(same) {
  S.exam = same ? { ids: S.exam.ids, res: Array(EXAM_PARTS).fill(null) } : newExam();
  for (const m of Object.keys(S.ses)) if (isExam(m)) delete S.ses[m];
  save();
}
const NAMES = { mix: "Всё вперемешку", err: "Работа над ошибками" };
const title = m => isExam(m) ? `Экзамен, часть ${+m.slice(5) + 1}` : NAMES[m] || PARTS.find(p => p.id === m).title;

/* ---------- экраны ---------- */
function active(mode) {
  const s = S.ses[mode]; if (!s) return null;
  if (s.ids.some(id => !Q[id]) || s.i >= s.ids.length) { delete S.ses[mode]; return null; }
  return s;
}
function start(mode) {
  if (!active(mode)) { const ids = makeIds(mode); if (!ids.length) return home(); S.ses[mode] = { ids, i: 0, res: [] }; save(); }
  ask(mode);
}
function home() {
  const total = Object.keys(Q).length, ok = Object.keys(Q).filter(done).length, er = mistakes().length;
  const cont = m => { const s = active(m); return s ? `продолжить: ${s.i + 1} из ${s.ids.length}` : ""; };
  const part = p => {
    const d = p.ids.filter(done).length;
    return h("button", { className: "btn part", onclick: () => start(p.id) },
      h("div", { className: "row" }, h("b", {}, p.title), h("span", { className: "mute" }, `${d}/${p.ids.length}`)),
      cont(p.id) && h("span", { className: "mute" }, cont(p.id)), bar(d / p.ids.length));
  };
  show(
    h("h1", {}, "English exam trainer"),
    h("p", { className: "mute" }, `Верно решено ${ok} из ${total}`), bar(ok / total),
    saveFailed && h("p", { className: "fb no" }, "Браузер не даёт сохранять прогресс. Выйдите из приватного режима."),
    h("h2", {}, "Вперемешку"),
    h("button", { className: "btn main", onclick: () => start("mix") }, `${MIX} вопросов: грамматика и слова`, cont("mix") && ` (${cont("mix")})`),
    h("button", { className: "btn", disabled: !er && !active("err"), onclick: () => start("err") }, er || active("err") ? `Работа над ошибками: ${er}` : "Ошибок для повторения нет"),
    h("button", { className: "btn", onclick: examHome }, `Пробный экзамен: ${EXAM_PARTS} частей по ${EXAM_SIZE} вопросов`,
      h("div", { className: "mute" }, `Пройдено частей: ${S.exam ? S.exam.res.filter(Boolean).length : 0} из ${EXAM_PARTS}`, S.best != null && ` · лучший результат ${S.best}%`)),
    h("h2", {}, "Повторить материал"),
    h("button", { className: "btn", onclick: notesHome }, "Грамматика", h("div", { className: "mute" }, `Правила, примеры и вопросы для самопроверки, тем: ${Object.keys(NOTES).length}`)),
    h("button", { className: "btn", onclick: wordsHome }, "Слова", h("div", { className: "mute" }, `Перевод и примеры употребления, слов: ${VOC.length}`)),
    h("h2", {}, "Тест: грамматика"), PARTS.filter(p => p.kind === "g").map(part),
    h("h2", {}, "Тест: слова к экзамену"), PARTS.filter(p => p.kind === "w" && !p.extra).map(part),
    h("h2", {}, "Тест: остальной словарь"), PARTS.filter(p => p.extra).map(part),
    h("button", { className: "link", onclick: transfer }, "Перенести или сбросить прогресс"));
}
// кнопка, которая срабатывает со второго нажатия
function sureBtn(text, ask, act) {
  let sure = false;
  return h("button", { className: "btn", onclick: e => { if (sure) return act(); sure = true; e.currentTarget.classList.add("no"); e.currentTarget.textContent = ask; } }, text);
}
function examHome() {
  const x = exam(), res = x.res.filter(Boolean), ok = res.flat().filter(r => r.ok).length, n = res.flat().length;
  const began = n > 0 || x.ids.some((_, k) => active("exam-" + k));
  show(h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Назад", onclick: home }, "×"), h("b", {}, "Пробный экзамен")),
    n > 0 && res.length === EXAM_PARTS ? [h("p", { className: "score" }, Math.round(ok / n * 100) + "%"), h("p", {}, `Экзамен пройден. Верно ${ok} из ${n}`)]
      : h("p", { className: "mute" }, "Ответы показываются в конце каждой части. Можно выйти в любой момент и продолжить позже."),
    x.ids.map((ids, k) => {
      const m = "exam-" + k, d = x.res[k], s = active(m);
      return h("button", { className: "btn part", onclick: () => d ? review(m, d) : start(m) },
        h("div", { className: "row" }, h("b", {}, `Часть ${k + 1}`),
          h("span", { className: "mute" }, d ? `верно ${d.filter(r => r.ok).length} из ${d.length}` : s ? `продолжить: ${s.i + 1} из ${ids.length}` : "не начата")),
        bar(d ? 1 : s ? s.i / ids.length : 0));
    }),
    began && [h("h2", {}, "Начать экзамен заново"),
      sureBtn("С теми же вопросами", "Стереть ответы экзамена? Нажмите ещё раз", () => { resetExam(true); examHome(); }),
      sureBtn("С новыми случайными вопросами", "Стереть и заменить вопросы? Нажмите ещё раз", () => { resetExam(false); examHome(); })]);
}
function transfer() {
  const out = h("textarea", { rows: 4, readOnly: true, value: JSON.stringify(S), "aria-label": "Код прогресса" });
  const inp = h("textarea", { rows: 4, placeholder: "Вставьте код с другого устройства", "aria-label": "Код с другого устройства" });
  const msg = h("p", { role: "status" });
  show(h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Назад", onclick: home }, "×"), h("b", {}, "Прогресс")),
    h("p", {}, "Прогресс хранится только в этом браузере. Скопируйте код, чтобы перенести его на другое устройство."),
    out, h("button", { className: "btn", onclick: async () => { out.select(); try { await navigator.clipboard.writeText(out.value); msg.textContent = "Код скопирован."; } catch { msg.textContent = "Код выделен, скопируйте его вручную."; } } }, "Скопировать код"),
    inp, h("button", { className: "btn", onclick: () => {
      try { const d = JSON.parse(inp.value); if (!d || typeof d.st !== "object" || typeof d.ses !== "object" || !d.st || !d.ses) throw 0; S = { ...blank(), ...d }; save(); home(); }
      catch { msg.textContent = "Код не подошёл. Проверьте, что он вставлен целиком."; } } }, "Загрузить код"),
    msg, sureBtn("Сбросить весь прогресс", "Точно стереть? Нажмите ещё раз", () => { S = blank(); save(); home(); }));
}

// объяснение к ответу; если выбрано не то слово, показываем и его значение
function why(q, given) {
  const v = q.t === "def" && given !== q.word.w && VOC.find(v => v.w === given);
  return [h("p", {}, q.kind === "g" && h("b", {}, "Почему: "), q.e), v && h("p", {}, `А «${v.w}» — это ${v.ru}: ${v.def}.`)];
}
function ask(mode) {
  const s = S.ses[mode], q = Q[s.ids[s.i]], exam = isExam(mode);
  const foot = h("div", { "aria-live": "polite" }), body = h("div");
  let answered = false;
  const finish = (ok, given, right) => {
    if (answered) return; answered = true;
    body.querySelectorAll("button,input").forEach(b => b.disabled = true);
    record(ok, given, right);
    if (exam) return next();
    draw(ok);
    function draw(ok) {
      const nx = h("button", { className: "btn main", onclick: next }, s.i >= s.ids.length ? "Результат" : "Дальше");
      foot.replaceChildren(h("div", { className: "fb " + (ok ? "ok" : "no") }, h("strong", {}, ok ? "Верно" : "Неверно"),
        !ok && h("p", {}, "Правильно: " + right), why(q, given)),
        nx, !ok && q.t === "gap" ? h("button", { className: "link", onclick: () => { s.res[s.res.length - 1].ok = true; S.st[q.id] = 1; save(); draw(true); } }, "Это опечатка, засчитать") : "");
      nx.focus({ preventScroll: true }); nx.scrollIntoView({ block: "nearest" });
    }
  };
  function record(ok, given, right) { S.st[q.id] = ok ? 1 : 0; s.res.push({ id: q.id, ok, given, right }); s.i++; save(); }
  const next = () => s.i >= s.ids.length ? result(mode) : ask(mode);

  let prompt = q.q, lead = "";
  if (q.t === "mc" || q.t === "def") {
    let right, opts;
    if (q.t === "def") {
      lead = "Какое слово подходит к определению?"; right = q.word.w;
      const fit = v => v.w !== right && (q.word.grp === "-" || v.grp !== q.word.grp);
      const same = shuffle(VOC.filter(v => fit(v) && v.pos === q.word.pos)), rest = shuffle(VOC.filter(v => fit(v) && v.pos !== q.word.pos));
      opts = [right, ...[...same, ...rest].slice(0, 3).map(v => v.w)];
    } else { lead = "Выберите ответ"; right = q.o[0]; opts = q.o; }
    for (const x of shuffle(opts)) body.append(h("button", { className: "btn", onclick: e => {
      if (answered) return; const ok = x === right;
      if (!exam) { e.currentTarget.classList.add(ok ? "ok" : "no"); if (!ok) [...body.children].find(b => b.textContent === right).classList.add("ok"); }
      finish(ok, x, right); } }, x));
  } else if (q.t === "gap") {
    lead = q.hint ? `Впишите слово: ${q.hint}` : "Впишите пропуск";
    const inp = h("input", { type: "text", autocomplete: "off", autocapitalize: "none", spellcheck: false, autocorrect: "off", enterkeyhint: "done", "aria-label": "Ваш ответ" });
    body.append(h("form", { onsubmit: e => { e.preventDefault(); if (!inp.value.trim()) return inp.focus(); finish(q.a.some(a => norm(a) === norm(inp.value)), inp.value.trim(), q.a[0]); } },
      inp, h("button", { className: "btn main", type: "submit" }, "Проверить")));
  } else {
    lead = "Соберите предложение"; prompt = q.ru;
    const end = q.s.slice(-1), words = q.s.slice(0, -1).split(" ");
    if (!/^I\b/.test(words[0])) words[0] = words[0].toLowerCase();
    const pool = shuffle(words.map((w, i) => ({ w, i }))), used = [];
    const line = h("div", { className: "tok line", "aria-label": "Ваше предложение" }), bank = h("div", { className: "tok" });
    const go = h("button", { className: "btn main", onclick: () => { const t = used.map(x => x.w).join(" "); finish([q.s, ...q.alt].some(a => norm(a) === norm(t)), t, q.s); } }, "Проверить");
    const draw = () => {
      line.replaceChildren(...used.map(x => h("button", { onclick: () => { used.splice(used.indexOf(x), 1); draw(); } }, x.w)), used.length === words.length ? end : "");
      bank.replaceChildren(...pool.filter(x => !used.includes(x)).map(x => h("button", { onclick: () => { used.push(x); draw(); } }, x.w)));
      go.disabled = used.length !== words.length;
    };
    draw(); body.append(line, bank, go);
  }
  show(h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Выйти, прогресс сохранится", onclick: exam ? examHome : home }, "×"), bar(s.i / s.ids.length), h("span", { className: "mute" }, `${s.i + 1}/${s.ids.length}`)),
    h("p", { className: "mute" }, lead), h("p", { className: "q" }, prompt), body, foot);
}
function result(mode) {
  const { res } = S.ses[mode];
  if (isExam(mode)) {
    const x = S.exam; x.res[mode.slice(5)] = res;
    if (x.res.every(Boolean)) { const a = x.res.flat(); S.best = Math.max(S.best ?? 0, Math.round(a.filter(r => r.ok).length / a.length * 100)); }
  }
  delete S.ses[mode]; save(); review(mode, res);
}
function review(mode, res) {
  const ok = res.filter(r => r.ok).length, bad = res.filter(r => !r.ok);
  show(h("h1", {}, title(mode)), h("p", { className: "score" }, Math.round(ok / res.length * 100) + "%"), h("p", {}, `Верно ${ok} из ${res.length}`),
    isExam(mode) ? h("button", { className: "btn main", onclick: examHome }, "К частям экзамена")
      : (mode !== "err" || mistakes().length > 0) && h("button", { className: "btn main", onclick: () => start(mode) }, "Ещё раз"),
    h("button", { className: "btn", onclick: home }, "К списку"),
    bad.length > 0 && h("h2", {}, "Ошибки"),
    bad.map(r => { const q = Q[r.id]; return h("div", { className: "err" }, h("p", {}, q.q || q.ru), h("p", { className: "mute" }, "Ваш ответ: " + r.given), h("p", {}, "Правильно: ", h("b", {}, r.right)), why(q, r.given)); }));
}
