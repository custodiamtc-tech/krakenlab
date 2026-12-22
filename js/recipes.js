/* Recipes: the list (with a search box), and one recipe at a time with its volume. Type the volume to make and
   every amount, and the volumes written in the steps, follow. The address keeps the open recipe (?r=…), so it can
   be bookmarked or shared. */
const R_LIST = BT.recipes || [];
const R_WEIGH_MIN_MG = 10;   // under this, a powder is hard to weigh on an ordinary balance
const R_VOL = {};            // the volume typed for each recipe while the page is open
let R_FIND = "";

// One amount, scaled: grams or milligrams, millilitres or microlitres, tablets
function rScale(it, factor) {
  const v = it.amount * factor; if (it.unit === "tablet") return `${fmt(v, v % 1 ? 1 : 0)} tablet${v === 1 ? "" : "s"}`;
  const toBase = { g: 1, mg: 0.001, mL: 1, "µL": 0.001 }[it.unit], kind = it.unit === "g" || it.unit === "mg" ? "mass" : "vol", b = v * toBase;
  if (kind === "mass") return b >= 1 ? `${fmt(b, b >= 100 ? 1 : 2)} g` : `${fmt(b * 1000, 1)} mg`;
  return b >= 1 ? `${fmt(b, b >= 100 ? 0 : 2)} mL` : `${fmt(b * 1000, 1)} µL`;
}
// The steps, with the volumes that follow the volume made: {V} is the volume, {v:0.8} 80% of it
function rVolText(ml) { return ml >= 1000 ? `${+(ml / 1000).toFixed(2)} L` : ml >= 1 ? `${+ml.toFixed(ml < 10 ? 2 : ml < 100 ? 1 : 0)} mL` : `${+(ml * 1000).toFixed(0)} µL`; }
function rSteps(r, factor) {
  const V = (r.baseMl || 0) * (isFinite(factor) && factor > 0 ? factor : 1);
  return String(r.steps || "").replace(/\{V\}/g, () => rVolText(V)).replace(/\{v:([\d.]+)\}/g, (m, f) => rVolText(V * num(f)));
}
function rRows(r, factor) {
  const third = r.items.some(it => it.final);
  return r.items.map(it => { const ok = isFinite(factor) && factor > 0;
    const mg = ok && it.amount > 0 ? ({ g: 1000, mg: 1 }[it.unit] || 0) * it.amount * factor : 0;
    const name = esc(it.name);
    return `<tr class="${it.optional ? "dim" : ""}"><td>${name}${it.optional ? ' <span class="note">(optional)</span>' : ""}</td><td class="num${it.conc && it.conc.length > 18 ? " long" : ""}">${it.conc ? esc(it.conc) : ok ? rScale(it, factor) : "–"}</td>${third
      ? `<td class="note">${it.final ? "→ " + esc(it.final) : ""}${mg > 0 && mg < R_WEIGH_MIN_MG ? ` <span class="chip warn">hard to weigh: make more, or a stock</span>` : ""}</td>` : ""}</tr>`; }).join("");
}

function rOpen() { return R_LIST.find(r => r.id === new URLSearchParams(location.search).get("r")) || null; }
function rMatch(r) { if (!R_FIND) return true; const q = R_FIND.toLowerCase();
  return [r.name, r.section, ...r.items.map(i => i.name)].join(" ").toLowerCase().includes(q); }

function rListHTML() {
  const shown = R_LIST.filter(rMatch);
  return `<div class="card noprint"><label class="field find">Find a recipe<input id="r-find" type="search" value="${esc(R_FIND)}" placeholder="e.g. RIPA, TAE, Tris" autocomplete="off"></label>
    <p class="note">${R_LIST.length} recipes. Open one and type the volume to make: the amounts follow.</p></div>
    ${shown.length ? `<div class="card pick">${groupBy(shown, r => r.section).map(([sec, list]) => `<h3>${esc(sec)}</h3>
      <ul>${list.map(r => `<li><a href="?r=${encodeURIComponent(r.id)}" data-r="${esc(r.id)}">${esc(r.name)}</a></li>`).join("")}</ul>`).join("")}</div>`
      : `<div class="card"><p class="note">No recipe matches.</p></div>`}`;
}
function rOneHTML(r) {
  const target = R_VOL[r.id] ?? r.baseMl, factor = r.baseMl ? num(target) / r.baseMl : 1;
  const usedIn = (BT.protocols || []).filter(p => (p.recipes || []).includes(r.id));
  return `<a class="back noprint" href="recipes.html" data-r="">← All recipes</a>
  <div class="card" data-print-title="${esc(r.name)}">
    <div class="card-head"><h2>${esc(r.name)}</h2><span class="note">${esc(r.section)}</span></div>
    ${r.baseMl ? `<label class="field">Volume to make<span class="vol"><input id="r-vol" inputmode="decimal" value="${esc(target)}" aria-label="Volume to make, mL"> mL</span></label>` : ""}
    <div class="table-wrap"><table class="recipe-items"><tbody id="r-rows">${rRows(r, factor)}</tbody></table></div>
    <p id="r-steps">${esc(rSteps(r, factor))}</p>
    ${r.storage ? `<p class="note">Storage: ${esc(r.storage)}</p>` : ""}
    ${r.check ? `<div class="callout warn"><b>To check:</b> ${esc(r.check)}</div>` : ""}
    ${r.source ? `<p class="note">Source: ${esc(r.source)}</p>` : ""}
    ${usedIn.length ? `<p class="note">Used in: ${usedIn.map(p => `<a href="protocols.html?p=${encodeURIComponent(p.id)}">${esc(p.name)}</a>`).join(", ")}</p>` : ""}
    <div class="actions noprint"><button type="button" id="r-print">Print</button>${r.baseMl ? `<button type="button" id="r-reset">Back to ${esc(r.baseMl)} mL</button>` : ""}</div>
  </div>`;
}

function rRender() {
  const r = rOpen(), page = $("#page");
  page.innerHTML = r ? rOneHTML(r) : rListHTML();
  document.title = r ? `${r.name} · Recipes` : "Recipes";
  if (r && r.baseMl) {
    $("#r-vol").addEventListener("input", e => { R_VOL[r.id] = e.target.value; const f = num(e.target.value) / r.baseMl;
      $("#r-rows").innerHTML = rRows(r, f); $("#r-steps").textContent = rSteps(r, f); });
    $("#r-reset").addEventListener("click", () => { delete R_VOL[r.id]; rRender(); });
  }
  if (r) $("#r-print").addEventListener("click", () => window.print());
  const f = $("#r-find"); if (f) f.addEventListener("input", () => { const pos = f.selectionStart; R_FIND = f.value.trim(); rRender(); const g = $("#r-find"); g.focus(); g.setSelectionRange(pos, pos); });
}
// open a recipe (or go back to the list) without reloading; the back button of the phone works too
document.addEventListener("click", e => { const a = e.target.closest("a[data-r]"); if (!a) return; e.preventDefault();
  history.pushState(null, "", a.dataset.r ? "?r=" + encodeURIComponent(a.dataset.r) : location.pathname); rRender(); window.scrollTo(0, 0); });
window.addEventListener("popstate", rRender);
rRender();
