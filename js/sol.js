/* Solutions and dilutions: the calculations (no screen code), all under one name, SOL.
   Units are grouped in families; a value is turned into the family's base unit (molar: M; mass per volume: g/L;
   volume: mL; mass: g), calculated, and turned back. Crossing molar ↔ mass needs the molecular weight (g/mol). */
const SOL = (() => {
  // ---- units ----
  const CONC = {   // concentration units → [family, factor to the family's base]
    "M": ["molar", 1], "mM": ["molar", 1e-3], "µM": ["molar", 1e-6], "nM": ["molar", 1e-9], "pM": ["molar", 1e-12],
    "g/L": ["mass", 1], "mg/mL": ["mass", 1], "µg/µL": ["mass", 1], "mg/L": ["mass", 1e-3], "µg/mL": ["mass", 1e-3], "ng/µL": ["mass", 1e-3], "ng/mL": ["mass", 1e-6],
    "% w/v": ["mass", 10],                       // 1% w/v = 1 g per 100 mL = 10 g/L
    "% v/v": ["vv", 1], "×": ["x", 1] };
  const VOL = { "L": 1000, "mL": 1, "µL": 1e-3 };
  const MASS = { "kg": 1000, "g": 1, "mg": 1e-3, "µg": 1e-6, "ng": 1e-9 };
  const MOL = { "mol": 1, "mmol": 1e-3, "µmol": 1e-6, "nmol": 1e-9, "pmol": 1e-12 };
  const family = u => (CONC[u] || [])[0];

  // a concentration in unit "from" expressed in unit "to"; mw (g/mol) needed between molar and mass
  function convertConc(v, from, to, mw) {
    const [fa, ff] = CONC[from] || [], [ta, tf] = CONC[to] || [];
    if (!fa || !ta) throw new Error("unknown unit");
    if (fa === ta) return v * ff / tf;
    if (fa === "molar" && ta === "mass") { if (!(mw > 0)) throw new Error("needs the molecular weight"); return v * ff * mw / tf; }
    if (fa === "mass" && ta === "molar") { if (!(mw > 0)) throw new Error("needs the molecular weight"); return v * ff / mw / tf; }
    throw new Error(`${from} and ${to} cannot be converted into each other`);
  }
  // can these two units be compared (directly, or with a molecular weight)?
  const compatible = (a, b) => { const fa = family(a), fb = family(b); return fa === fb || (fa === "molar" && fb === "mass") || (fa === "mass" && fb === "molar"); };
  const needsMW = (a, b) => family(a) !== family(b);

  // ---- solution from a powder: mass to weigh (g) ----
  // conc in a molar unit (needs mw) or a mass unit (% w/v, mg/mL …); volume in mL
  function massToWeigh(conc, unit, volMl, mw) {
    const gPerL = family(unit) === "mass" ? conc * CONC[unit][1] : convertConc(conc, unit, "g/L", mw);
    return gPerL * volMl / 1000;
  }
  // ---- dilution, C1·V1 = C2·V2: volume of stock (mL) for a final volume (mL) ----
  function dilute(c1, u1, c2, u2, v2Ml, mw) {
    const c2in1 = convertConc(c2, u2, u1, mw);
    if (!(c1 > 0)) throw new Error("the stock concentration must be above zero");
    if (c2in1 > c1 * (1 + 1e-12)) throw new Error("the final concentration is higher than the stock");
    const v1 = c2in1 / c1 * v2Ml;
    return { v1, diluent: v2Ml - v1, factor: c1 / c2in1 };
  }
  // ---- serial dilution ----
  // start: concentration of the first tube; factor ≥ 1.0001; n tubes; vol: volume each tube should keep (mL).
  // Each tube gets t = vol / (factor − 1) from the tube before and vol of diluent: t / (t + vol) = 1 / factor,
  // and after passing t on it keeps vol. "firstFromStock": the first tube is itself made from a stock at stockConc
  // (same unit); otherwise the first tube is the starting solution, of which vol + t is needed.
  function serial(start, factor, n, vol, opts = {}) {
    if (!(factor > 1)) throw new Error("the dilution factor must be above 1");
    if (!(n >= 1)) throw new Error("at least one tube");
    const t = vol / (factor - 1), tubes = [];
    for (let i = 0; i < n; i++) tubes.push({ i: i + 1, conc: start / Math.pow(factor, i), fromPrev: i === 0 ? null : t, diluent: i === 0 ? null : vol, keeps: vol });
    const lastKeeps = vol + t;   // the last tube keeps what it would have passed on (or discard t so every tube has vol)
    tubes[n - 1].keepsIfNotDiscarded = n > 1 ? lastKeeps : vol;
    let first;
    if (opts.stockConc > 0) {   // make tube 1 from a stock: total in tube 1 = vol + t (t passed on), at "start"
      const need = n > 1 ? vol + t : vol;   // stock and start in the same unit
      if (start > opts.stockConc) throw new Error("the first tube is more concentrated than the stock");
      const v1 = start / opts.stockConc * need; first = { total: need, stock: v1, diluent: need - v1 };
    } else first = { total: n > 1 ? vol + t : vol };
    return { t, tubes, first };
  }
  /* ---- dilution series from a typed list of concentrations ----
     serial() above makes c / factor^i, one factor for the whole series. A dose range is often not a
     factor series at all (10, 5, 2, 1, 0.5, 0), so here each STEP has its own factor:
         fᵢ = cᵢ₋₁ / cᵢ      transfer tᵢ = vol / (fᵢ − 1)      (same formula as serial(), per step)
     Tube i−1 therefore holds vol + tᵢ while it is being used, and keeps vol after passing tᵢ on.
     A trailing 0 is the vehicle tube: it is diluent only, never a dilution step.

     SOLVENT. A drug stock in DMSO (or ethanol) is, by volume, solvent. Tube 1 made from a stock at
     stockConc carries a solvent fraction of c₁ / stockConc. A plain serial dilution then divides the
     solvent along with the drug, so the lowest dose sees far less solvent than the highest and the
     comparison is not clean. Holding it constant takes TWO diluents, and this is the part that is
     easy to get wrong:
       · tube 1: stock + PLAIN diluent            → solvent = c₁ / stockConc = p
       · tubes 2…n and the vehicle: diluent WITH the solvent at p
         (tube i = tᵢ from tube i−1, at p, plus vol of diluent, at p → still p)
     Putting solvent in tube 1's diluent as well would give p + (1 − p)·p, about twice p. */
  function serialList(concs, vol, opts = {}) {
    const list = (concs || []).map(Number).filter(x => isFinite(x) && x >= 0);
    if (list.length < 2) throw new Error("type at least two concentrations");
    const vehicle = list[list.length - 1] === 0;           // a trailing 0 is the vehicle tube
    const doses = vehicle ? list.slice(0, -1) : list;
    if (!doses.length) throw new Error("type at least one concentration above zero");
    if (doses.some(x => x <= 0)) throw new Error("only the last concentration may be 0 (the vehicle)");
    for (let i = 1; i < doses.length; i++) if (!(doses[i] < doses[i - 1])) throw new Error("the concentrations must go from the highest down to the lowest");
    if (!(vol > 0)) throw new Error("the volume each tube keeps must be above zero");
    const tubes = doses.map((c, i) => {
      if (i === 0) return { i: 1, conc: c, factor: null, fromPrev: null, diluent: null, keeps: vol };
      const factor = doses[i - 1] / c, t = vol / (factor - 1);
      return { i: i + 1, conc: c, factor, fromPrev: t, diluent: vol, keeps: vol };
    });
    // each tube must hold what it keeps plus what it passes on to the next one
    tubes.forEach((t, i) => { t.total = vol + (tubes[i + 1] ? tubes[i + 1].fromPrev : 0); });
    if (vehicle) tubes.push({ i: tubes.length + 1, conc: 0, factor: null, fromPrev: null, diluent: vol, keeps: vol, total: vol, vehicle: true });
    // tube 1 from a stock, if one was given (same unit as the concentrations)
    let first = { total: tubes[0].total };
    if (opts.stockConc > 0) {
      if (doses[0] > opts.stockConc) throw new Error("the first concentration is higher than the stock");
      const v1 = doses[0] / opts.stockConc * tubes[0].total;
      first = { total: tubes[0].total, stock: v1, diluent: tubes[0].total - v1 };
    }
    // the solvent the stock is dissolved in, held constant across the series (see above)
    let solvent = null;
    if (opts.stockConc > 0 && opts.solvent) {
      const p = doses[0] / opts.stockConc;
      solvent = { name: opts.solvent, frac: p, pct: p * 100,
                  overLimit: opts.limitPct > 0 ? p * 100 > opts.limitPct : false, limitPct: opts.limitPct > 0 ? opts.limitPct : null };
    }
    const diluentPlain = first.diluent !== undefined ? first.diluent : 0;        // tube 1 only
    const diluentMatched = tubes.slice(1).reduce((a, t) => a + (t.diluent || 0), 0);   // tubes 2…n and the vehicle
    return { tubes, first, solvent, vehicle, diluentPlain, diluentMatched };
  }
  // ---- buffer from several components ----
  // rows: { type: "stock" (c, unit, stock, stockUnit[, mw]) | "neat" (% v/v from a 100% liquid) | "powder" (c, unit, mw) }
  // returns per row { ml } or { g }, and the water to add (volume not counting solids, which add volume).
  function buffer(rows, volMl) {
    let liquids = 0;
    const out = rows.map(r => {
      try {
        if (r.type === "neat") { const ml = r.c / 100 * volMl; liquids += ml; return { ml }; }
        if (r.type === "powder") return { g: massToWeigh(r.c, r.unit, volMl, r.mw) };
        const d = dilute(r.stock, r.stockUnit, r.c, r.unit, volMl, r.mw); liquids += d.v1; return { ml: d.v1 };
      } catch (e) { return { err: e.message }; }
    });
    return { rows: out, liquids, water: volMl - liquids, over: liquids > volMl * (1 + 1e-9) };
  }
  // ---- amounts: mass ↔ moles ----
  // volume to resuspend an amount (moles) at a molar concentration: e.g. 25 nmol of primer to 100 µM → 250 µL
  const resuspendMl = (mol, conc, unit) => mol / (conc * CONC[unit][1]) * 1000;

  // ---- choosing units for display ----
  function niceMass(g) { const a = Math.abs(g); return a >= 1000 ? [g / 1000, "kg"] : a >= 1 ? [g, "g"] : a >= 1e-3 ? [g * 1e3, "mg"] : a >= 1e-6 ? [g * 1e6, "µg"] : [g * 1e9, "ng"]; }
  function niceVol(ml) { const a = Math.abs(ml); return a >= 1000 ? [ml / 1000, "L"] : a >= 1 ? [ml, "mL"] : [ml * 1000, "µL"]; }
  // fewer than 1 µL cannot be pipetted accurately
  const tooSmall = ml => ml > 0 && ml < 1e-3 * (1 - 1e-9);   // exactly 1 µL is fine (rounding can give 0.99999…)

  return { CONC, VOL, MASS, MOL, family, convertConc, compatible, needsMW, massToWeigh, dilute, serial, serialList, buffer, resuspendMl, niceMass, niceVol, tooSmall };
})();
