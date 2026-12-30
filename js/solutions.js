/* Solutions and dilutions: the screen. Six calculators, each with Copy and Print: a solution from a powder,
   diluting a stock (C₁V₁ = C₂V₂), a serial dilution, a dilution series from your own concentrations (with a
   solvent held constant), unit conversion with amount ↔ moles, and a buffer from several stocks. Molecular weights:
   the compound list, or typed. Stocks: the recipes that are single stock solutions (NaCl 5 M, SDS 10% …). Nothing is saved.
   Calculations: sol.js (SOL). */
/* ---------- settings ---------- */
const SL_CONC_MOLAR = ["M", "mM", "µM", "nM", "pM"];
const SL_CONC_MASS = ["% w/v", "g/L", "mg/mL", "µg/mL", "ng/µL", "ng/mL"];
const SL_CONC_ALL = [...SL_CONC_MOLAR, ...SL_CONC_MASS, "% v/v", "×"];
const SL_DISSOLVE_FRACTION = 0.8;   // "dissolve in about 80% of the final volume"

/* ---------- helpers ---------- */
const slEl = id => document.getElementById("sl-" + id);
const slEsc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slNum = v => { v = String(v ?? "").trim().replace(",", "."); return v === "" || !isFinite(+v) ? null : +v; };
const slV = id => slEl(id).value;
// 3 significant figures, no trailing zeros; small or huge numbers in scientific notation
function slF(v, d = 3) { if (v == null || !isFinite(v)) return "–"; const a = Math.abs(v); if (a !== 0 && (a < 1e-3 || a >= 1e6)) return v.toExponential(2); return String(Number(v.toPrecision(d))); }
const slMass = g => { const [v, u] = SOL.niceMass(g); return `${slF(v, 4)} ${u}`; };
const slVol = ml => { const [v, u] = SOL.niceVol(ml); return `${slF(v, 4)} ${u}`; };
const slOpts = (list, sel) => list.map(u => `<option${u === sel ? " selected" : ""}>${slEsc(u)}</option>`).join("");
const slVolMl = (v, u) => (v == null ? null : v * SOL.VOL[u]);

/* ---------- compounds and stocks ---------- */
const slCompoundLabel = c => c.name + (c.form ? ` — ${c.form}` : "");
const slCompounds = () => (BT.compounds || []).filter(c => c.name && slNum(c.mw) > 0);
function slFindCompound(text) { const t = String(text || "").trim().toLowerCase(); return slCompounds().find(c => slCompoundLabel(c).toLowerCase() === t || (c.name.toLowerCase() === t && !c.form)) || null; }
function slStocks() {
  // the recipes marked as single stock solutions, with their concentration
  return (BT.recipes || []).filter(r => r.stock).map(r => ({ name: r.name, conc: r.stock.c, unit: r.stock.unit }));
}
// a compound field with its MW: fills the MW from the list, says where it came from
function slMwField(prefix, label = "Compound") {
  return `<div class="sl-two"><label class="field">${label}<input id="sl-${prefix}cmp" list="sl-compounds" autocomplete="off" placeholder="pick from the list, or type"></label>
    <label class="field">MW<span class="sl-unit"><input id="sl-${prefix}mw" inputmode="decimal" autocomplete="off" placeholder="g/mol"><select id="sl-${prefix}mwu" aria-label="MW unit"><option>g/mol</option><option>kDa</option></select></span></label></div>
    <p class="note" id="sl-${prefix}mwnote"></p>`;
}
// read a compound + MW pair; returns { mw (g/mol) or null, name, from: "list" | "typed" | "" }
function slReadMw(prefix) {
  const name = slV(prefix + "cmp").trim(), mwIn = slNum(slV(prefix + "mw")), kda = slV(prefix + "mwu") === "kDa";
  const mw = mwIn > 0 ? (kda ? mwIn * 1000 : mwIn) : null, c = slFindCompound(name);
  const from = c && mw && Math.abs(mw - c.mw) < 1e-9 ? "list" : mw ? "typed" : "";
  slEl(prefix + "mwnote").textContent = from === "list" ? `MW ${c.mw} g/mol from the compound list.` : from === "typed" ? `MW ${slF(mw, 6)} g/mol, typed.${c ? ` The list has ${c.mw} g/mol for ${slCompoundLabel(c)}.` : ""}` : "";
  return { mw, name, from };
}
function slWireMw(prefix) {   // picking a listed compound fills its MW
  slEl(prefix + "cmp").addEventListener("input", () => { const c = slFindCompound(slV(prefix + "cmp")); if (c) { slEl(prefix + "mw").value = c.mw; slEl(prefix + "mwu").value = "g/mol"; } });
}

/* =====================================================================
   1. The page
   ===================================================================== */
function slBuild() {
  const num = (id, label, ph = "", val = "") => `<label class="field">${label}<input id="sl-${id}" inputmode="decimal" autocomplete="off" placeholder="${ph}" value="${val}"></label>`;
  const withUnit = (id, label, units, sel, val = "") => `<label class="field">${label}<span class="sl-unit"><input id="sl-${id}" inputmode="decimal" autocomplete="off" value="${val}"><select id="sl-${id}u" aria-label="${label} unit">${slOpts(units, sel)}</select></span></label>`;
  const foot = (k, extra = "") => `<div class="row noprint"><button type="button" data-copy="${k}">Copy result</button><button type="button" data-print="${k}">Print</button>${extra}</div>`;
  document.getElementById("page").innerHTML = `
  <datalist id="sl-compounds">${slCompounds().map(c => `<option value="${slEsc(slCompoundLabel(c))}">`).join("")}</datalist>
  <datalist id="sl-stocks">${slStocks().map(s => `<option value="${slEsc(s.name)}">`).join("")}</datalist>
  <div class="sl-grid">
   <div class="card" id="sl-card-powder"><h2>Solution from a powder</h2>
     ${slMwField("p")}
     <div class="sl-two">${withUnit("pc", "Concentration", SL_CONC_MOLAR.concat(SL_CONC_MASS), "mM")}${withUnit("pv", "Volume to make", ["mL", "L", "µL"], "mL")}</div>
     <div class="sl-result" id="sl-pres" role="status"></div>${foot("powder")}</div>

   <div class="card" id="sl-card-dilute"><h2>Dilute a stock</h2><p class="note">C₁ × V₁ = C₂ × V₂, in any units; between molar and mass units the MW is needed.</p>
     <div class="sl-two">${withUnit("dc1", "Stock (C₁)", SL_CONC_ALL, "mM")}${withUnit("dc2", "Wanted (C₂)", SL_CONC_ALL, "µM")}</div>
     <div class="sl-two">${withUnit("dv2", "Final volume (V₂)", ["mL", "µL", "L"], "mL")}<span></span></div>
     <div id="sl-dmwbox" class="hide">${slMwField("d")}</div>
     <div class="sl-result" id="sl-dres" role="status"></div>${foot("dilute")}</div>

   <div class="card" id="sl-card-serial"><h2>Serial dilution</h2>
     <div class="sl-two">${withUnit("sc", "First tube", SL_CONC_ALL, "µM")}${num("sf", "Dilution factor", "e.g. 2, 3, 10", "2")}</div>
     <div class="sl-two">${num("sn", "Number of tubes", "", "8")}${withUnit("sv", "Volume each tube keeps", ["µL", "mL"], "µL", "100")}</div>
     <label class="sl-chk"><input type="checkbox" id="sl-sstock"> Make the first tube from a stock of</label>
     <div class="sl-two"><label class="field">Stock (same unit as the first tube)<input id="sl-ssc" inputmode="decimal" autocomplete="off"></label><span></span></div>
     <div class="sl-result" id="sl-sres" role="status"></div>${foot("serial")}</div>

   <div class="card" id="sl-card-series"><h2>Dilution series (your own concentrations)</h2>
     <p class="note">For a range the factor does not describe: type the concentrations, highest first, and a trailing <b>0</b> for the vehicle. Each step uses its own factor.</p>
     <div class="sl-two"><label class="field">Concentrations<span class="sl-unit"><input id="sl-qc" autocomplete="off" placeholder="e.g. 10, 5, 2, 1, 0.5, 0"><select id="sl-qcu" aria-label="Concentration unit">${slOpts(SL_CONC_ALL, "µM")}</select></span></label>${withUnit("qv", "Volume each tube keeps", ["µL", "mL"], "µL", "100")}</div>
     <label class="sl-chk"><input type="checkbox" id="sl-qstock"> Make the first tube from a stock</label>
     <div id="sl-qstockbox" class="hide">
       <div class="sl-two"><label class="field">Stock (same unit as above)<input id="sl-qsc" inputmode="decimal" autocomplete="off"></label>
         <label class="field">Stock solvent<input id="sl-qsolv" autocomplete="off" placeholder="DMSO, ethanol… (empty = water / PBS)"></label></div>
       <div class="sl-two">${num("qlim", "Warn above (% solvent)", "empty = no warning")}<span></span></div></div>
     <div class="sl-result" id="sl-qres" role="status"></div>${foot("series")}</div>

   <div class="card" id="sl-card-convert"><h2>Unit conversion</h2>
     <div class="sl-two">${withUnit("cv", "Concentration", SL_CONC_ALL, "mg/mL", "1")}<span></span></div>
     ${slMwField("c", "Compound (for molar ↔ mass)")}
     <div class="sl-result" id="sl-cres" role="status"></div>
     <h3>Amount ↔ moles</h3>
     <div class="sl-two">${withUnit("ca", "Amount", ["g", "mg", "µg", "ng", "mol", "mmol", "µmol", "nmol", "pmol"], "nmol")}${withUnit("cr", "Dissolve to (optional)", SL_CONC_MOLAR, "µM")}</div>
     <div class="sl-result" id="sl-ares" role="status"></div>${foot("convert")}</div>
  </div>

  <div class="card" id="sl-card-buffer"><h2>Buffer from several stocks</h2>
    <p class="note">One row per component: from a stock solution (pick a stock from the recipes, or type its concentration), a pure liquid (% v/v), or a powder. Water makes up the rest.</p>
    <div class="sl-two">${withUnit("bv", "Volume to make", ["mL", "L", "µL"], "mL", "100")}<label class="field">Buffer name<input id="sl-bname" autocomplete="off" placeholder="e.g. RIPA, my variant"></label></div>
    <div class="table-wrap"><table class="sl-btable"><thead><tr><th>Component</th><th>From</th><th class="num">Final</th><th class="num">Stock</th><th class="num">MW (g/mol)</th><th class="num">Amount</th><th></th></tr></thead><tbody id="sl-brows"></tbody></table></div>
    <div class="row noprint"><button type="button" id="sl-badd">Add component</button></div>
    <div class="sl-result" id="sl-bres" role="status"></div>
    ${foot("buffer")}
  </div>`;
}

/* =====================================================================
   2. Calculators
   ===================================================================== */
const SL_TEXT = {};   // plain text of each result, for Copy
function slWarn(list) { return list.length ? `<div class="callout warn">${list.join(" ")}</div>` : ""; }
const SL_TINY = "Under 1 µL cannot be pipetted accurately: make an intermediate dilution first (e.g. 1:10), or make a larger volume.";

function slPowder() {
  const m = slReadMw("p"), c = slNum(slV("pc")), u = slV("pcu"), v = slVolMl(slNum(slV("pv")), slV("pvu")), out = slEl("pres");
  if (!(c > 0) || !(v > 0)) { out.innerHTML = `<p class="note">Enter the concentration and the volume.</p>`; SL_TEXT.powder = ""; return; }
  if (SOL.family(u) === "molar" && !m.mw) { out.innerHTML = `<p class="note">A molar concentration needs the molecular weight: pick the compound, or type its MW.</p>`; SL_TEXT.powder = ""; return; }
  const g = SOL.massToWeigh(c, u, v, m.mw), nm = m.name || "the powder", w = [];
  if (g < 1e-3) w.push("Under 1 mg is hard to weigh accurately: make a larger volume, or a concentrated stock and dilute it.");
  out.innerHTML = `<p class="sl-big">Weigh <b>${slMass(g)}</b> ${slEsc(nm)}</p>
    <p>Dissolve in about ${slVol(v * SL_DISSOLVE_FRACTION)} of water, adjust pH if needed, then bring to <b>${slVol(v)}</b>.</p>
    <p class="note">${slF(c, 4)} ${slEsc(u)} × ${slVol(v)}${SOL.family(u) === "molar" ? ` × ${slF(m.mw, 6)} g/mol` : ""}.</p>` + slWarn(w);
  SL_TEXT.powder = `${slVol(v)} of ${slF(c, 4)} ${u} ${nm}${m.mw ? ` (MW ${slF(m.mw, 6)} g/mol)` : ""}: weigh ${slMass(g)}, dissolve in about ${slVol(v * SL_DISSOLVE_FRACTION)} of water, bring to ${slVol(v)}.`;
}

function slDilute() {
  const c1 = slNum(slV("dc1")), u1 = slV("dc1u"), c2 = slNum(slV("dc2")), u2 = slV("dc2u"), v2 = slVolMl(slNum(slV("dv2")), slV("dv2u")), out = slEl("dres");
  const cross = SOL.compatible(u1, u2) && SOL.needsMW(u1, u2); slEl("dmwbox").classList.toggle("hide", !cross);
  if (!(c1 > 0) || !(c2 > 0) || !(v2 > 0)) { out.innerHTML = `<p class="note">Enter both concentrations and the final volume.</p>`; SL_TEXT.dilute = ""; return; }
  if (!SOL.compatible(u1, u2)) { out.innerHTML = `<div class="callout warn">${slEsc(u1)} and ${slEsc(u2)} cannot be converted into each other. Use the same kind of unit for both.</div>`; SL_TEXT.dilute = ""; return; }
  const m = cross ? slReadMw("d") : { mw: null };
  if (cross && !m.mw) { out.innerHTML = `<p class="note">${slEsc(u1)} to ${slEsc(u2)} needs the molecular weight: pick the compound, or type its MW (proteins: in kDa).</p>`; SL_TEXT.dilute = ""; return; }
  let r; try { r = SOL.dilute(c1, u1, c2, u2, v2, m.mw); } catch (e) { out.innerHTML = `<div class="callout warn">${slEsc(e.message[0].toUpperCase() + e.message.slice(1))}.</div>`; SL_TEXT.dilute = ""; return; }
  const w = []; if (SOL.tooSmall(r.v1)) w.push(SL_TINY);
  out.innerHTML = `<p class="sl-big">Take <b>${slVol(r.v1)}</b> of stock + <b>${slVol(r.diluent)}</b> of diluent</p>
    <p class="note">A 1:${slF(r.factor, 4)} dilution${cross ? `, using MW ${slF(m.mw, 6)} g/mol` : ""}. Total ${slVol(v2)}.</p>` + slWarn(w);
  SL_TEXT.dilute = `${slVol(v2)} of ${slF(c2, 4)} ${u2} from ${slF(c1, 4)} ${u1}: ${slVol(r.v1)} stock + ${slVol(r.diluent)} diluent (1:${slF(r.factor, 4)}).`;
}

/* The two cards for a row of tubes show the same table (Carlos 2026-12-30: "put it exactly like this in the app"): what goes into
   each tube, what is made, what the next tube takes and what is left. Taken minus given is there to be checked by eye. */
const SL_BIG = 3;   // times the volume kept: above this the first tubes of a tight series get large
function slRow(r, u, dilName) {   // r: SOL.serial or SOL.serialList; dilName(tube): the diluent of that tube, "" = none typed
  const own = r.first.stock != null, withName = (ml, nm) => nm ? `${slVol(ml)} ${nm}` : slVol(ml);
  const cells = r.tubes.map(t => [String(t.i),
    t.i > 1 ? t.vehicle ? "diluent only" : `${slVol(t.fromPrev)} from tube ${t.i - 1}` : own ? `${slVol(r.first.stock)} stock` : `${slVol(r.first.total)} starting solution`,
    t.i > 1 ? withName(t.diluent, dilName(t)) : own ? withName(r.first.diluent, dilName(t)) : "–",
    slVol(t.total), t.gives ? slVol(t.gives) : "0", slVol(t.total - t.gives), t.vehicle ? "0 (vehicle)" : slF(t.conc, 4)]);
  const head = ["Tube", "Take", "Diluent", "Made", "Gives to next", "Keeps", u === "×" ? "Concentration (×)" : u];
  const html = `<div class="table-wrap"><table class="sl-tubes"><thead><tr>${head.map((h, i) => `<th${i > 1 ? ' class="num"' : ""}>${slEsc(h)}</th>`).join("")}</tr></thead><tbody>${cells.map(c => `<tr>${c.map((x, i) => `<td${i > 1 ? ' class="num"' : ""} data-h="${x === "0 (vehicle)" ? "" : slEsc(head[i])}">${i === 5 ? `<b>${slEsc(x)}</b>` : slEsc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const w = [], tiny = [r.first.stock, r.first.diluent, ...r.tubes.flatMap(t => [t.fromPrev, t.diluent])];
  if (tiny.some(x => x != null && SOL.tooSmall(x))) w.push(SL_TINY);
  const big = r.tubes.filter(t => t.total > SL_BIG * t.keeps * (1 + 1e-9));
  if (big.length) w.push(`Tube${big.length > 1 ? "s" : ""} ${big.map(t => t.i).join(", ")}: more than ${SL_BIG} times the volume kept has to be made, because the steps are small. Check that it fits the tube, or make some of the later tubes from the stock instead.`);
  return { head, cells, html, w };
}
// the same row in words, for programs that take no tables
const slRowText = (r, u, dil) => r.tubes.slice(1).map(t => (t.vehicle ? `Tube ${t.i} (vehicle): ${slVol(t.diluent)} ${dil} only` : `Tube ${t.i} (${slF(t.conc, 4)} ${u}, 1:${slF(t.factor, 3)}): ${slVol(t.fromPrev)} from tube ${t.i - 1} + ${slVol(t.diluent)} ${dil}`) + (t.gives ? `; ${slVol(t.gives)} goes to tube ${t.i + 1}.` : "."));
const slRowFirst = (r, u, sc, dil) => (r.first.stock != null ? `${slVol(r.first.stock)} of the ${slF(sc, 4)} ${u} stock + ${slVol(r.first.diluent)} ${dil}` : `${slVol(r.first.total)} of the starting solution`) + (r.tubes[0].gives ? `; ${slVol(r.tubes[0].gives)} goes to tube 2.` : ".");

function slSerial() {
  const s = slNum(slV("sc")), u = slV("scu"), f = slNum(slV("sf")), n = Math.round(slNum(slV("sn")) || 0), vol = slVolMl(slNum(slV("sv")), slV("svu")), out = slEl("sres");
  const fromStock = slEl("sstock").checked, sc = slNum(slV("ssc"));
  slEl("ssc").closest(".sl-two").classList.toggle("hide", !fromStock);
  if (!(s > 0) || !(f > 1) || !(n >= 1) || !(vol > 0)) { out.innerHTML = `<p class="note">Enter the first concentration, a factor above 1, the number of tubes and the volume each tube keeps.</p>`; SL_TEXT.serial = ""; return; }
  if (n > 30) { out.innerHTML = `<p class="note">At most 30 tubes.</p>`; SL_TEXT.serial = ""; return; }
  let r; try { r = SOL.serial(s, f, n, vol, fromStock && sc > 0 ? { stockConc: sc } : {}); } catch (e) { out.innerHTML = `<div class="callout warn">${slEsc(e.message[0].toUpperCase() + e.message.slice(1))}.</div>`; SL_TEXT.serial = ""; return; }
  const T = slRow(r, u, () => ""), own = r.first.stock != null, many = `${n} tube${n > 1 ? "s" : ""}`;
  out.innerHTML = `<p class="sl-big">${many}, 1:${slF(f, 4)} each step, each keeping <b>${slVol(vol)}</b></p>${T.html}
    <p class="note">${own ? `Stock: ${slF(sc, 4)} ${slEsc(u)}. ` : ""}Mix each tube before taking from it. Diluent needed: ${slVol(r.diluent)}.</p>` + slWarn(T.w);
  SL_TEXT.serial = [`Serial dilution 1:${slF(f, 4)}, ${many}, each keeps ${slVol(vol)}. Tube 1 (${slF(s, 4)} ${u}): ${slRowFirst(r, u, sc, "diluent")}`, ...slRowText(r, u, "diluent")].join("\n");
}

/* A series from a typed list of concentrations: each step has its own factor (SOL.serialList).
   With a solvent-based stock the series needs TWO diluents — plain for tube 1, solvent-matched for the
   rest — or the lowest dose sees far less solvent than the highest. See sol.js. */
function slSeries() {
  const raw = slV("qc"), u = slV("qcu"), vol = slVolMl(slNum(slV("qv")), slV("qvu")), out = slEl("qres");
  const fromStock = slEl("qstock").checked, sc = slNum(slV("qsc")), solv = slV("qsolv").trim(), lim = slNum(slV("qlim"));
  slEl("qstockbox").classList.toggle("hide", !fromStock);
  // "10; 7,5; 5" or "10 7.5 5" or "10, 7.5, 5": a comma between two digits is a decimal comma
  const parts = raw.replace(/,(?!\d)/g, " ").split(/[\s;]+/).filter(Boolean), list = parts.map(x => (x.match(/,/g) || []).length > 1 ? NaN : slNum(x));
  if (!raw.trim() || list.some(x => !isFinite(x))) { out.innerHTML = `<p class="note">Type the concentrations, highest first, separated by spaces or semicolons (7,5 is read as 7.5). A trailing 0 is the vehicle tube.</p>`; SL_TEXT.series = ""; return; }
  if (list.length > 30) { out.innerHTML = `<p class="note">At most 30 tubes.</p>`; SL_TEXT.series = ""; return; }
  if (!(vol > 0)) { out.innerHTML = `<p class="note">Type the volume each tube keeps.</p>`; SL_TEXT.series = ""; return; }
  let r; try { r = SOL.serialList(list, vol, fromStock && sc > 0 ? { stockConc: sc, solvent: solv, limitPct: lim } : {}); }
  catch (e) { out.innerHTML = `<div class="callout warn">${slEsc(e.message[0].toUpperCase() + e.message.slice(1))}.</div>`; SL_TEXT.series = ""; return; }
  const S = r.solvent, own = r.first.stock != null, matched = S ? `diluent + ${slF(S.pct, 3)}% ${S.name}` : "";
  const T = slRow(r, u, t => S ? t.i > 1 ? `+ ${slF(S.pct, 3)}% ${S.name}` : "plain" : ""), w = T.w;
  out.innerHTML = `<p class="sl-big">${r.tubes.length} tubes${r.vehicle ? " (the last one is the vehicle)" : ""}, each keeping <b>${slVol(vol)}</b></p>
    ${T.html}
    <p class="note">${own ? `Stock: ${slF(sc, 4)} ${slEsc(u)}${solv ? ` in ${slEsc(solv)}` : ""}. ` : ""}Mix each tube before taking from it. Diluent needed: ${slVol(r.diluentPlain + r.diluentMatched)}.</p>
    ${S ? `<div class="callout ${S.overLimit ? "bad" : ""}"><b>${slEsc(S.name)} ${slF(S.pct, 3)}%</b> in every tube${S.limitPct ? S.overLimit ? ` — above the ${slF(S.limitPct, 3)}% you set.` : ` (under the ${slF(S.limitPct, 3)}% you set).` : "."}
      <div>Hold it constant with <b>two diluents</b>: plain diluent for tube 1 (${slVol(r.diluentPlain)}), and diluent containing <b>${slF(S.pct, 3)}% ${slEsc(S.name)}</b> for tubes 2 onwards and the vehicle (${slVol(r.diluentMatched)}).</div>
      <div class="note">Tube 1 gets its solvent from the stock itself. If the solvent went into tube 1's diluent as well it would end up at about twice this figure. Without the matched diluent the solvent falls with the dose, so the lowest tube sees far less of it than the highest and the vehicle control matches none of them.</div></div>` : ""}` + slWarn(w);
  SL_TEXT.series = [`Dilution series, ${r.tubes.length} tubes, each keeps ${slVol(vol)}. Tube 1 (${slF(r.tubes[0].conc, 4)} ${u}): ${slRowFirst(r, u, sc, "plain diluent")}`,
    ...slRowText(r, u, matched || "diluent"),
    ...(S ? [`${S.name} ${slF(S.pct, 3)}% in every tube: plain diluent for tube 1, diluent with ${slF(S.pct, 3)}% ${S.name} for tubes 2 onwards and the vehicle.`] : [])].join("\n");
}

function slConvert() {
  const v = slNum(slV("cv")), u = slV("cvu"), m = slReadMw("c"), out = slEl("cres"), fam = SOL.family(u);
  if (!(v > 0)) { out.innerHTML = `<p class="note">Enter a concentration.</p>`; SL_TEXT.convert = ""; }
  else {
    const targets = fam === "molar" || fam === "mass" ? (m.mw ? [...SL_CONC_MOLAR, ...SL_CONC_MASS] : fam === "molar" ? SL_CONC_MOLAR : SL_CONC_MASS) : [u];
    const rows = targets.filter(t => t !== u).map(t => [t, SOL.convertConc(v, u, t, m.mw)]);
    out.innerHTML = fam === "vv" || fam === "x" ? `<p class="note">${slEsc(u)} has no other units to convert to.</p>`
      : `<div class="table-wrap"><table><tbody>${rows.map(([t, x]) => `<tr><td class="num">${slF(x, 4)}</td><td>${slEsc(t)}</td></tr>`).join("")}</tbody></table></div>${m.mw ? "" : `<p class="note">Add the compound or its MW to convert between molar and mass units.</p>`}`;
    SL_TEXT.convert = rows.length ? `${slF(v, 4)} ${u} = ` + rows.map(([t, x]) => `${slF(x, 4)} ${t}`).join(" = ") : "";
  }
  // amount ↔ moles, and the volume to dissolve it in
  const a = slNum(slV("ca")), au = slV("cau"), rc = slNum(slV("cr")), ru = slV("cru"), ao = slEl("ares");
  if (!(a > 0)) { ao.innerHTML = ""; return; }
  const isMol = au in SOL.MOL, mol = isMol ? a * SOL.MOL[au] : (m.mw ? a * SOL.MASS[au] / m.mw : null), g = isMol ? (m.mw ? mol * m.mw : null) : a * SOL.MASS[au];
  let h = "";
  if (mol == null || g == null) h = `<p class="note">Add the compound or its MW to turn ${isMol ? "moles into mass" : "mass into moles"}.</p>`;
  else { const nm = mol * 1e9; h = `<p>${slF(a, 4)} ${slEsc(au)} = <b>${isMol ? slMass(g) : (nm >= 1e6 ? slF(mol * 1e3, 4) + " mmol" : nm >= 1e3 ? slF(mol * 1e6, 4) + " µmol" : slF(nm, 4) + " nmol")}</b></p>`; }
  if (mol != null && rc > 0) { const ml = SOL.resuspendMl(mol, rc, ru); h += `<p class="sl-big">Dissolve in <b>${slVol(ml)}</b> for ${slF(rc, 4)} ${slEsc(ru)}</p>`; SL_TEXT.convert += `\n${slF(a, 4)} ${au}: dissolve in ${slVol(ml)} for ${slF(rc, 4)} ${ru}.`; }
  ao.innerHTML = h;
}

/* ---------- buffer from several stocks ---------- */
const SL_BROW = () => ({ name: "", type: "stock", c: "", unit: "mM", stock: "", stockUnit: "M", mw: "" });
let SL_ROWS = [SL_BROW()];
function slBufferRows() {
  const tb = slEl("brows"), stockUnits = SL_CONC_ALL.filter(u => u !== "×");
  tb.innerHTML = SL_ROWS.map((r, i) => `<tr data-i="${i}">
    <td><input data-bk="name" value="${slEsc(r.name)}" list="sl-stocks" autocomplete="off" placeholder="e.g. NaCl 5 M" aria-label="Component" style="width:190px"></td>
    <td><select data-bk="type" aria-label="From">${[["stock", "a stock"], ["neat", "pure liquid"], ["powder", "a powder"]].map(([v, t]) => `<option value="${v}"${r.type === v ? " selected" : ""}>${t}</option>`).join("")}</select></td>
    <td class="num"><span class="sl-unit"><input data-bk="c" value="${slEsc(r.c)}" inputmode="decimal" aria-label="Final concentration" style="width:70px">${r.type === "neat" ? `<span class="note">% v/v</span>` : `<select data-bk="unit" aria-label="Final unit">${slOpts(r.type === "powder" ? SL_CONC_MOLAR.concat(SL_CONC_MASS) : SL_CONC_ALL.filter(u => u !== "×" && u !== "% v/v").concat(["% v/v"]), r.unit)}</select>`}</span></td>
    <td class="num">${r.type === "stock" ? `<span class="sl-unit"><input data-bk="stock" value="${slEsc(r.stock)}" inputmode="decimal" aria-label="Stock concentration" style="width:70px"><select data-bk="stockUnit" aria-label="Stock unit">${slOpts(stockUnits, r.stockUnit)}</select></span>` : `<span class="note">${r.type === "neat" ? "100%" : "—"}</span>`}</td>
    <td class="num"><input data-bk="mw" value="${slEsc(r.mw)}" inputmode="decimal" aria-label="MW" style="width:80px" placeholder="MW"></td>
    <td class="num sl-amt"></td>
    <td><button type="button" class="ghost del" data-bdel="${i}" aria-label="Remove">✕</button></td></tr>`).join("");
}
function slBuffer() {
  const v = slVolMl(slNum(slV("bv")), slV("bvu")), out = slEl("bres");
  const rows = SL_ROWS.map(r => ({ type: r.type, c: slNum(r.c), unit: r.type === "neat" ? "% v/v" : r.unit, stock: slNum(r.stock), stockUnit: r.stockUnit, mw: slNum(r.mw) }));
  const cells = [...slEl("brows").querySelectorAll(".sl-amt")];
  if (!(v > 0)) { out.innerHTML = `<p class="note">Enter the volume to make.</p>`; cells.forEach(c => { c.textContent = ""; }); SL_TEXT.buffer = ""; return; }
  const ready = rows.map((r, i) => r.c > 0 && (r.type !== "stock" || r.stock > 0) && SL_ROWS[i].name.trim());
  const res = SOL.buffer(rows.map((r, i) => (ready[i] ? r : { type: "neat", c: 0 })), v), w = [];
  const lines = [];
  res.rows.forEach((x, i) => {
    const nm = SL_ROWS[i].name.trim(); if (!ready[i]) { cells[i].innerHTML = nm ? `<span class="note">incomplete</span>` : ""; return; }
    if (x.err) { cells[i].innerHTML = `<span class="warn-text">${slEsc(x.err)}</span>`; w.push(`${slEsc(nm)}: ${slEsc(x.err)}.`); return; }
    const txt = x.g != null ? slMass(x.g) : slVol(x.ml); cells[i].innerHTML = `<b>${txt}</b>`;
    if (x.ml != null && SOL.tooSmall(x.ml)) w.push(`${slEsc(nm)}: ${SL_TINY}`);
    lines.push({ name: nm, row: rows[i], x });
  });
  if (res.over) w.push(`The liquids add up to ${slVol(res.liquids)}, more than the ${slVol(v)} to make: use stronger stocks.`);
  const solids = lines.some(l => l.x.g != null);
  out.innerHTML = lines.length ? `<p class="sl-big">Water to <b>${slVol(v)}</b> <span class="note">(about ${slVol(Math.max(0, res.water))} if nothing else adds volume)</span></p>
    <p class="note">${solids ? "Dissolve the powders in about " + slVol(v * SL_DISSOLVE_FRACTION) + " of water first, add the stocks, adjust pH if needed, then bring to volume." : "Mix the stocks into about " + slVol(Math.max(0, res.water) * 0.9) + " of water, adjust pH if needed, then bring to volume."}</p>` + slWarn(w) : `<p class="note">Add the components: name, final concentration and, for a stock, its concentration.</p>`;
  SL_TEXT.buffer = lines.length ? [`${slEl("bname").value.trim() || "Buffer"}, ${slVol(v)}:`, ...lines.map(l => `${l.name}: ${l.x.g != null ? slMass(l.x.g) : slVol(l.x.ml)}`), `Water to ${slVol(v)}.`].join("\n") : "";
}

/* =====================================================================
   3. Wiring
   ===================================================================== */
function slAll() { slPowder(); slDilute(); slSerial(); slSeries(); slConvert(); slBuffer(); }
function slWire() {
  ["p", "d", "c"].forEach(slWireMw);
  const root = document.getElementById("page");
  root.addEventListener("input", e => { if (!e.target.closest("#sl-brows")) slAll(); });
  root.addEventListener("change", e => { if (!e.target.closest("#sl-brows")) slAll(); });
  // buffer rows: typing keeps the focus; changing what a row is made from redraws the row
  const tb = slEl("brows");
  tb.addEventListener("input", e => {
    const k = e.target.dataset.bk; if (!k) return; const i = +e.target.closest("tr").dataset.i, r = SL_ROWS[i]; r[k] = e.target.value;
    if (k === "name") { const st = slStocks().find(s => s.name === r.name.trim()), c = slFindCompound(r.name); if (st && r.type === "stock") { r.stock = String(st.conc); r.stockUnit = st.unit; slBufferRows(); tb.querySelector(`tr[data-i="${i}"] [data-bk="c"]`).focus(); } else if (c && !r.mw) { r.mw = String(c.mw); slBufferRows(); } }
    slBuffer();
  });
  tb.addEventListener("change", e => { const k = e.target.dataset.bk; if (!k) return; if (k === "type" || k === "unit" || k === "stockUnit") { SL_ROWS[+e.target.closest("tr").dataset.i][k] = e.target.value; slBufferRows(); } slBuffer(); });
  tb.addEventListener("click", e => { const d = e.target.dataset.bdel; if (d === undefined) return; SL_ROWS.splice(+d, 1); if (!SL_ROWS.length) SL_ROWS.push(SL_BROW()); slBufferRows(); slBuffer(); });
  slEl("badd").addEventListener("click", () => { SL_ROWS.push(SL_BROW()); slBufferRows(); slBuffer(); tb.lastElementChild.querySelector("input").focus(); });
  // Copy and Print, per card
  root.addEventListener("click", e => {
    const c = e.target.dataset.copy, p = e.target.dataset.print;
    if (c) { const t = SL_TEXT[c]; if (!t) return; const done = ok => { e.target.textContent = ok ? "Copied" : "Copy failed"; setTimeout(() => { e.target.textContent = "Copy result"; }, 1500); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(() => done(true), () => done(false));
      else { const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch {} ta.remove(); done(ok); } }
    // mark the card to print, so the print stylesheet needs no list of card ids
    if (p) { const card = document.getElementById("sl-card-" + p);
      document.querySelectorAll(".print-me").forEach(el => el.classList.remove("print-me"));
      if (card) card.classList.add("print-me");
      document.body.dataset.print = p; window.print(); }
  });
  window.addEventListener("afterprint", () => { delete document.body.dataset.print;
    document.querySelectorAll(".print-me").forEach(el => el.classList.remove("print-me")); });
}

slBuild(); slBufferRows(); slWire(); slAll();
