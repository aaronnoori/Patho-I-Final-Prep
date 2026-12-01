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

  const norm = s => String(s).toLowerCase()
    .replace(/α/g, "a").replace(/β/g, "b")
    .replace(/alpha/g, "a").replace(/beta/g, "b")
    .replace(/\(.*?\)/g, m => /\((doc|dhea)\)/.test(m) ? "" : m) // "(DOC)" optional
    .replace(/[^a-z0-9]/g, "");
  const ok = (id, v) => { const n = norm(v); return n && BY[id].a.some(x => norm(x) === n) || n === norm(BY[id].t); };

  const MODES = [["enz", "Enzymes"], ["sub", "Intermediates & products"], ["all", "Everything"], ["rand", "Random 10"]];
  const st = { mode: "enz", blanks: new Set(), bank: false, state: {}, vals: {}, last: null };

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
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function slot(x) {
    if (!st.blanks.has(x.id)) return `<span class="fx-txt">${esc(x.t)}</span>`;
    const s = st.state[x.id] || "";
    return `<input class="fx-in ${s}" data-id="${x.id}" value="${esc(st.vals[x.id] || "")}" placeholder="?" autocomplete="off" spellcheck="false" aria-label="blank">`;
  }
  function cell(it) {
    const pos = `grid-row:${it.r};grid-column:${it.c}`;
    if (it.kind === "s") return `<div class="fx-sub ${it.fin || ""}" style="${pos}">${slot(it)}</div>`;
    if (it.kind === "c") return `<div class="fx-cat" style="${pos}">${slot(it)}</div>`;
    if (it.dir === "h") return `<div class="fx-h" style="${pos}"><div class="fx-enz">${slot(it)}</div><div class="fx-harrow"></div></div>`;
    // vertical
    const lab = it.kind === "x" ? "" : `<div class="fx-enz">${slot(it)}${it.reg ? `<div class="fx-reg"><span class="fx-plus">⊕</span> stimulated by ${slot(it.reg)}</div>` : ""}</div>`;
    return `<div class="fx-v" style="${pos}"><div></div><div class="fx-varrow"></div>${lab}</div>`;
  }

  function score() {
    const n = st.blanks.size;
    let c = 0, r = 0;
    st.blanks.forEach(id => { if (st.state[id] === "ok") c++; if (st.state[id] === "rev") r++; });
    return `<b>${c}</b> / ${n} correct${r ? ` · ${r} revealed` : ""}`;
  }

  function render() {
    const root = $("fxRoot");
    const bankItems = [...new Set([...st.blanks].map(id => BY[id].t))].sort(() => Math.random() - .5);
    root.innerHTML = `
      <div class="card" style="margin-bottom:14px">
        <div style="display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between">
          <div><div class="note" style="margin-bottom:4px">Blank out</div>
            <div class="seg" id="fxMode">${MODES.map(([v, l]) => `<button data-v="${v}" class="${v === st.mode ? "on" : ""}">${esc(l)}</button>`).join("")}</div></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <button class="btn primary" id="fxCheck">Check</button>
            <button class="btn" id="fxHint">Hint</button>
            <button class="btn" id="fxReveal">Reveal all</button>
            <button class="btn" id="fxReset">Reset</button>
            <button class="btn" id="fxBank">${st.bank ? "Hide" : "Show"} word bank</button>
          </div>
        </div>
        <div class="fx-score" id="fxScore">${score()}</div>
        ${st.bank ? `<div class="fx-bank" id="fxBankList"><span class="note">Click a term to drop it into the blank you last clicked.</span>${bankItems.map(t => `<button class="fx-chip" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>` : ""}
      </div>
      <div class="card fx-wrap"><div class="fx-grid">${ITEMS.map(cell).join("")}</div></div>
      <p class="note">Enzymes that act on more than one branch (17α-hydroxylase, 17,20 lyase, 3β-HSD, 21-hydroxylase and 11β-hydroxylase) appear once per arrow, and each copy is its own blank. The two unlabelled arrows in the androgen column (androstenedione → testosterone → estradiol) are left as they appear on the slide.</p>`;
    wire(root);
    markBank();
  }

  function setState(inp, s) {
    const id = inp.dataset.id;
    st.state[id] = s;
    inp.classList.remove("ok", "bad", "rev");
    if (s) inp.classList.add(s);
  }
  function check(inp) {
    const v = inp.value.trim(); st.vals[inp.dataset.id] = inp.value;
    if (st.state[inp.dataset.id] === "rev") return;
    setState(inp, v ? (ok(inp.dataset.id, v) ? "ok" : "bad") : "");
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

  function wire(root) {
    root.querySelectorAll("#fxMode button").forEach(b => b.onclick = () => { st.mode = b.dataset.v; pickBlanks(); render(); });
    $("fxCheck").onclick = () => { inputs().forEach(check); upd(); };
    $("fxReset").onclick = () => { if (st.mode === "rand") pickBlanks(); else { st.state = {}; st.vals = {}; } render(); };
    $("fxReveal").onclick = () => { inputs().forEach(i => { if (st.state[i.dataset.id] !== "ok") { i.value = BY[i.dataset.id].t; st.vals[i.dataset.id] = i.value; setState(i, "rev"); } }); upd(); };
    $("fxHint").onclick = () => {
      const all = inputs();
      let t = all.find(i => i === st.last && st.state[i.dataset.id] !== "ok" && st.state[i.dataset.id] !== "rev");
      if (!t) t = all.find(i => st.state[i.dataset.id] !== "ok" && st.state[i.dataset.id] !== "rev");
      if (!t) return;
      t.value = BY[t.dataset.id].t; st.vals[t.dataset.id] = t.value; setState(t, "rev"); upd();
      const nx = all.slice(all.indexOf(t) + 1).find(i => !st.state[i.dataset.id]); if (nx) nx.focus();
    };
    $("fxBank").onclick = () => { st.bank = !st.bank; render(); };
    root.querySelectorAll(".fx-chip").forEach(b => b.onclick = () => {
      const t = st.last && document.body.contains(st.last) ? st.last : inputs().find(i => !i.value);
      if (!t || st.state[t.dataset.id] === "rev") return;
      t.value = b.dataset.t; st.vals[t.dataset.id] = t.value; check(t); upd();
      const all = inputs(); const nx = all.slice(all.indexOf(t) + 1).find(i => !i.value); if (nx) { nx.focus(); st.last = nx; }
    });
    inputs().forEach((inp, k, all) => {
      inp.addEventListener("focus", () => { st.last = inp; });
      inp.addEventListener("input", () => { st.vals[inp.dataset.id] = inp.value; if (st.state[inp.dataset.id] && st.state[inp.dataset.id] !== "rev") { setState(inp, ""); upd(); } });
      inp.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;
        e.preventDefault(); check(inp); upd();
        const nx = all.slice(k + 1).find(i => st.state[i.dataset.id] !== "ok" && st.state[i.dataset.id] !== "rev");
        if (nx) nx.focus();
      });
    });
  }

  return { init() { pickBlanks(); render(); }, _ok: ok, _all: ALL };
})();
