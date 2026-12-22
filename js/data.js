/* Counting settings and the plate, dish and flask formats (area in cm², seeding volume in mL). */
const CC_DATA = {
 "extraPct": 10,
 "trypanRatios": [[1, 1], [1, 4], [1, 9], [1, 19]],
 "squaresPerChamber": 4,
 "minCellsCounted": 100,
 "spin": "300 × g, 3 min",
 "formats": [
  {"id": "d150", "name": "15 cm dish", "kind": "dish", "areaCm2": 145, "seedMl": 20},
  {"id": "d100", "name": "10 cm dish", "kind": "dish", "areaCm2": 56.7, "seedMl": 10},
  {"id": "t25", "name": "T25 flask", "kind": "flask", "areaCm2": 25, "seedMl": 6},
  {"id": "t75", "name": "T75 flask", "kind": "flask", "areaCm2": 75, "seedMl": 14},
  {"id": "t175", "name": "T175 flask", "kind": "flask", "areaCm2": 175, "seedMl": 20},
  {"id": "p6", "name": "6-well plate", "kind": "plate", "areaCm2": 9.6, "seedMl": 2},
  {"id": "p12", "name": "12-well plate", "kind": "plate", "areaCm2": 3.5, "seedMl": 1},
  {"id": "p24", "name": "24-well plate", "kind": "plate", "areaCm2": 1.9, "seedMl": 0.5},
  {"id": "p48", "name": "48-well plate", "kind": "plate", "areaCm2": 1.1, "seedMl": 0.3},
  {"id": "p96", "name": "96-well plate", "kind": "plate", "areaCm2": 0.32, "seedMl": 0.15},
  {"id": "tw24", "name": "Transwell insert (24-well, 6.5 mm)", "kind": "transwell", "areaCm2": 0.33, "seedMl": 0.1}
 ]
};
