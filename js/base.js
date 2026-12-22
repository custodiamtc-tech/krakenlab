/* Shared by the recipes, protocols, solutions and links pages: small helpers and the line at the top of a
   printout (the page, the item and the date). */
const $ = (s, r = document) => r.querySelector(s);
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
// "1,25" and "1.25" are both read as 1.25
function num(v) { if (v === null || v === undefined || v === "") return NaN; if (typeof v === "number") return v; const n = parseFloat(String(v).trim().replace(",", ".")); return isFinite(n) ? n : NaN; }
function fmt(v, d = 2) { return isFinite(v) ? Number(v).toFixed(d) : "–"; }
function toast(msg) { const t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2400); }
// a group of things by a key, keeping the order in which the keys first appear
function groupBy(list, key) { const m = new Map(); list.forEach(x => { const k = key(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); return [...m]; }

window.addEventListener("beforeprint", () => {
  const h = $(".printhead"); if (!h) return;
  const d = new Date(), z = n => String(n).padStart(2, "0"), cur = $("[data-print-title]");
  h.textContent = ["KRAKENLAB", ($("header.top h1") || {}).textContent, cur ? cur.dataset.printTitle : "", `printed ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`].filter(Boolean).join(" · ");
});
