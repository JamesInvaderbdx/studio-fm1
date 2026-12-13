/* Studio FM-1 — ajouts personnels (bande Rock, Pant Hoot dans le Sampleur). Chargé seulement par perso.html, après le
   script de index.html : il en reprend les fonctions ($, log, sx, SM, A, D…). index.html reste la page générale. */
document.head.insertAdjacentHTML("beforeend", `<style>
  /* Rock: 12 distorted sounds written into the FM-1's user presets, and rock / metal drum beats for the grid */
  #rock { display:none; flex:none; align-items:center; gap:10px 16px; flex-wrap:wrap; padding:8px 14px; background:#1a0d0d; border-bottom:1px solid #5c1f1f; }
  body.rock #rock { display:flex; }
  #rock .titre { font-weight:800; color:#ff6a4a; letter-spacing:.04em; }
  #rock .rangee { display:flex; flex-wrap:wrap; gap:6px; width:100%; align-items:center; }
  #rock .rangee .l { color:#ff9d80; font-weight:700; min-width:76px; }
  #rock .rangee button { background:#2a1414; color:#ffd9cc; border:1px solid #6b2a2a; border-radius:8px; padding:6px 10px; font:inherit; font-size:13px; cursor:pointer; touch-action:manipulation; text-align:left; }
  #rock .rangee button small { display:block; font-size:11px; color:#c98f80; }
  #rock .rangee button.ok { border-color:#2fae6a; }
  #rock .rangee button small b { color:#7dffb0; font-weight:600; }
  #rock button#rInstaller { background:#6b1f1f; color:#fff; border-color:#ff6a4a; font-weight:700; }
  #rMsg { width:100%; font:12px ui-monospace, Consolas, monospace; color:#ffc4b0; min-height:15px; }
  button#rockBtn.on { background:linear-gradient(90deg, #ff6a4a, #ffcf4a, #ff6a4a); background-size:200% 100%; animation:chatoie 6s linear infinite; color:#1a0808; border-color:transparent; font-weight:700; }
</style>`);
$("sampBtn").insertAdjacentHTML("afterend", `\n  <button class="plain" id="rockBtn" title="sons rock / hard rock / électro-rock pour le FM-1 (guitares saturées, grosses basses) et rythmes de batterie double pédale pour la grille">Rock</button>`);
$("sampleur").querySelector(".note").insertAdjacentHTML("beforebegin", `<button class="plain" id="sPh" title="charge les 4 phases du Pant Hoot (introduction, montée, climax, descente) sur les pads 1 à 4">Pant Hoot</button>\n  `);
$("sampleur").insertAdjacentHTML("afterend", `\n<section id="rock">
  <span class="titre">ROCK</span>
  <button class="plain" id="rInstaller" title="écrit les 12 sons dans les presets utilisateur du FM-1 (emplacements libres, ou ceux qui portent déjà le même nom) · lecture arrêtée">Installer les 12 sons dans le FM-1</button>
  <span class="note">son = l'essayer sur la piste du MPK (piste 1 si c'est la batterie) · rythme = remplace la batterie de la grille (↶ Annuler la ramène)</span>
  <div class="rangee" id="rSons"><span class="l">Guitares</span></div>
  <div class="rangee" id="rBasses"><span class="l">Basses</span></div>
  <div class="rangee" id="rRythmes"><span class="l">Batterie</span></div>
  <div id="rMsg"></div>
</section>`);

/* ================= Pant Hoot: the 4 phases of a chimpanzee pant hoot (sons/pant-hoot/, mono 22050 Hz WAV) loaded on pads 1-4,
   kept in the browser like a recording, so they play here and go to the FM-1 with « →FM » (USR1..USR4) ================= */
const PANT_HOOT = [["1-introduction", "INTRO"], ["2-montee", "MONTEE"], ["3-climax", "CLIMAX"], ["4-descente", "DESCENTE"]];
async function sPantHoot() {
  if (!SM.ctx) { log("Sampleur pas encore prêt : réessaie dans un instant"); return; }
  const pris = PANT_HOOT.map((_, k) => k).filter((k) => SM.bufs[k] && !PANT_HOOT.some((p) => p[1] === SM.noms[k]));
  if (pris.length && !confirm(`Remplacer ${pris.map((k) => "le pad " + (k + 1)).join(", ")} par le Pant Hoot ?`)) return;
  try {
    for (let k = 0; k < PANT_HOOT.length; k++) {
      const [fic, nom] = PANT_HOOT[k], rep = await fetch(`sons/pant-hoot/${fic}.wav`);
      if (!rep.ok) throw new Error(`${fic}.wav introuvable (${rep.status})`);
      const buf = await SM.ctx.decodeAudioData(await rep.arrayBuffer());
      const v = { sr: buf.sampleRate, ch: [...Array(buf.numberOfChannels)].map((_, c) => buf.getChannelData(c).slice()), nom };
      SM.bufs[k] = versBuffer(v); SM.noms[k] = nom;
      await idbEcrire(k, v).catch(() => {});
    }
    renderS();
    log("Pant Hoot sur les pads 1 à 4 : introduction, montée, climax, descente · « →FM » pour les mettre dans le FM-1");
  } catch (e) { renderS(); log("Pant Hoot : chargement raté (" + e.message + ")"); }
}
$("sPh").onclick = sPantHoot;
/* ================= Rock: sounds for the FM-1 (ANALOG engine + the track's INSERT drive), written into its user presets
   (SLOOP UP_PUT, cmd 18, slots U01..U32: free ones, or the ones that already hold the same name), tried with UP_LOAD (20)
   on the MPK's track; and rock / metal drum beats (double kick) written into the grid's drum rows.
   Parameter ids: SLOOP core.h P_* (2.6+: P_E0 = 63; new common ones go just before P_E0, so 0..62 keep their id).
   A sound = SLOOP's defaults + the values below; the 16-step pattern stored with a preset is never loaded, so it is empty. */
var RK = { envoi: false, slots: {} };
const P_DEF = [104, 10, 70, 90, 60, 0, 0, 0, 0, 60, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 64, 0, 127, 0, 0, 0, 0, 0, 0, 16, 2, 0, 64,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 40, 0, 1, 1, 127, 0, 0, 0, 0, 0, 64, 96, 96, 127, 0, 0, 0, 0, 0];   /* ids 0..62 */
const ANALOG_DEF = [0, 10, 64, 0, 90, 30, 0, 64];                               /* WAVE DTN MIX NOIS CUT RES DRV KTR */
const RP = { ATK: 1, DEC: 2, SUS: 3, REL: 4, EFLT: 5, TRIM: 8, LRATE: 9, LFADE: 12, LPIT: 13, LFLT: 14, TRANS: 28, DIST: 33, CHOR: 34,
  DLY: 35, REV: 36, VOICE: 37, GLIDE: 38, SLCR: 45, SLPAT: 46, SLRATE: 47, CHORD: 49, ITYPE: 53, DRIVE: 54, TONE: 55, NIV: 56, IMIX: 57, FTYPE: 58 };
const SOFT = 1, HARD = 2, FOLD = 3, FUZZ = 4, MONO = 1, LEG = 2, POWER = 5;
/* e = WAVE (0 SAW, 1 SQR) DTN MIX NOIS CUT RES DRV KTR · adsr · x = { RP name: value } · ac = power chords from one key */
const SONS_ROCK = [
  { nom: "DISTO RIFF", d: "guitare saturée, accords de quinte", g: "rSons", ac: 1, e: [0, 12, 64, 0, 78, 12, 70, 64], adsr: [1, 80, 110, 30],
    x: { EFLT: 8, DIST: 40, CHOR: 12, REV: 14, ITYPE: HARD, DRIVE: 96, TONE: 80, NIV: 98 } },
  { nom: "CRUNCH", d: "rock classique, saturation douce", g: "rSons", ac: 1, e: [0, 6, 64, 0, 88, 8, 30, 64], adsr: [2, 80, 100, 40],
    x: { REV: 24, ITYPE: SOFT, DRIVE: 70, TONE: 88, NIV: 106 } },
  { nom: "FUZZ GUITAR", d: "fuzz grasse, années 70", g: "rSons", ac: 1, e: [1, 8, 64, 0, 84, 10, 50, 64], adsr: [2, 90, 105, 35],
    x: { DIST: 30, REV: 18, ITYPE: FUZZ, DRIVE: 110, TONE: 70, NIV: 96 } },
  { nom: "METAL CHUG", d: "étouffé (palm mute), très saturé", g: "rSons", ac: 1, e: [0, 10, 64, 0, 60, 20, 100, 64], adsr: [0, 34, 20, 12],
    x: { EFLT: 26, DIST: 50, ITYPE: HARD, DRIVE: 120, TONE: 66, NIV: 100 } },
  { nom: "POWER STAB", d: "accords courts, gros chorus", g: "rSons", ac: 1, e: [0, 16, 64, 0, 96, 8, 40, 64], adsr: [0, 60, 70, 40],
    x: { CHOR: 30, REV: 30, ITYPE: SOFT, DRIVE: 90, TONE: 96, NIV: 104 } },
  { nom: "GATE RIFF", d: "électro-rock, son haché en 1/16", g: "rSons", ac: 1, e: [0, 14, 64, 0, 86, 20, 60, 64], adsr: [0, 80, 110, 20],
    x: { DIST: 20, SLCR: 1, SLPAT: 2, SLRATE: 1, ITYPE: HARD, DRIVE: 90, TONE: 90, NIV: 100 } },
  { nom: "INDUS SYNTH", d: "industriel, métallique", g: "rSons", e: [0, 20, 64, 10, 80, 40, 90, 64], adsr: [0, 50, 60, 24],
    x: { EFLT: 30, DIST: 30, REV: 16, ITYPE: FOLD, DRIVE: 80, TONE: 100, NIV: 96 } },
  { nom: "LEAD SOLO", d: "solo saturé, vibrato, écho", g: "rSons", e: [0, 8, 64, 0, 92, 18, 50, 64], adsr: [2, 70, 110, 40],
    x: { VOICE: LEG, GLIDE: 28, DLY: 30, REV: 30, LRATE: 86, LFADE: 60, LPIT: 2, ITYPE: HARD, DRIVE: 100, TONE: 84, NIV: 98 } },
  { nom: "WAH LEAD", d: "solo à la pédale wah", g: "rSons", e: [0, 6, 64, 0, 70, 70, 40, 64], adsr: [2, 70, 110, 40],
    x: { FTYPE: 1, VOICE: LEG, GLIDE: 20, LRATE: 62, LFLT: 34, DLY: 24, ITYPE: FUZZ, DRIVE: 100, TONE: 90, NIV: 96 } },
  { nom: "SCREAM LEAD", d: "lead criard, hard rock", g: "rSons", e: [1, 0, 0, 0, 96, 64, 60, 64], adsr: [0, 60, 120, 36],
    x: { VOICE: LEG, GLIDE: 36, EFLT: 12, DLY: 34, REV: 26, LRATE: 90, LFADE: 40, LPIT: 3, ITYPE: FUZZ, DRIVE: 120, TONE: 96, NIV: 92 } },
  { nom: "HEAVY BASS", d: "grosse basse lourde saturée", g: "rBasses", e: [0, 6, 64, 0, 62, 14, 100, 64], adsr: [0, 80, 110, 20],
    x: { VOICE: MONO, TRANS: -24, DIST: 20, ITYPE: SOFT, DRIVE: 80, TONE: 70, NIV: 104 } },
  { nom: "FUZZ BASS", d: "basse fuzz, stoner", g: "rBasses", e: [1, 4, 64, 0, 70, 10, 80, 64], adsr: [0, 80, 110, 20],
    x: { VOICE: MONO, TRANS: -24, ITYPE: FUZZ, DRIVE: 100, TONE: 60, NIV: 98 } },
  { nom: "GROWL BASS", d: "deux scies, grogne et bouge", g: "rBasses", e: [0, 22, 64, 0, 56, 26, 90, 40], adsr: [0, 70, 118, 24],
    x: { VOICE: MONO, TRANS: -24, LRATE: 24, LFLT: 12, ITYPE: HARD, DRIVE: 96, TONE: 64, NIV: 98 } },
  { nom: "PICK BASS", d: "basse au médiator, attaque nette", g: "rBasses", e: [0, 4, 64, 6, 78, 10, 60, 64], adsr: [0, 40, 70, 18],
    x: { EFLT: 20, VOICE: MONO, TRANS: -24, ITYPE: SOFT, DRIVE: 60, TONE: 80, NIV: 106 } },
];
/* drum beats, 16 steps repeated over the grid's length; une = only on the first step of the grid (a crash) */
const RYTHMES_ROCK = [
  { nom: "Double pédale", d: "grosse caisse en continu", l: { 36: "xxxxxxxxxxxxxxxx", 38: "....x.......x...", 42: "x.x.x.x.x.x.x.x." }, crash: 1 },
  { nom: "Galop", d: "ta-ga-dam, heavy metal", l: { 36: "x.xxx.xxx.xxx.xx", 38: "....x.......x...", 42: "x.x.x.x.x.x.x.x." }, crash: 1 },
  { nom: "Double au 4e temps", d: "rock, roulement de pédale en fin de mesure", l: { 36: "x.......x.x.xxxx", 38: "....x.......x...", 42: "x.x.x.x.x.x.x.x." }, crash: 1 },
  { nom: "Thrash", d: "rapide, caisse claire à contretemps", l: { 36: "x...x...x...x...", 38: "..x...x...x...x.", 42: "x.x.x.x.x.x.x.x." }, crash: 1 },
  { nom: "Blast beat", d: "extrême : grosse caisse et caisse claire alternées", l: { 36: "x.x.x.x.x.x.x.x.", 38: ".x.x.x.x.x.x.x.x", 42: "x.x.x.x.x.x.x.x." } },
  { nom: "Rock simple", d: "le classique", l: { 36: "x.......x.x.....", 38: "....x.......x...", 42: "x.x.x.x.x.x.x.x." } },
  { nom: "Électro-rock", d: "4 temps + doublé, charleston ouvert", l: { 36: "x...x...x...x.xx", 38: "....x.......x...", 46: "..x...x...x...x." } },
];

const v14b = (v) => { v = Math.max(-8192, Math.min(8191, Math.round(v))) + 8192; return [v & 0x7F, v >> 7]; };
function valeursRock(s, pcount, pe0) {
  const v = Array(pcount).fill(0);
  for (let i = 0; i < Math.min(pe0, P_DEF.length); i++) v[i] = P_DEF[i];
  for (let k = 0; k < 8 && pe0 + k < pcount; k++) v[pe0 + k] = s.e[k] ?? ANALOG_DEF[k];
  [v[RP.ATK], v[RP.DEC], v[RP.SUS], v[RP.REL]] = s.adsr;
  v[RP.TRIM] = -6;                                                              /* the drive makes it louder than the factory sounds */
  for (const [k, x] of Object.entries(s.x)) v[RP[k]] = x;
  if (s.ac) v[RP.CHORD] = POWER;                                                /* stored, but a preset load keeps the track's CHORD */
  return v;
}
async function rockInfo() {
  if (!SX.ok || !fmOut()) { log("Rock : le FM-1 n'est pas branché (ou la page n'a pas l'accès SysEx)"); return null; }
  if (!EC.info?.pcount) { const r = await sx(1, [], 600); if (r) { let [[ver], i] = chaines(r, 0, 1); EC.info = { ver, engines: chaines(r, i + 5, r[i])[0], pe0: r[i + 4], pcount: r[i + 1] }; } }
  const I = EC.info;
  if (!I?.pcount) { log("Rock : le FM-1 ne répond pas (SLOOP à jour ? éditeur web SLOOP fermé ?)"); return null; }
  if (I.pe0 < 63 || I.engines[0] !== "ANALOG") { log(`Rock : version de SLOOP pas prévue (${I.ver}) : rien écrit. Il faut SLOOP 2.6 ou plus récent`); return null; }
  return I;
}
async function rockListe() {                                                    /* UP_LIST: { slot: name } of the used slots */
  const pris = {};
  for (const start of [0, 16]) {
    const r = await sx(16, [start, 16], 800); if (!r) return null;
    let i = 3; for (let k = 0; k < r[1]; k++) { const used = r[i], [[nom], j] = chaines(r, i + 2, 1); if (used) pris[start + k] = nom.toUpperCase(); i = j; }
  }
  return pris;
}
async function rockEcrire(liste) {
  const I = await rockInfo(); if (!I) return false;
  RK.envoi = true;
  try {
    const pris = await rockListe(); if (!pris) { log("Rock : le FM-1 n'a pas donné ses presets utilisateur"); return false; }
    let faits = 0;
    for (const s of liste) {
      let slot = Object.keys(pris).find((k) => pris[k] === s.nom);
      if (slot === undefined) { slot = [...Array(32).keys()].find((k) => !(k in pris)); if (slot === undefined) { log(`Rock : plus d'emplacement libre (U01-U32), ${faits} son(s) écrit(s)`); break; } }
      slot = +slot;
      const nom = [...s.nom].map((c) => c.charCodeAt(0));
      const args = [slot, 0, ...nom, 0, ...valeursRock(s, I.pcount, I.pe0).flatMap(v14b), ...Array(32).fill(0)];
      log(`Rock : écriture de ${s.nom} dans U${String(slot + 1).padStart(2, "0")}…`);
      const r = await sx(18, args, 3000);
      if (!r) { log(`Rock : pas de réponse du FM-1 pour ${s.nom}`); return false; }
      if (r[1] === 3) { log("Rock : arrête la lecture d'abord (le FM-1 refuse d'écrire pendant qu'il joue)"); return false; }
      if (r[1] !== 0) { log(`Rock : ${s.nom} refusé par le FM-1 (code ${r[1]})`); return false; }
      pris[slot] = s.nom; RK.slots[s.nom] = slot; faits++;
    }
    for (const [k, n] of Object.entries(pris)) if (SONS_ROCK.some((s) => s.nom === n)) RK.slots[n] = +k;
    if (faits === liste.length) log(liste.length > 1 ? `Rock : ${faits} sons installés dans le FM-1 (SAVE → PRESETS, après les sons d'usine)` : `Rock : ${liste[0].nom} installé en U${String(RK.slots[liste[0].nom] + 1).padStart(2, "0")}`);
    EC.noms = {}; renderRock();
    return faits === liste.length;
  } finally { RK.envoi = false; }
}
async function rockEssayer(s) {
  if (RK.envoi) return;
  if (RK.slots[s.nom] === undefined && !(await rockEcrire([s]))) return;
  const piste = S.ch === PAD_CH ? 0 : S.ch;
  RK.envoi = true;
  try {
    await sx(27, [piste], 500);                                                 /* select the MPK's track */
    const r = await sx(20, [RK.slots[s.nom]], 1500);
    if (!r || r[1] !== 0) { delete RK.slots[s.nom]; renderRock(); log(`Rock : ${s.nom} pas trouvé dans le FM-1, réinstalle-le`); return; }
    await sx(31, [piste, RP.CHORD, ...v14b(s.ac ? POWER : 0)], 500);
    log(`Rock : ${s.nom} sur la piste ${piste + 1}${s.ac ? " · accords de quinte (une touche = l'accord ; SEL → CHORD pour les couper)" : ""}`);
  } finally { RK.envoi = false; }
  ecranPistes();
}
function rockRythme(R) {
  const n = A.len;
  D.grid = D.grid.map(() => Array(MAXP).fill(false));
  for (const [note, motif] of Object.entries(R.l)) { const k = ligneBat(+note); for (let i = 0; i < n; i++) D.grid[k][i] = motif[i % 16] === "x"; }
  if (R.crash) D.grid[ligneBat(49)][0] = true;
  renderGrille(); save();
  log(`Batterie : « ${R.nom} » sur ${n} pas (↶ Annuler ramène l'ancienne)`);
}
function renderRock() {
  for (const g of ["rSons", "rBasses", "rRythmes"]) $(g).querySelectorAll("button").forEach((b) => b.remove());
  for (const s of SONS_ROCK) {
    const u = RK.slots[s.nom] !== undefined ? ` · <b>U${String(RK.slots[s.nom] + 1).padStart(2, "0")}</b>` : "";
    const b = document.createElement("button"); b.innerHTML = `${s.nom}<small>${s.d}${u}</small>`;
    b.title = "l'essayer sur la piste du MPK (l'installe dans le FM-1 s'il n'y est pas encore)";
    if (u) b.classList.add("ok");
    b.onclick = () => rockEssayer(s); $(s.g).append(b);
  }
  for (const R of RYTHMES_ROCK) {
    const b = document.createElement("button"); b.innerHTML = `${R.nom}<small>${R.d}</small>`;
    b.title = "remplace la batterie de la grille par ce rythme"; b.onclick = () => rockRythme(R); $("rRythmes").append(b);
  }
  $("rInstaller").textContent = `Installer les ${SONS_ROCK.length} sons dans le FM-1`;
}
$("rInstaller").onclick = () => { if (!RK.envoi) rockEcrire(SONS_ROCK); };
$("rockBtn").onclick = () => {
  const on = !document.body.classList.contains("rock"); document.body.classList.toggle("rock", on); $("rockBtn").classList.toggle("on", on);
  if (on && SX.ok && fmOut() && !RK.envoi) rockInfo().then((I) => I && rockListe()).then((p) => { if (p) { RK.slots = {}; for (const [k, n] of Object.entries(p)) if (SONS_ROCK.some((s) => s.nom === n)) RK.slots[n] = +k; renderRock(); } });
};
renderRock();
