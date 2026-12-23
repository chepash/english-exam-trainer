"use strict";
/* ---------- просмотр грамматики и слов ---------- */
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// разметка внутри строки: ==выделение==, ***жирный курсив***, **жирный**, *курсив*, \* — сама звёздочка
function inline(s) {
  return esc(s).replace(/\\\*/g, "\u0001").replace(/==(.+?)==/g, "<mark>$1</mark>")
    .replace(/\*\*\*(.+?)\*\*\*/g, "<b><i>$1</i></b>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>")
    .replace(/\u0001/g, "*");
}
const cell = s => s.split("<br>").map(l => l.startsWith("• ") ? `<div class="li">${inline(l.slice(2))}</div>` : `<div>${inline(l)}</div>`).join("");
// Markdown ровно в том объёме, который встречается в grammar/*.md
function markdown(src) {
  const L = src.split("\n"), out = []; let i = 0;
  const block = re => { const b = []; while (i < L.length && re.test(L[i])) b.push(L[i++]); return b; };
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim() || l === "---" || /^\[\[.*\]\]$/.test(l) || /^# /.test(l)) i++;
    else if (m = l.match(/^(##+) (.*)/)) { out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++; }
    else if (l[0] === "|") {
      const [head, , ...rows] = block(/^\|/).map(r => r.trim().slice(1, -1).split("|").map(c => c.trim()));
      out.push(`<div class="scroll"><table class="${head.length === 2 ? "pair" : ""}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>`
        + rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join("")}</tr>`).join("") + "</tbody></table></div>");
    }
    else if (l[0] === ">") {
      const b = block(/^>/).map(x => x.replace(/^> ?/, "")), hide = /^\[!success\]/.test(b[0]), html = markdown(b.slice(hide ? 1 : 0).join("\n"));
      out.push(hide ? `<details><summary>Ответы</summary>${html}</details>` : `<blockquote>${html}</blockquote>`);
    }
    else if (/^(- |\d+\. )/.test(l)) {
      const tag = l[0] === "-" ? "ul" : "ol", item = tag === "ul" ? /^- (.*)/ : /^\d+\. (.*)/, items = [];
      while (i < L.length) {
        let j = i; while (j < L.length && !L[j].trim()) j++;
        const x = L[j] || "", it = x.match(item);
        if (it && !(items.length && /^1\. /.test(x))) items.push([`<div>${inline(it[1])}</div>`]);
        else if (/^ +\S/.test(x)) items.at(-1).push(`<p>${inline(x.trim())}</p>`);
        else break;
        i = j + 1;
      }
      out.push(`<${tag}>${items.map(x => `<li>${x.join("")}</li>`).join("")}</${tag}>`);
    }
    else { out.push(`<p>${inline(l)}</p>`); i++; }
  }
  return out.join("");
}

const head = (text, back) => h("div", { className: "top" }, h("button", { className: "x", "aria-label": "Назад", onclick: () => up(back) }, "×"), h("b", {}, text));
const noteTitle = n => NOTES[n].match(/^# (.*)/m)[1];
function notesHome() {
  show(head("Грамматика", ""), NOTE_GROUPS.map(g => [h("h2", {}, g.title),
    g.notes.map(n => h("button", { className: "btn", onclick: () => go("grammar/" + n) }, noteTitle(n)))]).flat(2));
}
// в строке с заголовком Questions — кнопка, которая открывает и скрывает ответы этого раздела
function answersButton(title) {
  const ans = []; for (let el = title.nextElementSibling; el && el.nodeName !== "H2"; el = el.nextElementSibling) if (el.nodeName === "DETAILS") ans.push(el);
  if (!ans.length) return;
  const all = h("button", { className: "link", onclick: () => { const open = ans.some(d => !d.open); ans.forEach(d => d.open = open); } });
  const label = () => all.textContent = ans.some(d => !d.open) ? "Показать все ответы" : "Скрыть все ответы";
  ans.forEach(d => d.addEventListener("toggle", label)); label();
  const row = h("div", { className: "qhead" }); title.replaceWith(row); row.append(title, all);
}
function note(n) {
  const order = NOTE_GROUPS.flatMap(g => g.notes), next = order[order.indexOf(n) + 1];
  const body = colorNote(h("div", { className: "note", innerHTML: markdown(NOTES[n]) }));
  body.querySelectorAll("h2").forEach(answersButton);
  show(head("Грамматика", "grammar"), unread(), paint(h("h1", {}, noteTitle(n))), legend(body), body,
    next && h("button", { className: left ? "btn" : "btn main", onclick: () => go("grammar/" + next) }, "Дальше: " + noteTitle(next)),
    h("button", { className: "btn", onclick: () => up("grammar") }, "Ко всем темам"));
}

const MORE = {};
for (const line of EXAMPLES.trim().split("\n")) { const [w, ...ex] = line.split("|"); MORE[w] = ex; }
const examples = v => [v.ex, ...(MORE[v.w] || [])];
const wordParts = extra => PARTS.filter(p => p.kind === "w" && !!p.extra === extra);
function wordsHome() {
  const list = p => h("button", { className: "btn part", onclick: () => go("words/" + p.id) },
    h("div", { className: "row" }, h("b", {}, p.title), h("span", { className: "mute" }, `слов: ${p.ids.length / 2}`)));
  show(head("Слова", ""), h("h2", {}, "Слова к экзамену"), wordParts(false).map(list), h("h2", {}, "Остальной словарь"), wordParts(true).map(list));
}
function words(p, focus) {
  const order = [...wordParts(false), ...wordParts(true)], next = order[order.indexOf(p) + 1];
  show(head("Слова", "words"), unread(), h("h1", {}, p.title),
    VOC.filter(v => v.part === p.id).map(v => h("div", { className: "word" + (v.w === focus ? " focus" : "") }, h("b", {}, v.w), h("p", { className: "ru" }, v.ru), h("p", { className: "mute" }, v.def),
      h("ul", {}, examples(v).map(x => h("li", { innerHTML: esc(x).replace(/\{(.+?)\}/g, "<mark>$1</mark>") }))))),
    h("button", { className: left ? "btn" : "btn main", onclick: () => go("quiz/" + p.id) }, "Проверить себя по этим словам"),
    next && h("button", { className: "btn", onclick: () => go("words/" + next.id) }, "Дальше: " + next.title),
    h("button", { className: "btn", onclick: () => up("words") }, "Ко всем разделам"));
  app.querySelector(".focus")?.scrollIntoView({ block: "center" });
}
