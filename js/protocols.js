/* Protocols: the list by category, and one protocol at a time with a timer on every timed step. A timer counts
   from the moment it is started, so it stays right even if the phone sleeps; while one runs the screen is kept on
   (where the browser allows it). At the end: a short beep and a message.
   The text format, one line each:
     ## Section title | timing      a section (timing optional)
     12. text   or   - text         a step; two spaces in front for a sub-item
     ! text                         caution
     CRITICAL STEP text             critical step
     PAUSE POINT text               pause point
     OPTIONAL: text                 optional step
     > text                         note
     | a | b |                      table row (the first row is the header)
     anything else                  paragraph
   Durations in a step ("15 min", "2 hr", "30 s", "8–10 min") get a timer. */
const P_LIST = BT.protocols || [];
const P_DUR = /(\d+(?:[.,]\d+)?)(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?\s*(seconds|second|secs|sec|s|minutes|minute|mins|min|hours|hour|hrs|hr|h)\b/i;
// the first duration in a text, in seconds (the lower end of a range); "300 × g" is not a time
function pDuration(text) {
  const m = String(text).replace(/\d+\s*[x×]\s*g\b/gi, "").match(P_DUR); if (!m) return 0;
  const v = parseFloat(m[1].replace(",", ".")), u = m[2].toLowerCase();
  return Math.round(v * (u.startsWith("h") ? 3600 : u.startsWith("m") ? 60 : 1));
}
function pParse(text) {
  const sections = [{ title: "", timing: "", items: [] }];
  let table = null;
  String(text || "").replace(/\r/g, "").split("\n").forEach(raw => {
    const line = raw.replace(/\s+$/, ""), t = line.trim(), items = () => sections[sections.length - 1].items;
    if (!t) { table = null; return; }
    if (t.startsWith("|")) {
      const cells = t.replace(/^\||\|$/g, "").split("|").map(c => c.trim());
      if (!table) { table = { kind: "table", head: cells, rows: [] }; items().push(table); } else table.rows.push(cells);
      return;
    }
    table = null;
    let m;
    if ((m = t.match(/^##\s+(.*)$/))) { const [title, timing] = m[1].split("|").map(s => s.trim()); sections.push({ title, timing: timing || "", items: [] }); return; }
    if (t.startsWith("!")) return items().push({ kind: "caution", text: t.replace(/^!\s*(CAUTION\s*)?/i, "") });
    if (/^CRITICAL STEP\b/i.test(t)) return items().push({ kind: "critical", text: t.replace(/^CRITICAL STEP\s*/i, "") });
    if (/^PAUSE POINT\b/i.test(t)) return items().push({ kind: "pause", text: t.replace(/^PAUSE POINT\s*/i, "") });
    if (/^OPTIONAL:/i.test(t)) return items().push({ kind: "optional", text: t.replace(/^OPTIONAL:\s*/i, "") });
    if (t.startsWith(">")) return items().push({ kind: "note", text: t.replace(/^>\s*/, "") });
    if ((m = t.match(/^(\d+)\.\s+(.*)$/)) || (m = t.match(/^[-•]\s+(.*)$/))) {
      const n = m.length === 3 ? m[1] : "", body = m.length === 3 ? m[2] : m[1];
      return items().push({ kind: "step", num: n, sub: /^\s{2,}/.test(line), text: body, sec: pDuration(body) });
    }
    items().push({ kind: "para", text: t });
  });
  return sections.filter((s, i) => i > 0 || s.items.length);
}
const pClock = s => s >= 3600 ? `${Math.floor(s / 3600)} h${s % 3600 ? " " + Math.round(s % 3600 / 60) + " min" : ""}` : s >= 60 ? `${Math.floor(s / 60)} min${s % 60 ? " " + (s % 60) + " s" : ""}` : `${s} s`;
function pBodyHTML(p) {
  const label = { caution: "⚠ Caution", critical: "Critical step", pause: "Pause point", optional: "Optional", note: "" };
  return pParse(p.text).map((s, si) => `<section class="proto-sec">
    ${s.title ? `<h3 class="proto-h">${esc(s.title)}${s.timing ? `<span class="chip info">${esc(s.timing)}</span>` : ""}</h3>` : ""}
    ${s.items.map((it, ii) => {
      if (it.kind === "step") { const k = `${si}-${ii}`, run = P_TIMERS[k];
        return `<div class="proto-step${it.sub ? " sub" : ""}"><span class="pn">${esc(it.num ? it.num + "." : "•")}</span><span>${esc(it.text)}</span>
          ${it.sec ? `<button type="button" class="noprint timer${run ? " running" : ""}" data-k="${k}" data-sec="${it.sec}">${run ? "…" : "Start " + pClock(it.sec)}</button>` : ""}</div>`; }
      if (it.kind === "table") return `<div class="table-wrap"><table><thead><tr>${it.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${it.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      if (it.kind === "para") return `<p>${esc(it.text)}</p>`;
      const cls = { caution: "callout bad", critical: "callout warn", pause: "callout", optional: "callout", note: "note" }[it.kind];
      return `<div class="${cls}">${label[it.kind] ? `<b>${label[it.kind]}</b>${it.text ? " " : ""}` : ""}${esc(it.text)}</div>`;
    }).join("")}
  </section>`).join("");
}

// ---- timers: one per step, counted from the start time; a second tap asks before it stops ----
const P_TIMERS = {};
let P_LOCK = null;
async function pKeepAwake() {
  const want = Object.keys(P_TIMERS).length > 0 && document.visibilityState === "visible";
  try { if (want && !P_LOCK && "wakeLock" in navigator) { P_LOCK = await navigator.wakeLock.request("screen"); P_LOCK.addEventListener("release", () => { P_LOCK = null; }); }
        else if (!want && P_LOCK) { await P_LOCK.release(); P_LOCK = null; } } catch {}
}
let P_AUDIO = null;
function pAudio() { try { P_AUDIO = P_AUDIO || new (window.AudioContext || window.webkitAudioContext)(); if (P_AUDIO.state === "suspended") P_AUDIO.resume(); } catch {} }
function pBeep() { try { pAudio(); [0, 0.6, 1.2].forEach(t => { const o = P_AUDIO.createOscillator(); o.connect(P_AUDIO.destination); o.frequency.value = 880; o.start(P_AUDIO.currentTime + t); o.stop(P_AUDIO.currentTime + t + 0.35); }); } catch {} }
function pTick() {
  Object.entries(P_TIMERS).forEach(([k, t]) => {
    const left = Math.max(0, Math.round((t.end - Date.now()) / 1000)), b = $(`button.timer[data-k="${k}"]`);
    if (b) b.textContent = left ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} (stop)` : "Done";
    if (!left) { delete P_TIMERS[k]; if (b) b.classList.remove("running"); toast("Step finished"); pBeep(); if (navigator.vibrate) navigator.vibrate(400); pKeepAwake(); }
  });
}
setInterval(pTick, 250);
async function pTimer(b) {
  const k = b.dataset.k, sec = +b.dataset.sec;
  if (P_TIMERS[k]) { if (!await ask("Stop this timer?", "Stop the timer", "Keep it running") || !P_TIMERS[k]) return; delete P_TIMERS[k]; b.classList.remove("running"); b.textContent = "Start " + pClock(sec); }
  else { pAudio(); P_TIMERS[k] = { end: Date.now() + sec * 1000 }; b.classList.add("running"); pTick(); }
  pKeepAwake();
}
document.addEventListener("visibilitychange", pKeepAwake);

function pOpen() { return P_LIST.find(p => p.id === new URLSearchParams(location.search).get("p")) || null; }
let P_OPEN_ID = null;
function pRender() {
  const p = pOpen(), page = $("#page"); P_OPEN_ID = p ? p.id : null;
  Object.keys(P_TIMERS).forEach(k => delete P_TIMERS[k]); pKeepAwake();
  if (!p) {
    page.innerHTML = `<div class="card noprint"><p class="note">${P_LIST.length} protocols. Open one: every timed step has a timer. A timer rings only while its page is open on the screen; the screen is kept on while one runs.</p></div>
      <div class="card pick">${groupBy(P_LIST, x => x.category || "Other").map(([c, list]) => `<h3>${esc(c)}</h3>
        <ul>${list.map(x => `<li><a href="?p=${encodeURIComponent(x.id)}" data-p="${esc(x.id)}">${esc(x.name)}</a></li>`).join("")}</ul>`).join("")}</div>`;
    document.title = "Protocols"; return;
  }
  const recipes = (p.recipes || []).map(id => (BT.recipes || []).find(r => r.id === id)).filter(Boolean);
  page.innerHTML = `<a class="back noprint" href="protocols.html" data-p="">← All protocols</a>
    <div class="card" data-print-title="${esc(p.name)}">
      <div class="card-head"><h2>${esc(p.name)}</h2><span class="note">${esc(p.category || "")}</span></div>
      ${pParse(p.text).some(s => s.items.some(it => it.sec)) ? `<p class="note noprint">A timer rings only while this page is open on the screen; the screen is kept on while one runs. Reloading the page stops it.</p>` : ""}
      ${recipes.length ? `<p class="note">Recipes: ${recipes.map(r => `<a href="recipes.html?r=${encodeURIComponent(r.id)}">${esc(r.name)}</a>`).join(" · ")}</p>` : ""}
      ${pBodyHTML(p)}
      <div class="actions noprint"><button type="button" id="p-print">Print</button></div>
    </div>`;
  document.title = `${p.name} · Protocols`;
  $("#p-print").addEventListener("click", () => window.print());
}
const pLeave = () => ask("A timer is running. Leave this protocol and stop it?", "Leave and stop it", "Stay here");
document.addEventListener("click", async e => {
  const b = e.target.closest("button.timer"); if (b) return pTimer(b);
  const a = e.target.closest("a[data-p]"); if (!a) return; e.preventDefault();
  if (Object.keys(P_TIMERS).length && !await pLeave()) return;
  history.pushState(null, "", a.dataset.p ? "?p=" + encodeURIComponent(a.dataset.p) : location.pathname); pRender(); window.scrollTo(0, 0);
});
// the phone's Back button: ask before a running timer is lost; staying puts the protocol's address back
window.addEventListener("popstate", () => {
  const open = P_OPEN_ID, to = location.href;
  if (!Object.keys(P_TIMERS).length || !open) return pRender();
  history.pushState(null, "", "?p=" + encodeURIComponent(open));
  pLeave().then(yes => { if (yes) { history.replaceState(null, "", to); pRender(); } });
});
// leaving the page (a recipe link, the home link, closing the tab) while a timer runs: the browser asks first
window.addEventListener("beforeunload", e => { if (Object.keys(P_TIMERS).length) { e.preventDefault(); e.returnValue = ""; } });
pRender();
