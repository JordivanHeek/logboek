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

/* ---------- spiergroepen ---------- */

const SPIERGROEP = {
  hacksquat: "benen", legpress: "benen", smithsquat: "benen", bulgarian: "benen", legext: "benen", lunge: "benen",
  rdl: "benen", legcurl: "benen", pullthrough: "benen", lyingcurl: "benen", hipthrust: "benen",
  bench: "borst", dbbench: "borst", chestpress: "borst", incdb: "borst", incbb: "borst",
  pulldown: "rug", pullup: "rug", highrow: "rug", cablerow: "rug", csrow: "rug", tbarrow: "rug", machinerow: "rug", trapbar: "rug",
  latraise: "schouders", machineraise: "schouders", cablelat: "schouders", ohp: "schouders", dbshoulder: "schouders",
  machinepress: "schouders", facepull: "schouders", reversepec: "schouders", reardeltfly: "schouders",
  pushdown: "armen", overheadext: "armen", skullcrusher: "armen", inccurl: "armen", cablecurl: "armen",
  ezcurl: "armen", hammercurl: "armen", preacher: "armen",
  calf: "kuiten", seatedcalf: "kuiten", legpresscalf: "kuiten",
};

const GROEP_INFO = {
  borst: { naam: "Borst", kleur: "var(--signal)" },
  rug: { naam: "Rug", kleur: "var(--blue)" },
  benen: { naam: "Benen", kleur: "var(--ink)" },
  schouders: { naam: "Schouders", kleur: "var(--blue)" },
  armen: { naam: "Armen", kleur: "var(--signal)" },
  kuiten: { naam: "Kuiten", kleur: "var(--ink)" },
};

const GROEP_DELEN = {
  borst: ["torso"],
  rug: ["torso"],
  benen: ["dijL", "dijR"],
  schouders: ["schouder", "armL", "armR"],
  armen: ["armL", "armR"],
  kuiten: ["kuitL", "kuitR"],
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
};

const KLACHT = ["pijn","last","zeer","blessure","tintel","irritat","stijf","overbelast","klacht","gevoelig","niet lekker","vervelend","trok","trekt","steek","zeurt","zeurend"];
const DEEL = ["schouder","knie","rug","onderrug","elleboog","heup","nek","pols","hamstring","lies","bicep","tricep","enkel","kuit","borst"];
const heeftKlacht = (t) => !!t && KLACHT.some((w) => t.toLowerCase().includes(w));
const welkDeel = (t) => (t ? DEEL.find((d) => t.toLowerCase().includes(d)) : null);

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
  extraSets: {},   // id -> aantal extra sets bovenop het fase-aantal
  extraOef: [],    // [{id, naam}] losse oefeningen toegevoegd voor deze sessie
  openVar: null,
  openNote: null,
  openUitleg: null,
  grafiekSel: null,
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
    UI.extraSets = c.extraSets || {};
    UI.extraOef = c.extraOef || [];
    UI.sessieDatum = c.datum || vandaagISO();
    if (c.datum && c.datum !== vandaagISO()) UI.conceptDatum = c.datum;
  } else UI.letter = volgend;
}

function schrijfConcept() {
  D.concept = { datum: UI.sessieDatum, letter: UI.letter, sets: UI.sets, keuze: UI.keuze, notities: UI.notities, extraSets: UI.extraSets, extraOef: UI.extraOef };
  bewaar();
}

/* ---------- helpers ---------- */

function namenMap() { const m = Object.assign({}, BASISNAMEN); D.eigen.forEach((v) => { m[v.id] = v.naam; }); return m; }
function variantenVoor(slot) { return slot.varianten.concat(D.eigen.filter((e) => e.slot === slot.slot)); }
function actief(slot) { return variantenVoor(slot).find((v) => v.id === UI.keuze[slot.slot]) || slot.varianten[0]; }

function laatsteVan(id) {
  for (let i = D.sessies.length - 1; i >= 0; i--) {
    const s = D.sessies[i];
    if (s.sets[id] && s.sets[id].length)
      return { sessie: s, sets: s.sets[id], notitie: (s.notities || {})[id] || "" };
  }
  return null;
}

function advies(oef, fase) {
  const vorig = laatsteVan(oef.id);
  if (!vorig) return { tekst: "Eerste keer. Kies een gewicht waarbij de laatste herhaling zwaar is.", type: "hold", kg: "" };
  const geldig = vorig.sets.filter((s) => nummer(s.kg) > 0 && nummer(s.reps) > 0);
  if (!geldig.length) return { tekst: "Geen data vorige keer.", type: "hold", kg: "" };
  const kg = Math.max.apply(null, geldig.map((s) => nummer(s.kg)));

  if (heeftKlacht(vorig.notitie)) {
    const deel = welkDeel(vorig.notitie);
    return { tekst: "Vorige keer klachten" + (deel ? " (" + deel + ")" : "") + ". Blijf op " + kg + " kg of pak een alternatief, en stop bij de eerste twijfel.", type: "warn", kg: String(kg) };
  }
  if (fase.deload) { const dk = Math.round((kg * 0.6) / 2.5) * 2.5; return { tekst: "Deloadweek: " + dk + " kg, rustig blijven", type: "hold", kg: String(dk) }; }

  const minReps = Math.min.apply(null, geldig.map((s) => nummer(s.reps)));
  const gefaald = minReps < oef.min - 1;

  const geschiedenis = D.sessies.filter((s) => s.sets[oef.id] && s.sets[oef.id].some((x) => nummer(x.kg) > 0 && nummer(x.reps) > 0));
  const e1rmVan = (s) => Math.max.apply(null, s.sets[oef.id].filter((x) => nummer(x.kg) > 0 && nummer(x.reps) > 0).map((x) => e1rm(nummer(x.kg), nummer(x.reps))));
  const laatste2 = geschiedenis.slice(-2).map(e1rmVan);
  const terugval = laatste2.length === 2 && laatste2[1] < laatste2[0] * 0.95;
  const laatste3 = geschiedenis.slice(-3).map(e1rmVan);
  const vlak = laatste3.length === 3 && laatste3[2] <= laatste3[0];

  if (gefaald) {
    const dk = Math.max(oef.inc, Math.round((kg * 0.9) / oef.inc) * oef.inc);
    return { tekst: "Vorige keer onder de " + oef.min + " reps gebleven. Ga naar " + dk + " kg en bouw de reps weer op.", type: "warn", kg: String(dk) };
  }
  if (terugval) {
    return { tekst: "Iets minder dan de sessie ervoor. Blijf op " + kg + " kg, focus op nette herhalingen.", type: "hold", kg: String(kg) };
  }
  if (geldig.every((s) => nummer(s.reps) >= oef.max))
    return { tekst: "Verhogen naar " + (kg + oef.inc) + " kg, terug naar " + oef.min + " reps", type: "up", kg: String(kg + oef.inc) };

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
    const oudKlacht = vorig && heeftKlacht(vorig.notitie);
    const heeftUitleg = !!UITLEG[oef.id];

    h += '<div class="oef ' + (oudKlacht ? "alarm" : "") + '">';
    h += '<div class="oef-hd"><div class="oef-n">' + (slot.groep ? '<span class="ss">' + slot.groep + '</span>' : "") + esc(oef.naam) + '</div><div class="oef-r">' + oef.min + '-' + oef.max + '</div></div>';
    h += spierBadge(oef.id);

    h += '<div class="mini">';
    h += '<button data-var="' + slot.slot + '" class="' + (UI.openVar === slot.slot ? "aan" : "") + '">' + (isAlt ? "Gewisseld" : "Wissel oefening") + '</button>';
    if (heeftUitleg) h += '<button data-uitleg="' + slot.slot + '" class="' + (UI.openUitleg === slot.slot ? "aan" : "") + '">Uitleg</button>';
    h += '<button data-note="' + slot.slot + '" class="' + (UI.openNote === slot.slot ? "aan" : notitie ? "vol" : "") + '">' + (notitie ? "Notitie &check;" : "Notitie") + '</button>';
    h += '</div>';

    if (UI.openUitleg === slot.slot && heeftUitleg) h += '<div class="uitleg">' + esc(UITLEG[oef.id]) + '</div>';

    if (UI.openVar === slot.slot) {
      h += '<div class="varlijst">';
      variantenVoor(slot).forEach((v, i) => {
        h += '<button data-pick="' + slot.slot + '|' + v.id + '" class="' + (v.id === oef.id ? "on" : "") + '">' + esc(v.naam) + '<em>' + (i === 0 ? "standaard" : v.min + "-" + v.max) + '</em></button>';
      });
      h += '<div class="eigenrij"><input id="eigen-' + slot.slot + '" placeholder="Andere oefening, zelf invullen"><button data-eigen="' + slot.slot + '">Toevoegen</button></div>';
      h += '</div>';
    }

    if (vorig) {
      h += '<div class="vorige">Vorige (' + datumKort(vorig.sessie.datum) + '): ' + vorig.sets.map((s) => s.kg + "&times;" + s.reps).join("  ") + '</div>';
      if (vorig.notitie) h += '<div class="notevorig ' + (oudKlacht ? "rood" : "") + '">' + esc(vorig.notitie) + '</div>';
    }

    h += '<div class="tip ' + (tip.type === "up" ? "" : tip.type === "warn" ? "warn" : "hold") + '">' + tip.tekst + '</div>';

    if (UI.openNote === slot.slot) {
      h += '<textarea class="note" data-notefld="' + oef.id + '" placeholder="Bijvoorbeeld: last van schouder bij laatste set. Of: machine bezet, dumbbells gedaan.">' + esc(notitie) + '</textarea>';
    }

    h += setsHtml(oef.id, n, tip.kg, oef.min, slot.rust);
    h += addSetKnoppen(oef.id);
    h += '</div>';
  });

  h += '<div class="extra-sectie">';
  h += '<p class="eyebrow">Extra oefening voor vandaag</p>';
  UI.extraOef.forEach((ex) => {
    const tip = advies({ id: ex.id, min: 8, max: 12, inc: 2.5 }, fase);
    const vorig = laatsteVan(ex.id);
    const notitie = UI.notities[ex.id] || "";
    const n = fase.sets + (UI.extraSets[ex.id] || 0);
    h += '<div class="oef">';
    h += '<div class="oef-hd"><div class="oef-n">' + esc(ex.naam) + '</div><div class="oef-r">eigen</div></div>';
    h += '<div class="mini">';
    h += '<button data-note="' + ex.id + '" class="' + (UI.openNote === ex.id ? "aan" : notitie ? "vol" : "") + '">' + (notitie ? "Notitie &check;" : "Notitie") + '</button>';
    h += '<button data-verwex="' + ex.id + '" class="weg">Verwijderen</button>';
    h += '</div>';
    if (vorig) {
      h += '<div class="vorige">Vorige (' + datumKort(vorig.sessie.datum) + '): ' + vorig.sets.map((s) => s.kg + "&times;" + s.reps).join("  ") + '</div>';
      if (vorig.notitie) h += '<div class="notevorig ' + (heeftKlacht(vorig.notitie) ? "rood" : "") + '">' + esc(vorig.notitie) + '</div>';
    }
    h += '<div class="tip ' + (tip.type === "up" ? "" : tip.type === "warn" ? "warn" : "hold") + '">' + tip.tekst + '</div>';
    if (UI.openNote === ex.id) h += '<textarea class="note" data-notefld="' + ex.id + '" placeholder="Notitie bij deze oefening">' + esc(notitie) + '</textarea>';
    h += setsHtml(ex.id, n, tip.kg, 8, 90);
    h += addSetKnoppen(ex.id);
    h += '</div>';
  });
  h += '<div class="eigenrij" style="margin-top:10px"><input id="extra-naam" placeholder="Naam van de oefening"><button data-extra-add>Toevoegen</button></div>';
  h += '</div>';

  const gelogd = Object.values(UI.sets).flat().filter((s) => s.done && nummer(s.kg) > 0).length;
  h += '<button class="btn" id="afronden" ' + (gelogd === 0 ? "disabled" : "") + '>' + (gelogd === 0 ? "Nog geen sets afgevinkt" : "Sessie afronden &middot; " + gelogd + " sets") + '</button>';
  h += '<p class="eyebrow" style="margin-top:10px;line-height:1.7">Alles wordt automatisch op dit toestel bewaard. Terugkerende of scherpe klachten horen bij een fysio, niet in een app.</p>';
  h += '</div>';
  return h;
}

function bindTraining(week, fase) {
  const dEl = document.getElementById("sessieDatum");
  if (dEl) dEl.addEventListener("change", (e) => { UI.sessieDatum = e.target.value || vandaagISO(); schrijfConcept(); render(); });

  document.querySelectorAll("[data-letter]").forEach((b) => b.addEventListener("click", () => {
    UI.letter = b.getAttribute("data-letter"); UI.sets = {}; UI.keuze = {}; UI.notities = {};
    UI.extraSets = {}; UI.extraOef = [];
    UI.openVar = null; UI.openNote = null; UI.openUitleg = null; schrijfConcept(); render();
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
  const extraAdd = document.querySelector("[data-extra-add]");
  if (extraAdd) extraAdd.addEventListener("click", () => {
    const inp = document.getElementById("extra-naam");
    const naam = (inp.value || "").trim(); if (!naam) return;
    const id = slug(naam);
    if (!UI.extraOef.some((e) => e.id === id)) UI.extraOef.push({ id: id, naam: naam });
    if (!D.eigen.some((e) => e.id === id && e.slot === "extra")) D.eigen.push({ slot: "extra", id: id, naam: naam, min: 8, max: 12, inc: 2.5 });
    schrijfConcept(); render();
  });
  document.querySelectorAll("[data-verwex]").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-verwex");
    UI.extraOef = UI.extraOef.filter((e) => e.id !== id);
    delete UI.sets[id]; delete UI.notities[id]; delete UI.extraSets[id];
    schrijfConcept(); render();
  }));
  document.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => {
    const p = b.getAttribute("data-pick").split("|"); UI.keuze[p[0]] = p[1]; UI.openVar = null; schrijfConcept(); render();
  }));
  document.querySelectorAll("[data-eigen]").forEach((b) => b.addEventListener("click", () => {
    const slotId = b.getAttribute("data-eigen");
    const inp = document.getElementById("eigen-" + slotId);
    const naam = (inp.value || "").trim(); if (!naam) return;
    const slot = PROGRAM[UI.letter].slots.find((x) => x.slot === slotId);
    const basis = slot.varianten[0];
    const nieuw = { slot: slotId, id: slug(naam), naam: naam, min: basis.min, max: basis.max, inc: basis.inc };
    if (!D.eigen.some((e) => e.id === nieuw.id && e.slot === nieuw.slot)) D.eigen.push(nieuw);
    UI.keuze[slotId] = nieuw.id; UI.openVar = null; schrijfConcept(); render();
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
  D.sessies.push({ id: Date.now(), datum: UI.sessieDatum, week: weekUitStart(D.start, UI.sessieDatum), letter: UI.letter, sets: schoon, notities: bewaarNot });
  D.concept = null;
  UI.sets = {}; UI.keuze = {}; UI.notities = {}; UI.extraSets = {}; UI.extraOef = []; UI.conceptDatum = null; UI.sessieDatum = vandaagISO();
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
        h += '<div><strong>' + esc(namen[k] || k) + '</strong> ' + x.sets[k].map((z) => z.kg + "&times;" + z.reps).join("  ") + (n[k] ? '<i>' + esc(n[k]) + '</i>' : '') + '</div>';
      });
      h += '</div></div>';
    });
  }
  h += '<div class="backup"><p class="eyebrow">Back-up</p><p class="klein">Je data staat lokaal op dit toestel. Exporteer af en toe en bewaar de tekst in je notities-app, dan ben je nooit iets kwijt. Op een nieuw toestel plak je die tekst hier bij Importeren.</p>';
  h += '<div class="tweekol"><button class="btn rand" id="exp">Exporteren</button><button class="btn rand" id="impToggle">Importeren</button></div>';
  h += '<div id="impBlok" style="display:none"><textarea class="note mono" id="impTekst" style="min-height:110px;font-size:11px" placeholder="Plak hier een eerdere back-up"></textarea><button class="btn" id="impDoe" style="margin-top:6px;padding:13px;font-size:12px">Back-up samenvoegen</button></div>';
  h += '</div></div>';
  return h;
}

function bindHistorie() {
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
  const vlaggen = [];
  laatste.forEach((s) => Object.keys(s.notities || {}).forEach((id) => { if (heeftKlacht(s.notities[id])) vlaggen.push({ datum: s.datum, oef: namen[id] || id, deel: welkDeel(s.notities[id]), n: s.notities[id] }); }));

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
    const oef = [].concat.apply([], VOLGORDE.map((l) => PROGRAM[l].slots.map((sl) => sl.varianten.find((v) => v.id === id)))).find(Boolean)
      || D.eigen.find((e) => e.id === id);
    if (oef && reeks.length) {
      const l = reeks[reeks.length - 1];
      const g = l.sets[id].filter((s) => nummer(s.kg) > 0 && nummer(s.reps) > 0);
      if (g.length && g.every((s) => nummer(s.reps) >= oef.max) && !heeftKlacht((l.notities || {})[id])) {
        const kg = Math.max.apply(null, g.map((s) => nummer(s.kg)));
        klaarVoorMeer.push(namen[id] + " naar " + (kg + oef.inc) + " kg");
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
    return { datum: s.datum, kg: best.kg, reps: best.reps, e: e1rm(best.kg, best.reps), notitie: (s.notities || {})[id] || "" };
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
  xy.forEach((p, i) => { const kl = heeftKlacht(punten[i].notitie) ? "var(--signal)" : i === xy.length - 1 ? "var(--blue)" : "var(--ink)"; h += '<rect x="' + (p[0] - 3.5) + '" y="' + (p[1] - 3.5) + '" width="7" height="7" fill="' + kl + '"/>'; });
  h += '</svg><p class="klein" style="padding:4px 6px 0">Oranje blokje betekent dat je bij die sessie een klacht noteerde.</p></div>';
  h += '<div style="margin-top:20px">';
  punten.slice().reverse().forEach((p) => {
    h += '<div class="row"><span class="mono grijs">' + datumKort(p.datum) + '</span><span class="mono">' + p.kg + ' kg &times; ' + p.reps + '</span></div>';
    if (p.notitie) h += '<div class="notevorig ' + (heeftKlacht(p.notitie) ? "rood" : "") + '" style="margin-top:7px;margin-bottom:4px">' + esc(p.notitie) + '</div>';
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
