/* =====================================================================
   AXIS BUILDER — drag-and-drop / tap-to-place drill on the Hormone Sort tab.
   Five hypothalamic–pituitary axes × 4 columns. Self-initialising; renders
   into #axRoot. Edit AXES to change content; every tile label must be unique.
   ===================================================================== */
const AXES = [
  { id: "hpt", name: "HPT", tiles: [{ t: ["TRH"] }, { t: ["TSH"], sub: "Thyrotrophs" }, { t: ["Thyroid gland"] }, { t: ["T₃ & T₄"] }] },
  { id: "hpa", name: "HPA", tiles: [{ t: ["CRH"] }, { t: ["ACTH"], sub: "Corticotrophs" }, { t: ["Adrenal cortex"] }, { t: ["Cortisol"] }] },
  { id: "hpg", name: "HPG", tiles: [{ t: ["GnRH"] }, { t: ["FSH & LH"], sub: "Gonadotrophs" }, { t: ["Testes / Ovaries"] }, { t: ["Testosterone, Estrogen & Progesterone"] }] },
  { id: "gh", name: "GH", tiles: [{ t: ["GHRH (+)", "Somatostatin (−)"] }, { t: ["GH"], sub: "Somatotrophs" }, { t: ["Liver & body tissues"] }, { t: ["IGF-1"] }] },
  { id: "prl", name: "Prolactin", tiles: [{ t: ["PRH (+)", "Dopamine (−)"] }, { t: ["Prolactin"], sub: "Lactotrophs" }, { t: ["Mammary glands"] }, { t: ["Milk secretion"] }] }
];
const AX_COLS = ["Hypothalamus", "Anterior pituitary", "Target organ", "Final hormone / effect"];

const AxisBuilder = (() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const TILE = {};                       // "hpt:0" → tile
  AXES.forEach(ax => ax.tiles.forEach((t, c) => { TILE[ax.id + ":" + c] = t; }));
  const ALL = Object.keys(TILE);
  const axisOf = id => id.split(":")[0];

  // blanks: slot ids the student fills · place: slot → tile id · res: slot → "ok" | "bad"
  const st = { blanks: new Set(), place: {}, res: {}, bank: [], sel: null, view: "all", cur: "hpt", drag: null, checked: false, shown: new Set() };
  let root, board;

  const visibleAxes = () => st.view === "all" ? AXES : AXES.filter(a => a.id === st.cur);
  const inScope = id => st.view === "all" || axisOf(id) === st.cur;
  const placedTiles = () => new Set(Object.values(st.place));
  const scopeBlanks = () => [...st.blanks].filter(inScope);

  function setup(blanks) {
    st.blanks = new Set(blanks);
    st.place = {}; st.res = {}; st.sel = null; st.checked = false; st.shown = new Set();
    st.bank = shuffle(blanks);
    render();
  }
  function scramble() {
    // two blanks per axis, then 0–2 random axes drop to one: 8–10 of 20 (40–50%)
    const k = AXES.map(() => 2);
    shuffle(AXES.map((_, i) => i)).slice(0, Math.floor(Math.random() * 3)).forEach(i => { k[i] = 1; });
    const blanks = [];
    AXES.forEach((ax, i) => shuffle([0, 1, 2, 3]).slice(0, k[i]).forEach(c => blanks.push(ax.id + ":" + c)));
    setup(blanks);
  }
  const blankSlate = () => setup(ALL.slice());
  function reset() {           // same blanks, every tile back in the bank
    st.place = {}; st.res = {}; st.sel = null; st.checked = false; st.shown = new Set();
    st.bank = shuffle(st.bank);
    render();
  }

  // ---------- moves ----------
  function clearRes(slot) { if (slot) delete st.res[slot]; }
  function toBank(slot) { if (!st.place[slot]) return; delete st.place[slot]; clearRes(slot); }
  function placeFromBank(tile, slot) {
    if (st.place[slot]) toBank(slot);
    const prev = Object.keys(st.place).find(s => st.place[s] === tile);
    if (prev) toBank(prev);
    st.place[slot] = tile; clearRes(slot);
  }
  function moveSlot(from, to) {
    if (from === to) return;
    const a = st.place[from], b = st.place[to];
    if (b) st.place[from] = b; else delete st.place[from];
    st.place[to] = a; clearRes(from); clearRes(to);
  }
  const locked = slot => st.res[slot] === "ok";

  function hitSlot(slot) {
    if (!st.blanks.has(slot) || locked(slot)) return;
    const sel = st.sel;
    if (sel && sel.tile) { placeFromBank(sel.tile, slot); st.sel = null; return render(); }
    if (sel && sel.slot) { moveSlot(sel.slot, slot); st.sel = null; return render(); }
    if (st.res[slot] === "bad") { toBank(slot); return render(); }          // wrong → straight back to the bank
    if (st.place[slot]) { st.sel = { slot }; return render(); }
  }
  function hitTile(tile) { st.sel = st.sel && st.sel.tile === tile ? null : { tile }; render(); }
  function hitBank() { if (st.sel && st.sel.slot) { toBank(st.sel.slot); st.sel = null; render(); } }

  function check() {
    st.checked = true;
    Object.keys(st.place).forEach(s => { st.res[s] = st.place[s] === s ? "ok" : "bad"; });
    st.sel = null;
    render();
  }

  // ---------- render ----------
  const tileHTML = t => `${t.t.map(l => `<span class="ax-l">${esc(l)}</span>`).join("")}${t.sub ? `<span class="ax-sub">${esc(t.sub)}</span>` : ""}`;
  function slotHTML(ax, c) {
    const id = ax.id + ":" + c;
    const head = `<span class="ax-colhd">${AX_COLS[c]}</span>`;
    if (!st.blanks.has(id)) return `<div class="ax-slot anchor" data-col="${c}">${head}${tileHTML(TILE[id])}</div>`;
    const tile = st.place[id];
    if (!tile) return `<button class="ax-slot empty" data-slot="${id}" data-col="${c}" aria-label="Empty ${AX_COLS[c]} slot, ${ax.name} axis">${head}<span class="ax-ph">?</span></button>`;
    const r = st.res[id] || "", sel = st.sel && st.sel.slot === id ? "sel" : "";
    return `<button class="ax-slot filled ${r} ${sel}" data-slot="${id}" data-col="${c}" ${r === "ok" ? "" : 'draggable="true"'} title="${r === "bad" ? "Click to send back to the bank" : ""}">${head}${tileHTML(TILE[tile])}</button>`;
  }
  function axisComplete(ax) {
    return ax.tiles.every((_, c) => { const id = ax.id + ":" + c; return !st.blanks.has(id) || st.res[id] === "ok"; });
  }
  function rowHTML(ax) {
    const done = axisComplete(ax) && [0, 1, 2, 3].some(c => st.blanks.has(ax.id + ":" + c));
    const cells = [0, 1, 2, 3].map(c => slotHTML(ax, c) + (c < 3 ? `<span class="ax-arr" aria-hidden="true">→</span>` : "")).join("");
    return `<div class="ax-row ${done ? "done" : ""}" data-axis="${ax.id}">
      <div class="ax-name"><b>${esc(ax.name)}</b><span>axis</span></div>${cells}
      <div class="ax-fb">${done ? `<svg aria-hidden="true"></svg><span class="ax-fbtxt">⟲ Negative feedback: ${esc(ax.tiles[3].t[0])} ⊣ pituitary &amp; hypothalamus</span>` : ""}</div>
    </div>`;
  }

  function render() {
    const placed = placedTiles();
    const bank = st.bank.filter(id => !placed.has(id) && inScope(id));
    const sb = scopeBlanks();
    const filled = sb.filter(s => st.place[s]).length;
    const ok = sb.filter(s => st.res[s] === "ok").length;
    const graded = sb.filter(s => st.res[s]).length;

    $("axViewSeg").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === st.view));
    const pick = $("axPick");
    pick.style.display = st.view === "one" ? "" : "none";
    pick.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.a === st.cur));

    $("axBank").innerHTML = bank.length
      ? bank.map(id => `<button class="ax-tile ${st.sel && st.sel.tile === id ? "sel" : ""}" data-tile="${id}" draggable="true">${tileHTML(TILE[id])}</button>`).join("")
      : `<span class="note">${sb.length ? (filled === sb.length && ok === sb.length && st.checked ? "Every axis built." : "Bank empty. Hit <b>Check answers</b>.") : "Nothing missing here."}</span>`;
    $("axBankWrap").classList.toggle("armed", !!(st.sel && st.sel.slot));

    board.innerHTML = `<div class="ax-head"><span></span>${AX_COLS.map((h, i) => `<span>${h}</span>${i < 3 ? "<span></span>" : ""}`).join("")}</div>` + visibleAxes().map(rowHTML).join("");
    board.classList.toggle("armed", !!st.sel);
    board.classList.toggle("single", st.view === "one");

    $("axCount").innerHTML = st.checked
      ? `<b class="${ok === sb.length ? "yes" : ""}">${ok} / ${sb.length} correct</b>${graded < filled ? ` · ${filled - graded} new, unchecked` : ""}${sb.length - filled ? ` · ${sb.length - filled} empty` : ""}`
      : `${filled} / ${sb.length} placed`;
    $("axProg").style.width = (sb.length ? (st.checked ? ok : filled) / sb.length * 100 : 0) + "%";
    const fin = $("axDone");
    if (st.checked && sb.length && ok === sb.length) {
      fin.style.display = "block"; fin.className = "callout ok";
      fin.innerHTML = `<b>All ${st.view === "all" ? "five axes" : "of this axis"} correct.</b> Hit <b>Scramble missing</b> for a fresh set of blanks.`;
    } else if (st.checked && graded && sb.some(s => st.res[s] === "bad")) {
      fin.style.display = "block"; fin.className = "callout warn";
      fin.innerHTML = "Click any red slot to send that tile back to the bank, then try again.";
    } else fin.style.display = "none";

    wire();
    drawFeedback();
  }

  // feedback loop: final hormone (col 4) → pituitary (col 2) and hypothalamus (col 1)
  function drawFeedback() {
    board.querySelectorAll(".ax-row.done").forEach(row => {
      const svg = row.querySelector(".ax-fb svg");
      if (!svg) return;
      const rb = svg.getBoundingClientRect();
      if (!rb.width) return;
      const x = c => { const r = row.querySelector(`[data-col="${c}"]`).getBoundingClientRect(); return r.left - rb.left + r.width / 2; };
      const x1 = x(0), x2 = x(1), x4 = x(3), w = rb.width, mid = (x2 + x4) / 2;
      const id = "axm-" + row.dataset.axis;
      const fresh = !st.shown.has(row.dataset.axis);
      st.shown.add(row.dataset.axis);
      svg.setAttribute("viewBox", `0 0 ${w} 26`);
      svg.innerHTML = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="ax-fbhead"/></marker></defs>
        <g class="${fresh ? "fade-in" : ""}">
        <path d="M${x4} 1 V15 H${x1} V3" class="ax-fbline flow slow" marker-end="url(#${id})"/>
        <path d="M${x2} 15 V3" class="ax-fbline flow slow" marker-end="url(#${id})"/>
        <rect x="${mid - 62}" y="8" width="124" height="14" rx="7" class="ax-fbpill"/>
        <text x="${mid}" y="18.5" text-anchor="middle" class="ax-fbtext">⊖ negative feedback</text></g>`;
    });
  }

  // ---------- events ----------
  function wire() {
    root.querySelectorAll("[data-tile]").forEach(b => {
      b.onclick = e => { e.stopPropagation(); hitTile(b.dataset.tile); };
      b.ondragstart = e => startDrag(e, { tile: b.dataset.tile });
      b.ondragend = endDrag;
    });
    board.querySelectorAll("[data-slot]").forEach(b => {
      b.onclick = () => hitSlot(b.dataset.slot);
      if (b.getAttribute("draggable")) { b.ondragstart = e => startDrag(e, { slot: b.dataset.slot }); b.ondragend = endDrag; }
      if (locked(b.dataset.slot)) return;
      b.ondragover = e => { if (!st.drag) return; e.preventDefault(); e.dataTransfer.dropEffect = "move"; b.classList.add("over"); };
      b.ondragleave = () => b.classList.remove("over");
      b.ondrop = e => {
        e.preventDefault(); const d = st.drag; st.drag = null; if (!d) return;
        if (d.tile) placeFromBank(d.tile, b.dataset.slot); else moveSlot(d.slot, b.dataset.slot);
        st.sel = null; render();
      };
    });
  }
  function startDrag(e, d) {
    st.drag = d; st.sel = null;
    try { e.dataTransfer.setData("text/plain", d.tile || d.slot); e.dataTransfer.effectAllowed = "move"; } catch (_) {}
    requestAnimationFrame(() => { board.classList.add("dragging"); if (d.slot) $("axBankWrap").classList.add("armed"); });
  }
  function endDrag() {
    st.drag = null;
    board.classList.remove("dragging"); $("axBankWrap").classList.remove("armed", "over");
    board.querySelectorAll(".over").forEach(x => x.classList.remove("over"));
  }

  function init() {
    root = $("axRoot");
    if (!root) return;
    root.innerHTML = `
      <div class="card ax-bar">
        <div class="ax-ctrls">
          <div class="ax-grp">
            <button class="btn" id="axScr">Scramble missing</button>
            <button class="btn" id="axEmpty">All empty</button>
          </div>
          <div class="seg" id="axViewSeg"><button data-v="all">All 5 axes</button><button data-v="one">1 axis at a time</button></div>
          <div class="ax-grp">
            <button class="btn primary" id="axCheck">Check answers</button>
            <button class="btn" id="axReset">Reset</button>
          </div>
        </div>
        <div class="seg ax-pick" id="axPick">${AXES.map(a => `<button data-a="${a.id}">${esc(a.name)}</button>`).join("")}</div>
        <div class="progress" style="margin-top:12px"><div id="axProg"></div></div>
        <div class="note" id="axCount"></div>
      </div>
      <div class="card ax-bankwrap" id="axBankWrap">
        <div class="note ax-banklbl">Tile bank · drag a tile onto a slot, or tap the tile, then tap the slot</div>
        <div class="ax-bank" id="axBank"></div>
      </div>
      <div class="ax-board" id="axBoard"></div>
      <div id="axDone" class="callout" style="display:none;margin-top:14px"></div>`;
    board = $("axBoard");
    $("axScr").onclick = scramble;
    $("axEmpty").onclick = blankSlate;
    $("axCheck").onclick = check;
    $("axReset").onclick = reset;
    $("axViewSeg").querySelectorAll("button").forEach(b => b.onclick = () => { st.view = b.dataset.v; st.sel = null; render(); });
    $("axPick").querySelectorAll("button").forEach(b => b.onclick = () => { st.cur = b.dataset.a; st.sel = null; render(); });

    const bw = $("axBankWrap");
    bw.onclick = hitBank;
    bw.ondragover = e => { if (st.drag && st.drag.slot) { e.preventDefault(); bw.classList.add("over"); } };
    bw.ondragleave = e => { if (!bw.contains(e.relatedTarget)) bw.classList.remove("over"); };
    bw.ondrop = e => { e.preventDefault(); const d = st.drag; st.drag = null; if (d && d.slot) { toBank(d.slot); st.sel = null; render(); } };
    document.addEventListener("keydown", e => { if (e.key === "Escape" && st.sel) { st.sel = null; render(); } });

    if (window.ResizeObserver) new ResizeObserver(drawFeedback).observe(board);
    else window.addEventListener("resize", drawFeedback);
    scramble();
  }
  return { init, _st: st, _scramble: scramble, _check: check };
})();
AxisBuilder.init();
