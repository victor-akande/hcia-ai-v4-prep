(function () {
  App.renderShell("course.html");
  const root = document.getElementById("course"); const done = App.done(); const ic = (n, s) => window.icon ? window.icon(n, s) : "";
  root.innerHTML = App.DOMAINS.map(D => {
    const mods = App.modules(D.id); const n = mods.filter(m => done[m.id]).length; const s = App.domainStats(D.id);
    return `<section class="card" style="--dc:${D.hex};border-top:4px solid ${D.hex}">
      <div class="card-h"><div class="row" style="gap:14px"><span style="width:48px;height:48px;border-radius:12px;background:${D.hex}1f;color:${D.hex};display:grid;place-items:center">${ic(D.art, 26)}</span>
        <div><div class="xs muted" style="font-weight:700;text-transform:uppercase;letter-spacing:.05em">Domain ${D.id} · ${D.weight}% of the exam</div><h2 style="margin:2px 0 0">${App.esc(D.name)}</h2></div></div>
        <div class="row small muted"><span>${mods.length} topics</span><span>${s.total} questions</span><span class="badge ${n === mods.length && n ? "ok" : ""}">${n}/${mods.length} studied</span></div></div>
      <div class="mod-grid">${mods.map(m => { const h = App.heroImg(m.id); const V = App.V(m.id);
        return `<a class="mod-card" href="module.html?id=${m.id}"><div class="th">${h ? `<img src="${App.esc(h.src)}" alt="" loading="lazy">` : `<div class="art">${ic(D.art, 54)}</div>`}<span class="n">${m.id}</span></div>
          <div class="bd"><b>${App.esc(m.title)}</b><span>${App.esc(V && V.tagline ? V.tagline : (m.objectives || [])[0] || "")}</span><span>${m.minutes || 45} min · ${App.byMod(m.id).length} questions${done[m.id] ? ' · <b style="color:var(--ok)">Studied</b>' : ""}</span></div></a>`; }).join("")}</div>
    </section>`;
  }).join("");
})();
