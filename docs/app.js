"use strict";
const KEY = "english-exam-trainer:v1";
const MIX = 20, EXAM_PARTS = 5, EXAM_SIZE = 10;
const app = document.getElementById("app");

/* ---------- банк вопросов ---------- */
const Q = {};       // id -> вопрос
const PARTS = [];   // {id, kind, title, ids}
for (const s of GRAMMAR) {
  const ids = s.q.map((q, i) => { const id = `${s.id}-${i}`; Q[id] = { ...q, note: q.note || s.note, id, part: s.id, kind: "g" }; return id; });
  PARTS.push({ id: s.id, kind: "g", title: s.title, ids });
}
const VOC = [];
const bare = v => v.w.replace(v.pos === "v" ? /^to (be )?/ : v.pos === "n" ? /^(an?|the) / : /^$/, "");   // без артикля и to
const gapless = s => s.replace(" … ", " ");
const MEANING = {};   // неверный вариант -> его значение
const WRONG = {};     // слово -> {gap: варианты к примеру, def: варианты к определению}
for (const line of OPTIONS.trim().split("\n")) {
  const [gap, def] = line.split("||"), [w, ...rest] = gap.split("|");
  const read = a => a.map(x => { const [t, ru] = x.split("="); if (ru) MEANING[gapless(t)] ??= ru; return t; });
  const g = read(rest); WRONG[w] = { gap: g, def: def ? read(def.split("|")) : g.map(gapless) };
}
for (const s of WORDS) {
  const ids = [];
  for (const line of s.raw.trim().split("\n")) {
    const [w, pos, ru, def, ex] = line.split("|").map(x => x.trim());
    const e = { w, pos, ru, def, ex, part: s.id }; VOC.push(e);
    const keep = /^(I\b|GDP)/.test(w), blank = ex.replace(/\b(an?) \{/gi, "$1(n) {").replace(/\ban\(n\)/gi, x => x[0] + "(n)").replace(/\{.+?\}/g, "___");
    const ans = [...ex.matchAll(/\{(.+?)\}/g)].map(x => x[1]).join(" … ").replace(/^./, c => keep ? c : c.toLowerCase());
    const info = `${w} — ${ru}. ${ex.replace(/[{}]/g, "")}`, base = `${s.id}:${w}`;
    Q[base + ":d"] = { id: base + ":d", part: s.id, kind: "w", def: true, word: e, q: def, right: bare(e), e: info };
    Q[base + ":t"] = { id: base + ":t", part: s.id, kind: "w", word: e, q: blank, right: ans, e: info };
    ids.push(base + ":d", base + ":t");
  }
  PARTS.push({ id: s.id, kind: "w", extra: !!s.extra, title: s.title, ids });
}
for (const v of VOC) MEANING[bare(v)] = v.ru;
// варианты ответа, первый — верный; если к слову нет строки в options.js, берём случайные слова той же части речи
function choices(q) {
  if (q.kind === "g") return q.o;
  const w = WRONG[q.word.w];
  return [q.right, ...(w ? (q.def ? w.def : w.gap) : shuffle(VOC.filter(v => v.pos === q.word.pos && v !== q.word)).slice(0, 3).map(bare))];
}

/* ---------- прогресс ---------- */
let S = load(), saveFailed = false;
function blank() { return { st: {}, miss: {}, ses: {}, exam: null, best: null, last: null }; }
function load() { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return blank(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); saveFailed = false; } catch { saveFailed = true; } }
// S.miss — история ошибок, не стирается после верного ответа: id -> {n: сколько раз, g: последний неверный ответ, t: когда}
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

/* ---------- навигация: у каждого экрана свой адрес после #, поэтому работают «назад» и «вперёд» ---------- */
history.scrollRestoration = "manual";
const here = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ""; } };
const trail = [], scrolls = {};
let move = null, left = null;   // left — экран с вопросом или разбором, с которого ушли читать правило
function go(r, how = "new") {
  if (here() === r) return render(r);
  move = how; const url = "#" + encodeURI(r);
  how === "replace" ? location.replace(url) : (location.hash = url);
}
const up = r => trail.at(-2) === r ? history.back() : go(r);
function read(r) { left = { r: here(), nodes: [...app.childNodes] }; go(r); }
const unread = () => left && h("button", { className: "btn main stick", onclick: () => trail.at(-2) === left.r ? history.back() : go(left.r, "back") }, "← Вернуться к вопросу");
function route() {
  const r = here(), how = move || "back"; move = null;
  if (trail.length) scrolls[trail.at(-1)] = scrollY;
  if (how === "back" && trail.at(-2) === r) trail.pop(); else if (how === "replace") trail[Math.max(trail.length - 1, 0)] = r; else trail.push(r);
  if (how === "back" && left?.r === r) { app.replaceChildren(...left.nodes); } else render(r);
  if (how === "back") scrollTo(0, scrolls[r] || 0);
}
function render(r) {
  const [name, ...rest] = r.split("/"), arg = rest[0], known = Object.hasOwn(NAMES, arg) || PARTS.some(p => p.id === arg) || /^exam-[0-4]$/.test(arg);
  if (name === "quiz" && known) { left = null; return start(arg); }
  if (name === "result" && known) { left = null; return showResult(arg); }
  if (name === "exam") return examHome();
  if (name === "progress") return transfer();
  if (name === "report") return report();
  if (name === "grammar") return Object.hasOwn(NOTES, arg) ? note(arg) : notesHome();
  if (name === "words") { const p = PARTS.find(p => p.id === arg && p.kind === "w"); return p ? words(p, rest.slice(1).join("/")) : wordsHome(); }
  home();
}

/* ---------- экраны ---------- */
function active(mode) {
  const s = S.ses[mode]; if (!s) return null;
  if (s.ids.some(id => !Q[id]) || s.i >= s.ids.length) { delete S.ses[mode]; return null; }
  return s;
}
function start(mode) {
  if (!active(mode)) { const ids = makeIds(mode); if (!ids.length) return go("", "replace"); S.ses[mode] = { ids, i: 0, res: [] }; save(); }
  ask(mode);
}
function home() {
  left = null;
  const total = Object.keys(Q).length, ok = Object.keys(Q).filter(done).length, er = mistakes().length;
  const cont = m => { const s = active(m); return s ? `продолжить: ${s.i + 1} из ${s.ids.length}` : ""; };
  const part = p => {
    const d = p.ids.filter(done).length;
    return h("button", { className: "btn part", onclick: () => go("quiz/" + p.id) },
      h("div", { className: "row" }, h("b", {}, p.title), h("span", { className: "mute" }, `${d}/${p.ids.length}`)),
      cont(p.id) && h("span", { className: "mute" }, cont(p.id)), bar(d / p.ids.length));
  };
  show(
    h("h1", {}, "English exam trainer"),
    h("p", { className: "mute" }, `Верно решено ${ok} из ${total}`), bar(ok / total),
    saveFailed && h("p", { className: "fb no" }, "Браузер не даёт сохранять прогресс. Выйдите из приватного режима."),
    h("h2", {}, "Вперемешку"),
    h("button", { className: "btn main", onclick: () => go("quiz/mix") }, `${MIX} вопросов: грамматика и слова`, cont("mix") && ` (${cont("mix")})`),
    h("button", { className: "btn", disabled: !er && !active("err"), onclick: () => go("quiz/err") }, er || active("err") ? `Работа над ошибками: ${er}` : "Ошибок для повторения нет"),
    h("button", { className: "btn", onclick: () => go("report") }, "Экспорт отчёта об ошибках"),
    h("button", { className: "btn", onclick: () => go("exam") }, `Пробный экзамен: ${EXAM_PARTS} частей по ${EXAM_SIZE} вопросов`,
      h("div", { className: "mute" }, `Пройдено частей: ${S.exam ? S.exam.res.filter(Boolean).length : 0} из ${EXAM_PARTS}`, S.best != null && ` · лучший результат ${S.best}%`)),
    h("h2", {}, "Повторить материал"),
    h("button", { className: "btn", onclick: () => go("grammar") }, "Грамматика", h("div", { className: "mute" }, `Правила, примеры и вопросы для самопроверки, тем: ${Object.keys(NOTES).length}`)),
    h("button", { className: "btn", onclick: () => go("words") }, "Слова", h("div", { className: "mute" }, `Перевод и примеры употребления, слов: ${VOC.length}`)),
    h("h2", {}, "Тест: грамматика"), PARTS.filter(p => p.kind === "g").map(part),
    h("h2", {}, "Тест: слова к экзамену"), PARTS.filter(p => p.kind === "w" && !p.extra).map(part),
    h("h2", {}, "Тест: остальной словарь"), PARTS.filter(p => p.extra).map(part),
    h("button", { className: "link", onclick: () => go("progress") }, "Перенести или сбросить прогресс"));
}
// кнопка, которая срабатывает со второго нажатия
function sureBtn(text, ask, act) {
  let sure = false;
  return h("button", { className: "btn", onclick: e => { if (sure) return act(); sure = true; e.currentTarget.classList.add("no"); e.currentTarget.textContent = ask; } }, text);
}
function examHome() {
  const x = exam(), res = x.res.filter(Boolean), ok = res.flat().filter(r => r.ok).length, n = res.flat().length;
  const began = n > 0 || x.ids.some((_, k) => active("exam-" + k));
  show(h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Назад", onclick: () => up("") }, "×"), h("b", {}, "Пробный экзамен")),
    n > 0 && res.length === EXAM_PARTS ? [h("p", { className: "score" }, Math.round(ok / n * 100) + "%"), h("p", {}, `Экзамен пройден. Верно ${ok} из ${n}`)]
      : h("p", { className: "mute" }, "Ответы показываются в конце каждой части. Можно выйти в любой момент и продолжить позже."),
    x.ids.map((ids, k) => {
      const m = "exam-" + k, d = x.res[k], s = active(m);
      return h("button", { className: "btn part", onclick: () => go((d ? "result/" : "quiz/") + m) },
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
  show(h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Назад", onclick: () => up("") }, "×"), h("b", {}, "Прогресс")),
    h("p", {}, "Прогресс хранится только в этом браузере. Скопируйте код, чтобы перенести его на другое устройство."),
    out, h("button", { className: "btn", onclick: async () => { out.select(); try { await navigator.clipboard.writeText(out.value); msg.textContent = "Код скопирован."; } catch { msg.textContent = "Код выделен, скопируйте его вручную."; } } }, "Скопировать код"),
    inp, h("button", { className: "btn", onclick: () => {
      try { const d = JSON.parse(inp.value); if (!d || typeof d.st !== "object" || typeof d.ses !== "object" || !d.st || !d.ses) throw 0; S = { ...blank(), ...d }; save(); up(""); }
      catch { msg.textContent = "Код не подошёл. Проверьте, что он вставлен целиком."; } } }, "Загрузить код"),
    msg, sureBtn("Сбросить весь прогресс", "Точно стереть? Нажмите ещё раз", () => { S = blank(); save(); up(""); }));
}

// объяснение к ответу, значение ошибочно выбранного слова и ссылка на правило или слово
function why(q, given, ok) {
  const ru = q.kind === "w" && !ok && MEANING[gapless(given)];
  const text = h("p", {}, q.kind === "g" && h("b", {}, "Почему: "), q.e);
  return [q.kind === "g" ? paint(text) : text, ru && h("p", {}, `А «${given}» — ${ru}.`),
    h("button", { className: "link", onclick: () => read(q.kind === "g" ? "grammar/" + q.note : `words/${q.part}/${q.word.w}`) }, q.kind === "g" ? "Открыть правило" : "Открыть слово")];
}
function ask(mode) {
  left = null;
  const s = S.ses[mode], q = Q[s.ids[s.i]], ex = isExam(mode), opts = choices(q), right = opts[0];
  const foot = h("div", { "aria-live": "polite" }), body = h("div");
  const next = () => s.i >= s.ids.length ? finish(mode) : ask(mode);
  const lead = q.kind === "g" ? "Выберите ответ" : q.def ? "Какое слово подходит к определению?" : `Выберите слово: ${q.word.ru}`;
  body.append(...shuffle(opts).map(x => h("button", { className: "btn", onclick: e => {
    const ok = x === right;
    body.querySelectorAll("button").forEach(b => b.disabled = true);
    S.st[q.id] = ok ? 1 : 0; if (!ok) S.miss[q.id] = { n: (S.miss[q.id]?.n || 0) + 1, g: x, t: Date.now() }; s.res.push({ id: q.id, ok, given: x, right }); s.i++; save();
    if (ex) return next();
    e.currentTarget.classList.add(ok ? "ok" : "no");
    if (!ok) [...body.children].find(b => b.textContent === right).classList.add("ok");
    const nx = h("button", { className: "btn main", onclick: next }, s.i >= s.ids.length ? "Результат" : "Дальше");
    foot.append(h("div", { className: "fb " + (ok ? "ok" : "no") }, h("strong", {}, ok ? "Верно" : "Неверно"), !ok && h("p", {}, "Правильно: " + right), why(q, x, ok)), nx);
    nx.focus({ preventScroll: true }); nx.scrollIntoView({ block: "nearest" });
  } }, x)));
  show(h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Выйти, прогресс сохранится", onclick: () => up(ex ? "exam" : "") }, "×"), bar(s.i / s.ids.length), h("span", { className: "mute" }, `${s.i + 1}/${s.ids.length}`)),
    h("p", { className: "mute" }, lead), h("p", { className: "q" }, q.q), body, foot);
}
function finish(mode) {
  const { res } = S.ses[mode];
  if (isExam(mode)) {
    const x = S.exam; x.res[mode.slice(5)] = res;
    if (x.res.every(Boolean)) { const a = x.res.flat(); S.best = Math.max(S.best ?? 0, Math.round(a.filter(r => r.ok).length / a.length * 100)); }
  } else S.last = { mode, res };
  delete S.ses[mode]; save(); go("result/" + mode, "replace");
}
function showResult(mode) {
  const ex = isExam(mode), res = ex ? exam().res[mode.slice(5)] : S.last?.mode === mode && S.last.res;
  if (!res) return go(ex ? "exam" : "", "replace");
  const ok = res.filter(r => r.ok).length, bad = res.filter(r => !r.ok && Q[r.id]);
  show(h("h1", {}, title(mode)), h("p", { className: "score" }, Math.round(ok / res.length * 100) + "%"), h("p", {}, `Верно ${ok} из ${res.length}`),
    ex ? h("button", { className: "btn main", onclick: () => up("exam") }, "К частям экзамена")
      : (mode !== "err" || mistakes().length > 0) && h("button", { className: "btn main", onclick: () => go("quiz/" + mode, "replace") }, "Ещё раз"),
    h("button", { className: "btn", onclick: () => up("") }, "К списку"),
    bad.length > 0 && h("button", { className: "btn", onclick: () => go("report") }, "Экспорт отчёта об ошибках"),
    bad.length > 0 && h("h2", {}, "Ошибки"),
    bad.map(r => { const q = Q[r.id]; return h("div", { className: "err" }, h("p", {}, q.q), h("p", { className: "mute" }, "Ваш ответ: " + r.given), h("p", {}, "Правильно: ", h("b", {}, r.right)), why(q, r.given)); }));
}
