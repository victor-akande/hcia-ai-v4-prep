import { mountFigure, FIGURES } from "../figures.js";

App.renderShell("course.html");
const root = document.getElementById("reader");
const all = App.allModules();
const id = App.param("id") || (all[0] && all[0].id);
const m = all.find(x => x.id === id);

if (!m) {
  root.innerHTML = `<div class="card empty"><h2>Module not found</h2><p>Choose a module from the course.</p><a class="btn" href="course.html">Open course</a></div>`;
} else {
  const D = App.DOMAINS[m.d - 1]; const idx = all.indexOf(m); const prev = all[idx - 1], next = all[idx + 1];
  const domMods = all.filter(x => x.d === m.d); const done = App.done();
  const qs = App.byMod(m.id);
  App.store.set("lastModule", m.id);
  document.title = `Module ${m.id}: ${m.title} · HCIA-AI V4.0`;
  root.innerHTML = `
  <div class="reader">
    <aside class="aside-l"><div class="card" style="padding:12px">
      <div class="toc"><div class="grp">Domain ${D.id} · ${App.esc(D.short)}</div>
      ${domMods.map(x => `<a href="module.html?id=${x.id}" class="${x.id === m.id ? "active" : ""}">${x.id} ${App.esc(x.title)}${done[x.id] ? ' <span class="status done">✓</span>' : ""}</a>`).join("")}
      <div class="grp">Other domains</div>${App.DOMAINS.filter(x => x.id !== D.id).map(x => { const f = App.modules(x.id)[0]; return f ? `<a href="module.html?id=${f.id}">${x.id}. ${App.esc(x.short)}</a>` : ""; }).join("")}</div></div></aside>
    <article class="lesson">
      <div class="crumbs"><a href="course.html">Course</a> / Domain ${D.id}: ${App.esc(D.name)}</div>
      <div class="row" style="align-items:flex-start;justify-content:space-between"><h1 style="margin:4px 0 6px">Module ${m.id}: ${App.esc(m.title)}</h1></div>
      <div class="row small muted" style="margin-bottom:20px"><span>${m.minutes || 45} min study</span><span>·</span><span>${qs.length} practice questions</span><span>·</span><span>${D.weight}% exam weight (domain)</span>${done[m.id] ? '<span class="badge ok">Completed</span>' : ""}</div>
      <div class="obj"><h4>Learning objectives</h4><ul>${(m.objectives || []).map(o => `<li>${App.esc(o)}</li>`).join("")}</ul></div>
      <div class="lesson-body" id="lb">
        ${m.sections.map((s, i) => `<h2 id="s${i}">${App.esc(s.h)}</h2>${s.html}${s.figure && FIGURES[s.figure] ? `<div class="figure" data-fig="${s.figure}"><div class="fig-launch"><div><div class="ttl">Interactive lab: ${App.esc(FIGURES[s.figure].title)}</div><div class="small muted">${App.esc(FIGURES[s.figure].blurb)} · ${FIGURES[s.figure].steps.length} guided steps</div></div><button class="btn sm" data-open="${s.figure}">Open lab</button></div></div>` : ""}`).join("")}
        <h2 id="sum">Summary for the exam</h2>
        <div class="box takeaways"><h3>Key takeaways</h3><ul>${(m.takeaways || []).map(t => `<li>${App.fmt(t)}</li>`).join("")}</ul></div>
        <div class="box traps"><h3>Exam traps to avoid</h3><ul>${(m.traps || []).map(t => `<li>${App.fmt(t)}</li>`).join("")}</ul></div>
        ${m.workplace ? `<div class="box workplace"><h3>In the workplace</h3>${m.workplace}</div>` : ""}
        <h2 id="check">Check your understanding</h2>
        <p>Answer a short set of questions from this module before moving on. Aim for at least 80%. Questions you miss are added to your review deck.</p>
        <div id="selfcheck"><div class="row"><button class="btn" id="startCheck" ${qs.length ? "" : "disabled"}>Start self-check (${Math.min(10, qs.length)} questions)</button><a class="btn secondary" href="practice.html?mods=${m.id}">Practise all ${qs.length} module questions</a></div></div>
      </div>
      <div class="row" style="margin-top:28px;padding-top:18px;border-top:1px solid var(--line)">
        ${prev ? `<a class="btn secondary" href="module.html?id=${prev.id}">Previous: ${prev.id}</a>` : ""}<span class="spacer"></span>
        <button class="btn ${done[m.id] ? "secondary" : ""}" id="markDone">${done[m.id] ? "Mark as not completed" : "Mark module as completed"}</button>
        ${next ? `<a class="btn secondary" href="module.html?id=${next.id}">Next: ${next.id}</a>` : `<a class="btn secondary" href="exam.html">Mock exams</a>`}
      </div>
    </article>
    <aside class="aside-r"><div class="card" style="padding:12px"><div class="toc"><div class="grp">On this page</div>
      ${m.sections.map((s, i) => `<a href="#s${i}">${App.esc(s.h)}</a>`).join("")}<a href="#sum">Summary for the exam</a><a href="#check">Check your understanding</a></div></div></aside>
  </div>`;

  // figures
  // Only one lab is live at a time (each owns a WebGL context).
  let active = null, activeBox = null;
  root.querySelectorAll(".figure").forEach(f => { f.dataset.launch = f.innerHTML; });
  function closeActive() { if (active) active.dispose(); if (activeBox) activeBox.innerHTML = activeBox.dataset.launch; active = null; activeBox = null; }
  root.addEventListener("click", e => {
    const b = e.target.closest("[data-open]"); if (!b) return;
    const box = b.closest(".figure"); closeActive();
    activeBox = box; active = mountFigure(box, box.dataset.fig, { onClose: closeActive });
  });

  // self-check
  const sc = document.getElementById("startCheck");
  if (sc) sc.onclick = () => {
    const pick = App.shuffle(qs).sort((a, b) => (a.diff || 2) - (b.diff || 2)).slice(0, 10);
    const box = document.getElementById("selfcheck");
    Quiz.run(box, App.shuffle(pick), { label: `Module ${m.id} self-check`, onFinish: r => { if (r.pct >= 80 && !App.done()[m.id]) { App.setModDone(m.id, true); App.toast("Module marked as completed"); } },
      actions: [{ label: "Practise all module questions", href: `practice.html?mods=${m.id}` }, ...(next ? [{ label: `Continue to Module ${next.id}`, href: `module.html?id=${next.id}`, secondary: true }] : [])] });
  };
  document.getElementById("markDone").onclick = () => { App.setModDone(m.id, !App.done()[m.id]); location.reload(); };

  // TOC highlight
  const links = [...root.querySelectorAll(".aside-r .toc a")];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-20% 0px -70% 0px" });
  root.querySelectorAll(".lesson-body h2").forEach(h => io.observe(h));
}
