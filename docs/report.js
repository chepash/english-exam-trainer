"use strict";
/* ---------- отчёт об ошибках: готовое сообщение для ИИ-ассистента ---------- */
const REPORT_MAX = 60;   // больше ошибок в одно сообщение не кладём, чтобы оно помещалось в чат
const rightOf = q => q.kind === "g" ? q.o[0] : q.right;
// история ошибок: S.miss, а для ответов, данных до её появления, — последний тест, экзамен и текущие ошибки
function missed() {
  const all = {};
  for (const id of mistakes()) all[id] = { n: 1, t: 0 };
  for (const r of [...(S.last?.res || []), ...(S.exam?.res || []).filter(Boolean).flat()]) if (!r.ok) all[r.id] = { n: 1, g: r.given, t: 0 };
  Object.assign(all, S.miss);
  return Object.entries(all).filter(([id]) => Q[id]).map(([id, m]) => ({ ...m, q: Q[id], open: wrong(id) })).sort((a, b) => b.open - a.open || b.n - a.n || b.t - a.t);
}
// ассистент не знает ни тренажёра, ни уроков, поэтому в тексте только сами вопросы и ответы, без названий разделов
function reportText(list) {
  const cut = list.slice(0, REPORT_MAX);
  const item = ({ q, g, n, open }, i) => [`${i + 1}. ${q.kind === "w" && q.def ? "Какое слово подходит к определению: " : ""}${q.q}`,
    `   Варианты: ${[...choices(q)].sort().join(" / ")}`, g && `   Мой ответ: ${g}`,
    `   Правильно: ${rightOf(q)}${q.kind === "w" ? ` — ${q.word.ru}` : ""}`,
    n > 1 && `   Ошибался здесь несколько раз: ${n}`, !open && "   Позже ответил верно"].filter(Boolean).join("\n");
  const block = (name, k) => { const a = cut.filter(m => m.q.kind === k); return a.length ? `\n## ${name}\n\n${a.map(item).join("\n\n")}\n` : ""; };
  return `Я учу английский и готовлюсь к экзамену. Ниже вопросы теста, в которых я ошибся. В каждом нужно было выбрать один вариант из четырёх, ___ — это пропуск. Помоги мне разобраться:

1. Сгруппируй ошибки: если несколько ошибок одного рода или на одну тему, разбирай их вместе, а не по порядку списка. Начни с самой большой группы. Одиночные ошибки разбери в конце.
2. В каждой группе коротко объясни по-русски общее правило и что именно я путаю. Затем по каждой ошибке — почему мой ответ не подходит, а правильный подходит.
3. На каждую группу и каждую одиночную ошибку приведи 6–8 разных примеров на английском с переводом. Меняй их: утверждение, отрицание и вопрос, разные лица, ситуации и слова-подсказки. Добавь пары похожих предложений, где из-за формы меняется смысл или нужен другой вариант. Для слов покажи разные контексты и типичные сочетания.
${block("Грамматика", "g")}${block("Слова", "w")}`;
}
function report() {
  const back = trail.at(-2) ?? "", top = h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Назад", onclick: () => up(back) }, "×"), h("b", {}, "Отчёт об ошибках"));
  const list = missed(), open = list.filter(m => m.open).length, text = reportText(list);
  if (!list.length) return show(top, h("p", {}, "Ошибок пока нет. Когда они появятся в тестах, здесь будет отчёт."));
  const out = h("textarea", { rows: 12, readOnly: true, value: text, "aria-label": "Текст отчёта" }), msg = h("p", { role: "status" });
  const copy = async () => { try { await navigator.clipboard.writeText(text); msg.textContent = "Скопировано. Вставьте в чат с ассистентом."; } catch { out.focus(); out.select(); msg.textContent = document.execCommand("copy") ? "Скопировано. Вставьте в чат с ассистентом." : "Текст выделен, скопируйте его вручную."; } };
  const share = async () => { try { await navigator.share({ text }); } catch (e) { if (e.name !== "AbortError") msg.textContent = "Не получилось отправить. Скопируйте текст."; } };
  const file = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
    h("a", { href: url, download: `english-mistakes-${new Date().toLocaleDateString("sv")}.md` }).click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  show(top, h("p", {}, `Вопросов с ошибками: ${list.length}, из них ещё не исправлено: ${open}.`, list.length > REPORT_MAX && ` В отчёт вошли ${REPORT_MAX} самых важных.`),
    h("p", { className: "mute" }, "Скопируйте отчёт и отправьте его любому ИИ-ассистенту. В тексте уже есть просьба разобрать ошибки, объяснить правила и привести побольше разных примеров."),
    navigator.share && h("button", { className: "btn main", onclick: share }, "Поделиться"),
    h("button", { className: navigator.share ? "btn" : "btn main", onclick: copy }, "Скопировать текст"),
    h("button", { className: "btn", onclick: file }, "Скачать файл"), msg, out);
}
