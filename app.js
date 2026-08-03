"use strict";

const STORE_KEY = "hypertrofie-v1";

const PROGRAM = {
  A: { ondertitel: "Hack squat / bench", slots: [
    { slot: "a1", rust: 180, groep: null, varianten: [
      { id: "hacksquat", naam: "Hack squat", min: 8, max: 12, inc: 5 },
      { id: "legpress", naam: "Leg press", min: 10, max: 15, inc: 5 },
      { id: "smithsquat", naam: "Smith machine squat", min: 8, max: 12, inc: 5 }]},
    { slot: "a2", rust: 150, groep: null, varianten: [
      { id: "bench", naam: "Bench press", min: 6, max: 10, inc: 2.5 },
      { id: "dbbench", naam: "Dumbbell bench press", min: 8, max: 12, inc: 2 },
      { id: "chestpress", naam: "Chest press machine", min: 8, max: 12, inc: 2.5 }]},
    { slot: "a3", rust: 0, groep: "S1", varianten: [
      { id: "pulldown", naam: "Lat pulldown", min: 8, max: 12, inc: 2.5 },
      { id: "pullup", naam: "Pull-up", min: 5, max: 10, inc: 2.5 },
      { id: "highrow", naam: "Machine high row", min: 8, max: 12, inc: 2.5 }]},
    { slot: "a4", rust: 120, groep: "S1", varianten: [
      { id: "rdl", naam: "Romanian deadlift", min: 8, max: 12, inc: 5 },
      { id: "legcurl", naam: "Seated leg curl", min: 10, max: 15, inc: 2.5 },
      { id: "pullthrough", naam: "Cable pull-through", min: 12, max: 15, inc: 2.5 }]},
    { slot: "a5", rust: 0, groep: "S2", varianten: [
      { id: "latraise", naam: "Lateral raise", min: 12, max: 15, inc: 1 },
      { id: "machineraise", naam: "Machine lateral raise", min: 12, max: 15, inc: 2.5 },
      { id: "cablelat", naam: "Cable lateral raise", min: 12, max: 20, inc: 1 }]},
    { slot: "a6", rust: 75, groep: "S2", varianten: [
      { id: "pushdown", naam: "Triceps pushdown", min: 10, max: 15, inc: 2.5 },
      { id: "overheadext", naam: "Overhead cable extension", min: 10, max: 15, inc: 2.5 },
      { id: "skullcrusher", naam: "Skullcrusher", min: 10, max: 12, inc: 2.5 }]},
  ]},
  B: { ondertitel: "Trap bar / overhead", slots: [
    { slot: "b1", rust: 180, groep: null, varianten: [
      { id: "trapbar", naam: "Trap bar deadlift", min: 5, max: 8, inc: 5 },
      { id: "rdl", naam: "Romanian deadlift", min: 8, max: 12, inc: 5 },
      { id: "hipthrust", naam: "Hip thrust", min: 8, max: 12, inc: 5 }]},
    { slot: "b2", rust: 150, groep: null, varianten: [
      { id: "ohp", naam: "Overhead press", min: 6, max: 10, inc: 2.5 },
      { id: "dbshoulder", naam: "Seated dumbbell press", min: 8, max: 12, inc: 2 },
      { id: "machinepress", naam: "Machine shoulder press", min: 8, max: 12, inc: 2.5 }]},
    { slot: "b3", rust: 0, groep: "S1", varianten: [
      { id: "cablerow", naam: "Seated cable row", min: 8, max: 12, inc: 2.5 },
      { id: "csrow", naam: "Chest-supported row", min: 10, max: 12, inc: 2.5 },
      { id: "tbarrow", naam: "T-bar row", min: 8, max: 12, inc: 2.5 }]},
    { slot: "b4", rust: 120, groep: "S1", varianten: [
      { id: "legpress", naam: "Leg press", min: 10, max: 15, inc: 5 },
      { id: "hacksquat", naam: "Hack squat", min: 8, max: 12, inc: 5 },
      { id: "lunge", naam: "Walking lunge", min: 10, max: 14, inc: 2 }]},
    { slot: "b5", rust: 0, groep: "S2", varianten: [
      { id: "inccurl", naam: "Incline dumbbell curl", min: 10, max: 12, inc: 1 },
      { id: "cablecurl", naam: "Cable curl", min: 10, max: 15, inc: 2.5 },
      { id: "ezcurl", naam: "EZ-bar curl", min: 8, max: 12, inc: 2.5 }]},
    { slot: "b6", rust: 75, groep: "S2", varianten: [
      { id: "facepull", naam: "Face pull", min: 15, max: 20, inc: 2.5 },
      { id: "reversepec", naam: "Reverse pec deck", min: 12, max: 20, inc: 2.5 },
      { id: "reardeltfly", naam: "Rear delt cable fly", min: 15, max: 20, inc: 1 }]},
  ]},
  C: { ondertitel: "Incline / unilateraal", slots: [
    { slot: "c1", rust: 150, groep: null, varianten: [
      { id: "incdb", naam: "Incline dumbbell press", min: 8, max: 12, inc: 2 },
      { id: "incbb", naam: "Incline barbell press", min: 6, max: 10, inc: 2.5 },
      { id: "chestpress", naam: "Chest press machine", min: 8, max: 12, inc: 2.5 }]},
    { slot: "c2", rust: 150, groep: null, varianten: [
      { id: "bulgarian", naam: "Bulgarian split squat", min: 8, max: 12, inc: 2 },
      { id: "lunge", naam: "Walking lunge", min: 10, max: 14, inc: 2 },
      { id: "legext", naam: "Leg extension", min: 12, max: 15, inc: 2.5 }]},
    { slot: "c3", rust: 0, groep: "S1", varianten: [
      { id: "csrow", naam: "Chest-supported row", min: 10, max: 12, inc: 2.5 },
      { id: "cablerow", naam: "Seated cable row", min: 8, max: 12, inc: 2.5 },
      { id: "machinerow", naam: "Machine row", min: 10, max: 12, inc: 2.5 }]},
    { slot: "c4", rust: 120, groep: "S1", varianten: [
      { id: "legcurl", naam: "Seated leg curl", min: 10, max: 15, inc: 2.5 },
      { id: "lyingcurl", naam: "Lying leg curl", min: 10, max: 15, inc: 2.5 },
      { id: "rdl", naam: "Romanian deadlift", min: 8, max: 12, inc: 5 }]},
    { slot: "c5", rust: 0, groep: "S2", varianten: [
      { id: "cablelat", naam: "Cable lateral raise", min: 12, max: 20, inc: 1 },
      { id: "latraise", naam: "Lateral raise", min: 12, max: 15, inc: 1 },
      { id: "machineraise", naam: "Machine lateral raise", min: 12, max: 15, inc: 2.5 }]},
    { slot: "c6", rust: 75, groep: "S2", varianten: [
      { id: "cablecurl", naam: "Cable curl", min: 10, max: 15, inc: 2.5 },
      { id: "hammercurl", naam: "Hammer curl", min: 10, max: 12, inc: 2 },
      { id: "preacher", naam: "Preacher curl", min: 10, max: 12, inc: 2.5 }]},
    { slot: "c7", rust: 60, groep: null, varianten: [
      { id: "calf", naam: "Standing calf raise", min: 15, max: 20, inc: 5 },
      { id: "seatedcalf", naam: "Seated calf raise", min: 15, max: 20, inc: 2.5 },
      { id: "legpresscalf", naam: "Calf raise op leg press", min: 15, max: 20, inc: 5 }]},
  ]},
};

const VOLGORDE = ["A", "B", "C"];
const BASISNAMEN = {};
VOLGORDE.forEach((l) => PROGRAM[l].slots.forEach((s) => s.varianten.forEach((v) => { BASISNAMEN[v.id] = v.naam; })));

/* ---------- oefeningenbibliotheek ----------
   Eén vaste lijst met vaste ids. Kiezen uit deze lijst geeft altijd hetzelfde id,
   zodat dezelfde oefening nooit als twee losse oefeningen in je historie belandt. */

const BIBLIOTHEEK = [
  /* benen */
  { id: "hacksquat", naam: "Hack squat", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "legpress", naam: "Leg press", groep: "benen", min: 10, max: 15, inc: 5 },
  { id: "smithsquat", naam: "Smith machine squat", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "backsquat", naam: "Back squat", groep: "benen", min: 6, max: 10, inc: 5 },
  { id: "frontsquat", naam: "Front squat", groep: "benen", min: 6, max: 10, inc: 5 },
  { id: "gobletsquat", naam: "Goblet squat", groep: "benen", min: 10, max: 15, inc: 2.5 },
  { id: "pendulumsquat", naam: "Pendulum squat", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "vsquat", naam: "V-squat", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "beltsquat", naam: "Belt squat", groep: "benen", min: 10, max: 15, inc: 5 },
  { id: "bulgarian", naam: "Bulgarian split squat", groep: "benen", min: 8, max: 12, inc: 2 },
  { id: "splitsquat", naam: "Split squat", groep: "benen", min: 8, max: 12, inc: 2 },
  { id: "lunge", naam: "Walking lunge", groep: "benen", min: 10, max: 14, inc: 2 },
  { id: "reverselunge", naam: "Reverse lunge", groep: "benen", min: 10, max: 14, inc: 2 },
  { id: "stepup", naam: "Step-up", groep: "benen", min: 8, max: 12, inc: 2 },
  { id: "legext", naam: "Leg extension", groep: "benen", min: 12, max: 15, inc: 2.5 },
  { id: "sissysquat", naam: "Sissy squat", groep: "benen", min: 10, max: 15, inc: 2.5 },
  { id: "rdl", naam: "Romanian deadlift", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "deadlift", naam: "Conventional deadlift", groep: "benen", min: 5, max: 8, inc: 5 },
  { id: "sumodeadlift", naam: "Sumo deadlift", groep: "benen", min: 5, max: 8, inc: 5 },
  { id: "stifflegdl", naam: "Stiff-leg deadlift", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "goodmorning", naam: "Good morning", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "legcurl", naam: "Seated leg curl", groep: "benen", min: 10, max: 15, inc: 2.5 },
  { id: "lyingcurl", naam: "Lying leg curl", groep: "benen", min: 10, max: 15, inc: 2.5 },
  { id: "standingcurl", naam: "Standing leg curl", groep: "benen", min: 10, max: 15, inc: 2.5 },
  { id: "nordic", naam: "Nordic curl", groep: "benen", min: 5, max: 10, inc: 2.5 },
  { id: "gluteham", naam: "Glute-ham raise", groep: "benen", min: 8, max: 12, inc: 2.5 },
  { id: "hipthrust", naam: "Hip thrust", groep: "benen", min: 8, max: 12, inc: 5 },
  { id: "pullthrough", naam: "Cable pull-through", groep: "benen", min: 12, max: 15, inc: 2.5 },
  { id: "glutekickback", naam: "Glute kickback", groep: "benen", min: 12, max: 15, inc: 2.5 },
  { id: "backext", naam: "Back extension", groep: "benen", min: 12, max: 15, inc: 2.5 },
  { id: "reversehyper", naam: "Reverse hyperextension", groep: "benen", min: 12, max: 15, inc: 2.5 },
  { id: "adductor", naam: "Adductor machine", groep: "benen", min: 12, max: 15, inc: 5 },
  { id: "abductor", naam: "Abductor machine", groep: "benen", min: 12, max: 15, inc: 5 },

  /* borst */
  { id: "bench", naam: "Bench press", groep: "borst", min: 6, max: 10, inc: 2.5 },
  { id: "dbbench", naam: "Dumbbell bench press", groep: "borst", min: 8, max: 12, inc: 2 },
  { id: "chestpress", naam: "Chest press machine", groep: "borst", min: 8, max: 12, inc: 2.5 },
  { id: "smithbench", naam: "Smith machine bench press", groep: "borst", min: 8, max: 12, inc: 2.5 },
  { id: "declinebench", naam: "Decline bench press", groep: "borst", min: 8, max: 12, inc: 2.5 },
  { id: "closegrip", naam: "Close-grip bench press", groep: "borst", min: 8, max: 12, inc: 2.5 },
  { id: "incdb", naam: "Incline dumbbell press", groep: "borst", min: 8, max: 12, inc: 2 },
  { id: "incbb", naam: "Incline barbell press", groep: "borst", min: 6, max: 10, inc: 2.5 },
  { id: "incchestpress", naam: "Incline chest press machine", groep: "borst", min: 8, max: 12, inc: 2.5 },
  { id: "dbfly", naam: "Dumbbell fly", groep: "borst", min: 10, max: 15, inc: 2 },
  { id: "incdbfly", naam: "Incline dumbbell fly", groep: "borst", min: 10, max: 15, inc: 2 },
  { id: "cablefly", naam: "Cable fly", groep: "borst", min: 12, max: 15, inc: 2.5 },
  { id: "lowtohigh", naam: "Low-to-high cable fly", groep: "borst", min: 12, max: 15, inc: 2.5 },
  { id: "hightolow", naam: "High-to-low cable fly", groep: "borst", min: 12, max: 15, inc: 2.5 },
  { id: "pecdeck", naam: "Pec deck", groep: "borst", min: 12, max: 15, inc: 2.5 },
  { id: "dip", naam: "Dip", groep: "borst", min: 6, max: 12, inc: 2.5 },
  { id: "pushup", naam: "Push-up", groep: "borst", min: 10, max: 20, inc: 2.5 },

  /* rug */
  { id: "pulldown", naam: "Lat pulldown", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "widepulldown", naam: "Wide-grip lat pulldown", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "neutralpulldown", naam: "Neutral-grip pulldown", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "singlepulldown", naam: "Single-arm pulldown", groep: "rug", min: 10, max: 15, inc: 2.5 },
  { id: "pullup", naam: "Pull-up", groep: "rug", min: 5, max: 10, inc: 2.5 },
  { id: "chinup", naam: "Chin-up", groep: "rug", min: 5, max: 10, inc: 2.5 },
  { id: "neutralpullup", naam: "Neutral-grip pull-up", groep: "rug", min: 5, max: 10, inc: 2.5 },
  { id: "assistedpullup", naam: "Assisted pull-up", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "highrow", naam: "Machine high row", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "cablerow", naam: "Seated cable row", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "csrow", naam: "Chest-supported row", groep: "rug", min: 10, max: 12, inc: 2.5 },
  { id: "machinerow", naam: "Machine row", groep: "rug", min: 10, max: 12, inc: 2.5 },
  { id: "tbarrow", naam: "T-bar row", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "barbellrow", naam: "Barbell row", groep: "rug", min: 8, max: 12, inc: 2.5 },
  { id: "pendlayrow", naam: "Pendlay row", groep: "rug", min: 6, max: 10, inc: 2.5 },
  { id: "dbrow", naam: "Dumbbell row", groep: "rug", min: 8, max: 12, inc: 2 },
  { id: "sealrow", naam: "Seal row", groep: "rug", min: 10, max: 12, inc: 2.5 },
  { id: "invertedrow", naam: "Inverted row", groep: "rug", min: 10, max: 15, inc: 2.5 },
  { id: "trapbar", naam: "Trap bar deadlift", groep: "rug", min: 5, max: 8, inc: 5 },
  { id: "rackpull", naam: "Rack pull", groep: "rug", min: 5, max: 8, inc: 5 },
  { id: "straightarm", naam: "Straight-arm pulldown", groep: "rug", min: 12, max: 15, inc: 2.5 },
  { id: "pullover", naam: "Dumbbell pullover", groep: "rug", min: 10, max: 15, inc: 2 },
  { id: "machinepullover", naam: "Machine pullover", groep: "rug", min: 10, max: 15, inc: 2.5 },
  { id: "shrug", naam: "Barbell shrug", groep: "rug", min: 10, max: 15, inc: 5 },
  { id: "dbshrug", naam: "Dumbbell shrug", groep: "rug", min: 10, max: 15, inc: 2 },

  /* schouders */
  { id: "ohp", naam: "Overhead press", groep: "schouders", min: 6, max: 10, inc: 2.5 },
  { id: "dbshoulder", naam: "Seated dumbbell press", groep: "schouders", min: 8, max: 12, inc: 2 },
  { id: "machinepress", naam: "Machine shoulder press", groep: "schouders", min: 8, max: 12, inc: 2.5 },
  { id: "smithohp", naam: "Smith machine shoulder press", groep: "schouders", min: 8, max: 12, inc: 2.5 },
  { id: "arnold", naam: "Arnold press", groep: "schouders", min: 8, max: 12, inc: 2 },
  { id: "pushpress", naam: "Push press", groep: "schouders", min: 5, max: 8, inc: 2.5 },
  { id: "landmine", naam: "Landmine press", groep: "schouders", min: 8, max: 12, inc: 2.5 },
  { id: "latraise", naam: "Lateral raise", groep: "schouders", min: 12, max: 15, inc: 1 },
  { id: "machineraise", naam: "Machine lateral raise", groep: "schouders", min: 12, max: 15, inc: 2.5 },
  { id: "cablelat", naam: "Cable lateral raise", groep: "schouders", min: 12, max: 20, inc: 1 },
  { id: "frontraise", naam: "Front raise", groep: "schouders", min: 12, max: 15, inc: 1 },
  { id: "uprightrow", naam: "Upright row", groep: "schouders", min: 10, max: 15, inc: 2.5 },
  { id: "facepull", naam: "Face pull", groep: "schouders", min: 15, max: 20, inc: 2.5 },
  { id: "reversepec", naam: "Reverse pec deck", groep: "schouders", min: 12, max: 20, inc: 2.5 },
  { id: "reardeltfly", naam: "Rear delt cable fly", groep: "schouders", min: 15, max: 20, inc: 1 },
  { id: "reversefly", naam: "Dumbbell reverse fly", groep: "schouders", min: 12, max: 20, inc: 1 },
  { id: "bandpullapart", naam: "Band pull-apart", groep: "schouders", min: 15, max: 25, inc: 1 },

  /* armen */
  { id: "pushdown", naam: "Triceps pushdown", groep: "armen", min: 10, max: 15, inc: 2.5 },
  { id: "ropepushdown", naam: "Rope pushdown", groep: "armen", min: 12, max: 15, inc: 2.5 },
  { id: "overheadext", naam: "Overhead cable extension", groep: "armen", min: 10, max: 15, inc: 2.5 },
  { id: "dbext", naam: "Dumbbell overhead extension", groep: "armen", min: 10, max: 15, inc: 2 },
  { id: "skullcrusher", naam: "Skullcrusher", groep: "armen", min: 10, max: 12, inc: 2.5 },
  { id: "ezskull", naam: "EZ-bar skullcrusher", groep: "armen", min: 10, max: 12, inc: 2.5 },
  { id: "kickback", naam: "Triceps kickback", groep: "armen", min: 12, max: 15, inc: 1 },
  { id: "dipmachine", naam: "Triceps dip machine", groep: "armen", min: 10, max: 15, inc: 2.5 },
  { id: "benchdip", naam: "Bench dip", groep: "armen", min: 10, max: 20, inc: 2.5 },
  { id: "inccurl", naam: "Incline dumbbell curl", groep: "armen", min: 10, max: 12, inc: 1 },
  { id: "cablecurl", naam: "Cable curl", groep: "armen", min: 10, max: 15, inc: 2.5 },
  { id: "ezcurl", naam: "EZ-bar curl", groep: "armen", min: 8, max: 12, inc: 2.5 },
  { id: "barbellcurl", naam: "Barbell curl", groep: "armen", min: 8, max: 12, inc: 2.5 },
  { id: "dbcurl", naam: "Dumbbell curl", groep: "armen", min: 10, max: 12, inc: 2 },
  { id: "hammercurl", naam: "Hammer curl", groep: "armen", min: 10, max: 12, inc: 2 },
  { id: "ropecurl", naam: "Rope hammer curl", groep: "armen", min: 10, max: 15, inc: 2.5 },
  { id: "preacher", naam: "Preacher curl", groep: "armen", min: 10, max: 12, inc: 2.5 },
  { id: "concentration", naam: "Concentration curl", groep: "armen", min: 10, max: 15, inc: 2 },
  { id: "spidercurl", naam: "Spider curl", groep: "armen", min: 10, max: 15, inc: 2 },
  { id: "machinecurl", naam: "Machine curl", groep: "armen", min: 10, max: 15, inc: 2.5 },
  { id: "reversecurl", naam: "Reverse curl", groep: "armen", min: 12, max: 15, inc: 2.5 },
  { id: "wristcurl", naam: "Wrist curl", groep: "armen", min: 15, max: 20, inc: 1 },

  /* kuiten */
  { id: "calf", naam: "Standing calf raise", groep: "kuiten", min: 15, max: 20, inc: 5 },
  { id: "seatedcalf", naam: "Seated calf raise", groep: "kuiten", min: 15, max: 20, inc: 2.5 },
  { id: "legpresscalf", naam: "Calf raise op leg press", groep: "kuiten", min: 15, max: 20, inc: 5 },
  { id: "smithcalf", naam: "Smith machine calf raise", groep: "kuiten", min: 15, max: 20, inc: 5 },
  { id: "donkeycalf", naam: "Donkey calf raise", groep: "kuiten", min: 15, max: 20, inc: 5 },
  { id: "singlecalf", naam: "Single-leg calf raise", groep: "kuiten", min: 12, max: 20, inc: 2 },

  /* core */
  { id: "cablecrunch", naam: "Cable crunch", groep: "core", min: 12, max: 15, inc: 2.5 },
  { id: "machinecrunch", naam: "Machine crunch", groep: "core", min: 12, max: 15, inc: 2.5 },
  { id: "hangingleg", naam: "Hanging leg raise", groep: "core", min: 10, max: 15, inc: 2.5 },
  { id: "legraise", naam: "Lying leg raise", groep: "core", min: 12, max: 20, inc: 2.5 },
  { id: "abwheel", naam: "Ab wheel rollout", groep: "core", min: 8, max: 15, inc: 2.5 },
  { id: "pallof", naam: "Pallof press", groep: "core", min: 12, max: 15, inc: 2.5 },
  { id: "russiantwist", naam: "Russian twist", groep: "core", min: 15, max: 20, inc: 2 },
  { id: "plank", naam: "Plank (seconden)", groep: "core", min: 30, max: 60, inc: 2.5 },
];

const BIB_MAP = {};
BIBLIOTHEEK.forEach((e) => { BIB_MAP[e.id] = e; });

const SPIERGROEP = {};
BIBLIOTHEEK.forEach((e) => { SPIERGROEP[e.id] = e.groep; });

const GROEP_INFO = {
  borst: { naam: "Borst", kleur: "var(--signal)" },
  rug: { naam: "Rug", kleur: "var(--blue)" },
  benen: { naam: "Benen", kleur: "var(--ink)" },
  schouders: { naam: "Schouders", kleur: "var(--blue)" },
  armen: { naam: "Armen", kleur: "var(--signal)" },
  kuiten: { naam: "Kuiten", kleur: "var(--ink)" },
  core: { naam: "Core", kleur: "var(--ink)" },
};

const GROEP_VOLGORDE = ["benen", "borst", "rug", "schouders", "armen", "kuiten", "core"];

const GROEP_DELEN = {
  borst: ["torso"],
  rug: ["torso"],
  benen: ["dijL", "dijR"],
  schouders: ["schouder", "armL", "armR"],
  armen: ["armL", "armR"],
  kuiten: ["kuitL", "kuitR"],
  core: ["torso"],
};

function spierIcoon(groep) {
  const info = GROEP_INFO[groep];
  if (!info) return "";
  const aan = info.kleur, uit = "var(--rule)";
  const delen = GROEP_DELEN[groep] || [];
  const kl = (naam) => 'style="fill:' + (delen.includes(naam) ? aan : uit) + '"';
  return '<svg width="18" height="26" viewBox="0 0 28 44" aria-hidden="true">' +
    '<circle cx="14" cy="5" r="5" ' + kl("hoofd") + '></circle>' +
    '<rect x="3" y="10" width="22" height="3" ' + kl("schouder") + '></rect>' +
    '<rect x="0" y="13" width="5" height="19" ' + kl("armL") + '></rect>' +
    '<rect x="23" y="13" width="5" height="19" ' + kl("armR") + '></rect>' +
    '<rect x="7" y="11" width="14" height="14" ' + kl("torso") + '></rect>' +
    '<rect x="7" y="26" width="6" height="10" ' + kl("dijL") + '></rect>' +
    '<rect x="15" y="26" width="6" height="10" ' + kl("dijR") + '></rect>' +
    '<rect x="7" y="37" width="6" height="7" ' + kl("kuitL") + '></rect>' +
    '<rect x="15" y="37" width="6" height="7" ' + kl("kuitR") + '></rect>' +
  '</svg>';
}

function spierBadge(id) {
  const groep = SPIERGROEP[id];
  if (!groep) return "";
  const info = GROEP_INFO[groep];
  return '<div class="spier">' + spierIcoon(groep) + '<em>' + esc(info.naam) + '</em></div>';
}

/* ---------- uitleg per oefening ---------- */

const UITLEG = {
  hacksquat: "Voeten iets voor het midden van de plaat, onderrug blijft tegen de rugsteun. Zak tot iets onder evenwijdig en druk door de hele voet.",
  legpress: "Voeten op schouderbreedte, onderrug blijft in het kussen. Laat de knieën niet volledig doorstrekken bovenaan.",
  smithsquat: "Voeten iets voor de stang zodat je verticaal kan zakken. Zelfde dieptecontrole als bij een vrije squat.",
  bench: "Schouderbladen samengetrokken en naar beneden, voeten stevig op de vloer. Stang raakt licht de borst, druk daarna explosief terug.",
  dbbench: "Dumbbells eindigen recht boven de schouders, lichte boog in de baan. Houd de negatieve fase onder controle.",
  chestpress: "Rug plat tegen de rugleuning, handvatten op borsthoogte. Strek de ellebogen niet volledig door bovenaan.",
  pulldown: "Lichte achteroverleun, trek de stang naar het bovenste borstbeen. Ellebogen naar beneden en iets naar achteren.",
  pullup: "Start vanuit volledige hang, kin boven de stang. Zak gecontroleerd terug, vermijd zwaaien.",
  highrow: "Ellebogen hoog en naar achteren trekken, borst vooruit. Knijp de schouderbladen bovenaan samen.",
  rdl: "Lichte buiging in de knieën, heupen naar achteren, rug recht. Stang of dumbbells blijven dicht langs de benen.",
  legcurl: "Enkels net onder de rol, heupen blijven op de bank. Volledige bewegingsuitslag, niet met momentum zwaaien.",
  pullthrough: "Kabel tussen de benen door, buig vanuit de heup met rechte rug. Sta op met een harde bilcontractie.",
  latraise: "Lichte buiging in de ellebogen, til tot schouderhoogte. Leid met de ellebogen, niet met de handen.",
  machineraise: "Ellebogen tegen de kussens, til gecontroleerd tot schouderhoogte. Geen momentum vanuit de romp.",
  cablelat: "Kabel vanaf de zijkant, til diagonaal tot schouderhoogte. Lichte voorover leun geeft meer spanning door de hele beweging.",
  pushdown: "Ellebogen vast tegen het lichaam, druk de stang volledig door. Alleen de onderarm beweegt.",
  overheadext: "Ellebogen naast het hoofd, kabel achter je. Volledige stretch onderin, laat de ellebogen niet uitwaaieren.",
  skullcrusher: "Ellebogen blijven op dezelfde plek, buig richting voorhoofd. Houd de bovenarmen verticaal.",
  trapbar: "Sta in het midden van de bar, borst hoog, druk door de vloer. Stang blijft dicht bij het lichaam de hele beweging.",
  hipthrust: "Schouderbladen op de bank, kin naar de borst. Volledige heupextensie met een harde bilcontractie bovenaan.",
  ohp: "Sta stabiel met aangespannen romp, pers de stang recht omhoog langs het gezicht. Vermijd overmatige rugholling.",
  dbshoulder: "Dumbbells starten naast het hoofd, druk recht omhoog. De rugleuning ondersteunt de onderrug.",
  machinepress: "Handvatten op schouderhoogte, druk gecontroleerd omhoog. Niet volledig doorstrekken bovenaan.",
  cablerow: "Rug recht houden, trek de handvatten naar de onderbuik. Schouderbladen samen aan het eind, geen momentum.",
  csrow: "Borst tegen het kussen, trek met de ellebogen naar achteren. Romp blijft stil.",
  tbarrow: "Lichte buiging vanuit de heup, rug recht. Trek de stang naar de onderborst.",
  lunge: "Grote stap naar voren, knie zakt richting de vloer zonder de grond te raken. Druk terug via de voorste hiel.",
  inccurl: "Bank op een lichte hoek, armen hangen volledig gestrekt. Curl zonder de schouders naar voren te trekken.",
  cablecurl: "Ellebogen vast langs het lichaam, curl omhoog zonder te zwaaien. Volledige stretch onderin.",
  ezcurl: "Ellebogen dicht bij het lichaam, curl gecontroleerd omhoog. Vermijd het gebruik van de rug voor momentum.",
  facepull: "Kabel op ooghoogte, trek naar het gezicht met de ellebogen hoog. Knijp de schouderbladen samen aan het eind.",
  reversepec: "Handvatten kruislings of recht, breng de armen naar achteren op schouderhoogte. Lichte buiging in de ellebogen.",
  reardeltfly: "Lichte voorover leun, til de kabels naar buiten en achteren. Leid met de ellebogen.",
  incdb: "Bank op 30 tot 45 graden, dumbbells eindigen boven de bovenborst. Controleer de negatieve fase.",
  incbb: "Bank op 30 tot 45 graden, stang raakt de bovenborst. Laat de ellebogen niet te ver naar buiten wijzen.",
  bulgarian: "Achterste voet op de bank, meeste gewicht op de voorste voet. Zak recht naar beneden.",
  legext: "Rug tegen de rugleuning, strek de knieën volledig door. Korte pauze bovenaan, gecontroleerd terug.",
  machinerow: "Borst tegen het kussen indien aanwezig, trek de handvatten naar het lichaam. Schouderbladen samenknijpen.",
  lyingcurl: "Heupen plat op de bank, enkels onder de rol. Volledige bewegingsuitslag zonder de heupen op te tillen.",
  hammercurl: "Neutrale handgreep, ellebogen vast langs het lichaam. Curl zonder te zwaaien.",
  preacher: "Bovenarmen plat op het kussen, curl zonder de schouders op te trekken. Volledige stretch onderin.",
  calf: "Volledige stretch onderin, kom hoog op de tenen. Korte pauze bovenaan, gecontroleerd zakken.",
  seatedcalf: "Knieën onder het kussen, volledige stretch onderin. Kom hoog op de tenen, gecontroleerd terug.",
  legpresscalf: "Voeten laag op de plaat met de tenen naar voren. Volledige enkelbeweging, niet vanuit de knieën duwen.",

  /* benen */
  backsquat: "Stang op de achterste schouders, borst hoog, knieën volgen de tenen. Zak tot minstens evenwijdig en houd de romp aangespannen.",
  frontsquat: "Stang op de voorste schouders, ellebogen hoog. Blijf verticaal, laat de ellebogen niet zakken tijdens het omhoogkomen.",
  gobletsquat: "Dumbbell of kettlebell tegen de borst, ellebogen tussen de knieën bij het zakken. Romp blijft rechtop.",
  pendulumsquat: "Rug plat tegen het kussen, voeten midden op de plaat. De boog van de machine doet het werk, zak diep.",
  vsquat: "Schouders onder de kussens, voeten iets naar voren. Zak gecontroleerd, druk door de hele voet.",
  beltsquat: "Gewicht hangt aan de heupriem, romp blijft rechtop. Ideaal als je onderrug wil sparen.",
  splitsquat: "Voeten in een schaarstand, zak recht naar beneden. Voorste hiel blijft op de vloer.",
  reverselunge: "Stap naar achteren, zak tot de achterste knie bijna de vloer raakt. Druk terug via de voorste hiel.",
  stepup: "Hele voet op de bank, druk vanuit die voet omhoog zonder af te zetten met de achterste voet.",
  sissysquat: "Knieën naar voren, heupen gestrekt, leun achterover. Zwaar op de quadriceps, bouw dit rustig op.",
  deadlift: "Stang tegen de schenen, borst hoog, rug recht. Druk door de vloer en strek heupen en knieën samen.",
  sumodeadlift: "Brede voetstand, handen binnen de knieën. Heupen dichter bij de stang, knieën naar buiten.",
  stifflegdl: "Bijna gestrekte knieën, heupen naar achteren. Stang blijft dicht langs de benen, stop bij het einde van je stretch.",
  goodmorning: "Lichte kniebuiging, heupen naar achteren, rug recht. Ga niet dieper dan je hamstrings toelaten.",
  standingcurl: "Sta stabiel, buig de knie zonder de heup mee te bewegen. Gecontroleerd terug.",
  nordic: "Enkels vast, zak zo langzaam mogelijk voorover met gestrekte heupen. Vang jezelf op met de handen.",
  gluteham: "Zak vanuit de heup, kom omhoog met bil- en hamstringkracht. Rug blijft neutraal.",
  glutekickback: "Romp stil, breng het been naar achteren met een harde bilcontractie. Geen holle rug maken.",
  backext: "Buig vanuit de heup, niet vanuit de rug. Kom tot een rechte lijn, niet verder doorbuigen.",
  reversehyper: "Romp op het kussen, breng de benen omhoog tot een rechte lijn. Rustig terug, geen zwaai.",
  adductor: "Rug tegen de leuning, breng de benen gecontroleerd naar elkaar toe. Volledige stretch aan het begin.",
  abductor: "Rug tegen de leuning, duw de knieën naar buiten. Korte pauze op het eindpunt.",

  /* borst */
  smithbench: "Stang volgt een vaste baan, dus focus op je positie op de bank. Raak licht de borst, druk terug.",
  declinebench: "Bank licht aflopend, stang raakt de onderborst. Zorg dat je voeten goed vastzitten.",
  closegrip: "Handen op schouderbreedte, ellebogen dicht langs het lichaam. Meer triceps dan borst.",
  incchestpress: "Handvatten op bovenborsthoogte, rug tegen de leuning. Niet volledig doorstrekken.",
  dbfly: "Lichte buiging in de ellebogen die je vasthoudt, open tot een stretch op borsthoogte. Breng terug alsof je iets omarmt.",
  incdbfly: "Bank op 30 graden, zelfde boog als een platte fly. Ga niet dieper dan comfortabel.",
  cablefly: "Kabels op borsthoogte, lichte voorover leun. Knijp de borst samen in het midden.",
  lowtohigh: "Kabels laag, breng de handen omhoog naar elkaar toe. Richt op de bovenborst.",
  hightolow: "Kabels hoog, breng de handen omlaag naar elkaar toe. Richt op de onderborst.",
  pecdeck: "Rug tegen de leuning, ellebogen op borsthoogte. Rustig openen voor de stretch.",
  dip: "Lichte voorover leun voor meer borst, rechtop voor meer triceps. Zak tot de bovenarm evenwijdig is.",
  pushup: "Lichaam in een rechte lijn, handen iets buiten de schouders. Borst raakt bijna de vloer.",

  /* rug */
  widepulldown: "Brede greep, trek naar de bovenborst. Ellebogen naar beneden, borst omhoog.",
  neutralpulldown: "Handpalmen naar elkaar, trek naar de borst. Vaak schoudervriendelijker dan een brede greep.",
  singlepulldown: "Eén arm tegelijk, laat de schouder bovenin volledig meestrekken. Romp blijft stil.",
  chinup: "Handpalmen naar je toe, kin boven de stang. Meer biceps dan bij een pull-up.",
  neutralpullup: "Handpalmen naar elkaar, volledige hang onderin. Meestal het prettigst voor de schouders.",
  assistedpullup: "Knieën of voeten op het kussen, zelfde uitvoering als een gewone pull-up. Bouw de hulp langzaam af.",
  barbellrow: "Buig vanuit de heup tot ongeveer 45 graden, rug recht. Trek de stang naar de navel.",
  pendlayrow: "Romp evenwijdig aan de vloer, stang start elke rep op de grond. Explosief trekken.",
  dbrow: "Eén hand steunt, rug recht en evenwijdig. Trek de dumbbell langs het lichaam naar de heup.",
  sealrow: "Op een verhoogde bank, romp blijft liggen. Alleen de armen bewegen, geen momentum mogelijk.",
  invertedrow: "Lichaam in een rechte lijn onder de stang. Borst raakt de stang, houd de heupen hoog.",
  rackpull: "Stang start op kniehoogte in het rek. Zelfde techniek als een deadlift, kortere baan.",
  straightarm: "Armen bijna gestrekt, duw de stang in een boog naar de heupen. Alleen de schouders bewegen.",
  pullover: "Dumbbell boven de borst, laat achter het hoofd zakken met licht gebogen armen. Stop bij je stretch.",
  machinepullover: "Rug tegen de leuning, breng de armen omlaag in een boog. Volledige stretch bovenin.",
  shrug: "Trek de schouders recht omhoog, niet ronddraaien. Korte pauze bovenaan.",
  dbshrug: "Dumbbells langs het lichaam, schouders recht omhoog. Nek blijft ontspannen.",

  /* schouders */
  smithohp: "Vaste stangbaan, dus stel de bank zo af dat de stang langs je gezicht loopt. Niet doorbuigen in de rug.",
  arnold: "Start met de handpalmen naar je toe, draai tijdens het persen naar buiten. Rustige, vloeiende draai.",
  pushpress: "Korte dip met de benen, gebruik dat om de stang voorbij het zwaarste punt te krijgen. Romp aangespannen.",
  landmine: "Stang in het hoekstuk, pers schuin omhoog. Schoudervriendelijk alternatief voor overhead persen.",
  frontraise: "Til gestrekt tot schouderhoogte, geen zwaai vanuit de rug. Rustig laten zakken.",
  uprightrow: "Trek de stang langs het lichaam tot borsthoogte, ellebogen leiden. Stop als je schouder onprettig aanvoelt.",
  reversefly: "Voorover gebogen, til de dumbbells naar buiten. Lichte buiging in de ellebogen vasthouden.",
  bandpullapart: "Armen gestrekt, trek de band uit elkaar tot borsthoogte. Knijp de schouderbladen samen.",

  /* armen */
  ropepushdown: "Duw het touw naar beneden en spreid aan het eind uit elkaar. Ellebogen blijven vast.",
  dbext: "Dumbbell met twee handen achter het hoofd, ellebogen naast het hoofd. Volledige stretch onderin.",
  ezskull: "Gebogen stang is prettiger voor de polsen. Ellebogen op hun plek houden, buig richting voorhoofd.",
  kickback: "Bovenarm evenwijdig aan de romp, strek alleen de onderarm. Korte knijp op het eindpunt.",
  dipmachine: "Rug tegen de leuning, duw omlaag tot de armen gestrekt zijn. Ellebogen langs het lichaam.",
  benchdip: "Handen op de bank achter je, zak tot de bovenarm evenwijdig is. Schouders niet laten optrekken.",
  barbellcurl: "Ellebogen langs het lichaam, curl zonder de rug te gebruiken. Gecontroleerd laten zakken.",
  dbcurl: "Ellebogen vast, curl één of beide armen. Draai de pols licht naar buiten bovenin.",
  ropecurl: "Neutrale greep aan het touw, ellebogen vast. Constante spanning door de hele beweging.",
  concentration: "Elleboog tegen de binnenkant van het bovenbeen, curl gecontroleerd omhoog. Geen zwaai.",
  spidercurl: "Borst tegen een schuine bank, armen hangen vrij. Geen mogelijkheid tot vals meebewegen.",
  machinecurl: "Bovenarmen op het kussen, curl tot volledige contractie. Rustig terug voor de stretch.",
  reversecurl: "Handpalmen naar beneden, curl tot borsthoogte. Traint ook de onderarmen.",
  wristcurl: "Onderarmen op de bank of dijen, alleen de pols beweegt. Volledige uitslag, licht gewicht.",

  /* kuiten */
  smithcalf: "Stang op de schouders, voorvoeten op een verhoging. Volledige stretch onderin, hoog op de tenen.",
  donkeycalf: "Voorover gebogen met het gewicht op de heupen. Extra stretch op de kuiten.",
  singlecalf: "Eén been tegelijk, houd je vast voor balans. Volledige uitslag per kant.",

  /* core */
  cablecrunch: "Knielend, kabel achter het hoofd. Rol de rug op vanuit de buik, heupen blijven stil.",
  machinecrunch: "Rug tegen de leuning, buig vanuit de buik en niet vanuit de heupen. Rustig terug.",
  hangingleg: "Hang aan de stang, breng de knieën of gestrekte benen omhoog. Vermijd zwaaien.",
  legraise: "Op de rug, onderrug tegen de vloer. Breng de benen omhoog en rustig terug zonder de rug te hollen.",
  abwheel: "Rol zo ver uit als je kunt zonder de onderrug te laten doorzakken. Bouw de afstand langzaam op.",
  pallof: "Zijwaarts van de kabel, duw recht vooruit en weersta de draai. Romp blijft recht.",
  russiantwist: "Zittend achterover geleund, draai de romp van links naar rechts. Beweeg vanuit de romp, niet alleen de armen.",
  plank: "Onderarmen en tenen op de vloer, lichaam in een rechte lijn. Log je tijd in seconden bij de reps.",
};

/* ---------- notities lezen ----------
   Woorden eindigend op * matchen ook verbuigingen (tintel* vangt "tintelt").
   Zonder * telt alleen het hele woord, zodat "laatste set" niet als "last" leest. */

function bouwRegex(lijst) {
  return lijst.map((w) => {
    const prefix = w.endsWith("*");
    const kern = (prefix ? w.slice(0, -1) : w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^a-zà-ÿ])" + kern + (prefix ? "[a-zà-ÿ]*" : "") + "($|[^a-zà-ÿ])", "i");
  });
}

const KLACHT = ["pijn*","last","zeer","blessure*","tintel*","irritat*","stijf*","overbelast*","klacht*","gevoelig*","niet lekker","vervelend*","trok","trekt","steek*","zeurt","zeurend","gescheurd","verrekt*"];
const DEEL = ["schouder","knie","rug","onderrug","elleboog","heup","nek","pols","hamstring","lies","bicep*","tricep*","enkel","kuit","borst"];

const WOORD = {
  materiaal: ["ander gewicht","andere stang","ander toestel","andere machine","machine bezet","bezet","in plaats van","ipv","vervangen","ander apparaat","andere bank","andere machine","andere dumbbells","niet vrij","was vrij","ander rek"],
  grip: ["andere grip","bredere grip","smallere grip","brede grip","smalle grip","neutrale grip","andere stand","andere voetstand","andere hoek","hoger gezet","lager gezet","andere hoogte"],
  rust: ["minder rust","weinig rust","korte rust","kortere rust","snel door","geen tijd","weinig tijd","haast","gehaast","doorgetraind"],
  rom: ["kortere rom","niet volledig","niet diep","minder diep","beperkte rom","halve reps","half doorgezakt","niet helemaal"],
  licht: ["makkelijk*","gemakkelijk*","licht","te licht","kon meer","had nog","ging vlot","soepel","vlot","reserve","over","fluitend"],
  zwaar: ["zwaar*","pittig","moeizaam","moeite","net gehaald","amper","nauwelijks","moeilijk*","gegrind","grinden","afgezien","stuk"],
};

const RE = {
  klacht: bouwRegex(KLACHT),
  deel: bouwRegex(DEEL),
  materiaal: bouwRegex(WOORD.materiaal),
  grip: bouwRegex(WOORD.grip),
  rust: bouwRegex(WOORD.rust),
  rom: bouwRegex(WOORD.rom),
  licht: bouwRegex(WOORD.licht),
  zwaar: bouwRegex(WOORD.zwaar),
};

const heeftKlacht = (t) => !!t && RE.klacht.some((r) => r.test(t));
function welkDeel(t) {
  if (!t) return null;
  for (let i = 0; i < DEEL.length; i++) if (RE.deel[i].test(t)) return DEEL[i].replace("*", "");
  return null;
}

/* Ontkenningen wegstrepen zodat "voelde niet zwaar" niet als zwaar telt. */
const zonderNegatie = (t, woorden) => String(t || "").toLowerCase().replace(new RegExp("(niet|geen|nauwelijks) (" + woorden.join("|") + ")", "g"), " ");

const TAGS = [
  { id: "materiaal", label: "Ander materiaal" },
  { id: "grip", label: "Andere grip of stand" },
  { id: "minderrust", label: "Minder rust" },
  { id: "kortrom", label: "Kortere ROM" },
  { id: "licht", label: "Voelde licht" },
  { id: "zwaar", label: "Voelde zwaar" },
  { id: "klacht", label: "Klacht of pijn" },
];

/* Alles wat we uit één sessie over één oefening kunnen afleiden. */
function signalen(sessie, id) {
  const tags = ((sessie && sessie.tags) || {})[id] || [];
  const tekst = ((sessie && sessie.notities) || {})[id] || "";
  const zwaarT = zonderNegatie(tekst, ["zwaar","pittig","moeilijk","moeite"]);
  const lichtT = zonderNegatie(tekst, ["licht","makkelijk","gemakkelijk","soepel"]);
  return {
    tekst: tekst,
    klacht: tags.includes("klacht") || heeftKlacht(tekst),
    deel: welkDeel(tekst),
    materiaal: tags.includes("materiaal") || RE.materiaal.some((r) => r.test(tekst)),
    grip: tags.includes("grip") || RE.grip.some((r) => r.test(tekst)),
    minderrust: tags.includes("minderrust") || RE.rust.some((r) => r.test(tekst)),
    kortrom: tags.includes("kortrom") || RE.rom.some((r) => r.test(tekst)),
    licht: tags.includes("licht") || RE.licht.some((r) => r.test(lichtT)),
    zwaar: tags.includes("zwaar") || RE.zwaar.some((r) => r.test(zwaarT)),
  };
}

/* Korte omschrijving van waarom de vorige sessie niet zuiver vergelijkbaar is. */
function contextLabels(sig) {
  const uit = [];
  if (sig.materiaal) uit.push("ander materiaal");
  if (sig.grip) uit.push("andere grip of stand");
  if (sig.kortrom) uit.push("kortere ROM");
  return uit;
}

function faseVoorWeek(w) {
  if (w <= 2) return { naam: "Herintroductie", sets: 2, rir: "4", deload: false };
  if (w <= 6) return { naam: "Blok 1", sets: 3, rir: "2-3", deload: false };
  if (w === 7) return { naam: "Deload", sets: 2, rir: "5", deload: true };
  if (w <= 11) return { naam: "Blok 2", sets: 3, rir: "1-2", deload: false };
  return { naam: "Testweek", sets: 3, rir: "0-1", deload: false };
}

const vandaagISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10); };
const datumKort = (i) => new Date(i + "T12:00:00").toLocaleDateString("nl-NL", { day: "numeric", month: "short" });
const datumLang = (i) => new Date(i + "T12:00:00").toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
function weekUitStart(startISO, refISO) {
  if (!startISO) return 1;
  const start = new Date(startISO + "T12:00:00");
  const nu = new Date((refISO || vandaagISO()) + "T12:00:00");
  return Math.min(12, Math.max(1, Math.floor(Math.floor((nu - start) / 86400000) / 7) + 1));
}
const e1rm = (kg, reps) => (kg > 0 && reps > 0 ? kg * (1 + reps / 30) : 0);
const nummer = (v) => { const n = parseFloat(String(v).replace(",", ".")); return isNaN(n) ? 0 : n; };
const slug = (s) => "eigen-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

/* ---------- opslag ---------- */

const leegData = () => ({ start: vandaagISO(), sessies: [], gewicht: [], eigen: [], concept: null });

function laad() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return Object.assign(leegData(), JSON.parse(raw));
  } catch (e) {}
  return leegData();
}
function bewaar() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(D)); zetSync("ok"); return true; }
  catch (e) { zetSync("fout"); return false; }
}

/* ---------- state ---------- */

let D = laad();
let UI = {
  tab: "training",
  letter: null,
  sessieDatum: vandaagISO(),
  conceptDatum: null,
  sets: {},        // id -> [{kg,reps,done}]
  keuze: {},       // slot -> variantId
  notities: {},    // id -> tekst
  tags: {},        // id -> [tagId]
  extraSets: {},   // id -> aantal extra sets bovenop het fase-aantal
  extraOef: [],    // [{id, naam}] losse oefeningen toegevoegd voor deze sessie
  openVar: null,
  openNote: null,
  openUitleg: null,
  zoek: {},        // context -> zoekterm in de bibliotheek
  grafiekSel: null,
  beheer: false,
  samenvoegBron: "",
  samenvoegDoel: "",
};
let restTimer = null;

function initUI() {
  const vorig = D.sessies.length ? D.sessies[D.sessies.length - 1].letter : null;
  const volgend = vorig ? VOLGORDE[(VOLGORDE.indexOf(vorig) + 1) % 3] : "A";
  const c = D.concept;
  const heeftInvoer = c && c.sets && Object.values(c.sets).flat().length > 0;
  if (heeftInvoer) {
    UI.letter = c.letter || volgend;
    UI.sets = c.sets || {};
    UI.keuze = c.keuze || {};
    UI.notities = c.notities || {};
    UI.tags = c.tags || {};
    UI.extraSets = c.extraSets || {};
    UI.extraOef = c.extraOef || [];
    UI.sessieDatum = c.datum || vandaagISO();
    if (c.datum && c.datum !== vandaagISO()) UI.conceptDatum = c.datum;
  } else UI.letter = volgend;
}

function schrijfConcept() {
  D.concept = { datum: UI.sessieDatum, letter: UI.letter, sets: UI.sets, keuze: UI.keuze, notities: UI.notities, tags: UI.tags, extraSets: UI.extraSets, extraOef: UI.extraOef };
  bewaar();
}

/* ---------- helpers ---------- */

function namenMap() {
  const m = Object.assign({}, BASISNAMEN);
  BIBLIOTHEEK.forEach((e) => { m[e.id] = e.naam; });
  D.eigen.forEach((v) => { m[v.id] = v.naam; });
  return m;
}
function variantenVoor(slot) { return slot.varianten.concat(D.eigen.filter((e) => e.slot === slot.slot)); }
function actief(slot) { return variantenVoor(slot).find((v) => v.id === UI.keuze[slot.slot]) || slot.varianten[0]; }

/* Volledige metadata van een oefening, waar die ook vandaan komt. */
function oefInfo(id) {
  if (BIB_MAP[id]) return BIB_MAP[id];
  const eig = D.eigen.find((e) => e.id === id);
  if (eig) return eig;
  return { id: id, naam: namenMap()[id] || id, groep: null, min: 8, max: 12, inc: 2.5 };
}

/* Namen vergelijken los van hoofdletters, leestekens en dubbele spaties. */
const normNaam = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/* Bestaat deze naam al ergens? Dan hergebruiken we dat id in plaats van een duplicaat te maken. */
function vindOpNaam(naam) {
  const n = normNaam(naam);
  if (!n) return null;
  return BIBLIOTHEEK.find((e) => normNaam(e.naam) === n)
    || D.eigen.find((e) => normNaam(e.naam) === n)
    || null;
}

/* Zoeken in bibliotheek plus je eigen toegevoegde oefeningen. */
function zoekOefeningen(term) {
  const eigen = D.eigen.filter((e) => !BIB_MAP[e.id]).map((e) => ({ id: e.id, naam: e.naam, groep: SPIERGROEP[e.id] || null, min: e.min, max: e.max, inc: e.inc, eigen: true }));
  const alles = BIBLIOTHEEK.concat(eigen);
  const n = normNaam(term);
  if (!n) return alles;
  const woorden = n.split(" ");
  return alles.filter((e) => {
    const hooi = normNaam(e.naam) + " " + (GROEP_INFO[e.groep] ? normNaam(GROEP_INFO[e.groep].naam) : "");
    return woorden.every((w) => hooi.includes(w));
  });
}

function laatsteVan(id) {
  for (let i = D.sessies.length - 1; i >= 0; i--) {
    const s = D.sessies[i];
    if (s.sets[id] && s.sets[id].length)
      return { sessie: s, sets: s.sets[id], notitie: (s.notities || {})[id] || "" };
  }
  return null;
}

/* Adviesregels, op volgorde van belang. Notities en tags van de vorige sessie
   wegen mee: ze bepalen of de vorige prestatie überhaupt een eerlijke maatstaf is. */
function advies(oef, fase) {
  const vorig = laatsteVan(oef.id);
  if (!vorig) return { tekst: "Eerste keer. Kies een gewicht waarbij de laatste herhaling zwaar is.", type: "hold", kg: "" };
  const geldig = vorig.sets.filter((s) => nummer(s.kg) > 0 && nummer(s.reps) > 0);
  if (!geldig.length) return { tekst: "Geen data vorige keer.", type: "hold", kg: "" };

  const kg = Math.max.apply(null, geldig.map((s) => nummer(s.kg)));
  const sig = signalen(vorig.sessie, oef.id);
  const rond = (x) => Math.max(oef.inc, Math.round(x / oef.inc) * oef.inc);

  // 1. Klacht gaat altijd voor.
  if (sig.klacht) {
    return { tekst: "Vorige keer klachten" + (sig.deel ? " (" + sig.deel + ")" : "") + ". Blijf op " + kg + " kg of pak een alternatief, en stop bij de eerste twijfel.", type: "warn", kg: String(kg) };
  }

  // 2. Deload staat los van je laatste prestatie.
  if (fase.deload) {
    const dk = rond(kg * 0.6);
    return { tekst: "Deloadweek: " + dk + " kg, rustig blijven", type: "hold", kg: String(dk) };
  }

  const minReps = Math.min.apply(null, geldig.map((s) => nummer(s.reps)));
  const gefaald = minReps < oef.min - 1;
  const allesOpMax = geldig.every((s) => nummer(s.reps) >= oef.max);

  const geschiedenis = D.sessies.filter((s) => s.sets[oef.id] && s.sets[oef.id].some((x) => nummer(x.kg) > 0 && nummer(x.reps) > 0));
  const e1rmVan = (s) => Math.max.apply(null, s.sets[oef.id].filter((x) => nummer(x.kg) > 0 && nummer(x.reps) > 0).map((x) => e1rm(nummer(x.kg), nummer(x.reps))));
  const laatste2 = geschiedenis.slice(-2).map(e1rmVan);
  const terugval = laatste2.length === 2 && laatste2[1] < laatste2[0] * 0.95;
  const laatste3 = geschiedenis.slice(-3).map(e1rmVan);
  const vlak = laatste3.length === 3 && laatste3[2] <= laatste3[0];

  // 3. Uitvoering was anders, dus de cijfers zijn geen zuivere vergelijking.
  const labels = contextLabels(sig);
  if (labels.length) {
    const staat = allesOpMax ? "Ging alles op de bovengrens, dus verhogen mag" : "Neem " + kg + " kg als richtlijn";
    return { tekst: "Vorige keer " + labels.join(" en ") + " genoteerd, dus niet één-op-één te vergelijken. " + staat + " — voel in de eerste set of het klopt.", type: "hold", kg: String(allesOpMax ? kg + oef.inc : kg) };
  }

  // 4. Minder rust drukt de reps zonder dat je zwakker bent geworden.
  if (sig.minderrust && !allesOpMax) {
    return { tekst: "Vorige keer met minder rust, dus die reps zeggen weinig. Pak " + kg + " kg met volle rust en verwacht meer.", type: "hold", kg: String(kg) };
  }

  // 5. Echt onder de repgrens gezakt.
  if (gefaald) {
    const dk = rond(kg * 0.9);
    return { tekst: "Vorige keer onder de " + oef.min + " reps gebleven. Ga naar " + dk + " kg en bouw de reps weer op.", type: "warn", kg: String(dk) };
  }

  // 6. Meetbaar minder dan de sessie ervoor.
  if (terugval) {
    const staart = sig.zwaar ? " Je noteerde dat het zwaar voelde, dus geef het een sessie." : " Focus op nette herhalingen.";
    return { tekst: "Iets minder dan de sessie ervoor. Blijf op " + kg + " kg." + staart, type: "hold", kg: String(kg) };
  }

  // 7. Alles op de bovengrens: verhogen, en bij "voelde licht" een dubbele stap.
  if (allesOpMax) {
    if (sig.licht) {
      const dk = kg + oef.inc * 2;
      return { tekst: "Alle sets op " + oef.max + " reps én het voelde licht. Pak meteen " + dk + " kg.", type: "up", kg: String(dk) };
    }
    return { tekst: "Verhogen naar " + (kg + oef.inc) + " kg, terug naar " + oef.min + " reps", type: "up", kg: String(kg + oef.inc) };
  }

  // 8. Voelde licht maar de reps bleven achter: eerst de reps volmaken.
  if (sig.licht) {
    return { tekst: "Je noteerde dat het licht voelde. Blijf op " + kg + " kg en ga deze keer voor " + oef.max + " reps.", type: "up", kg: String(kg) };
  }

  // 9. Voelde zwaar zonder klacht: consolideren.
  if (sig.zwaar) {
    return { tekst: "Vorige keer zwaar genoteerd. Blijf op " + kg + " kg tot het weer soepel loopt, dan pas verhogen.", type: "hold", kg: String(kg) };
  }

  // 10. Normale progressie.
  const doelReps = Math.min(oef.max, minReps + 1);
  let tekst = "Blijf op " + kg + " kg, mik op " + doelReps + " reps op de eerste set";
  if (vlak) tekst += ". Drie sessies geen vooruitgang, overweeg een extra set of een andere variant";
  return { tekst: tekst, type: "hold", kg: String(kg) };
}

function aantalSets(idx, week, fase) { return (week >= 8 && week <= 11 && idx < 2) ? fase.sets + 1 : fase.sets; }

function setsHtml(id, n, tipKg, repPlaceholder, rust) {
  const rij = UI.sets[id] || [];
  let h = '<div class="sets">';
  for (let i = 0; i < n; i++) {
    const s = rij[i] || { kg: "", reps: "", done: false };
    h += '<div class="set ' + (s.done ? "done" : "") + '">';
    h += '<div class="set-n">' + (i + 1) + '</div>';
    h += '<div class="fld"><input inputmode="decimal" data-fld="' + id + '|' + i + '|kg" placeholder="' + (tipKg || "0") + '" value="' + esc(s.kg) + '"><span>kg</span></div>';
    h += '<div class="fld"><input inputmode="numeric" data-fld="' + id + '|' + i + '|reps" placeholder="' + repPlaceholder + '" value="' + esc(s.reps) + '"><span>rep</span></div>';
    h += '<button class="chk" data-chk="' + id + '|' + id + '|' + i + '|' + rust + '">' + (s.done ? "&check;" : "") + '</button>';
    h += '</div>';
  }
  h += '</div>';
  return h;
}

function addSetKnoppen(id) {
  let h = '<div class="mini" style="margin-top:6px">';
  h += '<button data-addset="' + id + '">+ Set</button>';
  if ((UI.extraSets[id] || 0) > 0) h += '<button data-remset="' + id + '" class="weg">&minus; Set</button>';
  h += '</div>';
  return h;
}

/* ---------- bibliotheek kiezen ---------- */

function zoekResultatenHtml(ctx, huidigId) {
  const term = UI.zoek[ctx] || "";
  const res = zoekOefeningen(term);
  if (!res.length) {
    return '<div class="zoekleeg">Niets gevonden. Voeg hem hieronder toe onder je eigen naam.</div>';
  }
  const perGroep = {};
  res.forEach((e) => { const g = e.groep || "overig"; (perGroep[g] = perGroep[g] || []).push(e); });
  const groepen = GROEP_VOLGORDE.concat(["overig"]).filter((g) => perGroep[g]);
  let h = "";
  groepen.forEach((g) => {
    const label = GROEP_INFO[g] ? GROEP_INFO[g].naam : "Eigen oefeningen";
    h += '<div class="zoekgroep">' + esc(label) + '</div>';
    perGroep[g].slice(0, 40).forEach((e) => {
      h += '<button data-kies="' + ctx + '|' + e.id + '" class="' + (e.id === huidigId ? "on" : "") + '">' + esc(e.naam) + '<em>' + e.min + "-" + e.max + '</em></button>';
    });
  });
  return h;
}

function zoekBlokHtml(ctx, huidigId) {
  let h = '<div class="zoek">';
  h += '<input class="zoekveld" data-zoek="' + ctx + '" value="' + esc(UI.zoek[ctx] || "") + '" placeholder="Zoek in de oefeningenlijst">';
  h += '<div class="zoekres" id="zoekres-' + ctx + '">' + zoekResultatenHtml(ctx, huidigId) + '</div>';
  h += '<div class="eigenrij"><input id="eigen-' + ctx + '" placeholder="Staat er niet bij? Typ je eigen naam"><button data-eigen="' + ctx + '">Toevoegen</button></div>';
  h += '</div>';
  return h;
}

/* ---------- notitie-tags ---------- */

function tagsHtml(id) {
  const actiefLijst = UI.tags[id] || [];
  let h = '<div class="tagrij">';
  TAGS.forEach((t) => {
    h += '<button data-tag="' + id + '|' + t.id + '" class="' + (actiefLijst.includes(t.id) ? "on" : "") + '">' + esc(t.label) + '</button>';
  });
  h += '</div>';
  return h;
}

function vorigeTagsHtml(sessie, id) {
  const lijst = ((sessie && sessie.tags) || {})[id] || [];
  if (!lijst.length) return "";
  const chips = lijst.map((x) => { const t = TAGS.find((y) => y.id === x); return t ? '<span>' + esc(t.label) + '</span>' : ""; }).join("");
  return '<div class="tagvorig">' + chips + '</div>';
}

function notitieBlokHtml(id, placeholder) {
  let h = '<div class="noteblok">';
  h += '<p class="eyebrow">Wat week er af?</p>';
  h += tagsHtml(id);
  h += '<textarea class="note" data-notefld="' + id + '" placeholder="' + esc(placeholder) + '">' + esc(UI.notities[id] || "") + '</textarea>';
  h += '</div>';
  return h;
}

/* ---------- sync-indicator ---------- */
function zetSync(staat) {
  const el = document.getElementById("sync");
  if (!el) return;
  el.className = "sync " + staat;
  el.innerHTML = '<b></b>' + (staat === "fout"
    ? "Niet opgeslagen. Er is mogelijk geen ruimte op je toestel. Gebruik Exporteren onder Historie."
    : "Opgeslagen op dit toestel");
}

/* ============================================================
   RENDER
   ============================================================ */

function render() {
  const week = weekUitStart(D.start);
  const fase = faseVoorWeek(week);
  const root = document.getElementById("app");

  let html = "";
  // header
  html += '<header class="hdr"><div class="hdr-top">';
  html += '<div class="wk"><div class="wk-n">' + String(week).padStart(2, "0") + '</div><div class="wk-l">week<br>van 12</div></div>';
  html += '<div class="fase"><div class="fase-n">' + fase.naam + '</div><div class="fase-m">' + fase.sets + ' sets &middot; RIR ' + fase.rir + '</div></div>';
  html += '</div><div class="wkbar">';
  for (let i = 1; i <= 12; i++) html += '<i class="' + (i === week ? "now" : i < week ? "on" : "") + '"></i>';
  html += '</div></header>';

  // tabs
  const tabs = [["training","Training"],["historie","Historie"],["advies","Advies"],["grafiek","Grafiek"],["gewicht","Gewicht"]];
  html += '<nav class="tabs">' + tabs.map((t) => '<button class="tab ' + (UI.tab === t[0] ? "on" : "") + '" data-tab="' + t[0] + '">' + t[1] + '</button>').join("") + '</nav>';

  html += '<div id="sync" class="sync ok"><b></b>Opgeslagen op dit toestel</div>';

  html += '<div class="body">';
  if (UI.tab === "training") html += viewTraining(week, fase);
  else if (UI.tab === "historie") html += viewHistorie(week);
  else if (UI.tab === "advies") html += viewAdvies(week, fase);
  else if (UI.tab === "grafiek") html += viewGrafiek();
  else if (UI.tab === "gewicht") html += viewGewicht();
  html += '</div>';

  html += '<div id="rest"></div>';

  root.innerHTML = html;
  bindGlobal();
  if (UI.tab === "training") bindTraining(week, fase);
  else if (UI.tab === "historie") bindHistorie();
  else if (UI.tab === "grafiek") bindGrafiek();
  else if (UI.tab === "gewicht") bindGewicht();
  if (restTimer) tekenRest();
}

/* ---------- training ---------- */

function viewTraining(week, fase) {
  const w = PROGRAM[UI.letter];
  let h = '<div class="pad">';
  h += '<div class="picker">' + VOLGORDE.map((l) =>
    '<button class="pick ' + (UI.letter === l ? "on" : "") + '" data-letter="' + l + '"><span class="pick-l">' + l + '</span><span class="pick-s">' + PROGRAM[l].ondertitel + '</span></button>').join("") + '</div>';

  if (UI.conceptDatum) {
    h += '<div class="herstel"><b>Onafgemaakte sessie teruggevonden</b><div class="grijs">Je had op ' + datumLang(UI.conceptDatum) + ' sets ingevuld zonder af te ronden. Ze staan hieronder klaar. Rond onderaan af.</div></div>';
  }

  h += '<div class="datumrij"><span class="eyebrow">Datum sessie</span><input type="date" id="sessieDatum" value="' + UI.sessieDatum + '" max="' + vandaagISO() + '"></div>';
  h += '<p class="eyebrow" style="margin-bottom:4px">' + datumLang(UI.sessieDatum) + '</p>';

  w.slots.forEach((slot, idx) => {
    const oef = actief(slot);
    const isAlt = oef.id !== slot.varianten[0].id;
    const nBasis = aantalSets(idx, week, fase);
    const n = nBasis + (UI.extraSets[oef.id] || 0);
    const tip = advies(oef, fase);
    const vorig = laatsteVan(oef.id);
    const notitie = UI.notities[oef.id] || "";
    const gevuld = !!notitie || (UI.tags[oef.id] || []).length > 0;
    const vorigSig = vorig ? signalen(vorig.sessie, oef.id) : null;
    const oudKlacht = vorigSig && vorigSig.klacht;
    const heeftUitleg = !!UITLEG[oef.id];

    h += '<div class="oef ' + (oudKlacht ? "alarm" : "") + '">';
    h += '<div class="oef-hd"><div class="oef-n">' + (slot.groep ? '<span class="ss">' + slot.groep + '</span>' : "") + esc(oef.naam) + '</div><div class="oef-r">' + oef.min + '-' + oef.max + '</div></div>';
    h += spierBadge(oef.id);

    h += '<div class="mini">';
    h += '<button data-var="' + slot.slot + '" class="' + (UI.openVar === slot.slot ? "aan" : "") + '">' + (isAlt ? "Gewisseld" : "Wissel oefening") + '</button>';
    if (heeftUitleg) h += '<button data-uitleg="' + slot.slot + '" class="' + (UI.openUitleg === slot.slot ? "aan" : "") + '">Uitleg</button>';
    h += '<button data-note="' + slot.slot + '" class="' + (UI.openNote === slot.slot ? "aan" : gevuld ? "vol" : "") + '">' + (gevuld ? "Notitie &check;" : "Notitie") + '</button>';
    h += '</div>';

    if (UI.openUitleg === slot.slot && heeftUitleg) h += '<div class="uitleg">' + esc(UITLEG[oef.id]) + '</div>';

    if (UI.openVar === slot.slot) {
      h += '<p class="eyebrow" style="margin:10px 0 4px">Voor dit slot</p>';
      h += '<div class="varlijst">';
      variantenVoor(slot).forEach((v, i) => {
        h += '<button data-pick="' + slot.slot + '|' + v.id + '" class="' + (v.id === oef.id ? "on" : "") + '">' + esc(v.naam) + '<em>' + (i === 0 ? "standaard" : v.min + "-" + v.max) + '</em></button>';
      });
      h += '</div>';
      h += '<p class="eyebrow" style="margin:12px 0 4px">Of kies uit de hele lijst</p>';
      h += zoekBlokHtml(slot.slot, oef.id);
    }

    if (vorig) {
      h += '<div class="vorige">Vorige (' + datumKort(vorig.sessie.datum) + '): ' + vorig.sets.map((s) => s.kg + "&times;" + s.reps).join("  ") + '</div>';
      h += vorigeTagsHtml(vorig.sessie, oef.id);
      if (vorig.notitie) h += '<div class="notevorig ' + (oudKlacht ? "rood" : "") + '">' + esc(vorig.notitie) + '</div>';
    }

    h += '<div class="tip ' + (tip.type === "up" ? "" : tip.type === "warn" ? "warn" : "hold") + '">' + tip.tekst + '</div>';

    if (UI.openNote === slot.slot) h += notitieBlokHtml(oef.id, "Bijvoorbeeld: laatste set met een smallere grip. Of: machine bezet, dumbbells gedaan.");

    h += setsHtml(oef.id, n, tip.kg, oef.min, slot.rust);
    h += addSetKnoppen(oef.id);
    h += '</div>';
  });

  h += '<div class="extra-sectie">';
  h += '<p class="eyebrow">Extra oefening voor vandaag</p>';
  UI.extraOef.forEach((ex) => {
    const info = oefInfo(ex.id);
    const tip = advies(info, fase);
    const vorig = laatsteVan(ex.id);
    const gevuld = !!(UI.notities[ex.id] || "") || (UI.tags[ex.id] || []).length > 0;
    const vorigSig = vorig ? signalen(vorig.sessie, ex.id) : null;
    const n = fase.sets + (UI.extraSets[ex.id] || 0);
    const heeftUitleg = !!UITLEG[ex.id];

    h += '<div class="oef ' + (vorigSig && vorigSig.klacht ? "alarm" : "") + '">';
    h += '<div class="oef-hd"><div class="oef-n">' + esc(info.naam) + '</div><div class="oef-r">' + info.min + '-' + info.max + '</div></div>';
    h += spierBadge(ex.id);
    h += '<div class="mini">';
    if (heeftUitleg) h += '<button data-uitleg="x-' + ex.id + '" class="' + (UI.openUitleg === "x-" + ex.id ? "aan" : "") + '">Uitleg</button>';
    h += '<button data-note="' + ex.id + '" class="' + (UI.openNote === ex.id ? "aan" : gevuld ? "vol" : "") + '">' + (gevuld ? "Notitie &check;" : "Notitie") + '</button>';
    h += '<button data-verwex="' + ex.id + '" class="weg">Verwijderen</button>';
    h += '</div>';
    if (UI.openUitleg === "x-" + ex.id && heeftUitleg) h += '<div class="uitleg">' + esc(UITLEG[ex.id]) + '</div>';
    if (vorig) {
      h += '<div class="vorige">Vorige (' + datumKort(vorig.sessie.datum) + '): ' + vorig.sets.map((s) => s.kg + "&times;" + s.reps).join("  ") + '</div>';
      h += vorigeTagsHtml(vorig.sessie, ex.id);
      if (vorig.notitie) h += '<div class="notevorig ' + (vorigSig.klacht ? "rood" : "") + '">' + esc(vorig.notitie) + '</div>';
    }
    h += '<div class="tip ' + (tip.type === "up" ? "" : tip.type === "warn" ? "warn" : "hold") + '">' + tip.tekst + '</div>';
    if (UI.openNote === ex.id) h += notitieBlokHtml(ex.id, "Notitie bij deze oefening");
    h += setsHtml(ex.id, n, tip.kg, info.min, 90);
    h += addSetKnoppen(ex.id);
    h += '</div>';
  });
  h += zoekBlokHtml("extra", null);
  h += '</div>';

  const gelogd = Object.values(UI.sets).flat().filter((s) => s.done && nummer(s.kg) > 0).length;
  h += '<button class="btn" id="afronden" ' + (gelogd === 0 ? "disabled" : "") + '>' + (gelogd === 0 ? "Nog geen sets afgevinkt" : "Sessie afronden &middot; " + gelogd + " sets") + '</button>';
  h += '<p class="eyebrow" style="margin-top:10px;line-height:1.7">Alles wordt automatisch op dit toestel bewaard. Terugkerende of scherpe klachten horen bij een fysio, niet in een app.</p>';
  h += '</div>';
  return h;
}

/* Een oefening uit de bibliotheek (of een eigen naam) in een slot of als extra zetten.
   Het id komt altijd uit de bibliotheek als die de oefening kent, zodat de logging klopt. */
function kiesOefening(ctx, entry) {
  const bekend = BIB_MAP[entry.id];
  const vast = bekend || entry;
  if (ctx === "extra") {
    if (!UI.extraOef.some((e) => e.id === vast.id)) UI.extraOef.push({ id: vast.id, naam: vast.naam });
    if (!bekend && !D.eigen.some((e) => e.id === vast.id && e.slot === "extra")) {
      D.eigen.push({ slot: "extra", id: vast.id, naam: vast.naam, min: vast.min, max: vast.max, inc: vast.inc });
    }
  } else {
    const slot = PROGRAM[UI.letter].slots.find((x) => x.slot === ctx);
    const staatAlInSlot = slot && slot.varianten.some((v) => v.id === vast.id);
    if (!staatAlInSlot && !D.eigen.some((e) => e.id === vast.id && e.slot === ctx)) {
      D.eigen.push({ slot: ctx, id: vast.id, naam: vast.naam, min: vast.min, max: vast.max, inc: vast.inc });
    }
    UI.keuze[ctx] = vast.id;
    UI.openVar = null;
  }
  UI.zoek[ctx] = "";
  schrijfConcept();
  render();
}

function bindKies() {
  document.querySelectorAll("[data-kies]").forEach((b) => b.addEventListener("click", () => {
    const p = b.getAttribute("data-kies").split("|"); const ctx = p[0], id = p[1];
    const entry = BIB_MAP[id] || D.eigen.find((e) => e.id === id);
    if (entry) kiesOefening(ctx, entry);
  }));
}

function bindTraining(week, fase) {
  const dEl = document.getElementById("sessieDatum");
  if (dEl) dEl.addEventListener("change", (e) => { UI.sessieDatum = e.target.value || vandaagISO(); schrijfConcept(); render(); });

  document.querySelectorAll("[data-letter]").forEach((b) => b.addEventListener("click", () => {
    UI.letter = b.getAttribute("data-letter"); UI.sets = {}; UI.keuze = {}; UI.notities = {}; UI.tags = {};
    UI.extraSets = {}; UI.extraOef = [];
    UI.openVar = null; UI.openNote = null; UI.openUitleg = null; UI.zoek = {}; schrijfConcept(); render();
  }));
  document.querySelectorAll("[data-var]").forEach((b) => b.addEventListener("click", () => {
    const s = b.getAttribute("data-var"); UI.openVar = UI.openVar === s ? null : s; render();
  }));
  document.querySelectorAll("[data-uitleg]").forEach((b) => b.addEventListener("click", () => {
    const s = b.getAttribute("data-uitleg"); UI.openUitleg = UI.openUitleg === s ? null : s; render();
  }));
  document.querySelectorAll("[data-note]").forEach((b) => b.addEventListener("click", () => {
    const s = b.getAttribute("data-note"); UI.openNote = UI.openNote === s ? null : s; render();
  }));
  document.querySelectorAll("[data-addset]").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-addset");
    if ((UI.extraSets[id] || 0) >= 5) return;
    UI.extraSets[id] = (UI.extraSets[id] || 0) + 1; schrijfConcept(); render();
  }));
  document.querySelectorAll("[data-remset]").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-remset");
    if ((UI.extraSets[id] || 0) <= 0) return;
    UI.extraSets[id]--;
    if (UI.sets[id]) UI.sets[id].pop();
    schrijfConcept(); render();
  }));
  document.querySelectorAll("[data-verwex]").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-verwex");
    UI.extraOef = UI.extraOef.filter((e) => e.id !== id);
    delete UI.sets[id]; delete UI.notities[id]; delete UI.tags[id]; delete UI.extraSets[id];
    schrijfConcept(); render();
  }));
  document.querySelectorAll("[data-tag]").forEach((b) => b.addEventListener("click", () => {
    const p = b.getAttribute("data-tag").split("|"); const id = p[0], tag = p[1];
    const lijst = UI.tags[id] || [];
    UI.tags[id] = lijst.includes(tag) ? lijst.filter((x) => x !== tag) : lijst.concat([tag]);
    if (!UI.tags[id].length) delete UI.tags[id];
    schrijfConcept(); render();
  }));
  // zoeken filtert alleen de resultatenlijst, zodat het invoerveld focus houdt
  document.querySelectorAll("[data-zoek]").forEach((inp) => inp.addEventListener("input", () => {
    const ctx = inp.getAttribute("data-zoek");
    UI.zoek[ctx] = inp.value;
    const box = document.getElementById("zoekres-" + ctx);
    if (!box) return;
    box.innerHTML = zoekResultatenHtml(ctx, ctx === "extra" ? null : UI.keuze[ctx]);
    bindKies();
  }));
  bindKies();
  document.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => {
    const p = b.getAttribute("data-pick").split("|"); UI.keuze[p[0]] = p[1]; UI.openVar = null; schrijfConcept(); render();
  }));
  document.querySelectorAll("[data-eigen]").forEach((b) => b.addEventListener("click", () => {
    const ctx = b.getAttribute("data-eigen");
    const inp = document.getElementById("eigen-" + ctx);
    const naam = (inp.value || "").trim(); if (!naam) return;
    // bestaat de naam al (in de bibliotheek of bij je eigen oefeningen)? dan dat id hergebruiken
    const bestaand = vindOpNaam(naam);
    if (bestaand) { kiesOefening(ctx, bestaand); return; }
    const slot = ctx === "extra" ? null : PROGRAM[UI.letter].slots.find((x) => x.slot === ctx);
    const basis = slot ? slot.varianten[0] : { min: 8, max: 12, inc: 2.5 };
    kiesOefening(ctx, { id: slug(naam), naam: naam, min: basis.min, max: basis.max, inc: basis.inc });
  }));

  // tekstvelden: schrijven zonder re-render (focus behouden)
  document.querySelectorAll("[data-fld]").forEach((inp) => inp.addEventListener("input", () => {
    const p = inp.getAttribute("data-fld").split("|"); const id = p[0], i = +p[1], veld = p[2];
    if (!UI.sets[id]) UI.sets[id] = [];
    while (UI.sets[id].length <= i) UI.sets[id].push({ kg: "", reps: "", done: false });
    UI.sets[id][i][veld] = inp.value; schrijfConcept();
  }));
  document.querySelectorAll("[data-notefld]").forEach((ta) => ta.addEventListener("input", () => {
    UI.notities[ta.getAttribute("data-notefld")] = ta.value; schrijfConcept();
  }));

  document.querySelectorAll("[data-chk]").forEach((b) => b.addEventListener("click", () => {
    const p = b.getAttribute("data-chk").split("|"); const id = p[1], i = +p[2], rust = +p[3];
    if (!UI.sets[id]) UI.sets[id] = [];
    while (UI.sets[id].length <= i) UI.sets[id].push({ kg: "", reps: "", done: false });
    const wordt = !UI.sets[id][i].done; UI.sets[id][i].done = wordt; schrijfConcept();
    if (wordt && rust > 0) startRest(rust, BASISNAMEN[id] || (namenMap()[id]) || "");
    render();
  }));

  const af = document.getElementById("afronden");
  if (af) af.addEventListener("click", () => rondAf(week));
}

function rondAf(week) {
  const schoon = {};
  Object.keys(UI.sets).forEach((k) => {
    const f = UI.sets[k].filter((s) => s.done && nummer(s.kg) > 0 && nummer(s.reps) > 0).map((s) => ({ kg: nummer(s.kg), reps: nummer(s.reps) }));
    if (f.length) schoon[k] = f;
  });
  if (!Object.keys(schoon).length) return;
  const bewaarNot = {};
  Object.keys(UI.notities).forEach((k) => { if (UI.notities[k] && UI.notities[k].trim()) bewaarNot[k] = UI.notities[k].trim(); });
  const bewaarTags = {};
  Object.keys(UI.tags).forEach((k) => { if ((UI.tags[k] || []).length) bewaarTags[k] = UI.tags[k].slice(); });
  D.sessies.push({ id: Date.now(), datum: UI.sessieDatum, week: weekUitStart(D.start, UI.sessieDatum), letter: UI.letter, sets: schoon, notities: bewaarNot, tags: bewaarTags });
  D.concept = null;
  UI.sets = {}; UI.keuze = {}; UI.notities = {}; UI.tags = {}; UI.extraSets = {}; UI.extraOef = []; UI.conceptDatum = null; UI.sessieDatum = vandaagISO();
  UI.letter = VOLGORDE[(VOLGORDE.indexOf(UI.letter) + 1) % 3];
  UI.tab = "historie"; stopRest(); bewaar(); render();
}

/* ---------- rusttimer ---------- */
function startRest(sec, naam) { restTimer = { totaal: sec, over: sec, naam: naam }; tekenRest();
  clearInterval(startRest._iv);
  startRest._iv = setInterval(() => { if (!restTimer) return; restTimer.over--; if (restTimer.over <= 0) stopRest(); else tekenRest(); }, 1000);
}
function stopRest() { restTimer = null; clearInterval(startRest._iv); tekenRest(); }
function tekenRest() {
  const el = document.getElementById("rest"); if (!el) return;
  if (!restTimer) { el.innerHTML = ""; el.className = ""; return; }
  const m = Math.floor(restTimer.over / 60), s = String(restTimer.over % 60).padStart(2, "0");
  el.className = "rest";
  el.innerHTML = '<div class="rest-bar" style="width:' + (restTimer.over / restTimer.totaal * 100) + '%"></div>' +
    '<div><div class="eyebrow" style="color:rgba(232,228,218,.6)">Rust &middot; ' + esc(restTimer.naam) + '</div><div class="rest-n">' + m + ':' + s + '</div></div>' +
    '<button id="restskip">Overslaan</button>';
  const sk = document.getElementById("restskip"); if (sk) sk.addEventListener("click", stopRest);
}

/* ---------- historie ---------- */

function viewHistorie(week) {
  const s = D.sessies.slice().reverse();
  const namen = namenMap();
  let h = '<div class="pad">';
  if (!s.length) {
    h += '<div class="leeg"><p>Nog geen sessies afgerond.<br>Vink je sets af op het tabblad Training.</p></div>';
  } else {
    const dezeWeek = s.filter((x) => x.week === week).length;
    h += '<div class="stat"><div><div class="eyebrow">Sessies totaal</div><div class="big">' + s.length + '</div></div>';
    h += '<div><div class="eyebrow">Deze week</div><div class="big">' + dezeWeek + '<span class="sub"> / 3</span></div></div></div>';
    s.forEach((x) => {
      const tot = Object.values(x.sets).flat();
      const vol = tot.reduce((a, b) => a + b.kg * b.reps, 0);
      const n = x.notities || {};
      h += '<div class="hist"><div class="hist-hd" data-hist="' + x.id + '"><div><div class="hist-l">' + x.letter + '</div><div class="hist-d">' + datumKort(x.datum) + ' &middot; week ' + x.week + '</div></div>';
      h += '<div style="text-align:right"><div class="mono">' + Math.round(vol).toLocaleString("nl-NL") + ' kg</div><div class="hist-d">' + tot.length + ' sets' + (Object.keys(n).length ? ' &middot; notities' : '') + '</div></div></div>';
      h += '<div class="hist-b" id="hist-' + x.id + '" style="display:none">';
      Object.keys(x.sets).forEach((k) => {
        h += '<div><strong>' + esc(namen[k] || k) + '</strong> ' + x.sets[k].map((z) => z.kg + "&times;" + z.reps).join("  ") + (n[k] ? '<i>' + esc(n[k]) + '</i>' : '') + vorigeTagsHtml(x, k) + '</div>';
      });
      h += '</div></div>';
    });
  }
  h += viewBeheer();

  h += '<div class="backup"><p class="eyebrow">Back-up</p><p class="klein">Je data staat lokaal op dit toestel. Exporteer af en toe en bewaar de tekst in je notities-app, dan ben je nooit iets kwijt. Op een nieuw toestel plak je die tekst hier bij Importeren.</p>';
  h += '<div class="tweekol"><button class="btn rand" id="exp">Exporteren</button><button class="btn rand" id="impToggle">Importeren</button></div>';
  h += '<div id="impBlok" style="display:none"><textarea class="note mono" id="impTekst" style="min-height:110px;font-size:11px" placeholder="Plak hier een eerdere back-up"></textarea><button class="btn" id="impDoe" style="margin-top:6px;padding:13px;font-size:12px">Back-up samenvoegen</button></div>';
  h += '</div></div>';
  return h;
}

/* ---------- oefeningen opschonen ---------- */

function gelogdeOefeningen() {
  const telling = {};
  D.sessies.forEach((s) => Object.keys(s.sets).forEach((id) => { telling[id] = (telling[id] || 0) + 1; }));
  const namen = namenMap();
  return Object.keys(telling)
    .map((id) => ({ id: id, naam: namen[id] || id, sessies: telling[id], bekend: !!BIB_MAP[id] }))
    .sort((a, b) => a.naam.localeCompare(b.naam, "nl"));
}

/* Namen die op elkaar lijken zijn vaak dezelfde oefening onder twee ids. */
function mogelijkeDuplicaten() {
  const lijst = gelogdeOefeningen();
  const paren = [];
  for (let i = 0; i < lijst.length; i++) {
    for (let j = i + 1; j < lijst.length; j++) {
      const a = normNaam(lijst[i].naam), b = normNaam(lijst[j].naam);
      if (!a || !b) continue;
      const gelijk = a === b;
      const bevat = a.length >= 5 && b.length >= 5 && (a.includes(b) || b.includes(a));
      if (gelijk || bevat) paren.push([lijst[i], lijst[j], gelijk]);
    }
  }
  return paren.slice(0, 8);
}

function voegSamen(bronId, doelId) {
  if (!bronId || !doelId || bronId === doelId) return false;
  D.sessies.forEach((s) => {
    if (s.sets[bronId]) {
      s.sets[doelId] = (s.sets[doelId] || []).concat(s.sets[bronId]);
      delete s.sets[bronId];
    }
    if (s.notities && s.notities[bronId]) {
      s.notities[doelId] = s.notities[doelId] ? s.notities[doelId] + " / " + s.notities[bronId] : s.notities[bronId];
      delete s.notities[bronId];
    }
    if (s.tags && s.tags[bronId]) {
      const samen = (s.tags[doelId] || []).concat(s.tags[bronId]);
      s.tags[doelId] = samen.filter((x, i) => samen.indexOf(x) === i);
      delete s.tags[bronId];
    }
  });
  D.eigen = D.eigen.filter((e) => e.id !== bronId);
  Object.keys(UI.keuze).forEach((k) => { if (UI.keuze[k] === bronId) UI.keuze[k] = doelId; });
  UI.extraOef = UI.extraOef.filter((e) => e.id !== bronId);
  if (UI.grafiekSel === bronId) UI.grafiekSel = doelId;
  bewaar();
  return true;
}

function viewBeheer() {
  let h = '<div class="backup"><div class="beheer-hd"><p class="eyebrow" style="margin:0">Oefeningen opschonen</p>';
  h += '<button class="minibtn" id="beheerToggle">' + (UI.beheer ? "Sluiten" : "Openen") + '</button></div>';
  if (!UI.beheer) {
    h += '<p class="klein">Dezelfde oefening per ongeluk onder twee namen gelogd? Hier voeg je ze samen tot één lijn in je historie en grafiek.</p></div>';
    return h;
  }

  const lijst = gelogdeOefeningen();
  if (!lijst.length) { h += '<p class="klein">Nog niets gelogd.</p></div>'; return h; }

  const dups = mogelijkeDuplicaten();
  if (dups.length) {
    h += '<p class="klein" style="margin-top:10px">Deze lijken op elkaar. Klik om ze in te vullen, controleer daarna zelf of het klopt.</p>';
    dups.forEach((p, i) => {
      h += '<button class="dupknop" data-dup="' + esc(p[0].id) + '|' + esc(p[1].id) + '">' + esc(p[0].naam) + ' <span>&harr;</span> ' + esc(p[1].naam) + (p[2] ? ' <em>zelfde naam</em>' : '') + '</button>';
    });
  }

  const opties = (sel) => lijst.map((o) => '<option value="' + esc(o.id) + '"' + (o.id === sel ? " selected" : "") + '>' + esc(o.naam) + ' (' + o.sessies + 'x)</option>').join("");
  const doelOpties = () => {
    const gezien = {};
    let uit = "";
    lijst.forEach((o) => { gezien[o.id] = 1; uit += '<option value="' + esc(o.id) + '"' + (o.id === UI.samenvoegDoel ? " selected" : "") + '>' + esc(o.naam) + ' (' + o.sessies + 'x)</option>'; });
    BIBLIOTHEEK.forEach((e) => { if (!gezien[e.id]) uit += '<option value="' + esc(e.id) + '"' + (e.id === UI.samenvoegDoel ? " selected" : "") + '>' + esc(e.naam) + '</option>'; });
    return uit;
  };

  h += '<p class="eyebrow" style="margin-top:14px">Deze oefening &hellip;</p>';
  h += '<select class="sel" id="svBron"><option value="">Kies een oefening</option>' + opties(UI.samenvoegBron) + '</select>';
  h += '<p class="eyebrow" style="margin-top:10px">&hellip; samenvoegen met</p>';
  h += '<select class="sel" id="svDoel"><option value="">Kies de juiste oefening</option>' + doelOpties() + '</select>';

  const klaar = UI.samenvoegBron && UI.samenvoegDoel && UI.samenvoegBron !== UI.samenvoegDoel;
  h += '<button class="btn" id="svDoe" style="margin-top:12px;padding:13px;font-size:12px"' + (klaar ? "" : " disabled") + '>' + (klaar ? "Samenvoegen" : "Kies twee verschillende oefeningen") + '</button>';
  h += '<p class="klein">De sets van de eerste oefening verhuizen naar de tweede. Dit past je historie aan en kan niet ongedaan gemaakt worden, dus exporteer eerst een back-up.</p>';

  h += '<p class="eyebrow" style="margin-top:16px">Alles wat je gelogd hebt</p>';
  lijst.forEach((o) => {
    h += '<div class="row"><span>' + esc(o.naam) + (o.bekend ? '' : ' <em class="grijs">eigen</em>') + '</span><span class="mono grijs">' + o.sessies + ' sessies</span></div>';
  });
  h += '</div>';
  return h;
}

function bindHistorie() {
  const bt = document.getElementById("beheerToggle");
  if (bt) bt.addEventListener("click", () => { UI.beheer = !UI.beheer; render(); });
  const svB = document.getElementById("svBron");
  if (svB) svB.addEventListener("change", () => { UI.samenvoegBron = svB.value; render(); });
  const svD = document.getElementById("svDoel");
  if (svD) svD.addEventListener("change", () => { UI.samenvoegDoel = svD.value; render(); });
  document.querySelectorAll("[data-dup]").forEach((b) => b.addEventListener("click", () => {
    const p = b.getAttribute("data-dup").split("|");
    UI.samenvoegBron = p[0]; UI.samenvoegDoel = p[1]; render();
  }));
  const svDoe = document.getElementById("svDoe");
  if (svDoe) svDoe.addEventListener("click", () => {
    if (voegSamen(UI.samenvoegBron, UI.samenvoegDoel)) { UI.samenvoegBron = ""; UI.samenvoegDoel = ""; render(); }
  });

  document.querySelectorAll("[data-hist]").forEach((b) => b.addEventListener("click", () => {
    const el = document.getElementById("hist-" + b.getAttribute("data-hist"));
    if (el) el.style.display = el.style.display === "none" ? "block" : "none";
  }));
  const exp = document.getElementById("exp");
  if (exp) exp.addEventListener("click", async () => {
    const uit = JSON.stringify({ start: D.start, sessies: D.sessies, gewicht: D.gewicht, eigen: D.eigen, concept: D.concept });
    document.getElementById("impBlok").style.display = "block";
    document.getElementById("impTekst").value = uit;
    try { await navigator.clipboard.writeText(uit); exp.textContent = "Gekopieerd ✓"; setTimeout(() => { exp.textContent = "Exporteren"; }, 2500); } catch (e) {}
  });
  const it = document.getElementById("impToggle");
  if (it) it.addEventListener("click", () => { const b = document.getElementById("impBlok"); b.style.display = b.style.display === "none" ? "block" : "none"; });
  const id = document.getElementById("impDoe");
  if (id) id.addEventListener("click", () => {
    try {
      const d = JSON.parse(document.getElementById("impTekst").value);
      if (!Array.isArray(d.sessies)) throw new Error();
      const bestaand = new Set(D.sessies.map((x) => x.id));
      D.start = d.start || D.start;
      D.sessies = D.sessies.concat(d.sessies.filter((x) => !bestaand.has(x.id))).sort((a, b) => a.id - b.id);
      D.gewicht = D.gewicht.concat((d.gewicht || []).filter((g) => !D.gewicht.some((x) => x.datum === g.datum)));
      D.eigen = D.eigen.concat((d.eigen || []).filter((e) => !D.eigen.some((x) => x.id === e.id && x.slot === e.slot)));
      if (d.concept && !D.concept) D.concept = d.concept;
      bewaar(); initUI(); render();
    } catch (e) {
      document.getElementById("impTekst").value = "Dit is geen geldige back-up. Plak de volledige tekst die je bij Exporteren kreeg.";
    }
  });
}

/* ---------- advies (lokaal, geen internet nodig) ---------- */

function viewAdvies(week, fase) {
  const namen = namenMap();
  if (!D.sessies.length) return '<div class="pad"><div class="leeg"><p>Advies komt uit je logboek.<br>Rond eerst een sessie af.</p></div></div>';

  const laatste = D.sessies.slice(-6);
  const vlaggen = [], context = [];
  laatste.forEach((s) => {
    const ids = Object.keys(s.notities || {}).concat(Object.keys(s.tags || {}));
    ids.filter((id, i) => ids.indexOf(id) === i).forEach((id) => {
      const sig = signalen(s, id);
      if (sig.klacht) { vlaggen.push({ datum: s.datum, oef: namen[id] || id, deel: sig.deel, n: sig.tekst }); return; }
      const labels = contextLabels(sig);
      if (sig.minderrust) labels.push("minder rust");
      if (labels.length) context.push({ datum: s.datum, oef: namen[id] || id, wat: labels.join(", "), n: sig.tekst });
    });
  });

  const stagnatie = [], klaarVoorMeer = [], terugval = [];
  Object.keys(namen).forEach((id) => {
    const reeks = D.sessies.filter((s) => s.sets[id]);
    if (reeks.length >= 3) {
      const laat3 = reeks.slice(-3).map((s) => Math.max.apply(null, s.sets[id].map((x) => e1rm(x.kg, x.reps))));
      if (laat3[2] <= laat3[0]) stagnatie.push(namen[id]);
    }
    if (reeks.length >= 2) {
      const laat2 = reeks.slice(-2).map((s) => Math.max.apply(null, s.sets[id].map((x) => e1rm(x.kg, x.reps))));
      if (laat2[1] < laat2[0] * 0.95) terugval.push(namen[id]);
    }
    const oef = oefInfo(id);
    if (reeks.length) {
      const l = reeks[reeks.length - 1];
      const g = l.sets[id].filter((s) => nummer(s.kg) > 0 && nummer(s.reps) > 0);
      const sig = signalen(l, id);
      if (g.length && g.every((s) => nummer(s.reps) >= oef.max) && !sig.klacht) {
        const kg = Math.max.apply(null, g.map((s) => nummer(s.kg)));
        const stap = sig.licht ? oef.inc * 2 : oef.inc;
        klaarVoorMeer.push(namen[id] + " naar " + (kg + stap) + " kg" + (sig.licht ? " (voelde licht, dubbele stap)" : ""));
      }
    }
  });

  let h = '<div class="pad">';
  h += '<div class="advies">';
  h += '<h4>Wat je volgende sessie doet</h4>';
  if (klaarVoorMeer.length) klaarVoorMeer.slice(0, 8).forEach((t) => h += '<div class="bul"><span>■</span><span>' + esc(t) + '</span></div>');
  else h += '<div class="grijs">Nog geen oefening op de bovengrens van alle sets. Blijf op gewicht en pak meer herhalingen.</div>';

  if (stagnatie.length) { h += '<h4>Drie sessies geen vooruitgang</h4>'; h += '<div class="grijs">' + stagnatie.map(esc).join(", ") + '. Voeg een set toe of wissel naar een variant.</div>'; }

  if (terugval.length) { h += '<h4>Lichte terugval</h4>'; h += '<div class="grijs">' + terugval.map(esc).join(", ") + '. Check techniek, herstel en slaap voor je verder verzwaart.</div>'; }

  if (context.length) {
    h += '<h4>Niet zuiver te vergelijken</h4>';
    h += '<div class="grijs">Bij deze sessies week de uitvoering af, dus lees die cijfers met een korrel zout.</div>';
    context.slice(-4).reverse().forEach((c) => {
      h += '<div class="ctx"><b>' + esc(c.oef) + '</b> &middot; ' + datumKort(c.datum) + '<div class="grijs">' + esc(c.wat) + (c.n ? ' &mdash; ' + esc(c.n) : '') + '</div></div>';
    });
  }

  h += '<h4>Aandachtspunten uit je notities</h4>';
  if (vlaggen.length) vlaggen.slice(-5).reverse().forEach((v) => h += '<div class="vlag"><b>' + esc(v.oef) + '</b>' + (v.deel ? ", " + esc(v.deel) : "") + ' &middot; ' + datumKort(v.datum) + '<div class="grijs">' + esc(v.n) + '</div></div>');
  else h += '<div class="grijs">Geen klachten genoteerd in je laatste sessies. Mooi.</div>';

  h += '<h4>Let op</h4>';
  h += '<div class="grijs">Zit je in week ' + week + ' (' + fase.naam + '), houd dan ' + fase.sets + ' sets aan op RIR ' + fase.rir + '. Weeg je nuchter en stuur op het weekgemiddelde, niet op losse dagen. Scherpe of terugkerende pijn hoort bij een fysiotherapeut.</div>';
  h += '</div>';
  h += '<p class="klein" style="margin-top:14px">Dit advies rekent lokaal op je laatste zes sessies. Trainingsadvies, geen medisch advies.</p>';
  h += '</div>';
  return h;
}

/* ---------- grafiek ---------- */

function viewGrafiek() {
  const namen = namenMap();
  const gebruikt = Object.keys(namen).filter((id) => D.sessies.some((s) => s.sets[id]));
  if (!gebruikt.length) return '<div class="pad"><div class="leeg"><p>Nog geen data om te vergelijken.<br>Na twee sessies zie je hier je lijn.</p></div></div>';
  const id = gebruikt.indexOf(UI.grafiekSel) >= 0 ? UI.grafiekSel : gebruikt[0];
  UI.grafiekSel = id;

  const punten = D.sessies.filter((s) => s.sets[id]).map((s) => {
    const best = s.sets[id].reduce((a, b) => (e1rm(b.kg, b.reps) > e1rm(a.kg, a.reps) ? b : a));
    const sig = signalen(s, id);
    return { datum: s.datum, kg: best.kg, reps: best.reps, e: e1rm(best.kg, best.reps), notitie: sig.tekst, klacht: sig.klacht, sessie: s };
  });
  const max = Math.max.apply(null, punten.map((p) => p.e));
  const min = Math.min.apply(null, punten.map((p) => p.e));
  const spr = (max - min) || 1;
  const W = 320, H = 110;
  const xy = punten.map((p, i) => [punten.length === 1 ? W / 2 : (i / (punten.length - 1)) * (W - 12) + 6, H - 10 - ((p.e - min) / spr) * (H - 26)]);
  const laatste = punten[punten.length - 1];
  const groei = punten.length > 1 ? laatste.e - punten[0].e : 0;

  let h = '<div class="pad">';
  h += '<p class="eyebrow" style="margin-bottom:7px">Kies een oefening</p>';
  h += '<select class="sel" id="grafSel">' + gebruikt.map((x) => '<option value="' + x + '" ' + (x === id ? "selected" : "") + '>' + esc(namen[x]) + '</option>').join("") + '</select>';
  h += '<div class="kaart"><div style="padding:0 6px 12px"><div class="eyebrow">Geschatte 1RM</div><div class="oneline"><div class="big">' + Math.round(laatste.e) + '<span class="sub"> kg</span></div>';
  if (punten.length > 1) h += '<div class="mono ' + (groei >= 0 ? "blauw" : "oranje") + '">' + (groei >= 0 ? "+" : "") + Math.round(groei) + ' kg sinds start</div>';
  h += '</div></div>';
  h += '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="' + H + '"><line x1="0" y1="' + (H - 10) + '" x2="' + W + '" y2="' + (H - 10) + '" stroke="var(--rule)" stroke-width="1"/>';
  if (xy.length > 1) h += '<polyline points="' + xy.map((p) => p[0] + "," + p[1]).join(" ") + '" fill="none" stroke="var(--blue)" stroke-width="2.5"/>';
  xy.forEach((p, i) => { const kl = punten[i].klacht ? "var(--signal)" : i === xy.length - 1 ? "var(--blue)" : "var(--ink)"; h += '<rect x="' + (p[0] - 3.5) + '" y="' + (p[1] - 3.5) + '" width="7" height="7" fill="' + kl + '"/>'; });
  h += '</svg><p class="klein" style="padding:4px 6px 0">Oranje blokje betekent dat je bij die sessie een klacht noteerde.</p></div>';
  h += '<div style="margin-top:20px">';
  punten.slice().reverse().forEach((p) => {
    h += '<div class="row"><span class="mono grijs">' + datumKort(p.datum) + '</span><span class="mono">' + p.kg + ' kg &times; ' + p.reps + '</span></div>';
    h += vorigeTagsHtml(p.sessie, id);
    if (p.notitie) h += '<div class="notevorig ' + (p.klacht ? "rood" : "") + '" style="margin-top:7px;margin-bottom:4px">' + esc(p.notitie) + '</div>';
  });
  h += '</div></div>';
  return h;
}
function bindGrafiek() {
  const s = document.getElementById("grafSel");
  if (s) s.addEventListener("change", () => { UI.grafiekSel = s.value; render(); });
}

/* ---------- gewicht ---------- */

function viewGewicht() {
  const lijst = D.gewicht.slice().sort((a, b) => (a.datum < b.datum ? 1 : -1));
  const gem = (van, tot) => { const a = lijst.slice(van, tot).map((g) => g.kg); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null; };
  const deze = gem(0, 7), vorige = gem(7, 14);
  const delta = (deze != null && vorige != null) ? deze - vorige : null;
  const inDoel = delta != null && delta >= 0.25 && delta <= 0.4;

  let h = '<div class="pad">';
  h += '<p class="eyebrow" style="margin-bottom:7px">Nuchter gewogen, na het toilet</p>';
  h += '<div class="tweekol2"><div class="fld"><input inputmode="decimal" id="gewInvoer" placeholder="81.4"><span>kg</span></div><button class="btn" id="gewZet" style="margin:0;padding:0 20px">Zet vast</button></div>';
  if (deze != null) {
    h += '<div class="stat" style="margin-top:20px"><div><div class="eyebrow">Weekgemiddelde</div><div class="big">' + deze.toFixed(1) + '<span class="sub"> kg</span></div></div>';
    h += '<div><div class="eyebrow">Tegenover vorige week</div><div class="big ' + (delta == null ? "grijs" : inDoel ? "blauw" : "oranje") + '">' + (delta == null ? "—" : (delta >= 0 ? "+" : "") + delta.toFixed(2)) + (delta != null ? '<span class="sub"> kg</span>' : '') + '</div></div></div>';
  }
  if (delta != null) h += '<p class="klein" style="margin-top:14px">' + (inDoel ? "In het doeltempo van 250 tot 400 gram per week. Niets veranderen." : delta > 0.4 ? "Sneller dan het doeltempo. Blijft dit twee weken zo, haal er dan 200 kcal af." : "Trager dan het doeltempo. Blijft dit twee weken zo, doe er dan 200 kcal bij.") + '</p>';
  if (!lijst.length) h += '<div class="leeg" style="margin-top:20px"><p>Weeg jezelf elke ochtend.<br>Losse dagen zeggen niets, het weekgemiddelde stuurt.</p></div>';
  h += '<div style="margin-top:22px">' + lijst.slice(0, 21).map((g) => '<div class="row"><span class="mono grijs">' + datumKort(g.datum) + '</span><span class="mono">' + g.kg.toFixed(1) + ' kg</span></div>').join("") + '</div>';
  h += '</div>';
  return h;
}
function bindGewicht() {
  const b = document.getElementById("gewZet");
  if (b) b.addEventListener("click", () => {
    const kg = nummer(document.getElementById("gewInvoer").value); if (kg <= 0) return;
    D.gewicht = D.gewicht.filter((g) => g.datum !== vandaagISO()).concat([{ datum: vandaagISO(), kg: kg }]);
    bewaar(); render();
  });
}

/* ---------- global tabs ---------- */
function bindGlobal() {
  document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => { UI.tab = b.getAttribute("data-tab"); render(); }));
}

/* ---------- service worker (installeerbaar / offline) ---------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}

/* ---------- start ---------- */
initUI();
render();
