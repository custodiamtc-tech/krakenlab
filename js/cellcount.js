/* The cell count screen: made for the phone, used at the microscope before going to the hood.
   What is typed is kept in this browser only (CC_KEY); nothing is sent anywhere. The inputs are drawn once (and again
   when the shape changes: a row, a chamber, viability); the results redraw on every key, so typing never loses the cursor. */
const APP_VERSION = "1.3";
const CC_KEY = "bench-tools.cellcount";

const $ = (s, r = document) => r.querySelector(s);
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2400); }

const ccRowBlank = kind => kind === "flask" ? { kind: "flask", fmt: "", mode: "split", split: "", conc: "", vol: "" } : { kind: "format", fmt: "", wells: "", perWell: "", vol: "" };
const ccBlank = () => ({ passage: "", chambers: 1, live: Array(CNT_MAX_SQUARES).fill(""), dead: Array(CNT_MAX_SQUARES).fill(""), ratio: 0, viability: false,
                         volMl: "", rows: [ccRowBlank("format")], keepOn: true, at: "" });
let CC = (() => { try { const o = JSON.parse(localStorage.getItem(CC_KEY)); if (!o || !Array.isArray(o.rows)) return ccBlank();
  const b = ccBlank(), x = { ...b, ...o }; x.live = b.live.map((v, i) => o.live && o.live[i] !== undefined ? String(o.live[i]) : v); x.dead = b.dead.map((v, i) => o.dead && o.dead[i] !== undefined ? String(o.dead[i]) : v); return x; } catch { return ccBlank(); } })();
const ccSave = () => { try { localStorage.setItem(CC_KEY, JSON.stringify(CC)); } catch {} };

// ---- Reading what was typed ----
const ccStrip = v => String(v ?? "").trim().replace(/[\s   ]/g, "");
// whole numbers (squares, wells): "52"
function ccInt(v) { const s = ccStrip(v); return /^\d+$/.test(s) ? parseInt(s, 10) : NaN; }

const ccFormat = id => (CC_DATA.formats || []).find(f => f.id === id) || null;
const ccIsWell = f => f && (f.kind === "plate" || f.kind === "transwell");
const ccUnit = f => !f ? "vessel" : ccIsWell(f) ? "well" : f.kind === "dish" ? "dish" : f.kind === "flask" ? "flask" : "vessel";
const ccUnits = f => ({ well: "wells", dish: "dishes", flask: "flasks", vessel: "vessels" })[ccUnit(f)];
// The volume per well, dish or flask: the recommended one (data.js) until another is typed. It is typed in the unit the
// screen shows for that format (µL below 1 mL), and belongs to the format: choosing another format goes back to its own.
const ccVolUnit = f => f.seedMl < 1 ? "µL" : "mL";
const ccVolNum = f => String(+(f.seedMl * (ccVolUnit(f) === "µL" ? 1000 : 1)).toPrecision(6));
const ccPerUnit = (r, f) => r.kind === "flask" ? `in the ${ccUnit(f)}` : `per ${ccUnit(f)}`;
const CC_VOL_HIGH = 2, CC_VOL_LOW = 1 / 3, CC_VOL_OFF = 10;   // × the recommended volume: outside high/low is flagged; 10× off is most likely the wrong unit
function ccVolume(r, f) {
  const t = ccStrip(r.vol), std = f.seedMl; if (!t) return { ml: std, typed: false, issues: [] };
  const n = /^(\d+[.,]?\d*|[.,]\d+)$/.test(t) ? num(t) : NaN; if (!(n > 0)) return { ml: NaN, typed: true, issues: [] };
  const uL = ccVolUnit(f) === "µL", ml = uL ? n / 1000 : n, k = ml / std, issues = [];
  if (Math.abs(k - 1) < 1e-6) return { ml: std, typed: false, issues };
  if (k > CC_VOL_HIGH * (1 + 1e-9) || k < CC_VOL_LOW * (1 - 1e-9)) {
    const other = (uL ? n : n / 1000) / std, unit = (k > CC_VOL_OFF || k < 1 / CC_VOL_OFF) && other <= CC_VOL_OFF && other >= 1 / CC_VOL_OFF;
    issues.push([k > CC_VOL_OFF || k < 1 / CC_VOL_OFF ? "bad" : "warn", `${cntVol(ml)} ${ccPerUnit(r, f)}, the recommended volume is ${cntVol(std)}. ` +
      (unit ? `This box is in ${uL ? "µL" : "mL"}: for ${+n.toPrecision(6)} ${uL ? "mL" : "µL"} type ${+(uL ? n * 1000 : n / 1000).toPrecision(6)}.` : k > 1 ? "Check that it fits." : "Check that it covers the cells.")]);
  }
  return { ml, typed: true, issues, unit: issues.some(([, t]) => /This box is in/.test(t)) };
}
// Passage: +1 when the cells are split
function ccPassage() { const n = ccInt(CC.passage); if (!isFinite(n)) return null;
  return { txt: `seeded at P${n + 1}`, line: `from P${n}, seeded at P${n + 1}`, seeded: n + 1 }; }

// ---- Everything worked out from what was typed ----
function ccPlan() {
  const extra = cntExtraPct(), sq = v => { const n = ccInt(v); return isFinite(n) ? n : null; };
  const C = cntCount({ chambers: CC.chambers, live: CC.live.map(sq), dead: CC.dead.map(sq), ratio: CC.ratio, viability: CC.viability });
  const has = C.filled > 0, vol = num(CC.volMl), volOk = vol > 0;
  const Q = { C, has, vol: volOk ? vol : NaN, issues: has ? cntCountIssues(C, CC.chambers) : [], rows: [] };
  Q.available = has && volOk ? C.perMl * vol : NaN;
  Q.rows = CC.rows.map(r => {
    const f = ccFormat(r.fmt), x = { r, f, issues: [], ready: false };
    if (!f) return x;
    const V = ccVolume(r, f);   // V.unit: typed in the wrong unit, so only that is said
    x.seedMl = V.ml; x.volTyped = V.typed; x.issues = V.issues;
    const more = V.typed && V.ml < f.seedMl ? " Or use a larger volume." : "", mixIss = () => cntMixIssues(x).map(([lv, t]) => [lv, lv === "bad" ? t + more : t]);
    if (r.kind === "format") {
      x.wells = ccInt(r.wells); x.per = cntCells(r.perWell); x.cm2 = f.areaCm2 ? x.per / f.areaCm2 : NaN;
      if (!(x.wells > 0) || !(x.per > 0) || !(x.seedMl > 0)) return x;
      Object.assign(x, cntMix(x.per, x.seedMl, x.wells, C.perMl, extra)); x.ready = true;
      if (has && !V.unit) x.issues.push(...mixIss());
    } else if (r.mode === "split") {
      x.split = num(r.split); if (!(x.split >= 1) || !(x.seedMl > 0)) return x;
      x.suspMl = volOk ? vol / x.split : NaN; x.cells = x.suspMl * C.perMl; x.mediumMl = x.seedMl - x.suspMl; x.ready = volOk;
      if (volOk && x.suspMl > x.seedMl) x.issues.push(["bad", `a 1:${x.split} split of the ${cntVol(vol)} is ${cntVol(x.suspMl)}: more than the ${cntVol(x.seedMl)} ${x.volTyped ? `typed for the ${f.name}` : `a ${f.name} takes`}. Use a larger flask${x.volTyped ? ", a larger volume" : ""} or a higher split.`]);
    } else {
      x.target = cntCells(r.conc); if (!(x.target > 0) || !(x.seedMl > 0)) return x;
      x.cells = x.target * x.seedMl; x.suspMl = x.cells / C.perMl; x.mediumMl = x.seedMl - x.suspMl; x.mixMl = x.seedMl; x.ready = true;
      if (has && !V.unit) x.issues.push(...cntMixIssues(x));
    }
    return x;
  });
  const done = Q.rows.filter(x => x.ready);
  Q.suspUsed = done.reduce((a, x) => a + (isFinite(x.suspMl) ? x.suspMl : 0), 0);
  Q.cellsNeeded = done.reduce((a, x) => a + (isFinite(x.cells) ? x.cells : 0), 0);
  Q.leftMl = Q.vol - Q.suspUsed; Q.leftCells = Q.leftMl * C.perMl;
  if (isFinite(Q.available) && done.length && Q.cellsNeeded > Q.available * (1 + 1e-9))
    Q.short = `Not enough cells: needs ${cntSci(Q.cellsNeeded)}, the tube holds ${cntSci(Q.available)} (short by ${cntSci(Q.cellsNeeded - Q.available)}). Fewer wells, fewer cells per well, or another flask.`;
  return Q;
}

// ---- The text for "Share result" / "Copy result": every input and result, to keep as a note ----
function ccStamp(iso) { const d = iso ? new Date(iso) : new Date(), z = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`; }
function ccText(Q) {
  const pass = ccPassage(), C = Q.C, n = C.nSq, L = [];
  const sqList = arr => arr.slice(0, n).map(v => isFinite(ccInt(v)) ? ccInt(v) : "–").join(", ");
  L.push(`Cell count — ${ccStamp(CC.at)}`);
  if (pass) L.push(`Passage: ${pass.line}`);
  L.push(`Live per square: ${sqList(CC.live)} (${CC.chambers} chamber${CC.chambers > 1 ? "s" : ""})`);
  if (CC.viability) L.push(`Dead per square: ${sqList(CC.dead)}`);
  L.push(`Cells : trypan blue ${C.ratio.txt} (×${C.ratio.factor})`);
  L.push(`${cntSci(C.perMl)} live cells/mL${CC.viability && isFinite(C.viab) ? ` · viability ${fmt(C.viab, 1)}%` : ""}${isFinite(Q.vol) ? ` · suspension ${cntVol(Q.vol)}` : ""}`);
  // the volume goes last on the line: the app on the computer reads the start of it
  const volTxt = x => `; ${cntVol(x.seedMl)} ${ccPerUnit(x.r, x.f)}${x.volTyped ? ` (recommended ${cntVol(x.f.seedMl)})` : ""}`;
  Q.rows.filter(x => x.ready).forEach(x => {
    if (x.r.kind === "format") L.push(`${x.f.name}: ${x.wells} ${ccUnits(x.f)} × ${cntGroup(x.per)} cells per ${ccUnit(x.f)}; mix ${cntVol(x.mixMl)} = ${cntVol(x.suspMl)} cells + ${cntVol(x.mediumMl)} medium${volTxt(x)}`);
    else L.push(`${x.f.name} (keep the line): ${x.r.mode === "split" ? `split 1:${x.split}` : `${cntSci(x.target)} cells/mL`}; ${cntVol(x.suspMl)} cells + ${cntVol(x.mediumMl)} medium${volTxt(x)}`);
  });
  if (Q.rows.some(x => x.ready) && isFinite(Q.leftMl)) L.push(Q.leftMl < 0 ? "Left: none" : `Left: ${cntVol(Q.leftMl)} (${cntSci(Q.leftCells)} cells)`);
  ccAllIssues(Q).forEach(([, t]) => L.push(`Check: ${t}`));
  L.push(`KRAKENLAB, cell count v${APP_VERSION}`);
  return L.join("\n");
}
function ccAllIssues(Q) { const out = [...Q.issues];
  Q.rows.forEach(x => x.issues.forEach(([lv, t]) => out.push([lv, `${x.f ? x.f.name : "format"}: ${t}`])));
  if (Q.short) out.push(["bad", Q.short]); return out; }

// ---- Drawing ----
const ccIss = list => list.length ? list.map(([lv, t]) => `<div class="callout ${lv === "bad" ? "bad" : "warn"}">${esc(t)}</div>`).join("") : "";
function ccFormatOptions(r) {
  const fl = (CC_DATA.formats || []).filter(f => r.kind === "flask" ? (f.kind === "flask" || f.kind === "dish") : true);
  return `<option value="">${r.kind === "flask" ? "Choose the flask…" : "Choose a format…"}</option>` + fl.map(f => `<option value="${esc(f.id)}" ${f.id === r.fmt ? "selected" : ""}>${esc(f.name)}</option>`).join("");
}
// the volume box, filled with the recommended volume; beside it, what is recommended and the way back to it
function ccVolHTML(r, i, f) {
  return !f ? "" : `<div class="cc-grid">
      <label class="cc-field">Volume ${ccPerUnit(r, f)} (${ccVolUnit(f)})<input class="cc-big cc-vol" data-cc="rows.${i}.vol" value="${esc(ccStrip(r.vol) ? r.vol : ccVolNum(f))}" inputmode="decimal" enterkeyhint="done"></label>
      <div class="cc-rec" id="cc-rec-${i}"></div>
    </div>`;
}
function ccRowHTML(r, i) {
  const f = ccFormat(r.fmt), unit = ccUnit(f), del = `<button type="button" class="ghost del cc-x" data-ccact="delRow" data-i="${i}" aria-label="Remove this row">✕</button>`;
  if (r.kind === "flask") return `<div class="card cc-row"><div class="cc-head"><h2>Flask to keep the line</h2>${del}</div>
    <label class="cc-field">Flask<select data-cc="rows.${i}.fmt" data-re>${ccFormatOptions(r)}</select></label>
    <div class="cc-seg cc-mode" role="group" aria-label="How the flask is seeded">
      <button type="button" class="${r.mode === "split" ? "primary" : ""}" aria-pressed="${r.mode === "split"}" data-ccact="mode" data-i="${i}" data-v="split">Split ratio</button>
      <button type="button" class="${r.mode === "conc" ? "primary" : ""}" aria-pressed="${r.mode === "conc"}" data-ccact="mode" data-i="${i}" data-v="conc">Cells/mL</button></div>
    ${r.mode === "split" ? `<label class="cc-field cc-inline">Split 1 :<input class="cc-big cc-short" data-cc="rows.${i}.split" value="${esc(r.split)}" inputmode="numeric" pattern="[0-9]*" enterkeyhint="done" aria-label="Split ratio, 1 to"></label>`
      : `<label class="cc-field">Cells/mL in the flask<input class="cc-big" data-cc="rows.${i}.conc" value="${esc(r.conc)}" inputmode="numeric" pattern="[0-9]*" placeholder="e.g. 200000" enterkeyhint="done"></label><div class="cc-echo" id="cc-echo-${i}"></div>`}
    ${ccVolHTML(r, i, f)}
    <div id="cc-out-${i}"></div></div>`;
  return `<div class="card cc-row"><div class="cc-head"><h2>${f ? esc(f.name) : "Format"}</h2>${del}</div>
    <label class="cc-field">Format<select data-cc="rows.${i}.fmt" data-re>${ccFormatOptions(r)}</select></label>
    <div class="cc-grid">
      <label class="cc-field">${f && !ccIsWell(f) ? (unit === "dish" ? "Dishes" : "Flasks") : "Wells"}<input class="cc-big" data-cc="rows.${i}.wells" value="${esc(r.wells)}" inputmode="numeric" pattern="[0-9]*" enterkeyhint="next"></label>
      <label class="cc-field">Cells per ${unit}<input class="cc-big" data-cc="rows.${i}.perWell" value="${esc(r.perWell)}" inputmode="numeric" pattern="[0-9]*" placeholder="e.g. 40000" enterkeyhint="done"></label>
    </div>
    <div class="cc-echo" id="cc-echo-${i}"></div>
    ${ccVolHTML(r, i, f)}
    <div id="cc-out-${i}"></div></div>`;
}
function ccSquaresHTML() {
  const n = CC.chambers * cntSquaresPerChamber(), box = (k, i, title) => `<label class="cc-field">${title}<input class="cc-big cc-sq" data-cc="${k}.${i}" value="${esc(CC[k][i])}" inputmode="numeric" pattern="[0-9]*" enterkeyhint="next"></label>`;
  let cells = "";
  for (let i = 0; i < n; i++) cells += CC.viability ? box("live", i, `Square ${i + 1} live`) + box("dead", i, "dead") : box("live", i, `Square ${i + 1}`);
  return `<div class="cc-grid">${cells}</div>`;
}
function ccRenderInputs() {
  const ratios = CC_DATA.trypanRatios || [[1, 1]];
  $("#cc").innerHTML = `
  <div class="card" id="cc-count">
    <div class="cc-grid">
      <label class="cc-field"><span>Passage harvested</span><input class="cc-big cc-mid" data-cc="passage" value="${esc(CC.passage)}" inputmode="numeric" pattern="[0-9]*" placeholder="optional"></label>
    </div>
    <div class="cc-pass" id="cc-pass"></div>
  </div>
  <div class="card">
    <div class="cc-head"><h2>${CC.viability ? "Live / dead per large square" : "Live cells per large square"}</h2></div>
    ${ccSquaresHTML()}
    <button type="button" data-ccact="chambers">${CC.chambers === 1 ? "+ Second chamber (4 more squares)" : "Remove the second chamber"}</button>
    <div class="cc-field" id="cc-ratio-label">Cells : trypan blue</div>
    <div class="cc-seg" role="group" aria-labelledby="cc-ratio-label">${ratios.map((r, i) => `<button type="button" class="${i === CC.ratio ? "primary" : ""}" aria-pressed="${i === CC.ratio}" data-ccact="ratio" data-v="${i}"><b>${r[0]}:${r[1]}</b><small>×${(r[0] + r[1]) / r[0]}</small></button>`).join("")}</div>
    <label class="cc-check"><input type="checkbox" data-ccact="viability" ${CC.viability ? "checked" : ""}> Viability assay <span class="note">count dead cells too</span></label>
  </div>
  <div class="card cc-result" id="cc-result"></div>
  <div class="card">
    <label class="cc-field">Volume of the cell suspension (mL)<input class="cc-big" data-cc="volMl" value="${esc(CC.volMl)}" inputmode="decimal" enterkeyhint="done"></label>
    <div id="cc-total"></div>
  </div>
  <h3 class="cc-sec">What to seed</h3>
  ${CC.rows.map(ccRowHTML).join("")}
  <div class="cc-grid noprint"><button type="button" data-ccact="addRow" data-v="format">+ Add a format</button><button type="button" data-ccact="addRow" data-v="flask">+ Add a flask</button></div>
  <div class="card" id="cc-left"></div>
  <div class="card" id="cc-pipette"></div>
  <div class="cc-actions noprint">
    <button type="button" class="primary cut" data-ccact="share">Share result</button>
    <div class="cc-grid"><button type="button" data-ccact="copy">Copy result</button><button type="button" data-ccact="print">Print</button></div>
  </div>
  <div class="card" id="cc-sent"><div class="note">What is shared or copied: keep it as a note</div><pre class="cc-text" id="cc-text"></pre></div>
  <div class="noprint cc-actions">
    <label class="cc-check"><input type="checkbox" data-ccact="keepOn" ${CC.keepOn ? "checked" : ""}> Keep the screen on <span class="note" id="cc-wake"></span></label>
    <button type="button" class="cc-clear" data-ccact="clear">Clear for a new count…</button>
  </div>`;
  ccRenderOut();
}

function ccRenderOut() {
  const Q = ccPlan(), C = Q.C, pass = ccPassage();
  $("#cc-pass").innerHTML = pass ? `<span class="chip info cc-chip">${esc(pass.txt)}</span>` : "";
  $("#cc-pass").hidden = !pass;
  // the count
  const ok = [], cIss = ccIss(Q.issues);
  if (Q.has && !Q.issues.some(i => /not typed/.test(i[1]))) ok.push(`${C.counted} cells counted`);
  if (Q.has && C.filled > 1 && C.spread <= CNT_SPREAD_MAX) ok.push(`squares within ${fmt(C.spread, 1)}×`);
  $("#cc-result").classList.toggle("warn", Q.issues.length > 0);
  $("#cc-result").innerHTML = !Q.has ? `<div class="note">Type the squares: the result appears here.</div>` : `
    <div class="cc-field">Live cells</div>
    <div class="cc-big-num">${cntSci(C.perMl)} <span>/mL</span></div>
    <div class="num note">= mean ${fmt(C.mean, 1)} × ${C.ratio.factor} × 10⁴${CC.viability ? ` · viability ${isFinite(C.viab) ? fmt(C.viab, 1) + "%" : "–"}` : ""}</div>
    ${ok.length ? `<div class="row">${ok.map(t => `<span class="chip ok">${esc(t)}</span>`).join("")}</div>` : ""}${cIss}`;
  $("#cc-total").innerHTML = Q.has && isFinite(Q.available) ? `= <b class="num">${cntSci(Q.available)}</b> live cells in the tube` : "";
  // the rows
  Q.rows.forEach((x, i) => {
    const echo = $(`#cc-echo-${i}`), out = $(`#cc-out-${i}`); if (!out) return;
    if (echo) { const v = x.r.kind === "format" ? x.r.perWell : x.r.conc, n = cntCells(v);
      echo.innerHTML = !ccStrip(v) ? "" : !isFinite(n) ? `<span class="chip warn">not a number of cells</span>`
        : x.r.kind === "format" ? `<b>= ${cntSci(n)} per ${ccUnit(x.f)}</b>${isFinite(x.cm2) ? `<span class="note"> · ≈ ${cntSci(x.cm2)} cells/cm² (${x.f.areaCm2} cm²)</span>` : ""}` : `<b>= ${cntSci(n)} cells/mL</b>`; }
    if (!x.f) { out.innerHTML = ""; return; }
    const rec = $(`#cc-rec-${i}`), recHTML = x.volTyped ? `<button type="button" data-ccact="volBack" data-i="${i}">Back to ${ccVolNum(x.f)}&nbsp;${ccVolUnit(x.f)}</button>` : `<span class="note">the recommended volume; type another if you need it</span>`;
    if (rec && rec._html !== recHTML) { rec.innerHTML = recHTML; rec._html = recHTML; }
    if (!(x.seedMl > 0)) { out.innerHTML = `<div class="note">Type the volume ${ccPerUnit(x.r, x.f)}, in ${ccVolUnit(x.f)}.</div>`; return; }
    if (!x.ready) { out.innerHTML = `<div class="note">${x.r.kind === "format" ? "Type the wells and the cells per " + ccUnit(x.f) + "." : x.r.mode === "split" ? (x.split >= 1 ? "Type the suspension volume above." : "Type the split (1 : N).") : "Type the cells/mL."}</div>${ccIss(x.issues)}`; return; }
    const pip = Q.has ? `<div class="cc-pip">${cntVol(x.suspMl)} cells</div><div class="cc-pip">+ ${cntVol(x.mediumMl)} medium</div>` : `<div class="note">Type the count to get the volumes.</div>`;
    let head, tail;
    if (x.r.kind === "format") { head = `Mix ${cntVol(x.mixMl)} (${x.wells} × ${cntVol(x.seedMl)} + ${cntExtraPct()}%) · ${cntSci(x.cells)} cells`; tail = `then ${cntVol(x.seedMl)} per ${ccUnit(x.f)}`; }
    else if (x.r.mode === "split") { head = `1/${x.split} of the ${cntVol(Q.vol)} suspension`; tail = pass ? `new flask: P${pass.seeded}` : ""; }
    else { head = `${cntSci(x.cells)} cells in ${cntVol(x.seedMl)}`; tail = pass ? `new flask: P${pass.seeded}` : ""; }
    const pipOut = x.r.kind === "flask" && x.r.mode === "split" ? `<div class="cc-pip">${cntVol(x.suspMl)} cells</div><div class="cc-pip">+ ${cntVol(x.mediumMl)} medium</div>` : pip;
    if (x.volTyped) tail += `${tail ? " · " : ""}recommended volume: ${cntVol(x.f.seedMl)}`;
    out.innerHTML = `<div class="cc-out"><div class="note">${esc(head)}</div>${pipOut}${tail ? `<div class="note">${esc(tail)}</div>` : ""}</div>${ccIss(x.issues)}`;
  });
  // what's left, the pipetting list, the text
  const done = Q.rows.filter(x => x.ready);
  $("#cc-left").hidden = !(Q.has && isFinite(Q.vol));
  $("#cc-left").innerHTML = `<div class="cc-field">Left in the tube</div><div class="cc-left-num">${Q.leftMl < 0 ? "none" : `${cntVol(Q.leftMl)} · ${cntSci(Q.leftCells)} cells`}</div>${Q.short ? `<div class="callout bad">${esc(Q.short)}</div>` : ""}`;
  const medium = done.reduce((a, x) => a + (isFinite(x.mediumMl) ? x.mediumMl : 0), 0);
  $("#cc-pipette").hidden = !(Q.has && done.length);
  $("#cc-pipette").innerHTML = `<h2>To pipette</h2>${done.map(x => `<div class="cc-pipe-row"><span>${esc(x.f.name)}${x.r.kind === "flask" && x.r.mode === "split" ? ` (1:${x.split})` : ""}<br><span class="note">${cntVol(x.seedMl)} ${ccPerUnit(x.r, x.f)}</span></span><span class="num"><b>${cntVol(x.suspMl)}</b> + ${cntVol(x.mediumMl)}</span></div>`).join("")}
    <div class="cc-pipe-row"><span class="note">Medium in total</span><span class="num">${cntVol(medium)}</span></div><div class="note">cells (bold) + medium; plate mixes include +${cntExtraPct()}%</div>`;
  $("#cc-text").textContent = ccText(Q);
  // the bar at the bottom: always in sight while scrolling to the rows
  const bar = $("#cc-bar"); bar.hidden = !Q.has; document.body.classList.toggle("has-bar", Q.has);
  bar.innerHTML = Q.has ? `<b class="num">${cntSci(C.perMl)} /mL</b>${isFinite(Q.leftMl) && done.length ? `<span class="cc-bar-sub">${Q.leftMl < 0 ? "not enough cells" : cntVol(Q.leftMl) + " left"}</span>` : ""}<a href="#cc-count">Count ↑</a>` : "";
}

// ---- Actions ----
let ccLock = null;
async function ccWake() {
  const note = $("#cc-wake"); if (!("wakeLock" in navigator)) { if (note) note.textContent = CC.keepOn ? "(not possible in this browser)" : ""; return; }
  if (note) note.textContent = "";
  try { if (CC.keepOn && document.visibilityState === "visible" && !ccLock) { ccLock = await navigator.wakeLock.request("screen"); ccLock.addEventListener("release", () => { ccLock = null; }); }
        else if (!CC.keepOn && ccLock) { await ccLock.release(); ccLock = null; } } catch {}
}
async function ccCopy(t) { try { await navigator.clipboard.writeText(t); return true; } catch {
  try { const a = document.createElement("textarea"); a.value = t; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); return ok; } catch { return false; } } }
const CC_ACTIONS = {
  ratio(d) { CC.ratio = +d.v; ccSave(); ccRenderInputs(); },
  chambers() { CC.chambers = CC.chambers === 1 ? 2 : 1; ccSave(); ccRenderInputs(); },
  viability(d, el) { CC.viability = el.checked; ccSave(); ccRenderInputs(); },
  keepOn(d, el) { CC.keepOn = el.checked; ccSave(); ccWake(); },
  mode(d) { CC.rows[+d.i].mode = d.v; ccSave(); ccRenderInputs(); },
  volBack(d) { CC.rows[+d.i].vol = ""; ccSave(); ccRenderInputs(); },
  addRow(d) { CC.rows.push(ccRowBlank(d.v)); ccSave(); ccRenderInputs(); const all = document.querySelectorAll(".cc-row"); all[all.length - 1].scrollIntoView({ block: "center" }); },
  delRow(d) { CC.rows.splice(+d.i, 1); ccSave(); ccRenderInputs(); },
  async clear() { if (!await ask("Clear the count and every row, for a new count?", "Clear everything", "Keep this count")) return; const keep = CC.keepOn; CC = ccBlank(); CC.keepOn = keep; ccSave(); ccRenderInputs(); window.scrollTo(0, 0); },
  print() { window.print(); },
  async copy() { toast(await ccCopy(ccText(ccPlan())) ? "Copied" : "Could not copy: select the text below"); },
  async share() { const text = ccText(ccPlan());
    if (navigator.share) { try { await navigator.share({ title: "Cell count", text }); } catch (e) { if (e && e.name !== "AbortError") toast("Could not share: use Copy result"); } return; }
    toast(await ccCopy(text) ? "This browser cannot share: copied instead" : "Could not share or copy: select the text below"); },
};

function ccWire() {
  const root = $("#cc");
  root.addEventListener("input", e => { const k = e.target.dataset.cc; if (!k) return;
    const path = k.split("."); let o = CC; for (let i = 0; i < path.length - 1; i++) o = o[path[i]];
    o[path[path.length - 1]] = e.target.value;
    if (/^rows\.\d+\.fmt$/.test(k)) o.vol = "";   // another format: back to its own recommended volume
    if (/^(live|dead)\./.test(k)) CC.at = new Date().toISOString();   // the time of the count
    ccSave(); if (e.target.dataset.re !== undefined) ccRenderInputs(); else ccRenderOut(); });
  // the volume box: a tap selects the number, so typing replaces it; left empty, it shows the recommended volume again
  root.addEventListener("focusin", e => { const t = e.target; if (t.classList.contains("cc-vol")) setTimeout(() => { if (document.activeElement === t) t.select(); }, 0); });
  root.addEventListener("focusout", e => { const t = e.target; if (!t.classList.contains("cc-vol") || ccStrip(t.value)) return;
    const r = CC.rows[+t.dataset.cc.split(".")[1]], f = r && ccFormat(r.fmt); if (f) t.value = ccVolNum(f); });
  root.addEventListener("click", e => { const b = e.target.closest("[data-ccact]"); if (b && CC_ACTIONS[b.dataset.ccact]) CC_ACTIONS[b.dataset.ccact](b.dataset, b); });
  // Enter (or "next" on a phone keyboard) moves to the next square
  root.addEventListener("keydown", e => { if (e.key !== "Enter" || !e.target.classList.contains("cc-sq")) return; e.preventDefault();
    const all = [...root.querySelectorAll(".cc-sq")], i = all.indexOf(e.target); if (i < all.length - 1) all[i + 1].focus(); else e.target.blur(); });
  document.addEventListener("visibilitychange", ccWake);
}
// the line at the top of a printout (the title and the date): the printout has no banner
window.addEventListener("beforeprint", () => { const d = new Date(), z = n => String(n).padStart(2, "0");
  $(".printhead").textContent = `KRAKENLAB · Cell count · printed ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`; });
ccWire(); ccRenderInputs(); ccWake();
