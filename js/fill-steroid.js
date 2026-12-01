/* =====================================================================
   Steroid Pathway Fill-in (Endo 3 · LO1–2)
   The adrenal steroidogenesis chart with its labels blanked out.
   Modes: enzymes · intermediates & products · everything · random 10.
   Grid: 5 columns (mineralocorticoid | arrow | glucocorticoid | arrow | androgens).
   ===================================================================== */
const SteroidFill = (() => {
  const $ = id => document.getElementById(id);

  // kind: s = substance, e = enzyme on an arrow, g = regulator (⊕), c = column category
  // v = vertical arrow below a substance, h = horizontal arrow between columns
  const ITEMS = [
    { id: "chol", kind: "s", r: 1, c: 1, t: "Cholesterol", a: ["cholesterol"] },
    { id: "desm", kind: "e", dir: "v", r: 2, c: 1, t: "Cholesterol desmolase", a: ["cholesterol desmolase", "desmolase", "side chain cleavage", "side chain cleavage enzyme", "cholesterol side chain cleavage", "scc", "p450scc", "cyp11a1"],
      reg: { id: "acth", kind: "g", t: "ACTH", a: ["acth", "corticotropin", "adrenocorticotropin", "adrenocorticotropic hormone"] } },

    { id: "preg", kind: "s", r: 3, c: 1, t: "Pregnenolone", a: ["pregnenolone"] },
    { id: "h17a", kind: "e", dir: "h", r: 3, c: 2, t: "17α-hydroxylase", a: ["17a hydroxylase", "17 hydroxylase", "cyp17", "cyp17a1"] },
    { id: "ohpreg", kind: "s", r: 3, c: 3, t: "17-Hydroxypregnenolone", a: ["17 hydroxypregnenolone", "17a hydroxypregnenolone", "17 oh pregnenolone", "17a oh pregnenolone"] },
    { id: "ly1", kind: "e", dir: "h", r: 3, c: 4, t: "17,20 lyase", a: ["17 20 lyase", "17,20 desmolase", "lyase"] },
    { id: "dhea", kind: "s", r: 3, c: 5, t: "Dehydroepiandrosterone (DHEA)", a: ["dehydroepiandrosterone", "dhea"], fin: "andro" },

    { id: "hsd1", kind: "e", dir: "v", r: 4, c: 1, t: "3β-hydroxysteroid dehydrogenase", a: ["3b hydroxysteroid dehydrogenase", "3b hsd", "3 hsd", "3 hydroxysteroid dehydrogenase"] },
    { id: "hsd2", kind: "e", dir: "v", r: 4, c: 3, t: "3β-hydroxysteroid dehydrogenase", a: ["3b hydroxysteroid dehydrogenase", "3b hsd", "3 hsd", "3 hydroxysteroid dehydrogenase"] },
    { id: "hsd3", kind: "e", dir: "v", r: 4, c: 5, t: "3β-hydroxysteroid dehydrogenase", a: ["3b hydroxysteroid dehydrogenase", "3b hsd", "3 hsd", "3 hydroxysteroid dehydrogenase"] },

    { id: "prog", kind: "s", r: 5, c: 1, t: "Progesterone", a: ["progesterone"] },
    { id: "h17b", kind: "e", dir: "h", r: 5, c: 2, t: "17α-hydroxylase", a: ["17a hydroxylase", "17 hydroxylase", "cyp17", "cyp17a1"] },
    { id: "ohp", kind: "s", r: 5, c: 3, t: "17-Hydroxyprogesterone", a: ["17 hydroxyprogesterone", "17a hydroxyprogesterone", "17 oh progesterone", "17ohp", "17 ohp"] },
    { id: "ly2", kind: "e", dir: "h", r: 5, c: 4, t: "17,20 lyase", a: ["17 20 lyase", "17,20 desmolase", "lyase"] },
    { id: "andro", kind: "s", r: 5, c: 5, t: "Androstenedione", a: ["androstenedione"], fin: "andro" },

    { id: "h21a", kind: "e", dir: "v", r: 6, c: 1, t: "21-hydroxylase", a: ["21 hydroxylase", "21 oh", "21a hydroxylase", "cyp21", "cyp21a2"] },
    { id: "h21b", kind: "e", dir: "v", r: 6, c: 3, t: "21-hydroxylase", a: ["21 hydroxylase", "21 oh", "21a hydroxylase", "cyp21", "cyp21a2"] },
    { id: "v6", kind: "x", dir: "v", r: 6, c: 5 },

    { id: "doc", kind: "s", r: 7, c: 1, t: "11-Deoxycorticosterone (DOC)", a: ["11 deoxycorticosterone", "deoxycorticosterone", "doc", "11b deoxycorticosterone"] },
    { id: "dcort", kind: "s", r: 7, c: 3, t: "11-Deoxycortisol", a: ["11 deoxycortisol", "deoxycortisol"] },
    { id: "testo", kind: "s", r: 7, c: 5, t: "Testosterone (testis)", a: ["testosterone"], fin: "andro" },

    { id: "h11a", kind: "e", dir: "v", r: 8, c: 1, t: "11β-hydroxylase", a: ["11b hydroxylase", "11 hydroxylase", "cyp11b1"] },
    { id: "h11b", kind: "e", dir: "v", r: 8, c: 3, t: "11β-hydroxylase", a: ["11b hydroxylase", "11 hydroxylase", "cyp11b1"] },
    { id: "v8", kind: "x", dir: "v", r: 8, c: 5 },

    { id: "corticost", kind: "s", r: 9, c: 1, t: "Corticosterone", a: ["corticosterone"] },
    { id: "cortisol", kind: "s", r: 9, c: 3, t: "Cortisol", a: ["cortisol", "hydrocortisone"], fin: "cort" },
    { id: "e2", kind: "s", r: 9, c: 5, t: "17β-Estradiol (ovary)", a: ["17b estradiol", "estradiol", "oestradiol", "e2"], fin: "andro" },

    { id: "aldos", kind: "e", dir: "v", r: 10, c: 1, t: "Aldosterone synthase", a: ["aldosterone synthase", "cyp11b2"],
      reg: { id: "ang", kind: "g", t: "Angiotensin II", a: ["angiotensin ii", "angiotensin 2", "ang ii", "ang 2", "angiotensin"] } },
    { id: "aldo", kind: "s", r: 11, c: 1, t: "Aldosterone", a: ["aldosterone"], fin: "aldo" },

    { id: "catm", kind: "c", r: 12, c: 1, t: "Mineralocorticoid", a: ["mineralocorticoid", "mineralocorticoids"] },
    { id: "catg", kind: "c", r: 12, c: 3, t: "Glucocorticoid", a: ["glucocorticoid", "glucocorticoids"] },
    { id: "cata", kind: "c", r: 12, c: 5, t: "Androgens", a: ["androgens", "androgen", "sex steroids", "sex hormones", "sex steroid"] }
  ];
  // every fillable thing, regulators flattened out
  const ALL = [];
  ITEMS.forEach(it => { if (it.kind !== "x") ALL.push(it); if (it.reg) ALL.push(it.reg); });
  const BY = Object.fromEntries(ALL.map(x => [x.id, x]));

  // Progressive hints: [1] broad (zone / class / role), [2] narrower (step or CAH clue).
  // [3] is generated from the answer (starting letters + masked pattern); [4] reveals it.
  const H17 = "Zona fasciculata/reticularis enzyme that carries substrates sideways from the mineralocorticoid column into the glucocorticoid column.";
  const HLY = "Shares one protein (CYP17) with 17α-hydroxylase; it is the only way into the androgen column.";
  const HHSD = "One enzyme that works in all three columns at the same level, turning Δ5 steroids into Δ4 steroids.";
  const H21 = "Needed by both the mineralocorticoid and glucocorticoid columns, but not by the androgen column.";
  const H11 = "Mitochondrial enzyme acting one step before the final glucocorticoid (and before corticosterone).";
  const HINTS = {
    chol: ["The parent sterol of the whole chart: every adrenal and gonadal steroid starts here.", "Taken up mostly from circulating lipoproteins; its side chain is cleaved in the mitochondria in the rate-limiting step."],
    desm: ["Rate-limiting first step of all steroid synthesis, inside the mitochondria.", "Cleaves cholesterol's side chain to make pregnenolone; this is the step ACTH speeds up."],
    acth: ["Anterior-pituitary trophic hormone that drives the zona fasciculata and reticularis.", "POMC-derived; high levels darken the skin in primary adrenal insufficiency and in classic CAH."],
    preg: ["The first steroid made: a C21 precursor at the top of the mineralocorticoid column.", "Direct product of cholesterol side-chain cleavage; substrate for both 3β-HSD and 17α-hydroxylase."],
    h17a: [H17, "Adds an OH at C17 of pregnenolone. Deficiency: no cortisol or sex steroids, DOC piles up → hypertension, hypokalemia, absent puberty."],
    h17b: [H17, "Adds an OH at C17 of progesterone. Deficiency: no cortisol or sex steroids, DOC piles up → hypertension, hypokalemia, absent puberty."],
    ohpreg: ["Glucocorticoid-column intermediate on the Δ5 row, before 3β-HSD acts.", "Made from pregnenolone by 17α-hydroxylase; the lyase turns it into DHEA, 3β-HSD into 17-hydroxyprogesterone."],
    ly1: [HLY, "Cuts the C17–C20 bond (C21 → C19). Here it converts 17-hydroxypregnenolone into DHEA."],
    ly2: [HLY, "Cuts the C17–C20 bond (C21 → C19). Here it converts 17-hydroxyprogesterone into androstenedione."],
    dhea: ["Weak adrenal androgen from the zona reticularis, first stop in the androgen column.", "Lyase product of 17-hydroxypregnenolone; its sulfate is the classic marker of adrenal androgen output."],
    hsd1: [HHSD, "Here: pregnenolone → progesterone. A deficiency blocks all three columns at once."],
    hsd2: [HHSD, "Here: 17-hydroxypregnenolone → 17-hydroxyprogesterone. A deficiency blocks all three columns at once."],
    hsd3: [HHSD, "Here: DHEA → androstenedione. A deficiency blocks all three columns at once."],
    prog: ["Mineralocorticoid-column intermediate; also a major ovarian and placental hormone.", "3β-HSD product of pregnenolone; 21-hydroxylase turns it into 11-deoxycorticosterone."],
    ohp: ["Glucocorticoid-column intermediate sitting just above the most commonly blocked enzyme.", "The newborn-screening marker: sky-high in 21-hydroxylase deficiency (also raised in 11β-OH deficiency)."],
    andro: ["C19 androgen-column intermediate: the adrenal's main precursor for testosterone and estrogen in the periphery.", "Made by the lyase from 17-OHP, or by 3β-HSD from DHEA; the testis turns it into testosterone."],
    h21a: [H21, "Adds an OH at C21 (here progesterone → DOC). Deficiency: salt wasting, ↑17-OHP and virilization, the #1 cause of CAH."],
    h21b: [H21, "Adds an OH at C21 (here 17-OHP → 11-deoxycortisol). Deficiency: salt wasting, ↑17-OHP and virilization, the #1 cause of CAH."],
    doc: ["Mineralocorticoid-pathway intermediate with weak aldosterone-like activity of its own.", "Accumulates in 11β- and 17α-hydroxylase deficiency, driving hypertension with low renin."],
    dcort: ["Glucocorticoid-column intermediate, one step before the final product.", "Made from 17-OHP by 21-hydroxylase; piles up in 11β-hydroxylase deficiency."],
    testo: ["Androgen-column product made mainly by the Leydig cells of the testis.", "Made from androstenedione; 5α-reductase turns it into DHT and aromatase into estradiol."],
    h11a: [H11, "Adds an OH at C11 (here DOC → corticosterone). Deficiency: ↓cortisol, but DOC piles up → hypertension plus virilization."],
    h11b: [H11, "Adds an OH at C11 (here 11-deoxycortisol → cortisol). Deficiency: ↓cortisol, DOC piles up → hypertension plus virilization."],
    corticost: ["Mineralocorticoid-column intermediate with weak glucocorticoid activity.", "11β-hydroxylase product of DOC; in the zona glomerulosa it is the last stop before aldosterone."],
    cortisol: ["End product of the zona fasciculata: the main human glucocorticoid.", "Made from 11-deoxycortisol by 11β-hydroxylase; feeds back on CRH and ACTH; low in every classic CAH."],
    e2: ["Androgen-column end product made mainly in the ovary (granulosa cells).", "Aromatase product of testosterone; the most potent natural estrogen."],
    aldos: ["Zona glomerulosa-only enzyme: the reason only that zone makes the final mineralocorticoid.", "Converts corticosterone → aldosterone (CYP11B2); driven by angiotensin II and K⁺, not mainly by ACTH."],
    ang: ["Main hormonal driver of the zona glomerulosa (along with plasma K⁺).", "End product of the renin cascade: ACE converts the inactive decapeptide into this octapeptide."],
    aldo: ["Zona glomerulosa end product: the main mineralocorticoid.", "Acts on collecting-duct principal cells: ↑ENaC Na⁺ reabsorption, ↑K⁺ and H⁺ secretion; low in 21-OH and 17α-OH deficiency."],
    catm: ["Class name for the left column's end product (zona glomerulosa).", "Steroids that regulate Na⁺/K⁺ balance and blood volume; aldosterone is the prototype."],
    catg: ["Class name for the middle column (zona fasciculata).", "Steroids named for raising blood glucose; cortisol is the prototype."],
    cata: ["Class name for the right column (zona reticularis and gonads), written as a plural.", "The sex steroids: DHEA, androstenedione, testosterone."]
  };
  // Hint 3: first letters of the first word, first letter of each later word, rest masked
  function mask(t) {
    return t.split(" ").map((w, i) => {
      const letters = (w.match(/[A-Za-z]/g) || []).length;
      const keep = i === 0 ? (letters >= 8 ? 3 : letters >= 4 ? 2 : 1) : 1;
      let shown = 0;
      return [...w].map(ch => /[A-Za-z]/.test(ch) ? (shown++ < keep ? ch : "_") : ch).join("");
    }).join(" ");
  }
  function pinpoint(t) {
    const words = t.split(" ").length, letters = (t.match(/[A-Za-z]/g) || []).length;
    const m = mask(t), lead = m.split(" ")[0].replace(/_.*/, "");
    return { lead, m, words, letters };
  }

  // Greek and plain-text spellings grade the same: α = alpha = a, β = beta = b
  // (NFKC folds math-italic 𝛼/𝛽; ß and Latin ɑ are common keyboard stand-ins; a stray "\a"/"\b" loses its backslash below)
  const norm = s => String(s).normalize("NFKC").toLowerCase()
    .replace(/[αɑ]/g, "a").replace(/[βß]/g, "b")
    .replace(/alpha/g, "a").replace(/beta/g, "b")
    .replace(/\(.*?\)/g, m => /\((doc|dhea)\)/.test(m) ? "" : m) // "(DOC)" optional
    .replace(/[^a-z0-9]/g, "");
  const exact = (id, v) => { const n = norm(v); return !!n && (BY[id].a.some(x => norm(x) === n) || n === norm(BY[id].t)); };
  function lev(a, b) {
    const d = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      let prev = d[0]; d[0] = i;
      for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; }
    }
    return d[b.length];
  }
  const digits = x => x.replace(/\D/g, "");
  const forms = it => [it.t].concat(it.a).map(norm);
  // Close enough: same numbers (17 vs 21 never passes), small edit distance, and not a closer match for a different term
  function close(id, v) {
    const n = norm(v); if (n.length < 4) return false;
    const best = it => Math.min(...forms(it).filter(f => digits(f) === digits(n)).map(f => lev(n, f)), 99);
    const mine = best(BY[id]);
    const thr = n.length < 9 ? 1 : n.length < 15 ? 2 : 3;
    if (mine > thr) return false;
    return !ALL.some(o => o.t !== BY[id].t && (exact(o.id, v) || best(o) < mine));
  }
  const ok = (id, v) => exact(id, v) || close(id, v);

  const MODES = [["enz", "Enzymes"], ["sub", "Intermediates & products"], ["all", "Everything"], ["rand", "Random 10"]];
  const st = { mode: "enz", blanks: new Set(), bank: false, state: {}, vals: {}, last: null, ans: "type", hint: {}, place: {}, tiles: [], pick: null };

  function pickBlanks() {
    let ids;
    if (st.mode === "enz") ids = ALL.filter(x => x.kind === "e").map(x => x.id);
    else if (st.mode === "sub") ids = ALL.filter(x => x.kind === "s").map(x => x.id);
    else if (st.mode === "all") ids = ALL.map(x => x.id);
    else {
      const pool = ALL.filter(x => x.kind !== "c").map(x => x.id);
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      ids = pool.slice(0, 10);
    }
    st.blanks = new Set(ids); st.state = {}; st.vals = {}; st.last = null;
    resetDrag();
  }
  // Drag mode: one tile per blank (duplicate terms are interchangeable); st.place[slotId] = tile index
  function resetDrag() {
    st.hint = {}; st.place = {}; st.pick = null;
    st.tiles = [...st.blanks].map(id => BY[id].t).sort(() => Math.random() - .5);
  }
  const usedTiles = () => new Set(Object.values(st.place));
  function takeTile(t) { const u = usedTiles(); const i = st.tiles.findIndex((x, k) => x === t && !u.has(k)); return i; }
  // Each blank is sized to its answer so long terms never clip
  const boxW = id => `width:calc(${BY[id].t.length + 3}ch + 14px)`;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function slot(x) {
    if (!st.blanks.has(x.id)) return `<span class="fx-txt">${esc(x.t)}</span>`;
    const s = st.state[x.id] || "";
    const drag = st.ans === "drag";
    const filled = drag && st.place[x.id] !== undefined;
    return `<span class="fx-slot"><input class="fx-in ${s}${drag ? " fx-drop" : ""}${filled ? " fx-filled" : ""}" data-id="${x.id}" value="${esc(st.vals[x.id] || "")}" title="${esc(st.vals[x.id] || "")}" style="${boxW(x.id)}" placeholder="" autocomplete="off" spellcheck="false" aria-label="blank"${drag ? ` readonly${filled && s !== "ok" && s !== "rev" ? ' draggable="true"' : ""}` : ""}><button class="fx-q${st.hint[x.id] ? " used" : ""}" data-id="${x.id}" title="Hint (click again for a narrower one)" aria-label="Hint">?</button></span>`;
  }
  function cell(it) {
    const pos = `grid-row:${it.r};grid-column:${it.c}`;
    if (it.kind === "s") return `<div class="fx-sub ${it.fin || ""}" style="${pos}">${slot(it)}</div>`;
    if (it.kind === "c") return `<div class="fx-cat" style="${pos}">${slot(it)}</div>`;
    if (it.dir === "h") return `<div class="fx-h" style="${pos}"><div class="fx-enz">${slot(it)}</div><div class="fx-harrow"></div></div>`;
    // vertical
    const lab = it.kind === "x" ? "" : `<div class="fx-enz">${slot(it)}${it.reg ? `<div class="fx-reg"><span class="fx-plus">⊕</span> stimulated by ${slot(it.reg)}</div>` : ""}</div>`;
    return `<div class="fx-v fx-c${it.c}" style="${pos}"><div></div><div class="fx-varrow"></div>${lab}</div>`;
  }

  function score() {
    const n = st.blanks.size;
    let c = 0, r = 0;
    st.blanks.forEach(id => { if (st.state[id] === "ok") c++; if (st.state[id] === "rev") r++; });
    return `<b>${c}</b> / ${n} correct${r ? ` · ${r} revealed` : ""}`;
  }

  function render() {
    const root = $("fxRoot");
    const keep = pop && (st.hint[pop.id] || 0) >= 4 ? pop.id : null; pop = null;
    const bankItems = [...new Set([...st.blanks].map(id => BY[id].t))].sort(() => Math.random() - .5);
    root.innerHTML = `
      <div class="card" style="margin-bottom:14px">
        <div style="display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between">
          <div><div class="note" style="margin-bottom:4px">Blank out</div>
            <div class="seg" id="fxMode">${MODES.map(([v, l]) => `<button data-v="${v}" class="${v === st.mode ? "on" : ""}">${esc(l)}</button>`).join("")}</div></div>
          <div><div class="note" style="margin-bottom:4px">Answer by</div>
            <div class="seg" id="fxAns">${[["type", "Typing"], ["drag", "Drag & drop"]].map(([v, l]) => `<button data-v="${v}" class="${v === st.ans ? "on" : ""}">${l}</button>`).join("")}</div></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <button class="btn primary" id="fxCheck">Check</button>
            <button class="btn" id="fxHint">Reveal next</button>
            <button class="btn" id="fxReveal">Reveal all</button>
            <button class="btn" id="fxReset">Reset</button>
            ${st.ans === "type" ? `<button class="btn" id="fxBank">${st.bank ? "Hide" : "Show"} word bank</button>` : ""}
          </div>
        </div>
        <div class="fx-score" id="fxScore">${score()}</div>
        ${st.bank && st.ans === "type" ? `<div class="fx-bank" id="fxBankList"><span class="note">Click a term to drop it into the blank you last clicked.</span>${bankItems.map(t => `<button class="fx-chip" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>` : ""}
      </div>
      ${st.ans === "drag" ? `<div class="fx-dbank" id="fxDBank"></div>` : `<div class="fx-ins" id="fxIns" role="toolbar" aria-label="Insert Greek letter"><span class="fx-ins-l">Insert:</span>${GREEK.map(([ch, nm, k]) => `<button type="button" class="fx-gk" data-ch="${ch}" title="Insert ${nm} at the cursor (or type \\${k})" aria-label="Insert ${nm}">${ch}</button>`).join("")}<span class="fx-ins-tip">or type \\a · \\b</span></div>`}
      <div class="card fx-wrap"><div class="fx-grid">${ITEMS.map(cell).join("")}</div></div>
      <p class="note">Enzymes that act on more than one branch (17α-hydroxylase, 17,20 lyase, 3β-HSD, 21-hydroxylase and 11β-hydroxylase) appear once per arrow, and each copy is its own blank. The two unlabelled arrows in the androgen column (androstenedione → testosterone → estradiol) are left as they appear on the slide.</p>`;
    wire(root);
    markBank();
    if (st.ans === "drag") { drawDBank(); wireDrag(root); } else wireGreek(root);
    fitBoxes(root);
    root.querySelector(".fx-wrap").addEventListener("scroll", closeHint, { passive: true });
    if (keep) showHint(keep);
  }
  // click outside / Escape / resize close the hint
  document.addEventListener("click", e => { if (!pop || e.target.closest("#fxPop, .fx-q")) return;
    const sl = e.target.closest(".fx-slot"); if (sl && sl.querySelector(`.fx-in[data-id="${pop.id}"]`)) return; closeHint(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && pop) closeHint(); });
  addEventListener("resize", () => { if (pop) closeHint(); });

  function setState(inp, s) {
    const id = inp.dataset.id;
    st.state[id] = s;
    inp.classList.remove("ok", "bad", "rev");
    if (s) inp.classList.add(s);
  }
  function check(inp) {
    const v = inp.value.trim(); st.vals[inp.dataset.id] = inp.value;
    if (st.state[inp.dataset.id] === "rev") return;
    const id = inp.dataset.id;
    if (v && !exact(id, v) && close(id, v)) { inp.value = BY[id].t; st.vals[id] = inp.value; inp.title = "Close enough: you wrote “" + v + "”"; }
    setState(inp, v ? (ok(id, v) ? "ok" : "bad") : "");
    if (st.state[id] === "ok" && pop && pop.id === id) closeHint();
  }
  const inputs = () => [...document.querySelectorAll("#fxRoot .fx-in")];
  const upd = () => { $("fxScore").innerHTML = score(); markBank(); };
  function markBank() {
    const L = $("fxBankList"); if (!L) return;
    const done = new Set(inputs().filter(i => i.classList.contains("ok") || i.classList.contains("rev")).map(i => BY[i.dataset.id].t));
    // a term used on several arrows stays live until every copy is filled
    const need = {}; st.blanks.forEach(id => { const t = BY[id].t; need[t] = (need[t] || 0) + 1; });
    const got = {}; inputs().forEach(i => { if (i.classList.contains("ok") || i.classList.contains("rev")) { const t = BY[i.dataset.id].t; got[t] = (got[t] || 0) + 1; } });
    L.querySelectorAll(".fx-chip").forEach(b => b.classList.toggle("used", done.has(b.dataset.t) && got[b.dataset.t] >= need[b.dataset.t]));
  }

  function revealOne(i) {
    const id = i.dataset.id;
    if (st.ans === "drag") { delete st.place[id]; const k = takeTile(BY[id].t); if (k >= 0) st.place[id] = k; }
    i.value = BY[id].t; st.vals[id] = i.value; setState(i, "rev");
  }
  function drawDBank() {
    const el = $("fxDBank"); if (!el) return;
    const u = usedTiles();
    const free = st.tiles.map((t, k) => [t, k]).filter(([, k]) => !u.has(k));
    el.innerHTML = `<span class="note">${free.length ? "Drag a term onto its blank, or tap a term and then tap a blank. Tap a wrong answer to send it back." : "All terms placed."}</span>` +
      free.map(([t, k]) => `<button class="fx-chip fx-tile${st.pick === k ? " pick" : ""}" draggable="true" data-k="${k}">${esc(t)}</button>`).join("");
    el.querySelectorAll(".fx-tile").forEach(b => {
      b.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", "k:" + b.dataset.k); e.dataTransfer.effectAllowed = "move"; });
      b.onclick = () => { st.pick = st.pick === +b.dataset.k ? null : +b.dataset.k; drawDBank(); };
    });
    el.ondragover = e => { e.preventDefault(); el.classList.add("over"); };
    el.ondragleave = () => el.classList.remove("over");
    el.ondrop = e => {
      e.preventDefault(); el.classList.remove("over");
      const d = e.dataTransfer.getData("text/plain"); if (d.startsWith("s:")) unplace(d.slice(2));
    };
  }
  function unplace(id) {
    if (st.state[id] === "ok" || st.state[id] === "rev") return;
    delete st.place[id]; st.vals[id] = ""; st.state[id] = ""; render();
  }
  function place(id, k) {
    if (st.state[id] === "ok" || st.state[id] === "rev" || k == null || k < 0) return;
    const from = Object.keys(st.place).find(s => st.place[s] === k); if (from) { delete st.place[from]; st.vals[from] = ""; st.state[from] = ""; }
    st.place[id] = k; st.vals[id] = st.tiles[k]; st.state[id] = ok(id, st.tiles[k]) ? "ok" : "bad";
    st.pick = null; render();
  }
  function wireDrag(root) {
    root.querySelectorAll(".fx-drop").forEach(inp => {
      const id = inp.dataset.id;
      inp.addEventListener("dragover", e => { if (st.state[id] === "ok" || st.state[id] === "rev") return; e.preventDefault(); inp.classList.add("over"); });
      inp.addEventListener("dragleave", () => inp.classList.remove("over"));
      inp.addEventListener("drop", e => {
        e.preventDefault(); inp.classList.remove("over");
        const d = e.dataTransfer.getData("text/plain");
        if (d.startsWith("k:")) place(id, +d.slice(2));
        else if (d.startsWith("s:") && d.slice(2) !== id) place(id, st.place[d.slice(2)]);
      });
      inp.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", "s:" + id); });
      inp.addEventListener("click", () => {
        if (st.pick !== null) place(id, st.pick);
        else if (st.place[id] !== undefined) unplace(id);
      });
    });
    // keep the bank visible under the sticky header while scrolling the chart
    const hd = document.querySelector("header.top"); const b = $("fxDBank");
    if (hd && b) b.style.top = (hd.offsetHeight + 6) + "px";
  }

  // ---- Greek-letter insertion (Typing mode) ----
  const GREEK = [["α", "alpha", "a"], ["β", "beta", "b"]];
  // The blank that receives a letter: the last-focused one (survives re-renders by id), else the first open blank
  function greekTarget() {
    const all = inputs(), open = i => !i.readOnly && st.state[i.dataset.id] !== "rev";
    const t = all.find(i => i.dataset.id === st.lastId);
    return t && open(t) ? t : all.find(i => open(i) && st.state[i.dataset.id] !== "ok" && !i.value) || all.find(i => open(i) && st.state[i.dataset.id] !== "ok");
  }
  function insertGreek(ch) {
    const inp = greekTarget(); if (!inp) return;
    // Use the caret only if this is the very element the user was in; a re-rendered or fallback blank gets the letter at the end
    const live = inp === st.last && inp.selectionStart != null, n = inp.value.length;
    const s = live ? inp.selectionStart : n, e = live ? inp.selectionEnd : n;
    if (document.activeElement !== inp) inp.focus({ preventScroll: true });
    inp.setRangeText(ch, s, e, "end");                         // replaces any selection; caret lands after the letter
    inp.dispatchEvent(new Event("input", { bubbles: true })); // live grading / hint-close / word bank update as if typed
  }
  // "\a" → α, "\b" → β as you type (or paste); only a backslash triggers it, so normal typing is untouched
  function greekShortcut(inp) {
    const v = inp.value; if (!/\\[ab]/i.test(v)) return;
    const c = inp.selectionStart != null ? inp.selectionStart : v.length;
    const sub = x => x.replace(/\\a/gi, "α").replace(/\\b/gi, "β");
    const pre = sub(v.slice(0, c));
    inp.value = pre + sub(v.slice(c)); inp.setSelectionRange(pre.length, pre.length);
  }
  function wireGreek(root) {
    const bar = $("fxIns"); if (!bar) return;
    bar.querySelectorAll(".fx-gk").forEach(b => {
      // keep focus (and the caret) in the blank
      b.addEventListener("pointerdown", e => e.preventDefault());
      b.addEventListener("mousedown", e => e.preventDefault());
      b.addEventListener("click", e => { e.preventDefault(); insertGreek(b.dataset.ch); });
    });
    const hd = document.querySelector("header.top");
    if (hd) bar.style.top = (hd.offsetHeight + 6) + "px";
  }

  // Refine each blank's width to the measured width of its answer in the box's own font
  // (the inline calc(len + 3ch) is the fallback): text + ~2.5ch breathing room + padding/border.
  const cv = document.createElement("canvas").getContext("2d");
  function fitBoxes(root) {
    root.querySelectorAll(".fx-in").forEach(inp => {
      const cs = getComputedStyle(inp);
      cv.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const ch = cv.measureText("0").width, txt = cv.measureText(BY[inp.dataset.id].t).width;
      const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
      inp.style.width = Math.ceil(Math.max(txt + 2.5 * ch, 7 * ch) + pad) + "px";
    });
  }

  // ---- Progressive hint popover (one at a time, anchored under its blank) ----
  let pop = null; // { id }
  function closeHint() { const el = $("fxPop"); if (el) el.remove(); pop = null; }
  function hintBody(id, k) {
    const t = BY[id].t;
    if (k <= 2) return `<p>${esc(HINTS[id][k - 1])}</p>`;
    if (k === 3) { const p = pinpoint(t); return `<p>Starts with <b>${esc(p.lead)}…</b> · ${p.words} word${p.words > 1 ? "s" : ""}, ${p.letters} letters</p><div class="fx-mask">${esc(p.m)}</div>`; }
    return `<p class="fx-pans">${esc(t)}</p>`;
  }
  function showHint(id) {
    const root = $("fxRoot"), inp = root.querySelector(`.fx-in[data-id="${id}"]`); if (!inp) return closeHint();
    const k = st.hint[id];
    let el = $("fxPop");
    if (!el) { el = document.createElement("div"); el.id = "fxPop"; el.className = "fx-pop"; el.setAttribute("role", "dialog"); root.appendChild(el); }
    el.innerHTML = `<div class="fx-phead"><span class="fx-pstep${k > 3 ? " ans" : ""}">${k > 3 ? "Answer" : `Hint ${k}/3`}</span>
        <span class="fx-pdots">${[1, 2, 3].map(n => `<i class="${n <= k ? "on" : ""}"></i>`).join("")}</span>
        <button class="fx-px" aria-label="Close hint">×</button></div>
      ${hintBody(id, k)}
      ${k < 4 ? `<div class="fx-pfoot"><span>${k < 3 ? "Click ? again for a narrower hint" : "Still stuck? Click ? to reveal"}</span><button class="btn fx-pnext">${k < 3 ? "Narrower" : "Show answer"}</button></div>` : ""}`;
    el.querySelector(".fx-px").onclick = closeHint;
    const nx = el.querySelector(".fx-pnext"); if (nx) nx.onclick = e => { e.stopPropagation(); advanceHint(id); };
    pop = { id };
    // position under the blank (or above it if there is no room), clamped inside the chart card
    const rr = root.getBoundingClientRect(), ir = inp.getBoundingClientRect();
    const wrap = root.querySelector(".fx-wrap").getBoundingClientRect();
    const w = el.offsetWidth, h = el.offsetHeight;
    let left = ir.left + ir.width / 2 - w / 2;
    left = Math.max(Math.max(wrap.left, 0) + 6, Math.min(left, Math.min(wrap.right, innerWidth) - w - 6));
    const below = ir.bottom + 8 + h < innerHeight || ir.top - h - 8 < 70;
    el.classList.toggle("up", !below);
    el.style.left = (left - rr.left) + "px";
    el.style.top = (below ? ir.bottom + 8 - rr.top : ir.top - 8 - h - rr.top) + "px";
    el.style.setProperty("--ax", (ir.left + ir.width / 2 - left) + "px");
  }
  function advanceHint(id) {
    if (st.state[id] === "ok" || st.state[id] === "rev") return closeHint();
    st.hint[id] = Math.min(4, (st.hint[id] || 0) + 1);
    const q = $("fxRoot").querySelector(`.fx-q[data-id="${id}"]`); if (q) q.classList.add("used");
    if (st.hint[id] < 4 && st.ans === "type") { const inp = $("fxRoot").querySelector(`.fx-in[data-id="${id}"]`); if (inp) inp.focus({ preventScroll: true }); }
    if (st.hint[id] === 4) {
      const inp = $("fxRoot").querySelector(`.fx-in[data-id="${id}"]`);
      revealOne(inp); upd();
      if (st.ans === "drag") { render(); }
      showHint(id);
      return;
    }
    showHint(id);
  }

  function wire(root) {
    root.querySelectorAll("#fxMode button").forEach(b => b.onclick = () => { st.mode = b.dataset.v; pickBlanks(); render(); });
    $("fxCheck").onclick = () => { inputs().forEach(check); upd(); };
    $("fxReset").onclick = () => { if (st.mode === "rand") pickBlanks(); else { st.state = {}; st.vals = {}; resetDrag(); } render(); };
    $("fxReveal").onclick = () => { inputs().forEach(i => { if (st.state[i.dataset.id] !== "ok") revealOne(i); }); upd(); if (st.ans === "drag") render(); };
    $("fxHint").onclick = () => {
      const all = inputs();
      let t = all.find(i => i === st.last && st.state[i.dataset.id] !== "ok" && st.state[i.dataset.id] !== "rev");
      if (!t) t = all.find(i => st.state[i.dataset.id] !== "ok" && st.state[i.dataset.id] !== "rev");
      if (!t) return;
      revealOne(t); upd(); if (st.ans === "drag") return render();
      const nx = all.slice(all.indexOf(t) + 1).find(i => !st.state[i.dataset.id]); if (nx) nx.focus();
    };
    if ($("fxBank")) $("fxBank").onclick = () => { st.bank = !st.bank; render(); };
    root.querySelectorAll("#fxAns button").forEach(b => b.onclick = () => {
      if (st.ans === b.dataset.v) return;
      st.ans = b.dataset.v; st.place = {}; st.pick = null;
      // keep correct/revealed answers, clear the rest so tiles and text never disagree
      st.blanks.forEach(id => { if (st.state[id] === "ok" || st.state[id] === "rev") { if (st.ans === "drag") st.place[id] = takeTile(BY[id].t); } else { st.vals[id] = ""; st.state[id] = ""; } });
      render();
    });
    root.querySelectorAll(".fx-q").forEach(q => q.onclick = e => {
      e.preventDefault(); e.stopPropagation();
      const id = q.dataset.id;
      if (st.state[id] === "ok") return closeHint();
      // same blank: narrow the hint; another blank: switch to it (first click shows Hint 1, a revisit shows where you left off)
      if (pop && pop.id === id) { if (st.hint[id] >= 4) return closeHint(); return advanceHint(id); }
      if (!st.hint[id]) return advanceHint(id);
      showHint(id);
    });
    root.querySelectorAll(".fx-chip").forEach(b => b.onclick = () => {
      const t = st.last && document.body.contains(st.last) ? st.last : inputs().find(i => !i.value);
      if (!t || st.state[t.dataset.id] === "rev") return;
      t.value = b.dataset.t; st.vals[t.dataset.id] = t.value; check(t); upd();
      const all = inputs(); const nx = all.slice(all.indexOf(t) + 1).find(i => !i.value); if (nx) { nx.focus(); st.last = nx; }
    });
    inputs().forEach((inp, k, all) => {
      inp.addEventListener("focus", () => { st.last = inp; st.lastId = inp.dataset.id; });
      inp.addEventListener("input", () => { if (!inp.readOnly) greekShortcut(inp); if (pop && pop.id === inp.dataset.id && exact(inp.dataset.id, inp.value)) closeHint(); st.vals[inp.dataset.id] = inp.value; if (st.state[inp.dataset.id] && st.state[inp.dataset.id] !== "rev") { setState(inp, ""); upd(); } });
      inp.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;
        e.preventDefault(); check(inp); upd();
        const nx = all.slice(k + 1).find(i => st.state[i.dataset.id] !== "ok" && st.state[i.dataset.id] !== "rev");
        if (nx) nx.focus();
      });
    });
  }

  return { init() { pickBlanks(); render(); }, _ok: ok, _all: ALL, _st: st, _place: place };
})();
