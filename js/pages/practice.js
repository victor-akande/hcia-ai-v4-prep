(function () {
  App.renderShell("practice.html");
  const root = document.getElementById("practice");
  const mods = App.allModules();
  const pre = { mods: (App.param("mods") || "").split(",").filter(Boolean), n: +App.param("n") || 20, pool: App.param("pool") || "all", weak: App.param("weak") === "1", auto: App.param("auto") === "1" };

  function weakestDomains(k) { return App.DOMAINS.map(D => ({ D, s: App.domainStats(D.id) })).sort((a, b) => ((a.s.acc ?? 50) - (b.s.acc ?? 50))).slice(0, k).map(x => x.D.id); }

  function start(qs, label, mode) {
    root.innerHTML = '<div id="q"></div>';
    Quiz.run(document.getElementById("q"), qs, { label, mode, actions: [{ label: "New practice set", href: "practice.html" }, { label: "Review mistakes", href: "review.html", secondary: true }] });
  }

  if (pre.auto && pre.mods.length) {
    const qs = App.shuffle(App.bank().filter(q => pre.mods.includes(q.mod))).slice(0, pre.n);
    if (qs.length) return start(qs, `Practice set: Module${pre.mods.length > 1 ? "s" : ""} ${pre.mods.join(", ")}`, "study");
  }

  const doms = pre.weak ? weakestDomains(2) : App.DOMAINS.map(d => d.id);
  root.innerHTML = `
    <div class="page-head"><div><div class="crumbs"><a href="index.html">Home</a> / Practice</div><h1>Practice questions</h1><p>Build a set from the ${App.bank().length}-question bank. <b>Study mode</b> explains every option straight after each answer. <b>Test mode</b> is timed with no feedback until the end, as in the real exam.</p></div></div>
    <div class="split">
      <div class="card stack">
        <div><h3>Domains</h3><div class="chips">${App.DOMAINS.map(D => `<label class="chip"><input type="checkbox" name="dom" value="${D.id}" ${doms.includes(D.id) ? "checked" : ""}><span class="dot" style="background:${D.hex}"></span>${App.esc(D.short)} <span class="muted">(${App.byDomain(D.id).length})</span></label>`).join("")}</div></div>
        <div><h3>Modules <span class="muted small">(optional; leave empty for all modules in the chosen domains)</span></h3>
          <select class="input" id="mods" multiple size="6">${mods.map(m => `<option value="${m.id}" ${pre.mods.includes(m.id) ? "selected" : ""}>${m.id} ${App.esc(m.title)} (${App.byMod(m.id).length})</option>`).join("")}</select></div>
        <div class="grid g2">
          <div><h3>Question types</h3><div class="chips">${[["single", "Single-choice"], ["multi", "Multiple-choice"], ["tf", "True/false"], ["fill", "Fill-in"]].map(([v, l]) => `<label class="chip"><input type="checkbox" name="type" value="${v}" checked>${l}</label>`).join("")}</div></div>
          <div><h3>Difficulty</h3><div class="chips">${[[1, "Recall"], [2, "Application"], [3, "Analysis"]].map(([v, l]) => `<label class="chip"><input type="checkbox" name="diff" value="${v}" checked>${l}</label>`).join("")}</div></div>
        </div>
        <div class="grid g2">
          <label class="field">Which questions<select class="input" id="pool"><option value="all">All questions</option><option value="new" ${pre.pool === "new" ? "selected" : ""}>Not yet attempted</option><option value="wrong">Previously answered incorrectly</option><option value="unmastered">Not yet mastered</option></select></label>
          <label class="field">Number of questions<select class="input" id="n">${[10, 20, 30, 40, 60, 9999].map(n => `<option value="${n}" ${n === (pre.weak ? 40 : 20) ? "selected" : ""}>${n === 9999 ? "All matching" : n}</option>`).join("")}</select></label>
        </div>
        <div class="row"><button class="btn" id="study">Start in study mode</button><button class="btn secondary" id="test">Start in test mode</button><span class="small muted" id="count"></span></div>
      </div>
      <div class="card"><h3>Your bank coverage</h3><div class="bars">${App.DOMAINS.map(D => { const s = App.domainStats(D.id); return `<div><div class="row small" style="justify-content:space-between;margin-bottom:4px"><span>${App.esc(D.short)}</span><span class="muted">${s.seen}/${s.total} seen${s.acc !== null ? ` · ${s.acc}%` : ""}</span></div><div class="bar"><span style="width:${s.total ? 100 * s.seen / s.total : 0}%;background:${D.hex}"></span></div></div>`; }).join("")}</div>
        <p class="small muted" style="margin-top:14px">A good benchmark before booking the exam: every question attempted at least once, and above 85% accuracy in each domain.</p></div>
    </div>`;
  const $ = s => root.querySelector(s);
  function select() {
    const D = [...root.querySelectorAll("[name=dom]:checked")].map(i => +i.value), T = [...root.querySelectorAll("[name=type]:checked")].map(i => i.value), F = [...root.querySelectorAll("[name=diff]:checked")].map(i => +i.value);
    const M = [...$("#mods").selectedOptions].map(o => o.value); const pool = $("#pool").value; const s = App.srs();
    return App.bank().filter(q => (M.length ? M.includes(q.mod) : D.includes(q.d)) && T.includes(q.t) && F.includes(q.diff || 2) &&
      (pool === "all" || (pool === "new" && !s[q.id]) || (pool === "wrong" && s[q.id] && s[q.id].wrong > 0) || (pool === "unmastered" && (!s[q.id] || s[q.id].box < 3))));
  }
  const upd = () => { $("#count").textContent = `${select().length} questions match`; };
  root.querySelectorAll("input,select").forEach(e => e.onchange = upd); upd();
  function go(mode) { let qs = select(); if (!qs.length) { App.toast("No questions match these filters"); return; } const n = +$("#n").value;
    qs = App.shuffle(qs); if (pre.weak) qs.sort((a, b) => (b.diff || 2) - (a.diff || 2)); start(qs.slice(0, n), mode === "test" ? "Timed test" : "Practice", mode); }
  $("#study").onclick = () => go("study"); $("#test").onclick = () => go("test");
})();
