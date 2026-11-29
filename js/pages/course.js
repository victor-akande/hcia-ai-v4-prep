(function () {
  App.renderShell("course.html");
  const root = document.getElementById("course"); const done = App.done();
  root.innerHTML = App.DOMAINS.map(D => {
    const mods = App.modules(D.id); const n = mods.filter(m => done[m.id]).length; const mins = mods.reduce((a, m) => a + (m.minutes || 0), 0); const s = App.domainStats(D.id);
    return `<section class="card" style="--dc:${D.hex}">
      <div class="card-h"><div class="domain-head"><span class="domain-tag" style="min-height:38px"></span><div><div class="xs muted" style="font-weight:700;text-transform:uppercase;letter-spacing:.05em">Domain ${D.id} · ${D.weight}% of the exam</div><h2 style="margin:2px 0 0">${App.esc(D.name)}</h2></div></div>
        <div class="row small muted"><span>${mods.length} modules · ${Math.round(mins / 60 * 10) / 10} h</span><span>${s.total} practice questions</span><span class="badge ${n === mods.length && n ? "ok" : ""}">${n}/${mods.length} completed</span></div></div>
      <div class="mod-list">${mods.length ? mods.map(m => `<a class="mod-item" href="module.html?id=${m.id}"><span class="mod-num">${m.id}</span><span><span class="t">${App.esc(m.title)}</span><br><span class="small muted">${App.esc((m.objectives || [])[0] || "")}</span></span><span class="row small muted"><span>${m.minutes || 45} min</span><span class="status ${done[m.id] ? "done" : ""}">${done[m.id] ? "Completed" : "Not started"}</span></span></a>`).join("") : '<p class="muted">Content for this domain is not available.</p>'}</div>
    </section>`;
  }).join("");
})();
