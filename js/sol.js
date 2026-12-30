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
  // ---- a row of tubes, worked back from the last one ----
  // concs: from the highest down, all above 0; vol: what every tube must be left with (mL).
  // The last tube gives nothing away, so vol is all that is made of it. Every tube before it is made to
  // vol + what the next tube takes out of it:
  //     take tᵢ = madeᵢ · cᵢ / cᵢ₋₁      diluentᵢ = madeᵢ − tᵢ      madeᵢ₋₁ = vol + tᵢ
  // Until 1.3 every tube got vol of diluent and a transfer of vol / (factor − 1). That leaves vol only in a tube
  // whose next step has the same factor, and never in the last one: 60, 30, 12, 6, 3 at 220 µL left 220, 293, 147,
  // 220 and 440 µL (found by Carlos, 2026-12-30). The app's tests/r1064series.js runs on this folder too.
  function row(concs, vol) {
    const tubes = concs.map((c, i) => ({ i: i + 1, conc: c, factor: i ? concs[i - 1] / c : null, fromPrev: null, diluent: null, total: vol, gives: 0, keeps: vol }));
    for (let i = tubes.length - 1; i > 0; i--) {
      const t = tubes[i], up = tubes[i - 1];
      t.fromPrev = t.total / t.factor; t.diluent = t.total - t.fromPrev;
      up.gives = t.fromPrev; up.total = vol + t.fromPrev;
    }
    return tubes;
  }
  // tube 1: from a stock at stockConc (same unit), or the starting solution itself
  function firstTube(tube, stockConc, higher) {
    if (!(stockConc > 0)) return { total: tube.total };
    if (tube.conc > stockConc) throw new Error(higher);
    const v1 = tube.conc / stockConc * tube.total;
    return { total: tube.total, stock: v1, diluent: tube.total - v1 };
  }
  // ---- serial dilution ----
  // start: concentration of the first tube; one factor for every step; n tubes; vol: what each tube keeps (mL).
  function serial(start, factor, n, vol, opts = {}) {
    if (!(factor > 1)) throw new Error("the dilution factor must be above 1");
    if (!(n >= 1)) throw new Error("at least one tube");
    const tubes = row(Array.from({ length: n }, (_, i) => start / Math.pow(factor, i)), vol);
    const first = firstTube(tubes[0], opts.stockConc, "the first tube is more concentrated than the stock");
    return { tubes, first, diluent: (first.diluent || 0) + tubes.reduce((a, t) => a + (t.diluent || 0), 0) };
  }
  /* ---- dilution series from a typed list of concentrations ----
     serial() above makes c / factor^i, one factor for the whole series. A dose range is often not a
     factor series at all (10, 5, 2, 1, 0.5, 0), so here each STEP has its own factor, cᵢ₋₁ / cᵢ (row() above).
     A trailing 0 is the vehicle tube: it is diluent only, never a dilution step.

     SOLVENT. A drug stock in DMSO (or ethanol) is, by volume, solvent. Tube 1 made from a stock at
     stockConc carries a solvent fraction of c₁ / stockConc. A plain serial dilution then divides the
     solvent along with the drug, so the lowest dose sees far less solvent than the highest and the
     comparison is not clean. Holding it constant takes TWO diluents, and this is the part that is
     easy to get wrong:
       · tube 1: stock + PLAIN diluent            → solvent = c₁ / stockConc = p
       · tubes 2…n and the vehicle: diluent WITH the solvent at p
         (tube i = tᵢ from tube i−1, at p, plus diluent, at p → still p)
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
    const tubes = row(doses, vol);
    if (vehicle) tubes.push({ i: tubes.length + 1, conc: 0, factor: null, fromPrev: null, diluent: vol, total: vol, gives: 0, keeps: vol, vehicle: true });
    const first = firstTube(tubes[0], opts.stockConc, "the first concentration is higher than the stock");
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
  // the unit goes by the number as shown (4 figures), so 0.99999… mL reads 1 mL, not 1000 µL
  function niceVol(ml) { const a = +Math.abs(ml).toPrecision(4); return a >= 1000 ? [ml / 1000, "L"] : a >= 1 ? [ml, "mL"] : [ml * 1000, "µL"]; }
  // fewer than 1 µL cannot be pipetted accurately
  const tooSmall = ml => ml > 0 && ml < 1e-3 * (1 - 1e-9);   // exactly 1 µL is fine (rounding can give 0.99999…)

  return { CONC, VOL, MASS, MOL, family, convertConc, compatible, needsMW, massToWeigh, dilute, serial, serialList, buffer, resuspendMl, niceMass, niceVol, tooSmall };
})();
