"use strict";
/* ---------- у каждого времени и каждой формы глагола один цвет на весь сайт ----------
   Времена — заливка: sim — Simple, co — Continuous, perf — Perfect, pc — Perfect Continuous (как perf, но с чертой цвета co).
   Формы — рамка: inf — инфинитив, bare — инфинитив без to (пунктир), ing — герундий.
   Зелёный и красный заняты: это «верно» и «неверно». */
const TIME = "(?:(?:Present|Past|Future) )?", END = "(?![\\p{L}])";
const TERMS = [
  ["pc", TIME + "Perfect [Cc]ontinuous" + END],
  ["perf", TIME + "Perfect" + END],
  ["co", TIME + "Continuous" + END],
  ["sim", TIME + "Simple" + END],
  ["ing", "[Gg]erunds?" + END + "|[Гг]ерунди\\p{L}*"],
  ["bare", "[Bb]are infinitives?" + END + "|[Ии]нфинитив\\p{L}* без to" + END],
  ["inf", "[Ii]nfinitives?" + END + "|[Ии]нфинитив\\p{L}*"],
];
const TERM = new RegExp("(?<!\\p{L})(?:" + TERMS.map(([k, re]) => `(?<${k}>${re})`).join("|") + ")", "gu");
const kindOf = m => TERMS.find(([k]) => m.groups[k])[0];
const kinds = s => [...new Set([...s.matchAll(TERM)].map(kindOf))];

// красит названия форм во всех текстах внутри el
function paint(el) {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes) {
    const parts = []; let at = 0;
    for (const m of n.data.matchAll(TERM)) { parts.push(n.data.slice(at, m.index), h("span", { className: "t", "data-c": kindOf(m) }, m[0])); at = m.index + m[0].length; }
    if (at) n.replaceWith(...parts, n.data.slice(at));
  }
  return el;
}

// список глаголов через запятую -> отдельные плашки; запятые в скобках не считаются
function chips(li) {
  const i = li.querySelector("div > i:only-child"), words = i ? i.textContent.split(/,\s*(?![^(]*\))/) : [];
  if (words.length < 5) return;
  li.parentNode.replaceWith(h("div", { className: "chips" }, words.map(w => h("span", {}, w))));
}

// заметка: каждый раздел h3 — карточка, строка таблицы и примеры в ней — цвета своей формы, без формы — серые
function colorNote(body) {
  for (const t of body.querySelectorAll("h3")) {
    const k = kinds(t.textContent), box = h("section", { className: "card", "data-c": k.length > 1 ? "both" : k[0] || "" });
    t.before(box);
    while (box.nextSibling && (box.nextSibling === t || !/^H[23]$/.test(box.nextSibling.nodeName))) box.append(box.nextSibling);
    box.querySelectorAll("ul > li:only-child").forEach(chips);
    if (k.length > 1) for (const m of box.querySelectorAll("mark")) {
      const s = m.textContent; m.dataset.c = s.includes("/") ? "" : / to( |$)/.test(s) ? "inf" : /ing$/.test(s) ? "ing" : "";
    }
  }
  for (const tr of body.querySelectorAll("tbody tr")) {
    const s = tr.cells[0].textContent.replace(/^(For )?(passive )?/, ""), m = s.matchAll(TERM).next().value;
    if (m?.index === 0) tr.dataset.c = kindOf(m);
  }
  for (const m of body.querySelectorAll("mark")) if (m.textContent.startsWith("NOTE")) m.dataset.c = "";
  return paint(body);
}

const LEGEND = { sim: ["Simple", "do, did, will do"], co: ["Continuous", "be doing"], perf: ["Perfect", "have done"], pc: ["Perfect Continuous", "have been doing"], inf: ["Infinitive", "to do"], bare: ["Bare infinitive", "do, без to"], ing: ["Gerund", "doing"] };
function legend(body) {
  const used = Object.keys(LEGEND).filter(k => body.querySelector(`.t[data-c="${k}"]`));
  return used.length > 1 && h("div", { className: "legend" }, used.map(k => h("div", {}, h("span", { className: "t", "data-c": k }, LEGEND[k][0]), " " + LEGEND[k][1])));
}
