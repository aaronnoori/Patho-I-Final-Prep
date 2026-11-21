/* Routing, theme, sub-navigation, home coverage */
(() => {
  const views = ["home", "quiz", "pituitary-lab", "thyroid-lab", "adrenal-lab", "calcium-lab", "sexdev-lab", "cycle-lab", "hormone-sort", "summary"];
  function route() {
    if (window.Timeline) Timeline.stopAll();
    const h = location.hash.replace("#", "");
    const v = views.includes(h) ? h : "home";
    document.body.dataset.view = v;
    views.forEach(x => document.getElementById("view-" + x).classList.toggle("active", x === v));
    document.querySelectorAll("#mainNav a").forEach(a => a.classList.toggle("active", a.dataset.view === v));
    window.scrollTo({ top: 0 });
  }
  window.addEventListener("hashchange", route);

  const btn = document.getElementById("themeBtn");
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    btn.textContent = t === "dark" ? "☀ Light" : "☾ Dark";
    try { localStorage.setItem("patho-theme", t); } catch (e) {}
  }
  btn.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  let saved = "dark"; try { saved = localStorage.getItem("patho-theme") || "dark"; } catch (e) {}
  setTheme(saved);

  document.querySelectorAll(".subnav").forEach(nav => nav.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    if (window.Timeline) Timeline.stopAll();
    nav.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    const sec = nav.parentElement;
    sec.querySelectorAll(".model").forEach(m => m.classList.toggle("on", m.id === "m-" + b.dataset.model));
  })));

  // Home: per-lecture coverage, counted from QUESTIONS so new batches show up automatically
  (() => {
    const el = document.getElementById("homeCov");
    if (!el) return;
    const figs = QUESTIONS.filter(q => q.figure).length;
    el.innerHTML = `<h3 style="margin-top:0">What's covered</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center">
        ${LECTURES.map(([code, cls, short]) => {
          const n = QUESTIONS.filter(q => q.lec === code).length;
          return `<span class="chip ${cls} ${n ? "" : "dim"}">${short} · ${n || "soon"}</span>`;
        }).join("")}
      </div>
      <p class="note" style="margin-bottom:0">${QUESTIONS.length} questions so far, ${figs} built around a figure (graphs, lab panels, data tables). Lectures are added in batches of about ten.</p>`;
  })();

  PituitaryLab.init();
  ThyroidLab.init();
  AdrenalLab.init();
  PancreasLab.init();
  SexDevLab.init();
  CycleLab.init();
  Sort.init();
  Quiz.init();
  route();
})();
