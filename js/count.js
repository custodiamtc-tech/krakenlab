/* The counting arithmetic (Neubauer chamber) and its checks.
     cells/mL = mean of the large squares × trypan blue dilution factor × 10⁴
     mix      = wells × seeding volume × (1 + extra %); concentration = cells per well ÷ seeding volume
     cells    = concentration × mix; suspension = cells ÷ cells/mL; medium = mix − suspension
   The settings (extra %, trypan blue ratios, squares per chamber, minimum count, spin) are in data.js. */
const CNT_NEUBAUER_FACTOR = 1e4;   // one large square holds 0.1 µL → count × 10⁴ = cells/mL
const CNT_SPREAD_MAX = 2;          // squares differing more than 2× (largest ÷ smallest) are flagged: cells not evenly spread
const CNT_MIN_PIPETTE_UL = 5;      // below this, the volume of suspension is too small to pipette accurately
const CNT_MAX_SQUARES = 8;         // two chambers of 4 large squares

// Numbers typed and shown. "1,25" and "1.25" are both read as 1.25.
function num(v) { if (v === null || v === undefined || v === "") return NaN; if (typeof v === "number") return v; const n = parseFloat(String(v).trim().replace(",", ".")); return isFinite(n) ? n : NaN; }
function fmt(v, d = 2) { return isFinite(v) ? Number(v).toFixed(d) : "–"; }
function fmtUL(v) { if (!isFinite(v)) return "–"; if (Math.abs(v) >= 100) return v.toFixed(0); if (Math.abs(v) >= 10) return v.toFixed(1); return v.toFixed(2); }
function fmtML(v) { if (!isFinite(v)) return "–"; return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2); }

// 125000 → "1.25 × 10⁵"
const CNT_SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
function cntSci(n) {
  if (!isFinite(n)) return "–"; if (n === 0) return "0"; if (Math.abs(n) < 1e4) return String(Math.round(n));
  const e = Math.floor(Math.log10(Math.abs(n))), m = n / Math.pow(10, e);
  return `${m.toFixed(2)} × 10${String(e).split("").map(c => CNT_SUP[c]).join("")}`;
}
// A number of cells typed in full: "40000", "40 000", "40,000", "40.000"; "4e4" also read (keyboards that have an e)
function cntCells(v) { const s = String(v ?? "").trim().replace(/[\s   ]/g, ""); if (!s) return NaN; if (/e/i.test(s)) { const n = num(s); return n > 0 ? n : NaN; }
  const d = s.replace(/[.,'’]/g, ""); return /^\d+$/.test(d) ? parseInt(d, 10) : NaN; }
// 40000 → "40 000"
const cntGroup = n => isFinite(n) ? String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : "–";
function cntVol(ml) { if (!isFinite(ml)) return "–"; return Math.abs(ml) < 1 ? `${fmtUL(ml * 1000)} µL` : `${fmtML(ml)} mL`; }

// Settings, with safe values when data.js leaves one out
const cntExtraPct = () => num(CC_DATA.extraPct) >= 0 ? num(CC_DATA.extraPct) : 10;
const cntSquaresPerChamber = () => num(CC_DATA.squaresPerChamber) || 4;
const cntMinCells = () => num(CC_DATA.minCellsCounted) || 100;
const cntSpin = () => CC_DATA.spin || "300 × g, 3 min";

// Trypan blue ratio [cells, trypan] by its place in the list, and its dilution factor
function cntRatio(i) { const list = (CC_DATA.trypanRatios || [[1, 1]]), r = list[i] || list[0] || [1, 1]; return { r, factor: (r[0] + r[1]) / r[0], txt: `${r[0]} : ${r[1]}` }; }

// The count. c = { chambers: 1|2, live: [n|null…], dead: [n|null…], ratio: index, viability: bool }
function cntCount(c) {
  const nSq = c.chambers * cntSquaresPerChamber(), live = c.live.slice(0, nSq), filled = live.filter(v => v !== null);
  const R = cntRatio(c.ratio);
  const mean = filled.length ? filled.reduce((a, v) => a + v, 0) / filled.length : NaN;
  const C = { nSq, filled: filled.length, counted: filled.reduce((a, v) => a + v, 0), mean, ratio: R, perMl: mean * R.factor * CNT_NEUBAUER_FACTOR,
              spread: filled.length > 1 && Math.min(...filled) > 0 ? Math.max(...filled) / Math.min(...filled) : (filled.length > 1 && Math.max(...filled) > 0 && Math.min(...filled) === 0 ? Infinity : 1) };
  if (c.viability) { const dead = c.dead.slice(0, nSq), pairs = live.map((v, i) => [v, dead[i]]).filter(([a, b]) => a !== null && b !== null);
    const sl = pairs.reduce((a, x) => a + x[0], 0), sd = pairs.reduce((a, x) => a + x[1], 0); C.viab = sl + sd > 0 ? sl / (sl + sd) * 100 : NaN; }
  return C;
}
// Checks on a count with at least one square typed: [level, text]. They warn; they never stop anything.
function cntCountIssues(C, chambers) {
  const out = [];
  if (C.filled < C.nSq) out.push(["warn", `${C.nSq - C.filled} of the ${C.nSq} squares not typed.`]);
  if (C.counted < cntMinCells()) out.push(["warn", `only ${C.counted} cells counted (counting error above ~10%)${chambers === 1 ? ": count the second chamber too" : ""}.`]);
  if (C.spread > CNT_SPREAD_MAX) out.push(["warn", "the squares differ more than 2×: cells not evenly spread (clumps?). Mix well and count again."]);
  return out;
}

// One seeding mix: wells × seeding volume + extra %, at cellsPerWell per well, from a suspension at perMl
function cntMix(cellsPerWell, seedMl, wells, perMl, extraPct) {
  const conc = cellsPerWell / seedMl, mixMl = wells * seedMl * (1 + extraPct / 100), cells = conc * mixMl;
  const suspMl = cells / perMl, mediumMl = mixMl - suspMl;
  return { conc, mixMl, cells, suspMl, mediumMl };
}
// Checks on a mix: [level, text]
function cntMixIssues(x) {
  if (isFinite(x.suspMl) && x.suspMl > x.mixMl) return [["bad", `the count is too dilute — ${cntVol(x.suspMl)} of suspension is more than the ${cntVol(x.mixMl)} of mix. Spin down (${cntSpin()}) and resuspend in a smaller volume, then count again.`]];
  if (isFinite(x.suspMl) && x.suspMl * 1000 < CNT_MIN_PIPETTE_UL && x.suspMl > 0) return [["warn", `only ${cntVol(x.suspMl)} of suspension: too little to pipette accurately. Make an intermediate dilution of the suspension, or a larger mix.`]];
  return [];
}
