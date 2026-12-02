/* Practice quiz: one question at a time, question map, flags, cross-out, saved progress.
   type:"recall" items (Active Recall) hide the options: scratchpad → Reveal → self-grade.
   Self-grade is stored in st.ans like an MCQ choice (0 = got it = q.answer, 1 = missed), so the
   tracker, map, Retry missed and localStorage treat both kinds identically. */
const Quiz = (() => {
  const LECS = Object.fromEntries(LECTURES.map(([c, cls, short]) => [c, [cls, short]]));
  const KEY = "patho-quiz-v1";
  const fresh = () => ({ ans: {}, flag: {}, cross: {}, optOrder: {}, retry: [], rcv: 1 });
  let st = { ans: {}, flag: {}, cross: {}, optOrder: {}, retry: [] };
  let list = [], cur = 0, seqOrder = [], typeF = "all";
  let rev = {}, pad = {};                   // per-session: revealed recall cards, scratchpad text
  // Random 25 instance: its own st/rev/pad (swapped in while active) and its own localStorage key,
  // so a random run never reads or writes the full-bank progress under KEY.
  const RKEY = "patho-quiz-rand25-v1", RN = 25;
  let inst = null, mainSt = null, mainRev = null, mainPad = null, mainCurId = null;
  const isRecall = q => q.type === "recall";

  const load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) st = Object.assign(st, s); } catch (e) {}
    if (!Array.isArray(st.retry)) st.retry = [];
    // One-time migration: these ids were MCQs before; drop their old MCQ answers so they start unanswered
    if (!st.rcv) { QUESTIONS.filter(isRecall).forEach(q => { delete st.ans[q.id]; delete st.cross[q.id]; delete st.optOrder[q.id]; }); st.rcv = 1; save(); }
  };
  const save = () => { if (inst) { saveInst(); return; } try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  function saveInst() {
    if (!inst) return;
    inst.cur = cur;
    try { localStorage.setItem(RKEY, JSON.stringify({ ids: inst.ids, sub: inst.sub, lec: inst.lec, type: inst.type, st: inst.st, cur: inst.cur, showSum: inst.showSum })); } catch (e) {}
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byId = id => QUESTIONS.find(q => q.id === id);
  const $ = id => document.getElementById(id);

  // ref = "TBL8 Q14 · Endo-3 · LO3/LO4 · <takeaway>": leading source/lecture/LO tags are metadata, the rest is the takeaway
  const META = /^(TBL\d+ Q\d+|(Endo|Repro)-\d+|LO[0-9a-z]+([\/–,\-] ?(LO)?[0-9a-z]+)*)$/i;
  function splitRef(ref) {
    const parts = String(ref || "").split(" · ");
    let i = 0;
    while (i < parts.length - 1 && META.test(parts[i].trim())) i++;
    return { meta: parts.slice(0, i).join(" · "), take: parts.slice(i).join(" · ") };
  }
  // Split off the rule-out sentences only where the explanation clearly marks them; otherwise keep one paragraph
  const RULE = /\b(Options? \([a-e]\)|The (other|remaining|two other|three other|four other)\b|The (first|second|third|fourth|fifth)( and \w+)? options?\b|Each of the other|None of the other|is the trap|the trap\b|[Dd]istractor|The wrong (answers|options))/;
  function splitExplain(t) {
    const sents = String(t).match(/[^.!?]+(?:[.!?]+["”’)]*|$)\s*/g) || [t];
    for (let i = 1; i < sents.length; i++) if (RULE.test(sents[i])) return [sents.slice(0, i).join("").trim(), sents.slice(i).join("").trim()];
    return [t, null];
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function optOrder(q) {
    if (!st.optOrder[q.id] || st.optOrder[q.id].length !== q.options.length) st.optOrder[q.id] = shuffle(q.options.map((_, i) => i));
    return st.optOrder[q.id];
  }
  function status(id) {
    if (st.ans[id] === undefined) return "un";
    return st.ans[id] === byId(id).answer ? "c" : "w";
  }
  // Missed questions within the current lecture + type filters
  function missedIds() {
    if (inst) return inst.ids.filter(id => status(id) === "w");
    const L = $("fLecture").value;
    return QUESTIONS.filter(q => (L === "all" || q.lec === L) && (typeF === "all" || (typeF === "recall") === isRecall(q)) && status(q.id) === "w").map(q => q.id);
  }
  function buildList(keepCurrent) {
    const curId = list[cur];
    if (inst) { list = (inst.sub || inst.ids).slice(); cur = keepCurrent && list.includes(curId) ? list.indexOf(curId) : 0; return; }
    const L = $("fLecture").value, S = $("fStatus").value, O = $("fOrder").value, P = $("fPriority").value, D = $("fDiff").value, G = $("fFig").value;
    const rank = { must: 0, should: 1, nice: 2 };
    let base = O === "seq" ? QUESTIONS.map(q => q.id) : seqOrder.slice();
    if (O === "prio") base.sort((a, b) => rank[byId(a).priority] - rank[byId(b).priority]);
    let ids = base.filter(id => {
      const q = byId(id);
      if (L !== "all" && q.lec !== L) return false;
      if (P !== "all" && q.priority !== P) return false;
      if (D !== "all" && q.difficulty !== D) return false;
      if (typeF === "mcq" && isRecall(q)) return false;
      if (typeF === "recall" && !isRecall(q)) return false;
      if (S === "retry" && !st.retry.includes(id)) return false;
      if (G === "fig" && !q.figure) return false;
      if (G === "nofig" && q.figure) return false;
      if (S === "un" && st.ans[id] !== undefined) return false;
      if (S === "w" && status(id) !== "w") return false;
      if (S === "f" && !st.flag[id]) return false;
      return true;
    });
    list = ids;
    cur = keepCurrent && ids.includes(curId) ? ids.indexOf(curId) : 0;
  }
  function render() {
    const card = $("qCard");
    renderBar();
    if (inst && inst.showSum) return renderSummary(card);
    if (!list.length) { card.innerHTML = '<div class="empty">No questions match these filters.</div>'; renderSide(); return; }
    const q = byId(list[cur]);
    if (isRecall(q)) return renderRecall(q, card);
    const order = optOrder(q);
    const chosen = st.ans[q.id];
    const done = chosen !== undefined;
    const crossed = st.cross[q.id] || [];
    let h = `<div class="qhead"><div><span class="chip ${(LECS[q.lec] || ["", q.lec])[0]}">${(LECS[q.lec] || ["", q.lec])[1]}</span> <span class="chip prio-${q.priority}">${{ must: "Must know", should: "Should know", nice: "Nice to know" }[q.priority]}</span> <span class="chip">${q.difficulty[0].toUpperCase() + q.difficulty.slice(1)}</span> ${q.lo ? `<span class="chip">${esc(q.lo)}</span> ` : ""}<span class="chip">${esc(q.topic)}</span>${q.figure ? ' <span class="chip">🖼 Figure</span>' : ""}</div>
      <div class="note">Question ${cur + 1} of ${list.length} <button class="btn" id="flagBtn" style="margin-left:8px">${st.flag[q.id] ? "★ Flagged" : "☆ Flag"}</button></div></div>
      ${q.figure ? `<div class="figure">${FIGS[q.figure]}${q.caption ? `<div class="cap">${esc(q.caption)}</div>` : ""}</div>` : ""}<p class="stem">${esc(q.stem)}</p><div id="opts">`;
    order.forEach((oi, k) => {
      let cls = "opt";
      if (done) { cls += " locked"; if (oi === q.answer) cls += " correct"; else if (oi === chosen) cls += " wrong"; }
      if (crossed.includes(oi) && !done) cls += " crossed";
      h += `<div class="${cls}" data-oi="${oi}" role="button" tabindex="0"><span class="ltr">${String.fromCharCode(65 + k)}</span><span class="txt">${esc(q.options[oi])}</span>${done ? "" : `<button class="x" title="Cross out" data-x="${oi}">×</button>`}</div>`;
    });
    h += "</div>";
    if (done) {
      const ok = chosen === q.answer;
      const { meta, take } = splitRef(q.ref), [why, rule] = splitExplain(q.explanation);
      h += `<div class="callout ${ok ? "ok" : "bad"} explain"><b>${ok ? "✓ Correct" : "✗ Incorrect. Answer: " + String.fromCharCode(65 + order.indexOf(q.answer)) + ". " + esc(q.options[q.answer])}</b>`
        + (take ? `<p class="takeaway">${esc(take)}</p>` : "")
        + `<details class="breakdown"${ok ? "" : " open"}><summary>Full breakdown &amp; rule-outs</summary><p>${esc(why)}</p>${rule ? `<p class="ruleouts"><b>Rule-outs:</b> ${esc(rule)}</p>` : ""}</details>`
        + (meta ? `<div class="ref">📎 ${esc(meta)}</div>` : "") + `</div>`;
    }
    h += doneNote() + `<div class="qnav"><button class="btn" id="prevBtn" ${cur === 0 ? "disabled" : ""}>← Previous</button>${done ? '<button class="btn" id="retryBtn">↻ Retry</button>' : ""}${nextBtn()}</div>`;
    card.innerHTML = h;

    card.querySelectorAll(".opt").forEach(el => el.addEventListener("click", e => {
      const oi = +el.dataset.oi;
      if (e.target.dataset.x !== undefined || e.shiftKey) { e.stopPropagation(); toggleCross(q.id, oi); return; }
      choose(q.id, oi);
    }));
    $("flagBtn").onclick = () => toggleFlag(q.id);
    $("prevBtn").onclick = () => go(-1);
    $("nextBtn").onclick = next;
    if ($("riDoneSum")) $("riDoneSum").onclick = openSummary;
    if ($("retryBtn")) $("retryBtn").onclick = () => retry(q.id);
    renderSide();
  }
  function chips(q) {
    return `<span class="chip ${(LECS[q.lec] || ["", q.lec])[0]}">${(LECS[q.lec] || ["", q.lec])[1]}</span> <span class="chip prio-${q.priority}">${{ must: "Must know", should: "Should know", nice: "Nice to know" }[q.priority]}</span> <span class="chip">${q.difficulty[0].toUpperCase() + q.difficulty.slice(1)}</span> ${q.lo ? `<span class="chip">${esc(q.lo)}</span> ` : ""}<span class="chip">${esc(q.topic)}</span>`;
  }
  function renderRecall(q, card) {
    const graded = st.ans[q.id] !== undefined, shown = graded || rev[q.id];
    const got = st.ans[q.id] === q.answer;
    let h = `<div class="qhead"><div>${chips(q)}</div>
      <div class="note"><span class="rc-pill">Active Recall</span>Question ${cur + 1} of ${list.length} <button class="btn" id="flagBtn" style="margin-left:8px">${st.flag[q.id] ? "★ Flagged" : "☆ Flag"}</button></div></div>
      <p class="stem">${esc(q.stem)}</p>`;
    if (!shown) {
      h += `<div class="rc-box"><input type="text" class="rc-pad" id="rcPad" placeholder="Type your answer or recall it mentally..." autocomplete="off" spellcheck="false" value="${esc(pad[q.id] || "")}"><button class="btn primary" id="rcReveal">Reveal Answer</button></div>`;
    } else {
      const { meta, take } = splitRef(q.ref);
      if (pad[q.id]) h += `<p class="rc-mine"><b>Your answer:</b> ${esc(pad[q.id])}</p>`;
      h += `<div class="callout explain rc-out${graded ? (got ? " ok" : " bad") : ""}"><div class="rc-label">Answer</div>`
        + `<div class="rc-ans">${String(q.recall).split("\n").map(l => `<b>${esc(l)}</b>`).join("")}</div>`
        + (take ? `<p class="takeaway">${esc(take)}</p>` : "")
        + `<details class="breakdown"${graded && !got ? " open" : ""}><summary>Full breakdown</summary><p>${esc(q.explanation)}</p></details>`
        + (meta ? `<div class="ref">📎 ${esc(meta)}</div>` : "") + `</div>`
        + `<div class="rc-grade"><button class="btn rc-got${graded && got ? " on" : ""}" id="rcGot">Got it ✓</button><button class="btn rc-miss${graded && !got ? " on" : ""}" id="rcMiss">Missed ✗</button>${graded ? "" : '<span class="note">Grade yourself honestly — it feeds the tracker.</span>'}</div>`;
    }
    h += doneNote() + `<div class="qnav"><button class="btn" id="prevBtn" ${cur === 0 ? "disabled" : ""}>← Previous</button>${graded ? '<button class="btn" id="retryBtn">↻ Retry</button>' : ""}${nextBtn()}</div>`;
    card.innerHTML = h;
    const padEl = $("rcPad");
    if (padEl) {
      padEl.addEventListener("input", () => { pad[q.id] = padEl.value; });
      padEl.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); reveal(q.id); } });
      $("rcReveal").onclick = () => reveal(q.id);
    }
    if ($("rcGot")) { $("rcGot").onclick = () => grade(q.id, true); $("rcMiss").onclick = () => grade(q.id, false); }
    $("flagBtn").onclick = () => toggleFlag(q.id);
    $("prevBtn").onclick = () => go(-1);
    $("nextBtn").onclick = next;
    if ($("riDoneSum")) $("riDoneSum").onclick = openSummary;
    if ($("retryBtn")) $("retryBtn").onclick = () => retry(q.id);
    renderSide();
  }
  function reveal(id) { const el = $("rcPad"); if (el) pad[id] = el.value.trim(); rev[id] = true; render(); }
  function grade(id, ok) { const q = byId(id); st.ans[id] = ok ? q.answer : 1 - q.answer; save(); render(); }
  function renderSide() {
    const pool = inst ? inst.ids.map(byId) : QUESTIONS;
    const total = pool.length;
    const answered = pool.filter(q => st.ans[q.id] !== undefined);
    const correct = answered.filter(q => st.ans[q.id] === q.answer).length;
    $("qProg").style.width = (answered.length / total * 100) + "%";
    $("sAns").textContent = `${answered.length}/${total}`;
    $("sCor").textContent = `${correct} (${answered.length ? Math.round(correct / answered.length * 100) : 0}%)`;
    const nm = missedIds().length, rb = $("retryMissed");
    rb.textContent = nm ? `↻ Retry missed (${nm})` : "↻ Retry missed";
    rb.disabled = !nm;
    const ro = $("fStatus").querySelector('option[value="retry"]');
    ro.hidden = !st.retry.length; ro.textContent = `Retry set (${st.retry.length})`;
    const map = $("qMap"); map.innerHTML = "";
    list.forEach((id, i) => {
      const b = document.createElement("button");
      const s = status(id);
      b.className = (s !== "un" ? s : "") + (st.flag[id] ? " f" : "") + (i === cur ? " cur" : "");
      b.textContent = i + 1; b.title = (isRecall(byId(id)) ? "Active Recall · " : "") + byId(id).topic;
      b.onclick = () => { cur = i; if (inst) inst.showSum = false; render(); };
      map.appendChild(b);
    });
    $("clearAll").style.display = inst ? "none" : "";
    if (inst) saveInst();
  }
  function choose(id, oi) {
    if (st.ans[id] !== undefined) return;
    if ((st.cross[id] || []).includes(oi)) return;
    st.ans[id] = oi; save(); render();
  }
  function toggleCross(id, oi) {
    if (st.ans[id] !== undefined) return;
    const c = st.cross[id] || [];
    st.cross[id] = c.includes(oi) ? c.filter(x => x !== oi) : c.concat(oi);
    save(); render();
  }
  function toggleFlag(id) { st.flag[id] = !st.flag[id]; if (!st.flag[id]) delete st.flag[id]; save(); render(); }
  function retry(id) { delete st.ans[id]; delete st.cross[id]; delete st.optOrder[id]; delete rev[id]; delete pad[id]; save(); render(); }
  function retryMissed() {
    const ids = missedIds(); if (!ids.length) return;
    if (inst) {   // scoped to this run only: reset just the missed items and step through them
      ids.forEach(id => { delete st.ans[id]; delete st.cross[id]; delete st.optOrder[id]; delete rev[id]; delete pad[id]; });
      inst.sub = ids; inst.showSum = false; buildList(false); render(); window.scrollTo({ top: 0, behavior: "smooth" }); return;
    }
    ids.forEach(id => { delete st.ans[id]; delete st.cross[id]; delete st.optOrder[id]; delete rev[id]; delete pad[id]; });
    st.retry = ids; save();
    $("fStatus").value = "retry"; buildList(false); render(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function setType(t) {
    typeF = t;
    $("fType").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
    buildList(false); render();
  }
  function go(d) { const n = cur + d; if (n >= 0 && n < list.length) { cur = n; render(); window.scrollTo({ top: 0, behavior: "smooth" }); } }
  // Next → ; at the end of a finished random run it becomes "Summary →"
  const allDone = () => list.length > 0 && list.every(id => st.ans[id] !== undefined);
  function next() { if (inst && cur >= list.length - 1 && allDone()) openSummary(); else go(1); }
  function nextBtn() {
    if (inst && cur >= list.length - 1 && allDone()) return '<button class="btn primary" id="nextBtn">Summary →</button>';
    return `<button class="btn primary" id="nextBtn" ${cur >= list.length - 1 ? "disabled" : ""}>Next →</button>`;
  }
  function doneNote() {
    if (!inst || !allDone()) return "";
    return `<div class="callout ok ri-done"><span><b>${inst.sub ? "Retry complete" : "Run complete"}</b> · all ${list.length} answered.</span><button class="btn primary" id="riDoneSum">📊 View summary</button></div>`;
  }

  /* ---------- Random 25 practice instance ---------- */
  // Unbiased integer in [0, n): crypto with rejection sampling (no modulo bias), Math.random fallback
  function rint(n) {
    const c = window.crypto;
    if (c && c.getRandomValues) { const lim = Math.floor(0x100000000 / n) * n, b = new Uint32Array(1); do c.getRandomValues(b); while (b[0] >= lim); return b[0] % n; }
    return Math.floor(Math.random() * n);
  }
  const fy = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rint(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const typeOk = (q, T) => T === "all" || (T === "recall") === isRecall(q);
  // All lectures: even quota (25 / 7 → 3 each, the 4 leftover seats go to randomly chosen lectures);
  // a lecture with too few matching items hands its shortfall to lectures with spare items. No repeats.
  function drawIds(L, T) {
    if (L !== "all") return fy(QUESTIONS.filter(q => q.lec === L && typeOk(q, T)).map(q => q.id)).slice(0, RN);
    const pools = LECTURES.map(([c]) => fy(QUESTIONS.filter(q => q.lec === c && typeOk(q, T)).map(q => q.id))).filter(p => p.length);
    if (!pools.length) return [];
    const k = pools.length, quota = pools.map(() => Math.floor(RN / k));
    fy(pools.map((_, i) => i)).slice(0, RN - quota[0] * k).forEach(i => quota[i]++);
    let short = 0;
    quota.forEach((n, i) => { if (n > pools[i].length) { short += n - pools[i].length; quota[i] = pools[i].length; } });
    while (short > 0) {
      const spare = fy(pools.map((_, i) => i).filter(i => quota[i] < pools[i].length));
      if (!spare.length) break;
      for (const i of spare) { if (!short) break; quota[i]++; short--; }
    }
    return fy(pools.flatMap((p, i) => p.slice(0, quota[i])));
  }
  function enterInst(o) {
    if (!inst) { mainSt = st; mainRev = rev; mainPad = pad; mainCurId = list[cur]; }
    inst = { ids: o.ids, sub: o.sub || null, lec: o.lec, type: o.type, st: Object.assign(fresh(), o.st || {}), showSum: !!o.showSum, cur: o.cur || 0 };
    st = inst.st; rev = {}; pad = {};
    $("view-quiz").querySelector(".filters").style.display = "none";
    buildList(false);
    cur = Math.min(Math.max(0, inst.cur | 0), Math.max(0, list.length - 1));
    render();
  }
  function startInst(L, T) {
    const ids = drawIds(L, T);
    if (!ids.length) { const b = $("rand25"), t = b.textContent; b.textContent = "No questions match"; b.disabled = true; setTimeout(() => { b.textContent = t; b.disabled = false; }, 1600); return; }
    enterInst({ ids, lec: L, type: T });
    saveInst();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function exitInst() {
    if (!inst) return;
    try { localStorage.removeItem(RKEY); } catch (e) {}
    inst = null; st = mainSt; rev = mainRev; pad = mainPad;
    $("view-quiz").querySelector(".filters").style.display = "";
    buildList(false);
    if (list.includes(mainCurId)) cur = list.indexOf(mainCurId);
    render(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function openSummary() { if (!inst) return; inst.showSum = true; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function scopeLabel() {
    const l = LECTURES.find(x => x[0] === inst.lec);
    return (l ? l[3] : "All lectures") + " · " + { all: "MCQ + Active Recall", mcq: "MCQ only", recall: "Active Recall only" }[inst.type];
  }
  function renderBar() {
    const bar = $("riBar");
    if (!inst) { bar.hidden = true; bar.innerHTML = ""; return; }
    const n = inst.ids.length, a = inst.ids.filter(id => st.ans[id] !== undefined).length;
    bar.hidden = false;
    bar.innerHTML = `<div><div class="ri-t">🎲 Random Practice Quiz · ${n} Questions</div>
      <div class="ri-s">${esc(scopeLabel())} · ${a}/${n} answered${inst.sub ? ` · retrying ${inst.sub.length} missed` : ""} · kept separate from your full-bank progress</div></div>
      <div class="ri-btns">${inst.sub && !inst.showSum ? `<button class="btn" id="riAll">Show all ${n}</button>` : ""}${inst.showSum ? '<button class="btn" id="riBack">← Questions</button>' : '<button class="btn" id="riSum">📊 Summary</button>'}<button class="btn primary" id="riNew">🎲 New Random 25</button><button class="btn" id="riExit">Exit to Full Bank</button></div>`;
    if ($("riAll")) $("riAll").onclick = () => { inst.sub = null; buildList(true); render(); };
    if ($("riSum")) $("riSum").onclick = openSummary;
    if ($("riBack")) $("riBack").onclick = () => { inst.showSum = false; render(); };
    $("riNew").onclick = () => startInst(inst.lec, inst.type);
    $("riExit").onclick = exitInst;
  }
  function renderSummary(card) {
    const qs = inst.ids.map(byId);
    const tally = arr => { const ans = arr.filter(q => st.ans[q.id] !== undefined), c = ans.filter(q => st.ans[q.id] === q.answer).length; return { n: arr.length, a: ans.length, c }; };
    const pct = (x, y) => y ? Math.round(x / y * 100) : 0;
    const all = tally(qs), missed = inst.ids.filter(id => status(id) === "w");
    const rows = LECTURES.filter(([c]) => qs.some(q => q.lec === c)).map(([c, cls, short]) => {
      const t = tally(qs.filter(q => q.lec === c)), acc = pct(t.c, t.a);
      const band = !t.a ? "" : acc >= 80 ? "hi" : acc >= 60 ? "mid" : "lo";
      return `<tr><td><span class="chip ${cls}">${short}</span></td><td class="n">${t.c}/${t.n}</td><td class="n">${t.a ? acc + "%" : "—"}</td><td class="n ri-ha">${t.a}/${t.n}</td><td style="width:34%"><div class="progress ${band}"><div style="width:${t.a ? acc : 0}%"></div></div></td></tr>`;
    }).join("");
    card.innerHTML = `<div class="ri-sum"><h3>Instance Mastery Breakdown</h3><div class="note">${esc(scopeLabel())}${all.a < all.n ? ` · ${all.n - all.a} still unanswered (they count against the score, not the accuracy)` : ""}</div>
      <div class="ri-big"><div><span>Score</span><b>${all.c}/${all.n}</b></div><div><span>Accuracy</span><b>${pct(all.c, all.a)}%</b></div><div><span>Answered</span><b>${all.a}/${all.n}</b></div><div><span>Missed</span><b>${missed.length}</b></div></div>
      <div class="ri-tw"><table class="ri-tbl"><thead><tr><th>Lecture</th><th>Score</th><th>Accuracy</th><th class="ri-ha">Answered</th><th>Mastery</th></tr></thead><tbody>${rows}</tbody></table></div>
      ${missed.length ? `<div class="note" style="margin-top:14px"><b>Missed in this run</b> — click to review:</div><div class="ri-miss">${missed.map(id => `<button class="btn" data-jump="${id}" title="${esc(byId(id).topic)}">#${inst.ids.indexOf(id) + 1} · ${esc(byId(id).topic)}</button>`).join("")}</div>` : (all.a === all.n ? '<div class="callout ok" style="margin-top:14px"><b>Perfect run.</b> Nothing missed.</div>' : "")}
      <div class="ri-acts"><button class="btn primary" id="riRetry" ${missed.length ? "" : "disabled"}>↻ Retry Missed${missed.length ? ` (${missed.length})` : ""}</button><button class="btn" id="riBack2">← Back to questions</button><button class="btn" id="riNew2">🎲 New Random 25</button><button class="btn" id="riExit2">Exit to Full Bank</button></div></div>`;
    card.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => { inst.sub = null; inst.showSum = false; buildList(false); cur = list.indexOf(b.dataset.jump); render(); });
    $("riRetry").onclick = retryMissed;
    $("riBack2").onclick = () => { inst.showSum = false; render(); };
    $("riNew2").onclick = () => startInst(inst.lec, inst.type);
    $("riExit2").onclick = exitInst;
    renderSide();
  }

  function keys(e) {
    if (document.body.dataset.view !== "quiz" || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || !list.length) return;
    if (inst && inst.showSum) return;
    if (e.key === "Enter" && e.target.tagName === "BUTTON") return;   // let the focused button handle its own Enter
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const q = byId(list[cur]);
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "f" || e.key === "F") toggleFlag(q.id);
    else if (e.key === "r" || e.key === "R") retry(q.id);
    else if (isRecall(q)) {
      if (e.key === "Enter" && !rev[q.id] && st.ans[q.id] === undefined) { e.preventDefault(); reveal(q.id); }
      else if (e.key === "Enter" && st.ans[q.id] !== undefined) { e.preventDefault(); next(); }
      else if ((rev[q.id] || st.ans[q.id] !== undefined) && (e.key === "1" || e.key === "2")) grade(q.id, e.key === "1");
    }
    else if (/^[1-9]$/.test(e.key)) { const oi = optOrder(q)[+e.key - 1]; if (oi !== undefined) choose(q.id, oi); }
    else if (/^[a-eA-E]$/.test(e.key)) { const oi = optOrder(q)[e.key.toUpperCase().charCodeAt(0) - 65]; if (oi !== undefined) choose(q.id, oi); }
    else if (e.key === "Enter" && st.ans[q.id] !== undefined) { e.preventDefault(); next(); }
  }

  function init() {
    load();
    $("fLecture").innerHTML = `<option value="all">All lectures</option>` + LECTURES.map(([c, , short, full]) => { const n = QUESTIONS.filter(q => q.lec === c).length; return `<option value="${c}" ${n ? "" : "disabled"}>${full}${n ? ` (${n})` : " — coming soon"}</option>`; }).join("");
    seqOrder = shuffle(QUESTIONS.map(q => q.id));
    ["fLecture", "fStatus", "fOrder", "fPriority", "fDiff", "fFig"].forEach(id => $(id).addEventListener("change", () => { buildList(false); render(); }));
    $("fType").querySelectorAll("button").forEach(b => b.onclick = () => setType(b.dataset.t));
    $("fStatus").insertAdjacentHTML("beforeend", '<option value="retry" hidden>Retry set</option>');
    $("retryMissed").onclick = retryMissed;
    $("clearFilters").onclick = () => { typeF = "all"; $("fType").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.t === "all")); $("fLecture").value = "all"; $("fStatus").value = "all"; $("fPriority").value = "all"; $("fDiff").value = "all"; $("fOrder").value = "shuffle"; $("fFig").value = "all"; buildList(false); render(); };
    $("clearAll").onclick = () => {
      const btn = $("clearAll");
      if (btn.dataset.armed) { st = fresh(); Object.keys(rev).forEach(k => delete rev[k]); Object.keys(pad).forEach(k => delete pad[k]); save(); seqOrder = shuffle(QUESTIONS.map(q => q.id)); buildList(false); render(); btn.textContent = "Clear all answers & flags"; delete btn.dataset.armed; }
      else { btn.dataset.armed = 1; btn.textContent = "Click again to confirm"; setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = "Clear all answers & flags"; } }, 3000); }
    };
    document.addEventListener("keydown", keys);
    $("homeQCount").textContent = QUESTIONS.length;
    $("rand25").onclick = () => startInst($("fLecture").value, typeF);
    buildList(false);
    // Resume an unfinished random run after a reload (its own key; the full bank is untouched)
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(RKEY)); } catch (e) {}
    if (saved && Array.isArray(saved.ids) && saved.ids.length && saved.ids.every(byId) && ["all", "mcq", "recall"].includes(saved.type)) enterInst(saved);
    else render();
  }
  return { init };
})();
