(function () {
  App.renderShell("plan.html");
  const root = document.getElementById("plan"); const plan = App.plan(); const done = App.planDone(); const day = App.dayNumber(); const p = App.profile();
  const total = plan.reduce((a, d) => a + d.tasks.length, 0), n = plan.reduce((a, d) => a + d.tasks.filter(t => done[t.k]).length, 0);
  const start = p && p.start ? new Date(p.start + "T00:00:00") : null;
  root.innerHTML = `<div class="page-head"><div><div class="crumbs"><a href="index.html">Dashboard</a> / 21-day plan</div><h1>21-day study plan</h1>
      <p>About three hours a day. Days 1–14 cover all 43 modules, each followed by a practice set on that day's material. Days 15–21 alternate full mock exams with targeted remediation, ending with a final review. Tick tasks as you finish them.</p></div>
      <div style="min-width:240px"><div class="row small" style="justify-content:space-between"><span>Plan progress</span><b>${n}/${total} tasks</b></div><div class="bar" style="margin-top:6px"><span style="width:${total ? 100 * n / total : 0}%"></span></div></div></div>
    <div class="card" style="padding:0">${plan.map(d => { const all = d.tasks.every(t => done[t.k]); const mins = d.tasks.reduce((a, t) => a + t.min, 0); const date = start ? new Date(start.getTime() + (d.day - 1) * 864e5).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }) : "";
      return `<div class="day ${d.day === day ? "today" : ""} ${all ? "done" : ""}" id="day${d.day}"><div class="num">Day ${d.day}<small>${date}</small></div><div><div style="font-weight:600;margin-bottom:6px">${App.esc(d.title)}${d.day === day ? ' <span class="badge brand">Today</span>' : ""}</div>
        ${d.tasks.map(t => { const h = App.taskLink(t); return `<label class="task"><input type="checkbox" data-k="${t.k}" ${done[t.k] ? "checked" : ""}><span>${h ? `<a href="${h}">${App.esc(t.label)}</a>` : App.esc(t.label)}<span class="mins">${t.min} min</span></span></label>`; }).join("")}</div>
        <div class="small muted">${Math.floor(mins / 60)}h ${mins % 60}m</div></div>`; }).join("")}</div>`;
  root.querySelectorAll("[data-k]").forEach(c => c.onchange = () => App.setPlanDone(c.dataset.k, c.checked));
  const t = document.getElementById("day" + day); if (t && day > 2) setTimeout(() => t.scrollIntoView({ block: "center" }), 50);
})();
