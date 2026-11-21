/* =====================================================================
   HORMONE SORT — matching drill (Endo 1 scope). Edit or append hormones.
   Fields left out of a hormone keep it out of that mode.
   ===================================================================== */
const HORMONES = [
  { name: "TRH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Hypothalamus" },
  { name: "CRH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Hypothalamus" },
  { name: "GnRH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Hypothalamus" },
  { name: "GHRH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Hypothalamus" },
  { name: "Somatostatin (hypothalamic)", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Hypothalamus" },
  { name: "Dopamine (PIH)", structure: "Amino acid derivative", sol: "Water soluble · cell-surface receptor", source: "Hypothalamus" },
  { name: "TSH", rec: "G protein-coupled (Gs → cAMP)", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Anterior pituitary · thyrotrophs", family: "Glycoprotein (shared α, specific β)" },
  { name: "FSH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Anterior pituitary · gonadotrophs", family: "Glycoprotein (shared α, specific β)" },
  { name: "LH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Anterior pituitary · gonadotrophs", family: "Glycoprotein (shared α, specific β)" },
  { name: "hCG", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Placenta", family: "Glycoprotein (shared α, specific β)" },
  { name: "ACTH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Anterior pituitary · corticotrophs", family: "POMC-derived" },
  { name: "MSH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Anterior pituitary · corticotrophs", family: "POMC-derived" },
  { name: "β-endorphin", family: "POMC-derived", source: "Anterior pituitary · corticotrophs" },
  { name: "Growth hormone", rec: "Tyrosine kinase-associated (JAK2 → STAT)", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Anterior pituitary · somatotrophs", family: "GH / prolactin" },
  { name: "Prolactin", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Anterior pituitary · lactotrophs", family: "GH / prolactin" },
  { name: "IGF-1", rec: "Tyrosine kinase (intrinsic)", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Liver" },
  { name: "ADH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Hypothalamic neurons (stored in posterior pituitary)" },
  { name: "Oxytocin", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Hypothalamic neurons (stored in posterior pituitary)" },
  { name: "ANP", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Heart atria" },
  { name: "Cortisol", rec: "Intracellular (cytoplasmic / nuclear) → transcription", structure: "Steroid (from cholesterol)", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Adrenal cortex · zona fasciculata" },
  { name: "Estrogen", rec: "Intracellular (cytoplasmic / nuclear) → transcription", structure: "Steroid (from cholesterol)", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Ovary · granulosa cells" },
  { name: "Testosterone", rec: "Intracellular (cytoplasmic / nuclear) → transcription", structure: "Steroid (from cholesterol)", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Testis · Leydig cells" },
  { name: "Thyroxine (T₄)", rec: "Intracellular (cytoplasmic / nuclear) → transcription", structure: "Amino acid derivative", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Thyroid gland" },
  { name: "T₃", rec: "Intracellular (cytoplasmic / nuclear) → transcription", structure: "Amino acid derivative", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Peripheral tissues (from T₄)" },
  { name: "Insulin", rec: "Tyrosine kinase (intrinsic)", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Pancreas · β cells of the islets" },
  { name: "Aldosterone", rec: "Intracellular (cytoplasmic / nuclear) → transcription", structure: "Steroid (from cholesterol)", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Adrenal cortex · zona glomerulosa" },
  { name: "TSI (thyroid-stimulating IgG)", rec: "G protein-coupled (Gs → cAMP)" },
  { name: "DHEA", structure: "Steroid (from cholesterol)", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Adrenal cortex · zona reticularis", rec: "Intracellular (cytoplasmic / nuclear) → transcription" },
  { name: "Epinephrine", structure: "Amino acid derivative", sol: "Water soluble · cell-surface receptor", source: "Adrenal medulla · chromaffin cells" },
  { name: "PTH", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Parathyroid gland · chief cells", rec: "G protein-coupled (Gs → cAMP)" },
  { name: "Calcitonin", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Thyroid gland · parafollicular C cells" },
  { name: "Glucagon", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Pancreas · α cells of the islets" },
  { name: "Somatostatin (pancreatic δ cell)", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Pancreas · δ cells of the islets" },
  { name: "Anti-Müllerian hormone", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Testis · Sertoli cells" },
  { name: "Inhibin", structure: "Peptide / protein", sol: "Water soluble · cell-surface receptor", source: "Testis · Sertoli cells" },
  { name: "Progesterone", structure: "Steroid (from cholesterol)", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Ovary · corpus luteum", rec: "Intracellular (cytoplasmic / nuclear) → transcription" },
  { name: "Dihydrotestosterone", structure: "Steroid (from cholesterol)", sol: "Lipid soluble · intracellular / nuclear receptor", source: "Target tissues (from testosterone, 5α-reductase)" },
  { name: "1,25-(OH)₂ vitamin D₃", rec: "Intracellular (cytoplasmic / nuclear) → transcription", sol: "Lipid soluble · intracellular / nuclear receptor" }
];
const SORT_MODES = { structure: "Structure", sol: "Solubility & receptor", source: "Where it's made", family: "Pituitary family", rec: "Receptor mechanism" };

const Sort = (() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const st = { mode: "sol", size: "8", left: [], right: [], sel: null, done: {}, misses: 0, revealed: false, pick: [] };

  function newRound() {
    const pool = HORMONES.filter(h => h[st.mode]);
    const n = st.size === "all" ? pool.length : Math.min(+st.size, pool.length);
    st.pick = shuffle(pool).slice(0, n);
    st.left = shuffle(st.pick.map(h => h.name));
    st.right = shuffle([...new Set(st.pick.map(h => h[st.mode]))]);
    st.sel = null; st.done = {}; st.misses = 0; st.revealed = false;
    render();
  }
  const textOf = name => st.pick.find(h => h.name === name)[st.mode];

  function render() {
    const matched = Object.keys(st.done).length, total = st.left.length;
    $("sScore").textContent = `${matched}/${total} sorted · ${st.misses} miss${st.misses === 1 ? "" : "es"}`;
    $("sProg").style.width = (matched / total * 100) + "%";
    const allDone = t => st.left.filter(n => textOf(n) === t).every(n => st.done[n]);
    $("sLeft").innerHTML = st.left.map(n => `<button class="mitem ${st.done[n] ? "ok" : ""} ${st.sel === n ? "sel" : ""}" data-l="${esc(n)}" ${st.done[n] ? "disabled" : ""}><b>${esc(n)}</b></button>`).join("");
    $("sRight").innerHTML = st.right.map(t => {
      const owners = st.left.filter(n => st.done[n] && textOf(n) === t);
      return `<button class="mitem r ${owners.length ? "ok" : ""}" data-r="${esc(t)}" ${allDone(t) ? "disabled" : ""}>${owners.length ? `<span class="tag">${owners.map(esc).join(", ")}</span>` : ""}${esc(t)}</button>`;
    }).join("");
    $("sLeft").querySelectorAll("[data-l]").forEach(b => b.onclick = () => { st.sel = st.sel === b.dataset.l ? null : b.dataset.l; render(); });
    $("sRight").querySelectorAll("[data-r]").forEach(b => b.onclick = () => tryMatch(b));
    const fin = $("sDone");
    if (matched === total) {
      fin.style.display = "block";
      fin.className = "callout " + (st.revealed ? "" : st.misses === 0 ? "ok" : "warn");
      fin.innerHTML = st.revealed ? "Answers revealed. Hit <b>New round</b> to try again." : `<b>Round complete!</b> ${total} sorted with ${st.misses} miss${st.misses === 1 ? "" : "es"}${st.misses === 0 ? " — perfect." : "."}`;
    } else fin.style.display = "none";
  }
  function tryMatch(btn) {
    if (!st.sel) { flash(btn, "hint"); return; }
    if (textOf(st.sel) === btn.dataset.r) { st.done[st.sel] = btn.dataset.r; st.sel = null; render(); }
    else { st.misses++; const l = $("sLeft").querySelector(`[data-l="${CSS.escape(st.sel)}"]`); flash(btn, "bad"); if (l) flash(l, "bad"); $("sScore").textContent = `${Object.keys(st.done).length}/${st.left.length} sorted · ${st.misses} miss${st.misses === 1 ? "" : "es"}`; }
  }
  function flash(el, cls) { el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 450); }

  function init() {
    if (!$("sMode")) return;
    $("sMode").innerHTML = Object.entries(SORT_MODES).map(([k, l]) => `<button data-v="${k}" class="${k === st.mode ? "on" : ""}">${l}</button>`).join("");
    const segs = (sel, key) => document.querySelectorAll(sel + " button").forEach(b => b.addEventListener("click", () => {
      st[key] = b.dataset.v; document.querySelectorAll(sel + " button").forEach(x => x.classList.toggle("on", x === b)); newRound();
    }));
    segs("#sMode", "mode"); segs("#sSize", "size");
    $("sNew").onclick = newRound;
    $("sReveal").onclick = () => { st.left.forEach(n => { if (!st.done[n]) st.done[n] = textOf(n); }); st.revealed = true; st.sel = null; render(); };
    const d = v => v ? esc(v) : "—";
    $("sTable").innerHTML = `<tr><th>Hormone</th><th>Structure</th><th>Solubility &amp; receptor</th><th>Where it's made</th><th>Pituitary family</th><th>Receptor mechanism</th></tr>` + HORMONES.map(h => `<tr><td><b>${esc(h.name)}</b></td><td>${d(h.structure)}</td><td>${d(h.sol)}</td><td>${d(h.source)}</td><td>${d(h.family)}</td><td>${d(h.rec)}</td></tr>`).join("");
    newRound();
  }
  return { init };
})();
