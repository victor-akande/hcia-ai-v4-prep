(function () {
  App.renderShell("index.html");
  const root = document.getElementById("dash");
  const p = App.profile();
  const today = new Date().toISOString().slice(0, 10);

  if (!p) {
    root.innerHTML = `<div class="grid" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:24px;align-items:start">
      <div class="card" style="padding:32px">
        <span class="badge brand">HCIA-AI V4.0 · Exam code H13-311</span>
        <h1 style="margin-top:14px;font-size:1.9rem">A structured 21-day programme to pass HCIA-AI V4.0</h1>
        <p class="muted" style="font-size:1.02rem">This programme is built for working professionals with about three hours a day. It covers every topic in the official outline through full study notes, guided interactive labs, about 600 exam-standard practice questions and four timed mock exams that run under Pearson VUE-style conditions.</p>
        <div class="grid g2" style="margin-top:18px">
          <div><b>Learn</b><p class="small muted">43 modules across the six exam domains, with worked examples, takeaways and the traps examiners set.</p></div>
          <div><b>Practise</b><p class="small muted">Single-choice, multiple-choice, true/false and fill-in-the-blank items at recall, application and analysis level.</p></div>
          <div><b>Retain</b><p class="small muted">Spaced repetition schedules every question you miss until you have it right several times.</p></div>
          <div><b>Simulate</b><p class="small muted">Four separate 60-question, 90-minute mock exams with a full score report by domain.</p></div>
        </div>
      </div>
      <div class="card" style="padding:28px">
        <h2>Set up your programme</h2>
        <p class="small muted">Your details stay in this browser and are used to personalise the plan.</p>
        <div class="stack">
          <label class="field">Full name<input class="input" id="pName" autocomplete="name"></label>
          <label class="field">Programme start date<input class="input" type="date" id="pStart" value="${today}"></label>
          <label class="field">Planned exam date (optional)<input class="input" type="date" id="pExam"></label>
          <button class="btn block" id="pGo">Start the programme</button>
          <p class="small" id="pErr" style="color:var(--bad)"></p>
        </div>
      </div></div>
      <div class="card" style="margin-top:20px"><h3>Exam at a glance</h3><div class="grid g4">
        <div class="kpi"><span class="label">Duration</span><span class="value">90 min</span></div>
        <div class="kpi"><span class="label">Pass mark</span><span class="value">600 / 1000</span></div>
        <div class="kpi"><span class="label">Question types</span><span class="value" style="font-size:1rem;font-weight:600">True/false, single-choice, multiple-choice, fill-in-the-blank</span></div>
        <div class="kpi"><span class="label">Languages</span><span class="value" style="font-size:1rem;font-weight:600">English, Chinese</span></div></div></div>`;
    document.getElementById("pGo").onclick = () => {
      const name = document.getElementById("pName").value.trim().replace(/\s+/g, " ");
      if (name.length < 3) { document.getElementById("pErr").textContent = "Please enter your full name."; return; }
      App.setProfile({ name, start: document.getElementById("pStart").value || today, exam: document.getElementById("pExam").value || null });
      location.reload();
    };
    return;
  }

  const day = App.dayNumber(); const plan = App.plan(); const pd = App.planDone(); const doneMods = App.done();
  const mods = App.allModules(); const nDone = mods.filter(m => doneMods[m.id]).length;
  const srs = App.srs(); const ents = Object.values(srs); const att = ents.reduce((a, e) => a + e.seen, 0), right = ents.reduce((a, e) => a + e.right, 0);
  const seenQ = App.bank().filter(q => srs[q.id]).length;
  const hist = App.store.get("examHistory", []); const avg = hist.length ? Math.round(hist.reduce((a, h) => a + h.score, 0) / hist.length) : null; const best = hist.reduce((m, h) => Math.max(m, h.score), 0);
  const due = App.dueMistakes().length;
  const todayPlan = plan[day - 1];
  const next = mods.find(m => !doneMods[m.id]);
  const daysToExam = p.exam ? Math.ceil((new Date(p.exam + "T00:00:00") - new Date()) / 864e5) : null;
  // readiness: weighted mastery
  const readiness = Math.round(App.DOMAINS.reduce((a, D) => { const s = App.domainStats(D.id); return a + D.weight * (s.total ? s.mastered / s.total : 0); }, 0));

  root.innerHTML = `
    <div class="page-head"><div><h1>Welcome back, ${App.esc(p.name.split(" ")[0])}</h1><p>Day ${day} of 21${daysToExam !== null ? ` · ${daysToExam >= 0 ? daysToExam + " day(s) to your exam" : "exam date passed"}` : ""}. ${todayPlan ? `Today's focus: <b>${App.esc(todayPlan.title)}</b>.` : ""}</p></div>
      <div class="row">${next ? `<a class="btn" href="module.html?id=${next.id}">Continue: Module ${next.id}</a>` : `<a class="btn" href="exam.html">Take a mock exam</a>`}<a class="btn secondary" href="plan.html">View full plan</a></div></div>
    <div class="grid g4" style="margin-bottom:16px">
      <div class="card"><div class="kpi"><span class="label">Course progress</span><span class="value">${mods.length ? Math.round(100 * nDone / mods.length) : 0}%</span><span class="sub">${nDone} of ${mods.length} modules completed</span></div><div class="bar" style="margin-top:10px"><span style="width:${mods.length ? 100 * nDone / mods.length : 0}%"></span></div></div>
      <div class="card"><div class="kpi"><span class="label">Practice accuracy</span><span class="value">${att ? Math.round(100 * right / att) + "%" : "–"}</span><span class="sub">${seenQ} of ${App.bank().length} questions attempted</span></div></div>
      <div class="card"><div class="kpi"><span class="label">Mock exams</span><span class="value">${avg !== null ? avg : "–"}</span><span class="sub">${hist.length ? `Average of ${hist.length} attempt(s) · best ${best}` : "Not attempted yet · pass mark 600"}</span></div></div>
      <div class="card"><div class="kpi"><span class="label">Exam readiness</span><span class="value">${readiness}%</span><span class="sub">Weighted share of questions mastered</span></div><div class="bar" style="margin-top:10px"><span style="width:${readiness}%;background:var(--accent)"></span></div></div>
    </div>
    <div class="split">
      <div class="card"><div class="card-h"><h2>Today · Day ${day}</h2>${todayPlan ? `<span class="badge">${todayPlan.tasks.reduce((a, t) => a + t.min, 0)} min planned</span>` : ""}</div>
        ${todayPlan ? `<div>${todayPlan.tasks.map(t => { const href = App.taskLink(t); return `<label class="task" style="padding:8px 0;border-bottom:1px solid var(--line)"><input type="checkbox" data-k="${t.k}" ${pd[t.k] ? "checked" : ""}><span style="flex:1">${href ? `<a href="${href}">${App.esc(t.label)}</a>` : App.esc(t.label)}<span class="mins">${t.min} min</span></span></label>`; }).join("")}</div>` : `<p class="muted">Lesson content is loading or unavailable.</p>`}
        ${due ? `<div class="row" style="margin-top:14px"><span class="badge warn">${due} question(s) due for review</span><a class="btn sm secondary" href="review.html">Review now</a></div>` : ""}
      </div>
      <div class="card"><div class="card-h"><h2>Domain readiness</h2><a class="small" href="course.html">Course</a></div>
        <div class="bars">${App.DOMAINS.map(D => { const s = App.domainStats(D.id); const pct = s.total ? Math.round(100 * s.mastered / s.total) : 0; return `<div><div class="row small" style="justify-content:space-between;margin-bottom:4px"><span><span class="dot" style="background:${D.hex}"></span> ${App.esc(D.short)} <span class="muted">· ${D.weight}%</span></span><span class="muted">${s.acc !== null ? s.acc + "% acc" : "not started"}</span></div><div class="bar"><span style="width:${pct}%;background:${D.hex}"></span></div></div>`; }).join("")}</div>
        <p class="xs muted" style="margin-top:12px">A question counts as mastered after you answer it correctly on at least two separate review cycles.</p></div>
    </div>
    ${hist.length ? `<div class="card" style="margin-top:16px"><div class="card-h"><h2>Mock exam history</h2><a class="small" href="exam.html">All mock exams</a></div><div class="tbl-wrap"><table class="tbl"><tr><th>Date</th><th>Exam</th><th>Score</th><th>Result</th><th>Integrity events</th></tr>${hist.slice(-6).reverse().map(h => `<tr><td>${new Date(h.at).toLocaleDateString()}</td><td>Mock ${h.mock}</td><td><b>${h.score}</b></td><td>${h.score >= App.PASS ? '<span class="badge ok">Pass</span>' : '<span class="badge bad">Below pass</span>'}</td><td>${h.viol}</td></tr>`).join("")}</table></div></div>` : ""}
    <div class="row" style="margin-top:16px"><button class="btn ghost sm" id="reset">Change name or dates</button></div>`;
  root.querySelectorAll("[data-k]").forEach(c => c.onchange = () => App.setPlanDone(c.dataset.k, c.checked));
  document.getElementById("reset").onclick = () => {
    const n = prompt("Full name", p.name); if (n === null) return;
    const s = prompt("Programme start date (YYYY-MM-DD)", p.start); if (s === null) return;
    const e = prompt("Exam date (YYYY-MM-DD, optional)", p.exam || ""); if (e === null) return;
    App.setProfile({ name: n.trim() || p.name, start: /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : p.start, exam: /^\d{4}-\d{2}-\d{2}$/.test(e) ? e : null }); location.reload();
  };
})();
