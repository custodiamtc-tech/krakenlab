/* The recipes, protocols and compounds (molecular weights in g/mol), then the links. */
const BT = {
 "recipes": [
  {
   "id": "r1",
   "section": "SDS-PAGE",
   "name": "Resolving buffer: 1.5 M Tris-HCl pH 8.8",
   "baseMl": 500,
   "items": [
    {
     "name": "Trizma base",
     "amount": 90.86,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in {v:0.6} ddH2O. Adjust pH to 8.8 with HCl. Bring to volume with ddH2O.",
   "stock": {
    "c": 1.5,
    "unit": "M"
   }
  },
  {
   "id": "r2",
   "section": "SDS-PAGE",
   "name": "Stacking buffer: 1.0 M Tris-HCl pH 6.8",
   "baseMl": 500,
   "items": [
    {
     "name": "Trizma base",
     "amount": 60.57,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in {v:0.6} ddH2O. Adjust pH to 6.8 with HCl. Bring to volume with ddH2O.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r3",
   "section": "SDS-PAGE",
   "name": "Running buffer 5× (Laemmli)",
   "baseMl": 5000,
   "items": [
    {
     "name": "Trizma base",
     "amount": 151.25,
     "unit": "g"
    },
    {
     "name": "Glycine",
     "amount": 720,
     "unit": "g"
    },
    {
     "name": "10% SDS",
     "amount": 500,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve Tris and glycine in {v:0.8} ddH2O, then add the SDS. Bring to volume. Use 1:5 (200 mL stock + 800 mL ddH2O)."
  },
  {
   "id": "r4",
   "section": "SDS-PAGE",
   "name": "Transfer buffer (base, without methanol)",
   "baseMl": 8000,
   "items": [
    {
     "name": "Trizma base",
     "amount": 29.1,
     "unit": "g"
    },
    {
     "name": "Glycine",
     "amount": 144.2,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in {v:0.375} ddH2O, bring to volume. Before use: 800 mL base + 200 mL methanol = 1 L ready-to-use (keep cold)."
  },
  {
   "id": "r5",
   "section": "SDS-PAGE",
   "name": "TBS 10×",
   "baseMl": 5000,
   "items": [
    {
     "name": "NaCl",
     "amount": 400,
     "unit": "g"
    },
    {
     "name": "KCl",
     "amount": 10,
     "unit": "g"
    },
    {
     "name": "Trizma base",
     "amount": 150,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in {v:0.6} ddH2O, adjust pH to 7.4 with HCl, bring to volume. Use 1:10. TBS-T: add 1 mL Tween-20 per litre of 1× TBS."
  },
  {
   "id": "r6",
   "section": "SDS-PAGE",
   "name": "SDS loading buffer 6×",
   "baseMl": 10,
   "items": [
    {
     "name": "1.0 M Tris-HCl pH 6.8 (stacking buffer)",
     "amount": 7,
     "unit": "mL"
    },
    {
     "name": "Glycerol",
     "amount": 3,
     "unit": "mL"
    },
    {
     "name": "β-mercaptoethanol",
     "amount": 425,
     "unit": "µL"
    },
    {
     "name": "SDS",
     "amount": 1,
     "unit": "g"
    },
    {
     "name": "Bromophenol blue",
     "amount": 10,
     "unit": "mg"
    }
   ],
   "steps": "Mix Tris, glycerol and β-ME; dissolve SDS and bromophenol blue; bring to volume. Aliquot 500 µL, store at −20 °C."
  },
  {
   "id": "r7",
   "section": "SDS-PAGE",
   "name": "DTT 1 M",
   "baseMl": 20,
   "items": [
    {
     "name": "DTT",
     "amount": 3.09,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in ddH2O, filter (0.22 µm), aliquot 1 mL, store at −20 °C.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r8",
   "section": "SDS-PAGE",
   "name": "Stripping buffer",
   "baseMl": 500,
   "items": [
    {
     "name": "1.0 M Tris-HCl pH 6.8 (stacking buffer)",
     "amount": 20.2,
     "unit": "mL"
    },
    {
     "name": "10% SDS",
     "amount": 100,
     "unit": "mL"
    },
    {
     "name": "β-mercaptoethanol",
     "amount": 50,
     "unit": "µL"
    }
   ],
   "steps": "Bring to volume with ddH2O. Before use add 5 µL β-ME per 5 mL (in the hood)."
  },
  {
   "id": "r9",
   "section": "SDS-PAGE",
   "name": "Stripping buffer, mild (glycine pH 2.0)",
   "baseMl": 1000,
   "items": [
    {
     "name": "Glycine",
     "amount": 15,
     "unit": "g"
    },
    {
     "name": "10% SDS (or 1 g SDS)",
     "amount": 10,
     "unit": "mL"
    },
    {
     "name": "Tween-20",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve the glycine in half the volume of ddH2O (MilliQ), adjust the pH to 2.0 with HCl, add the detergents (SDS and Tween-20), and bring to volume with ddH2O (MilliQ). Store at 4 °C. Use: 20 min at RT."
  },
  {
   "id": "r10",
   "section": "SDS-PAGE",
   "name": "APS 10% (ammonium persulfate)",
   "baseMl": 10,
   "items": [
    {
     "name": "Ammonium persulfate",
     "amount": 1,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve in water. Make fresh, or store single-use aliquots at −20 °C. Added to the gel mixes just before TEMED.",
   "storage": "Fresh, or aliquots at −20 °C",
   "stock": {
    "c": 10,
    "unit": "% w/v"
   }
  },
  {
   "id": "r11",
   "section": "SDS-PAGE",
   "name": "Bromophenol blue 1%",
   "baseMl": 10,
   "items": [
    {
     "name": "Bromophenol blue",
     "amount": 100,
     "unit": "mg"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "1% (w/v) in water, for the Laemmli sample buffers 2× and 4×.",
   "storage": "RT",
   "stock": {
    "c": 1,
    "unit": "% w/v"
   }
  },
  {
   "id": "r12",
   "section": "SDS-PAGE",
   "name": "Laemmli sample buffer 2×",
   "baseMl": 10,
   "items": [
    {
     "name": "1.0 M Tris-HCl pH 6.8 (stacking buffer)",
     "amount": 1.25,
     "unit": "mL"
    },
    {
     "name": "10% SDS",
     "amount": 4,
     "unit": "mL"
    },
    {
     "name": "Glycerol 100%",
     "amount": 2,
     "unit": "mL"
    },
    {
     "name": "1% bromophenol blue",
     "amount": 0.1,
     "unit": "mL"
    },
    {
     "name": "β-mercaptoethanol (add fresh)",
     "amount": 0.5,
     "unit": "mL"
    },
    {
     "name": "ddH2O",
     "amount": 2.15,
     "unit": "mL"
    }
   ],
   "steps": "Final: 125 mM Tris-HCl pH 6.8, 4% SDS, 20% glycerol, 0.01% bromophenol blue, 5% β-mercaptoethanol (or 100 mM DTT instead). Mix 1:1 with the sample. Heat 5 min at 95 °C and spin briefly before loading; multi-pass membrane proteins 10 min at 70 °C (boiling can aggregate them). Add the β-mercaptoethanol fresh, or keep aliquots without it; leave it out for non-reducing gels.",
   "storage": "Without reducing agent RT (SDS precipitates in the cold); with reducing agent −20 °C"
  },
  {
   "id": "r13",
   "section": "SDS-PAGE",
   "name": "Laemmli sample buffer 4×",
   "baseMl": 10,
   "items": [
    {
     "name": "1.0 M Tris-HCl pH 6.8 (stacking buffer)",
     "amount": 2.5,
     "unit": "mL"
    },
    {
     "name": "SDS (powder: 10% SDS would not fit in the volume)",
     "amount": 0.8,
     "unit": "g"
    },
    {
     "name": "Glycerol 100%",
     "amount": 4,
     "unit": "mL"
    },
    {
     "name": "1% bromophenol blue",
     "amount": 0.2,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 9,
     "unit": "mL"
    },
    {
     "name": "β-mercaptoethanol (add fresh)",
     "amount": 1,
     "unit": "mL"
    }
   ],
   "steps": "Final: 250 mM Tris-HCl pH 6.8, 8% SDS, 40% glycerol, 0.02% bromophenol blue, 10% β-mercaptoethanol (or 200 mM DTT instead). Dissolve the SDS in the Tris, glycerol and water (warm gently), bring to {v:0.9}, then add the β-mercaptoethanol to {V}. Mix 1 volume with 3 volumes of sample. Heat 5 min at 95 °C (multi-pass membrane proteins 10 min at 70 °C). Leave out the β-mercaptoethanol for non-reducing gels.",
   "storage": "Without reducing agent RT; with reducing agent −20 °C"
  },
  {
   "id": "r14",
   "section": "SDS-PAGE",
   "name": "Tris-glycine running buffer 5× (Molecular Cloning version, 250 mM glycine)",
   "baseMl": 1000,
   "items": [
    {
     "name": "Trizma base",
     "amount": 15.1,
     "unit": "g"
    },
    {
     "name": "Glycine (electrophoresis grade)",
     "amount": 94,
     "unit": "g"
    },
    {
     "name": "10% SDS (electrophoresis grade)",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 1000,
     "unit": "mL"
    }
   ],
   "steps": "1×: 25 mM Tris, 250 mM glycine, 0.1% SDS. Use 1:5. The book's version, with more glycine than the classic Laemmli buffer (192 mM). Both work for SDS-PAGE.",
   "storage": "RT",
   "source": "Molecular Cloning (Sambrook & Russell)"
  },
  {
   "id": "r15",
   "section": "SDS-PAGE",
   "name": "NuPAGE transfer buffer 20× (Bicine / Bis-Tris)",
   "baseMl": 125,
   "items": [
    {
     "name": "Bicine",
     "amount": 10.2,
     "unit": "g"
    },
    {
     "name": "Bis-Tris (free base)",
     "amount": 13.1,
     "unit": "g"
    },
    {
     "name": "EDTA",
     "amount": 0.75,
     "unit": "g"
    },
    {
     "name": "ultrapure water to",
     "amount": 125,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve in about {v:0.8}, mix, bring to {V}. Use 1×: 25 mM Bicine, 25 mM Bis-Tris (free base), 1 mM EDTA, pH 7.2 (do not adjust). For NuPAGE Bis-Tris gels.",
   "storage": "RT",
   "check": "Thermo's recipe: check the methanol % and the antioxidant against the gel's protocol before the first transfer.",
   "source": "Thermo Fisher NuPAGE Bis-Tris mini gels quick reference (MAN0007891)"
  },
  {
   "id": "r16",
   "section": "General",
   "name": "SDS 10%",
   "baseMl": 1000,
   "items": [
    {
     "name": "SDS",
     "amount": 100,
     "unit": "g"
    }
   ],
   "steps": "Weigh in the fume hood (irritant powder). Add powder to water slowly with stirring; up to 1 h to dissolve.",
   "stock": {
    "c": 10,
    "unit": "% w/v"
   }
  },
  {
   "id": "r17",
   "section": "General",
   "name": "Na-deoxycholate 10%",
   "baseMl": 100,
   "items": [
    {
     "name": "Na-deoxycholate",
     "amount": 10,
     "unit": "g"
    }
   ],
   "steps": "Weigh in the fume hood. Add powder to water slowly with stirring; up to 3 h to dissolve. Store at 4 °C.",
   "stock": {
    "c": 10,
    "unit": "% w/v"
   }
  },
  {
   "id": "r18",
   "section": "General",
   "name": "Tris-HCl 1 M pH 7.6",
   "baseMl": 100,
   "items": [
    {
     "name": "Trizma base (MW 121.14)",
     "amount": 12.114,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Adjust pH with HCl.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r19",
   "section": "General",
   "name": "Tris-HCl 1 M pH 8.0",
   "baseMl": 100,
   "items": [
    {
     "name": "Trizma base (MW 121.14)",
     "amount": 12.114,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Adjust pH with HCl.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r20",
   "section": "General",
   "name": "Tris-HCl 1 M pH 8.5",
   "baseMl": 100,
   "items": [
    {
     "name": "Trizma base (MW 121.14)",
     "amount": 12.114,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Adjust pH with HCl.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r21",
   "section": "General",
   "name": "Tris-HCl 1 M pH 7.4",
   "baseMl": 100,
   "items": [
    {
     "name": "Trizma base (MW 121.14)",
     "amount": 12.11,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in {v:0.8} dH2O, adjust to pH 7.4 with concentrated HCl at the temperature of use, bring to {V}, autoclave.",
   "storage": "RT",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r22",
   "section": "General",
   "name": "Tris-HCl 1 M pH 7.5",
   "baseMl": 1000,
   "items": [
    {
     "name": "Trizma base (Sigma T1503)",
     "amount": 121,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in {v:0.8} dH2O, adjust to pH 7.5 with concentrated HCl, bring to {V}, autoclave. RT up to 1 year.",
   "storage": "RT",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r23",
   "section": "General",
   "name": "NaCl 5 M",
   "baseMl": 100,
   "items": [
    {
     "name": "NaCl (MW 58.44)",
     "amount": 29.22,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve in about {v:0.7} water, bring to volume.",
   "stock": {
    "c": 5,
    "unit": "M"
   }
  },
  {
   "id": "r24",
   "section": "General",
   "name": "NaCl 1 M",
   "baseMl": 1000,
   "items": [
    {
     "name": "NaCl",
     "amount": 58.44,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in water, bring to volume, autoclave. RT, keeps indefinitely.",
   "storage": "RT",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r25",
   "section": "General",
   "name": "KCl 1 M",
   "baseMl": 100,
   "items": [
    {
     "name": "KCl (MW 74.55)",
     "amount": 7.455,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve in about {v:0.7} water, bring to volume.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r26",
   "section": "General",
   "name": "MgCl2 1 M",
   "baseMl": 100,
   "items": [
    {
     "name": "MgCl2·6H2O (MW 203.3)",
     "amount": 20.33,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "MW is for MgCl2·6H2O.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r27",
   "section": "General",
   "name": "EDTA 0.5 M pH 8.0",
   "baseMl": 1000,
   "items": [
    {
     "name": "EDTA disodium salt dihydrate",
     "amount": 186.1,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in {v:0.7} dH2O, adjust to pH 8.0 with 10 N NaOH, bring to volume, autoclave. RT up to 1 year.",
   "stock": {
    "c": 0.5,
    "unit": "M"
   }
  },
  {
   "id": "r28",
   "section": "General",
   "name": "EGTA 0.5 M pH 8.0",
   "baseMl": 100,
   "items": [
    {
     "name": "EGTA (free acid) (MW 380.35)",
     "amount": 19.0175,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Adjust to pH 8.0 with NaOH to dissolve.",
   "stock": {
    "c": 0.5,
    "unit": "M"
   }
  },
  {
   "id": "r29",
   "section": "General",
   "name": "HEPES 1 M pH 7.9",
   "baseMl": 100,
   "items": [
    {
     "name": "HEPES (free acid) (MW 238.3)",
     "amount": 23.83,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Adjust pH with NaOH.",
   "stock": {
    "c": 1,
    "unit": "M"
   }
  },
  {
   "id": "r30",
   "section": "General",
   "name": "Na3VO4 100 mM (activated)",
   "baseMl": 100,
   "items": [
    {
     "name": "Na3VO4 (MW 183.91)",
     "amount": 1.8391,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Activate: adjust to pH 10, boil until colourless, cool, readjust to pH 10; repeat until pH stays at 10. Aliquot and store at -20 °C.",
   "stock": {
    "c": 100,
    "unit": "mM"
   }
  },
  {
   "id": "r31",
   "section": "General",
   "name": "Saponin 100 mg/mL (10% w/v)",
   "baseMl": 10,
   "items": [
    {
     "name": "Saponin",
     "amount": 1,
     "unit": "g"
    },
    {
     "name": "ddH2O",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve the saponin in the ddH2O. Used 1:100, for 1 mg/mL (0.1% w/v) final.",
   "stock": {
    "c": 10,
    "unit": "% w/v"
   }
  },
  {
   "id": "r32",
   "section": "General",
   "name": "LiDS 10% (w/v)",
   "baseMl": 300,
   "items": [
    {
     "name": "LiDS",
     "amount": 30,
     "unit": "g"
    }
   ],
   "steps": "Dissolve in dH2O, filter-sterilise. RT up to 1 year.",
   "stock": {
    "c": 10,
    "unit": "% w/v"
   }
  },
  {
   "id": "r33",
   "section": "General",
   "name": "PBS + 0.1% Tween-20",
   "baseMl": 1000,
   "items": [
    {
     "name": "PBS 1×",
     "amount": 999,
     "unit": "mL"
    },
    {
     "name": "Tween-20 (Sigma P1379)",
     "amount": 1,
     "unit": "mL"
    }
   ],
   "steps": "Mix. RT for several months.",
   "storage": "RT"
  },
  {
   "id": "r34",
   "section": "General",
   "name": "Sodium bicarbonate 0.1 M pH 8.3",
   "baseMl": 10,
   "items": [
    {
     "name": "NaHCO3",
     "amount": 0.084,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "Make fresh on the day. Check the pH is 8.3 (0.1 M NaHCO3 is close to it; adjust with NaOH or HCl if needed). The reaction buffer for NHS esters: it must contain no primary amine, so no Tris and no glycine.",
   "storage": "Fresh",
   "source": "Thermo Fisher MP00143 (0.1–0.2 M, pH 8.3 for succinimidyl esters)",
   "stock": {
    "c": 0.1,
    "unit": "M"
   }
  },
  {
   "id": "r35",
   "section": "RNA–protein",
   "name": "TEAB 100 mM",
   "baseMl": 1,
   "items": [
    {
     "name": "TEAB 1 M pH 8.5 (Sigma T7408)",
     "amount": 100,
     "unit": "µL",
     "final": "100 mM"
    },
    {
     "name": "Water (MS grade)",
     "amount": 900,
     "unit": "µL"
    }
   ],
   "steps": "TEAB is volatile: keep the stock closed, 4 °C. For 1% SDS add 10 µL of SDS 10% per 100 µL.",
   "storage": "4 °C",
   "stock": {
    "c": 100,
    "unit": "mM"
   }
  },
  {
   "id": "r36",
   "section": "RNA–protein",
   "name": "Glycine 20 mM pH 2.0 (bead elution)",
   "baseMl": 50,
   "items": [
    {
     "name": "Glycine (MW 75.07)",
     "amount": 75,
     "unit": "mg",
     "final": "20 mM"
    },
    {
     "name": "Water to",
     "amount": 50,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve in about {v:0.8}, adjust to pH 2.0 with HCl, bring to {V}.",
   "storage": "4 °C",
   "stock": {
    "c": 20,
    "unit": "mM"
   }
  },
  {
   "id": "r37",
   "section": "Lysis",
   "name": "iCLIP lysis buffer",
   "baseMl": 500,
   "items": [
    {
     "name": "0.5 M Tris-HCl pH 7.5",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "5 M NaCl",
     "amount": 15,
     "unit": "mL"
    },
    {
     "name": "10% Na-deoxycholate",
     "amount": 25,
     "unit": "mL"
    },
    {
     "name": "10% SDS",
     "amount": 5,
     "unit": "mL"
    },
    {
     "name": "IGEPAL CA-630",
     "amount": 5,
     "unit": "mL"
    },
    {
     "name": "Phosphatase inhibitor 100× (only for phospho targets, add fresh)",
     "amount": 5,
     "unit": "mL",
     "optional": true
    }
   ],
   "steps": "Bring to volume with ddH2O. Store at 4 °C. Final: 50 mM Tris, 150 mM NaCl, 1% IGEPAL, 0.1% SDS, 0.5% Na-deoxycholate. For phosphoproteins add phosphatase inhibitor 100× fresh (10 µL per mL), together with cOmplete."
  },
  {
   "id": "r38",
   "section": "Lysis",
   "name": "cOmplete Mini protease inhibitor 25×",
   "baseMl": 0.4,
   "items": [
    {
     "name": "cOmplete Mini tablet",
     "amount": 1,
     "unit": "tablet"
    }
   ],
   "steps": "Dissolve 1 tablet in 0.4 mL ddH2O. Aliquot 40 µL, store at −20 °C. Use 40 µL per mL of lysis buffer. This is for cOmplete Mini EDTA-free (4693132001; 1 tablet per 10 mL). A regular cOmplete EDTA-free tablet (11873580001) is for 50 mL: dissolve it in 2 mL for 25×. A whole Mini tablet does not dissolve well in less than 0.4 mL.",
   "check": "Read the Roche insert for the stock strength and stability it states."
  },
  {
   "id": "r39",
   "section": "Lysis",
   "name": "RIPA lysis buffer",
   "baseMl": 100,
   "items": [
    {
     "name": "Tris-HCl 1 M pH 8.0",
     "amount": 5.0,
     "unit": "mL"
    },
    {
     "name": "NaCl 5 M",
     "amount": 3.0,
     "unit": "mL"
    },
    {
     "name": "NP-40 (Igepal CA-630)",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "Sodium deoxycholate",
     "amount": 500.0,
     "unit": "mg"
    },
    {
     "name": "10% SDS",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "EDTA 0.5 M pH 8.0 (optional)",
     "amount": 200.0,
     "unit": "µL"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Final: 50 mM Tris-HCl, 150 mM NaCl, 1% NP-40, 0.5% sodium deoxycholate, 0.1% SDS, 1 mM EDTA, pH 8. Add protease inhibitors (± phosphatase inhibitors) fresh before use. For whole-cell extracts for western blots; harsh, so not for co-IP. Chromatin-bound proteins may need sonication or benzonase. Deoxycholate dissolves slowly in the cold: dissolve it fully before bringing to volume. Leave out the EDTA (usually 1–2 mM) for metal-dependent steps. Works with BCA and DC protein assays; poor with Bradford; not for co-IP or mass spec.",
   "storage": "4 °C, months without inhibitors"
  },
  {
   "id": "r40",
   "section": "Lysis",
   "name": "NP-40 / Triton lysis buffer (mild, co-IP)",
   "baseMl": 100,
   "items": [
    {
     "name": "Tris-HCl 1 M pH 7.5",
     "amount": 5.0,
     "unit": "mL"
    },
    {
     "name": "NaCl 5 M",
     "amount": 3.0,
     "unit": "mL"
    },
    {
     "name": "NP-40 (or Triton X-100)",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "EDTA 0.5 M pH 8.0 (optional)",
     "amount": 200.0,
     "unit": "µL"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Final: 50 mM Tris-HCl, 150 mM NaCl, 1% NP-40 (or Triton X-100), 1 mM EDTA, pH 7.5 (7.4–8.0 is fine). Add protease inhibitors (± phosphatase inhibitors) fresh before use. Mild: for co-IP and native complexes. Triton X-100 can replace NP-40. Works with BCA, DC and Bradford protein assays and with co-IP; mass spec needs the detergent removed.",
   "storage": "4 °C"
  },
  {
   "id": "r41",
   "section": "Lysis",
   "name": "Signalling / phospho lysis buffer",
   "baseMl": 100,
   "items": [
    {
     "name": "Tris-HCl 1 M pH 7.5",
     "amount": 2.0,
     "unit": "mL"
    },
    {
     "name": "NaCl 5 M",
     "amount": 3.0,
     "unit": "mL"
    },
    {
     "name": "EDTA 0.5 M pH 8.0",
     "amount": 200.0,
     "unit": "µL"
    },
    {
     "name": "EGTA 0.5 M pH 8.0",
     "amount": 200.0,
     "unit": "µL"
    },
    {
     "name": "Triton X-100",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "Sodium pyrophosphate decahydrate",
     "amount": 111.515,
     "unit": "mg"
    },
    {
     "name": "β-glycerophosphate disodium pentahydrate",
     "amount": 30.611,
     "unit": "mg"
    },
    {
     "name": "Na3VO4 100 mM (activated)",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Final: 20 mM Tris-HCl, 150 mM NaCl, 1 mM EDTA, 1 mM EGTA, 1% Triton X-100, 2.5 mM sodium pyrophosphate, 1 mM β-glycerophosphate, 1 mM Na3VO4, pH 7.5 (CST-style). Add protease inhibitors (± extra phosphatase inhibitors) fresh before use. Use activated vanadate only (pH 10, boiled until colourless). The amounts are for sodium pyrophosphate decahydrate (Na4P2O7·10H2O) and β-glycerophosphate disodium pentahydrate: adjust if your bottle's hydrate differs. Works with BCA, DC and Bradford protein assays and with co-IP; not for mass spec.",
   "storage": "4 °C"
  },
  {
   "id": "r42",
   "section": "Lysis",
   "name": "SDS lysis buffer (Laemmli-type)",
   "baseMl": 100,
   "items": [
    {
     "name": "1.0 M Tris-HCl pH 6.8 (stacking buffer)",
     "amount": 6.0,
     "unit": "mL"
    },
    {
     "name": "Glycerol",
     "amount": 10.0,
     "unit": "mL"
    },
    {
     "name": "10% SDS",
     "amount": 20.0,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Final: 60 mM Tris-HCl, 10% glycerol, 2% SDS, pH 6.8. For total protein, hard-to-solubilise proteins and small samples. Add the reducing agent to the sample after protein quantification. Sonicate or shear to reduce the viscosity from DNA. Glycerol is viscous: pipette slowly or cut the tip. Works with BCA and DC protein assays (before the reducing agent); not with Bradford or co-IP; mass spec needs a clean-up.",
   "storage": "Room temperature"
  },
  {
   "id": "r43",
   "section": "Lysis",
   "name": "Urea / thiourea / CHAPS lysis buffer (2D, mass spec)",
   "baseMl": 10,
   "items": [
    {
     "name": "Urea",
     "amount": 4.2042,
     "unit": "g"
    },
    {
     "name": "Thiourea",
     "amount": 1.5224,
     "unit": "g"
    },
    {
     "name": "CHAPS",
     "amount": 400.0,
     "unit": "mg"
    },
    {
     "name": "Tris-HCl 1 M pH 8.5",
     "amount": 300.0,
     "unit": "µL"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "Final: 7 M urea, 2 M thiourea, 4% CHAPS, 30 mM Tris-HCl, pH 8.5. Nothing has to be added fresh (protease inhibitors if the workflow allows). Do not heat above about 30–37 °C: urea carbamylates lysines. The solids add volume: dissolve them in less water, then bring to volume. Check compatibility with BCA, DC and Bradford protein assays; not for co-IP; suitable for mass spec.",
   "storage": "Prepare fresh or freeze aliquots"
  },
  {
   "id": "r44",
   "section": "Lysis",
   "name": "SDT lysis buffer (mass spec)",
   "baseMl": 10,
   "items": [
    {
     "name": "10% SDS",
     "amount": 4.0,
     "unit": "mL"
    },
    {
     "name": "Tris-HCl 1 M pH 7.6",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "DTT (add fresh)",
     "amount": 154.25,
     "unit": "mg"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "Final: 4% SDS, 100 mM Tris-HCl, 100 mM DTT, pH 7.6. Add the DTT fresh. For proteomics workflows. Works with BCA and DC protein assays (before the DTT); not with Bradford or co-IP; suitable for mass spec (FASP, S-Trap).",
   "storage": "Room temperature (DTT fresh)"
  },
  {
   "id": "r45",
   "section": "RNase",
   "name": "RNase digestion buffer 10×",
   "baseMl": 20,
   "items": [
    {
     "name": "0.5 M Tris-HCl pH 8.0",
     "amount": 4,
     "unit": "mL"
    },
    {
     "name": "5 M NaCl",
     "amount": 6,
     "unit": "mL"
    },
    {
     "name": "IGEPAL CA-630",
     "amount": 0.1,
     "unit": "mL"
    },
    {
     "name": "ddH2O",
     "amount": 9.9,
     "unit": "mL"
    }
   ],
   "steps": "Store at 4 °C. Final (10×): 100 mM Tris, 1.5 M NaCl, 0.5% IGEPAL."
  },
  {
   "id": "r46",
   "section": "RNase",
   "name": "RNase A 10 mg/mL",
   "baseMl": 2,
   "items": [
    {
     "name": "0.5 M Tris-HCl pH 8.0",
     "amount": 0.04,
     "unit": "mL"
    },
    {
     "name": "ddH2O",
     "amount": 0.96,
     "unit": "mL"
    },
    {
     "name": "Glycerol",
     "amount": 1,
     "unit": "mL"
    },
    {
     "name": "RNase A",
     "amount": 20,
     "unit": "mg"
    }
   ],
   "steps": "Aliquot 50 µL, store at −20 °C."
  },
  {
   "id": "r47",
   "section": "Gel staining",
   "name": "Silver staining: protocol",
   "baseMl": null,
   "items": [
    {
     "name": "1. Fixing solution",
     "conc": "20 min"
    },
    {
     "name": "2. Wash 1 (50% ethanol)",
     "conc": "5 min"
    },
    {
     "name": "3. Wash 2 (30% ethanol)",
     "conc": "5 min"
    },
    {
     "name": "4. MilliQ water",
     "conc": "10 min (the gel sinks)"
    },
    {
     "name": "5. Sensitizer",
     "conc": "exactly 60 s (1 mm gel; adjust for other thicknesses)"
    },
    {
     "name": "6. MilliQ water",
     "conc": "3 × 20–30 s"
    },
    {
     "name": "7. Silver solution",
     "conc": "20 min"
    },
    {
     "name": "8. MilliQ water",
     "conc": "3 × 20–30 s"
    },
    {
     "name": "9. Developer",
     "conc": "until the bands reach the intensity you want (replace it if it turns yellowish)"
    },
    {
     "name": "10. Stop solution",
     "conc": "the gel can stay in it for days"
    }
   ],
   "steps": "All solutions fresh, in MilliQ water, about 100 mL each per mini gel (no fixed volume: cover the gel). No glutaraldehyde."
  },
  {
   "id": "r48",
   "section": "Gel staining",
   "name": "Silver: fixing solution (50% methanol, 5% acetic acid)",
   "baseMl": 100,
   "items": [
    {
     "name": "MilliQ water",
     "amount": 45,
     "unit": "mL"
    },
    {
     "name": "Methanol",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "Acetic acid",
     "amount": 5,
     "unit": "mL"
    }
   ],
   "steps": "Fresh. 20 min."
  },
  {
   "id": "r49",
   "section": "Gel staining",
   "name": "Silver: wash 1 (50% ethanol)",
   "baseMl": 100,
   "items": [
    {
     "name": "Ethanol",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "MilliQ water",
     "amount": 50,
     "unit": "mL"
    }
   ],
   "steps": "5 min."
  },
  {
   "id": "r50",
   "section": "Gel staining",
   "name": "Silver: wash 2 (30% ethanol)",
   "baseMl": 100,
   "items": [
    {
     "name": "Ethanol",
     "amount": 30,
     "unit": "mL"
    },
    {
     "name": "MilliQ water",
     "amount": 70,
     "unit": "mL"
    }
   ],
   "steps": "5 min."
  },
  {
   "id": "r51",
   "section": "Gel staining",
   "name": "Silver: sensitizer (0.02% Na thiosulfate)",
   "baseMl": 100,
   "items": [
    {
     "name": "10% sodium thiosulfate",
     "amount": 200,
     "unit": "µL"
    },
    {
     "name": "MilliQ water",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Exactly 60 s for a 1 mm gel."
  },
  {
   "id": "r52",
   "section": "Gel staining",
   "name": "Silver: silver solution (6 mM AgNO3, 0.0185% formaldehyde)",
   "baseMl": 100,
   "items": [
    {
     "name": "1 M silver nitrate",
     "amount": 600,
     "unit": "µL"
    },
    {
     "name": "37% formaldehyde (fume hood)",
     "amount": 50,
     "unit": "µL"
    },
    {
     "name": "MilliQ water",
     "amount": 99,
     "unit": "mL"
    }
   ],
   "steps": "Fresh. 20 min. Silver waste goes to the heavy-metal waste."
  },
  {
   "id": "r53",
   "section": "Gel staining",
   "name": "Silver: developer",
   "baseMl": 100,
   "items": [
    {
     "name": "Sodium carbonate",
     "amount": 2,
     "unit": "g"
    },
    {
     "name": "37% formaldehyde (fume hood)",
     "amount": 50,
     "unit": "µL"
    },
    {
     "name": "10% sodium thiosulfate",
     "amount": 4,
     "unit": "µL"
    },
    {
     "name": "MilliQ water",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Fresh. Develop to the intensity you want; replace it if it turns yellowish."
  },
  {
   "id": "r54",
   "section": "Gel staining",
   "name": "Silver: stop solution (5% acetic acid)",
   "baseMl": 100,
   "items": [
    {
     "name": "Acetic acid",
     "amount": 5,
     "unit": "mL"
    },
    {
     "name": "MilliQ water",
     "amount": 95,
     "unit": "mL"
    }
   ],
   "steps": "The gel can be kept in it for days."
  },
  {
   "id": "r55",
   "section": "Gel staining",
   "name": "Coomassie G-250 stain (no organic solvent)",
   "baseMl": 1000,
   "items": [
    {
     "name": "Coomassie Brilliant Blue G-250 (protocol: 60–80 mg per L)",
     "amount": 70,
     "unit": "mg"
    },
    {
     "name": "Bidest water",
     "amount": 1000,
     "unit": "mL"
    },
    {
     "name": "Concentrated HCl (fume hood, after dissolving)",
     "amount": 3,
     "unit": "mL"
    }
   ],
   "steps": "Stir the dye 2–4 h in water, then add the HCl in the fume hood. Store dark; stable for weeks to months (pH ~2). Staining: 3 × wash in 100 mL water (microwave 30 s without boiling, shake 3–5 min); cover with stain, microwave 10 s, shake 15–30 min; destain in water. Lawrence & Besir, JoVE 2009, doi:10.3791/1350."
  },
  {
   "id": "r56",
   "section": "Cell culture",
   "name": "DMEM complete (10% FBS, L-glutamine, Pen-Strep, HEPES)",
   "baseMl": 565,
   "items": [
    {
     "name": "DMEM 1× (Gibco 21969-035; 0.11 g/L Na pyruvate, without L-glutamine)",
     "amount": 500,
     "unit": "mL"
    },
    {
     "name": "FBS (Gibco Value FBS A5256701; 50 mL aliquots)",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "L-glutamine 200 mM (Gibco 25030024)",
     "amount": 5,
     "unit": "mL"
    },
    {
     "name": "Penicillin-Streptomycin 100× (Gibco 15140122)",
     "amount": 5,
     "unit": "mL"
    },
    {
     "name": "HEPES 1 M (Gibco 15630056)",
     "amount": 5,
     "unit": "mL"
    }
   ],
   "steps": "Add the supplements to the 500 mL DMEM bottle in the hood (the medium is not reduced first). Final: ~8.8% FBS, ~1.8 mM L-glutamine, ~0.9× Pen-Strep, ~8.8 mM HEPES.",
   "storage": "4 °C"
  },
  {
   "id": "r57",
   "section": "Cell culture",
   "name": "alpha MEM complete (10% FBS, L-glutamine 0.5 mM, Pen-Strep)",
   "baseMl": 556.25,
   "items": [
    {
     "name": "MEM alpha (Labclinics MEMA-RXA)",
     "amount": 500,
     "unit": "mL"
    },
    {
     "name": "FBS (Gibco Value FBS A5256701)",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "L-glutamine 200 mM (Gibco 25030024), for 0.5 mM",
     "amount": 1.25,
     "unit": "mL"
    },
    {
     "name": "Penicillin-Streptomycin 100× (Gibco 15140122), for 1×",
     "amount": 5,
     "unit": "mL"
    }
   ],
   "steps": "Add the supplements to the 500 mL bottle in the hood (the medium is not reduced first: 50 mL FBS added to 500 mL). L-glutamine and Pen-Strep amounts are calculated on the 500 mL of medium.",
   "storage": "4 °C",
   "check": "Final concentrations are on the 500 mL of medium (FBS ~9% of the total). Check on the label whether this MEM alpha already contains L-glutamine."
  },
  {
   "id": "r58",
   "section": "Cell culture",
   "name": "RPMI complete (10% FBS, Pen-Strep, HEPES; no added L-glutamine)",
   "baseMl": 560,
   "items": [
    {
     "name": "RPMI 1640",
     "amount": 500,
     "unit": "mL"
    },
    {
     "name": "FBS (Gibco Value FBS A5256701; 50 mL aliquots)",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "Penicillin-Streptomycin 100× (Gibco 15140122)",
     "amount": 5,
     "unit": "mL"
    },
    {
     "name": "HEPES 1 M (Gibco 15630056)",
     "amount": 5,
     "unit": "mL"
    }
   ],
   "steps": "Add the supplements to the 500 mL RPMI 1640 bottle in the hood (the medium is not reduced first). No L-glutamine is added: RPMI 1640 usually already contains it.",
   "storage": "4 °C",
   "check": "If this RPMI 1640 already contains HEPES (see the label), leave out the HEPES (otherwise ~34 mM)."
  },
  {
   "id": "r59",
   "section": "Cell culture",
   "name": "Trypsin-EDTA working solution (~0.045%, from the 0.5% 10× stock)",
   "baseMl": 110,
   "items": [
    {
     "name": "Trypsin-EDTA 0.5%, 10× (Gibco 15400054; 10 mL aliquot)",
     "amount": 10,
     "unit": "mL"
    },
    {
     "name": "PBS without Ca2+/Mg2+",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Add one 10 mL aliquot of the 10× stock to 100 mL PBS: 110 mL at ~0.045% trypsin (≈0.9×). Do not use the 10× stock undiluted.",
   "storage": "4 °C",
   "check": "Use PBS without calcium and magnesium (they block the EDTA)."
  },
  {
   "id": "r60",
   "section": "Cell culture",
   "name": "Freezing medium, mammalian cells (90% FBS + 10% DMSO)",
   "baseMl": 10,
   "items": [
    {
     "name": "FBS (Gibco Value FBS A5256701; not the dialyzed FBS)",
     "amount": 9,
     "unit": "mL"
    },
    {
     "name": "DMSO (Sigma D2650)",
     "amount": 1,
     "unit": "mL"
    }
   ],
   "steps": "Make fresh on the day of freezing and keep cold. 1 mL per vial; 3 mL per confluent T75 (3 vials).",
   "storage": "Make fresh, keep cold"
  },
  {
   "id": "r61",
   "section": "General",
   "name": "BSA 10% (100 mg/mL) in PBS",
   "baseMl": 100,
   "items": [
    {
     "name": "BSA (Sigma A2153)",
     "amount": 10,
     "unit": "g"
    },
    {
     "name": "PBS to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Dissolve the BSA gently in PBS (no hard stirring: it foams), bring to volume, filter through 0.22 µm, aliquot and store at −20 °C. Label the tubes \"10% BSA (100 mg/mL)\" so they are not mixed up with 1% (10 mg/mL) BSA standards: those give 10× less BSA. It filters slowly: use a low-protein-binding (PES) filter and prefilter if it clogs. Keep a thawed aliquot at 4 °C and do not refreeze. Blocking buffer for microscopy from this stock: 3% = 3 parts stock + 7 parts PBS; 10% = the stock as it is.",
   "check": "A2153 (fraction V) is not IgG-free; with anti-goat or anti-sheep secondaries the bovine IgG can raise the background."
  },
  {
   "id": "r62",
   "section": "DNA and RNA gels",
   "name": "TAE 50×",
   "baseMl": 1000,
   "items": [
    {
     "name": "Tris base",
     "amount": 242,
     "unit": "g"
    },
    {
     "name": "Glacial acetic acid",
     "amount": 57.1,
     "unit": "mL"
    },
    {
     "name": "0.5 M EDTA pH 8.0",
     "amount": 100,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 1000,
     "unit": "mL"
    }
   ],
   "steps": "1×: 40 mM Tris-acetate, 1 mM EDTA. Use 1:50. Glacial acetic acid is hazardous: fume hood.",
   "storage": "RT",
   "source": "Molecular Cloning (Sambrook & Russell)"
  },
  {
   "id": "r63",
   "section": "DNA and RNA gels",
   "name": "TBE 5×",
   "baseMl": 1000,
   "items": [
    {
     "name": "Tris base",
     "amount": 54,
     "unit": "g"
    },
    {
     "name": "Boric acid",
     "amount": 27.5,
     "unit": "g"
    },
    {
     "name": "0.5 M EDTA pH 8.0",
     "amount": 20,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 1000,
     "unit": "mL"
    }
   ],
   "steps": "Working solution 0.5× (1:10): 45 mM Tris-borate, 1 mM EDTA. The pH of the stock should be about 8.3. Dilute just before use, and make the gel and the running buffer from the same stock. 5× keeps better than more concentrated stocks (nothing precipitates); passing it through a 0.22 µm filter prevents or delays precipitates.",
   "storage": "RT",
   "source": "Molecular Cloning (Sambrook & Russell)"
  },
  {
   "id": "r64",
   "section": "DNA and RNA gels",
   "name": "TPE 10×",
   "baseMl": 1000,
   "items": [
    {
     "name": "Tris base",
     "amount": 108,
     "unit": "g"
    },
    {
     "name": "Phosphoric acid 85% (1.679 g/mL)",
     "amount": 15.5,
     "unit": "mL"
    },
    {
     "name": "0.5 M EDTA pH 8.0",
     "amount": 40,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 1000,
     "unit": "mL"
    }
   ],
   "steps": "1×: 90 mM Tris-phosphate, 2 mM EDTA. Use 1:10. Phosphoric acid is hazardous: fume hood.",
   "storage": "RT",
   "source": "Molecular Cloning (Sambrook & Russell)"
  },
  {
   "id": "r65",
   "section": "DNA and RNA gels",
   "name": "MOPS electrophoresis buffer 10× (RNA gels)",
   "baseMl": 1000,
   "items": [
    {
     "name": "MOPS (FW 209.3)",
     "amount": 41.8,
     "unit": "g"
    },
    {
     "name": "DEPC-treated 1 M sodium acetate",
     "amount": 20,
     "unit": "mL"
    },
    {
     "name": "DEPC-treated 0.5 M EDTA pH 8.0",
     "amount": 20,
     "unit": "mL"
    },
    {
     "name": "DEPC-treated water to",
     "amount": 1000,
     "unit": "mL"
    }
   ],
   "steps": "10×: 0.2 M MOPS pH 7.0, 20 mM sodium acetate, 10 mM EDTA. Dissolve the MOPS in {v:0.7} sterile DEPC-treated water, adjust to pH 7.0 with 2 N NaOH, add the sodium acetate and the EDTA, bring to {V}. Sterilize through a 0.45 µm filter. Do not autoclave: light and autoclaving turn it yellow. Straw-coloured buffer works well, darker buffer does not.",
   "storage": "RT, protected from light",
   "source": "Molecular Cloning (Sambrook & Russell)"
  },
  {
   "id": "r66",
   "section": "DNA and RNA gels",
   "name": "DNA gel-loading buffer 6×, type I (sucrose)",
   "baseMl": 10,
   "items": [
    {
     "name": "Bromophenol blue",
     "amount": 25,
     "unit": "mg"
    },
    {
     "name": "Xylene cyanol FF",
     "amount": 25,
     "unit": "mg"
    },
    {
     "name": "Sucrose",
     "amount": 4,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "0.25% bromophenol blue, 0.25% xylene cyanol FF, 40% (w/v) sucrose. For DNA and RNA agarose gels, not SDS-PAGE. 1 volume per 5 volumes of sample.",
   "storage": "4 °C",
   "source": "Molecular Cloning (Sambrook & Russell), Table A1-6"
  },
  {
   "id": "r67",
   "section": "DNA and RNA gels",
   "name": "DNA gel-loading buffer 6×, type II (Ficoll)",
   "baseMl": 10,
   "items": [
    {
     "name": "Bromophenol blue",
     "amount": 25,
     "unit": "mg"
    },
    {
     "name": "Xylene cyanol FF",
     "amount": 25,
     "unit": "mg"
    },
    {
     "name": "Ficoll (Type 400)",
     "amount": 1.5,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "0.25% bromophenol blue, 0.25% xylene cyanol FF, 15% (w/v) Ficoll 400. For DNA and RNA agarose gels, not SDS-PAGE. 1 volume per 5 volumes of sample.",
   "storage": "RT",
   "source": "Molecular Cloning (Sambrook & Russell), Table A1-6"
  },
  {
   "id": "r68",
   "section": "DNA and RNA gels",
   "name": "DNA gel-loading buffer 6×, type III (glycerol)",
   "baseMl": 10,
   "items": [
    {
     "name": "Bromophenol blue",
     "amount": 25,
     "unit": "mg"
    },
    {
     "name": "Xylene cyanol FF",
     "amount": 25,
     "unit": "mg"
    },
    {
     "name": "Glycerol 100%",
     "amount": 3,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "0.25% bromophenol blue, 0.25% xylene cyanol FF, 30% (v/v) glycerol. For DNA and RNA agarose gels, not SDS-PAGE. 1 volume per 5 volumes of sample.",
   "storage": "4 °C",
   "source": "Molecular Cloning (Sambrook & Russell), Table A1-6"
  },
  {
   "id": "r69",
   "section": "DNA and RNA gels",
   "name": "DNA gel-loading buffer 6×, type IV (bromophenol blue only)",
   "baseMl": 10,
   "items": [
    {
     "name": "Bromophenol blue",
     "amount": 25,
     "unit": "mg"
    },
    {
     "name": "Sucrose",
     "amount": 4,
     "unit": "g"
    },
    {
     "name": "ddH2O to",
     "amount": 10,
     "unit": "mL"
    }
   ],
   "steps": "0.25% bromophenol blue, 40% (w/v) sucrose. For DNA and RNA agarose gels, not SDS-PAGE. 1 volume per 5 volumes of sample.",
   "storage": "4 °C",
   "source": "Molecular Cloning (Sambrook & Russell), Table A1-6"
  },
  {
   "id": "r70",
   "section": "DNA and RNA gels",
   "name": "TAE 1× from the commercial 50× (NZYtech MB20901)",
   "baseMl": 1000,
   "items": [
    {
     "name": "TAE 50× (NZYtech MB20901)",
     "amount": 20,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 1000,
     "unit": "mL"
    }
   ],
   "steps": "1:50. 1×: 40 mM Tris-acetate, 1 mM EDTA (as TAE 50×). For the gel and the tank: the same batch for both.",
   "storage": "RT"
  },
  {
   "id": "r71",
   "section": "DNA and RNA gels",
   "name": "TBE 0.5× from the commercial 10× (NZYtech MB27701)",
   "baseMl": 1000,
   "items": [
    {
     "name": "TBE 10× (NZYtech MB27701)",
     "amount": 50,
     "unit": "mL"
    },
    {
     "name": "ddH2O to",
     "amount": 1000,
     "unit": "mL"
    }
   ],
   "steps": "1:20. 0.5×: 45 mM Tris-borate, 1 mM EDTA, the working strength of TBE 5×. Make the gel and the running buffer from the same dilution.",
   "storage": "RT"
  },
  {
   "id": "r72",
   "section": "Fractionation",
   "name": "Hypotonic cytoplasmic buffer (buffer A)",
   "baseMl": 100,
   "items": [
    {
     "name": "HEPES 1 M pH 7.9",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "KCl 1 M",
     "amount": 1.0,
     "unit": "mL"
    },
    {
     "name": "MgCl2 1 M",
     "amount": 150.0,
     "unit": "µL"
    },
    {
     "name": "NP-40",
     "amount": 0.1,
     "unit": "mL"
    },
    {
     "name": "DTT 1 M (add fresh)",
     "amount": 50.0,
     "unit": "µL"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Final: 10 mM HEPES, 10 mM KCl, 1.5 mM MgCl2, 0.1% NP-40, 0.5 mM DTT, pH 7.9. Add DTT and protease inhibitors fresh before use. NP-40 from 0.1 to 0.5%, depending on the cells (0.1% shown). Versions differ between papers: choose one source and cite it. Works with BCA, DC and Bradford protein assays; co-IP depends; not for mass spec.",
   "storage": "4 °C"
  },
  {
   "id": "r73",
   "section": "Fractionation",
   "name": "Nuclear extraction buffer (buffer C)",
   "baseMl": 100,
   "items": [
    {
     "name": "HEPES 1 M pH 7.9",
     "amount": 2.0,
     "unit": "mL"
    },
    {
     "name": "NaCl 5 M",
     "amount": 8.4,
     "unit": "mL"
    },
    {
     "name": "MgCl2 1 M",
     "amount": 150.0,
     "unit": "µL"
    },
    {
     "name": "EDTA 0.5 M pH 8.0",
     "amount": 40.0,
     "unit": "µL"
    },
    {
     "name": "Glycerol",
     "amount": 25.0,
     "unit": "mL"
    },
    {
     "name": "DTT 1 M (add fresh)",
     "amount": 50.0,
     "unit": "µL"
    },
    {
     "name": "ddH2O to",
     "amount": 100,
     "unit": "mL"
    }
   ],
   "steps": "Final: 20 mM HEPES, 420 mM NaCl, 1.5 mM MgCl2, 0.2 mM EDTA, 25% glycerol, 0.5 mM DTT, pH 7.9. Add DTT and protease inhibitors fresh before use. The high-salt step after buffer A. Dignam-style versions differ: choose one source and cite it. Works with BCA, DC and Bradford protein assays; co-IP depends; not for mass spec.",
   "storage": "4 °C"
  }
 ],
 "protocols": [
  {
   "id": "pdl-coverslips",
   "category": "Microscopy",
   "name": "Poly-D-lysine coating of coverslips",
   "text": "Coverslips are coated in bulk, in the plate.\n! All steps in a laminar flow hood.\n## Coating | about 2 h 30\n1. Start from 13 mm or 10 mm coverslips autoclaved beforehand (no UV step needed). Place them in a 24-well plate, 1 per well.\n2. Wash the coverslips twice with PBS or sterile H2O (removes debris). Make sure the coverslips are covered: push them down with a sterile pipette tip or tweezers if needed.\n3. Dilute poly-D-lysine 10× (stock 1 mg/mL) in sterile H2O to 0.1 mg/mL and add 300–500 µL per coverslip. The coverslips must be completely covered.\n4. Incubate at room temperature for 30 min.\n5. Rinse with a good excess of sterile H2O (e.g. 3 × 1 mL per well).\n6. Let the coverslips dry at room temperature for 90 min (1 h 30).\n## Storage\n- Use the coverslips, or store them at 4 °C for up to 1 week.\n> For a whole plate (24 coverslips at 500 µL): 12 mL of 0.1 mg/mL PDL = 1.2 mL stock + 10.8 mL sterile H2O (+10% extra: 1.32 mL + 11.88 mL)."
  },
  {
   "id": "freeze-mammalian",
   "category": "Cell culture",
   "name": "Freezing mammalian cells",
   "recipes": [
    "r60"
   ],
   "text": "One confluent T75 gives 3 vials of 1 mL.\n! All steps in a laminar flow hood. DMSO is toxic to cells at room temperature: once the cells are in freezing medium, work quickly.\n## Before you start\n- Make the freezing medium fresh (90% FBS + 10% DMSO; 3 mL per T75) and keep it cold.\n- The freezing container (e.g. CoolCell) must be dry and at room temperature.\n- Label the cryovials: cell line and any modification, passage after the split, date, initials.\n## Freezing\n1. Harvest the cells as usual (TrypLE / trypsin, then medium).\n2. Spin at 300 × g for 3 min. Remove the supernatant.\n3. Resuspend the pellet in cold freezing medium: 3 mL per confluent T75.\n4. Aliquot 1 mL per cryovial (3 vials per T75).\n5. Put the vials in the freezing container and the container at −80 °C overnight.\n6. Next day: transfer the vials to liquid nitrogen.\n7. Record the vials (name as on the vial, box and position).\n> The passage goes up by one when the cells are split: vials frozen from a P12 flask are P13.\n> Optional: the number of cells per vial in the name (e.g. \"250K\")."
  },
  {
   "id": "thaw-mammalian",
   "category": "Cell culture",
   "name": "Thawing mammalian cells",
   "text": "One vial goes to a T25 in 6 mL.\n! All steps in a laminar flow hood.\n## Thawing\n1. Put 5 mL of fresh medium in a 15 mL tube.\n2. Thaw the vial at 37 °C, rapidly, until only a small piece of ice is left.\n3. Add 1 mL of the medium (taken from the 5 mL in the tube) to the vial: it finishes thawing and the temperature rises gradually (avoids heat shock).\n4. Transfer everything to the 15 mL tube.\n5. Spin at 300 × g for 3 min. Remove the supernatant (the DMSO goes with it).\n6. Resuspend in 6 mL of medium and transfer to a T25.\n## Next day\n7. Check the cells. If they are too confluent, scale up straight away.\n> A vial holds about a third of a confluent T75, about the area of a T25: the T25 can be close to confluent from the start."
  }
 ],
 "compounds": [
  {
   "name": "Tris (Trizma base)",
   "form": "",
   "mw": 121.14
  },
  {
   "name": "NaCl",
   "form": "",
   "mw": 58.44
  },
  {
   "name": "KCl",
   "form": "",
   "mw": 74.55
  },
  {
   "name": "MgCl2",
   "form": "hexahydrate (MgCl2·6H2O)",
   "mw": 203.3
  },
  {
   "name": "EDTA",
   "form": "disodium salt dihydrate",
   "mw": 372.24
  },
  {
   "name": "EGTA",
   "form": "free acid",
   "mw": 380.35
  },
  {
   "name": "HEPES",
   "form": "free acid",
   "mw": 238.3
  },
  {
   "name": "Sodium orthovanadate (Na3VO4)",
   "form": "",
   "mw": 183.91
  },
  {
   "name": "DTT",
   "form": "",
   "mw": 154.25
  },
  {
   "name": "Urea",
   "form": "",
   "mw": 60.06
  },
  {
   "name": "Thiourea",
   "form": "",
   "mw": 76.12
  },
  {
   "name": "Sodium pyrophosphate",
   "form": "decahydrate (Na4P2O7·10H2O)",
   "mw": 446.06
  },
  {
   "name": "β-glycerophosphate",
   "form": "disodium salt pentahydrate",
   "mw": 306.11
  },
  {
   "name": "CaCl2",
   "form": "dihydrate (CaCl2·2H2O)",
   "mw": 147.01
  },
  {
   "name": "LiCl",
   "form": "anhydrous",
   "mw": 42.39
  },
  {
   "name": "MES",
   "form": "free acid",
   "mw": 195.24
  }
 ]
};
BT.linkGroups = ["GIMM", "Ordering and spending", "Genes and proteins", "Antibodies and reagents", "Primers and cloning", "Cell lines", "Microscopy and images", "Literature and protocols"];
BT.links = [
 {
  "group": "GIMM",
  "name": "GIMM",
  "url": "https://gimm.pt/",
  "what": "the institute's website",
  "signin": false
 },
 {
  "group": "GIMM",
  "name": "GIMM intranet",
  "url": "https://intranet.gimm.pt/",
  "what": "internal pages, forms and services",
  "signin": true
 },
 {
  "group": "GIMM",
  "name": "Labbook (eLabFTW)",
  "url": "https://labbook.gimm.pt/team.php?tab=4",
  "what": "the institute's electronic lab notebook",
  "signin": true
 },
 {
  "group": "GIMM",
  "name": "PyRAT",
  "url": "https://imm.medicina.ulisboa.pt/intranet/pyrat/cgi-bin/login.py",
  "what": "mouse colony management",
  "signin": true
 },
 {
  "group": "GIMM",
  "name": "Bioimaging facility wiki",
  "url": "https://imm.medicina.ulisboa.pt/facility/bioimaging/doku.php?id=start",
  "what": "microscopes, lasers, filters, booking",
  "signin": false
 },
 {
  "group": "GIMM",
  "name": "Flow cytometry facility wiki (GIMM Flow Wiki)",
  "url": "https://imm.medicina.ulisboa.pt/facility/flowcytometry/doku.php?id=start",
  "what": "the flow cytometry facility's wiki",
  "signin": false
 },
 {
  "group": "GIMM",
  "name": "Agendo",
  "url": "https://gimm.agendoscience.com/",
  "what": "booking the institute's equipment and facilities",
  "signin": true
 },
 {
  "group": "Ordering and spending",
  "name": "LabOrders",
  "url": "https://www.laborders.com/order/list_all",
  "what": "lab orders",
  "signin": true
 },
 {
  "group": "Ordering and spending",
  "name": "LabSpend",
  "url": "https://labspend.com/",
  "what": "spending",
  "signin": true
 },
 {
  "group": "Genes and proteins",
  "name": "UniProt",
  "url": "https://www.uniprot.org/",
  "what": "protein sequence, isoforms, size, function",
  "signin": false
 },
 {
  "group": "Genes and proteins",
  "name": "Human Protein Atlas",
  "url": "https://www.proteinatlas.org/",
  "what": "where a protein is expressed and where it sits in the cell",
  "signin": false
 },
 {
  "group": "Genes and proteins",
  "name": "R2 Genomics",
  "url": "https://hgserver1.amc.nl/cgi-bin/r2/main.cgi?open_page=login",
  "what": "expression data sets and analysis",
  "signin": true
 },
 {
  "group": "Genes and proteins",
  "name": "NCBI Gene",
  "url": "https://www.ncbi.nlm.nih.gov/gene/",
  "what": "gene records: transcripts, RefSeq accessions",
  "signin": false
 },
 {
  "group": "Genes and proteins",
  "name": "Ensembl",
  "url": "https://www.ensembl.org/",
  "what": "genome browser: transcripts and exons",
  "signin": false
 },
 {
  "group": "Genes and proteins",
  "name": "UCSC Genome Browser",
  "url": "https://genome.ucsc.edu/",
  "what": "genome browser: exons, primer positions (In-Silico PCR), CRISPR guides track",
  "signin": false
 },
 {
  "group": "Genes and proteins",
  "name": "STRING",
  "url": "https://string-db.org/",
  "what": "protein–protein interactions and enrichment",
  "signin": false
 },
 {
  "group": "Genes and proteins",
  "name": "DepMap",
  "url": "https://depmap.org/portal/",
  "what": "gene dependencies and expression across cancer models",
  "signin": false
 },
 {
  "group": "Genes and proteins",
  "name": "Expasy ProtParam",
  "url": "https://web.expasy.org/protparam/",
  "what": "MW, pI and the A280 extinction coefficient from a protein sequence",
  "signin": false
 },
 {
  "group": "Antibodies and reagents",
  "name": "Antibodypedia",
  "url": "https://www.antibodypedia.com/",
  "what": "antibodies for a target, with validation data",
  "signin": false
 },
 {
  "group": "Antibodies and reagents",
  "name": "Addgene",
  "url": "https://www.addgene.org/",
  "what": "plasmids: maps, sequences, ordering",
  "signin": false
 },
 {
  "group": "Primers and cloning",
  "name": "PrimerBank",
  "url": "https://pga.mgh.harvard.edu/primerbank/",
  "what": "validated qPCR primers (human, mouse)",
  "signin": false
 },
 {
  "group": "Primers and cloning",
  "name": "Primer-BLAST",
  "url": "https://www.ncbi.nlm.nih.gov/tools/primer-blast/",
  "what": "design primers, or check that a pair is specific",
  "signin": false
 },
 {
  "group": "Primers and cloning",
  "name": "NCBI BLAST",
  "url": "https://blast.ncbi.nlm.nih.gov/Blast.cgi",
  "what": "compare a sequence (e.g. a Sanger read) to the databases",
  "signin": false
 },
 {
  "group": "Primers and cloning",
  "name": "IDT OligoAnalyzer",
  "url": "https://www.idtdna.com/pages/tools/oligoanalyzer",
  "what": "Tm, GC, hairpins and primer dimers",
  "signin": false
 },
 {
  "group": "Primers and cloning",
  "name": "NEB Tm Calculator",
  "url": "https://tmcalculator.neb.com/",
  "what": "annealing temperature for NEB polymerases (Q5)",
  "signin": false
 },
 {
  "group": "Primers and cloning",
  "name": "NEBcutter",
  "url": "https://nc3.neb.com/NEBcutter/",
  "what": "restriction sites in a sequence",
  "signin": false
 },
 {
  "group": "Primers and cloning",
  "name": "CRISPOR",
  "url": "http://crispor.org",
  "what": "guide RNA design, off-targets and genotyping primers",
  "signin": false
 },
 {
  "group": "Cell lines",
  "name": "Cellosaurus",
  "url": "https://www.cellosaurus.org/",
  "what": "identity, STR profiles and known problems (misidentified, contaminated)",
  "signin": false
 },
 {
  "group": "Microscopy and images",
  "name": "FPbase",
  "url": "https://www.fpbase.org/",
  "what": "fluorophore spectra and properties",
  "signin": false
 },
 {
  "group": "Microscopy and images",
  "name": "Fiji (ImageJ)",
  "url": "https://fiji.sc/",
  "what": "image analysis (download)",
  "signin": false
 },
 {
  "group": "Literature and protocols",
  "name": "PubMed",
  "url": "https://pubmed.ncbi.nlm.nih.gov/",
  "what": "papers",
  "signin": false
 },
 {
  "group": "Literature and protocols",
  "name": "Google Scholar",
  "url": "https://scholar.google.com/",
  "what": "papers, citations",
  "signin": false
 },
 {
  "group": "Literature and protocols",
  "name": "bioRxiv",
  "url": "https://www.biorxiv.org/",
  "what": "preprints",
  "signin": false
 },
 {
  "group": "Literature and protocols",
  "name": "protocols.io",
  "url": "https://www.protocols.io/",
  "what": "published protocols, step by step",
  "signin": false
 }
];
