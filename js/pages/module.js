import { mountFigure, FIGURES } from "../figures.js";

App.renderShell("course.html");
const root = document.getElementById("reader");
const all = App.allModules();
const id = App.param("id") || (all[0] && all[0].id);
const m = all.find(x => x.id === id);
const ic = (n, s) => window.icon ? window.icon(n, s) : "";

function hookCard(h) { return `<div class="hook-card"><div class="ic">${ic("bulb", 24)}</div><div><div class="lbl">Memory hook · ${App.esc(h.type || "")}</div><div class="tt">${App.esc(h.title)}</div><div class="tx">${App.esc(h.text)}</div></div></div>`; }
function naijaCard(n) { const safe = App.esc(n.text).replace(/&lt;(\/?)(b|i)&gt;/g, "<$1$2>"); return `<div class="naija-card"><div class="ic">${ic(n.icon || "users", 24)}</div><div><div class="lbl"><span class="flag-ng"></span>Naija lens</div><div class="tt">${App.esc(n.title)}</div><div class="tx">${safe}</div></div></div>`; }
function picture(p) { return `<figure class="pic"><img src="${App.esc(p.src)}" alt="${App.esc(p.alt)}" loading="lazy"><figcaption>${App.esc(p.caption)}<span class="cr">Image: ${App.esc(p.credit)} · ${App.esc(p.license)} · <a href="${App.esc(p.source)}" target="_blank" rel="noopener">source</a></span></figcaption></figure>`; }
function figLauncher(f) { const F = FIGURES[f]; return `<div class="figure" data-fig="${f}"><div class="fig-launch"><div><div class="ttl">Interactive lab: ${App.esc(F.title)}</div><div class="small muted">${App.esc(F.blurb)} · ${F.steps.length} guided steps</div></div><button class="btn sm" data-open>Open lab</button></div></div>`; }

const EXTRA_LABS = { "1.4": ["timeline"], "1.5": ["timeline"], "2.2": ["mltypes"], "2.3": ["mlprocess"], "2.6": ["kfold"], "2.7": ["regression"], "2.8": ["knn"], "3.5": ["dropout"], "3.8": ["seq2seq"], "4.8": ["compression"], "5.1": ["compression"], "5.5": ["llmeval"], "5.6": ["prompting"], "6.3": ["kgraph"] };
if (!m) {
  root.innerHTML = `<div class="card empty"><h2>Topic not found</h2><p>Choose a topic from the course.</p><a class="btn" href="course.html">Open course</a></div>`;
} else {
  App.store.set("lastModule", m.id);
  const D = App.DOMAINS[m.d - 1]; const idx = all.indexOf(m); const prev = all[idx - 1], next = all[idx + 1];
  const domMods = all.filter(x => x.d === m.d); const done = App.done(); const qs = App.byMod(m.id);
  const V = App.V(m.id) || {}; const pics = App.imgs(m.id); const hero = App.heroImg(m.id);
  const placed = new Set();
  const at = i => { let h = "";
    pics.filter(p => p !== hero && p.after === i).forEach(p => { h += picture(p); placed.add(p); });
    (V.naija || []).filter(n => n.after === i).forEach(n => { h += naijaCard(n); placed.add(n); });
    (V.hooks || []).filter(x => x.after === i).forEach(x => { h += hookCard(x); placed.add(x); });
    return h; };
  document.title = `${m.id} ${m.title} · HCIA-AI V4.0 Revision`;
  document.documentElement.style.setProperty("--dc", D.hex);
  const sectionsHTML = m.sections.map((s, i) => `<h2 id="s${i}">${App.esc(s.h)}</h2>${s.html}${s.figure && FIGURES[s.figure] ? figLauncher(s.figure) : ""}${at(i)}`).join("");
  const leftovers = [...pics.filter(p => p !== hero && !placed.has(p)).map(picture), ...(V.naija || []).filter(n => !placed.has(n)).map(naijaCard), ...(V.hooks || []).filter(h => !placed.has(h)).map(hookCard)];

  root.innerHTML = `
  <div class="reader">
    <aside class="aside-l"><div class="card" style="padding:12px">
      <div class="toc"><div class="grp">Domain ${D.id} · ${App.esc(D.short)}</div>
      ${domMods.map(x => `<a href="module.html?id=${x.id}" class="${x.id === m.id ? "active" : ""}">${x.id} ${App.esc(x.title)}${done[x.id] ? ' <span class="status done">✓</span>' : ""}</a>`).join("")}
      <div class="grp">Other domains</div>${App.DOMAINS.filter(x => x.id !== D.id).map(x => { const f = App.modules(x.id)[0]; return f ? `<a href="module.html?id=${f.id}">${x.id}. ${App.esc(x.short)}</a>` : ""; }).join("")}</div></div></aside>
    <article>
      <div class="m-hero">
        <div class="txt"><div class="kicker">Domain ${D.id} · ${App.esc(D.name)} · ${D.weight}% of the exam</div><h1>${m.id} ${App.esc(m.title)}</h1>
          ${V.tagline ? `<div class="tag">${App.esc(V.tagline)}</div>` : ""}
          <div class="meta"><span>${m.minutes || 45} min read</span><span>${qs.length} practice questions</span>${(V.hooks || []).length ? `<span>${V.hooks.length} memory hooks</span>` : ""}${done[m.id] ? "<span>Studied</span>" : ""}</div></div>
        <div class="pic">${hero ? `<img src="${App.esc(hero.src)}" alt="${App.esc(hero.alt)}">` : `<div class="art">${ic(D.art, 120)}</div>`}</div>
      </div>
      ${hero ? `<p class="xs muted" style="margin:-14px 0 18px">${App.esc(hero.caption)} Image: ${App.esc(hero.credit)} · ${App.esc(hero.license)} · <a href="${App.esc(hero.source)}" target="_blank" rel="noopener">source</a></p>` : ""}
      ${(V.glance || []).length ? `<div class="vh">At a glance</div><div class="glance">${V.glance.map(c => `<div class="gcard"><div class="ic">${ic(c.icon)}</div><b>${App.esc(c.title)}</b><p>${App.esc(c.text)}</p></div>`).join("")}</div>` : ""}
      ${V.flow ? `<div class="vh">${App.esc(V.flow.title || "The process")}</div><div class="flowstrip">${V.flow.steps.map((s, k) => `<div class="st" style="--k:${k / Math.max(1, V.flow.steps.length - 1)}"><i>${k + 1}</i>${App.esc(s)}</div>`).join("")}</div>` : ""}
      ${V.compare ? `<div class="vh">${App.esc(V.compare.title || "Compare")}</div><div style="overflow-x:auto"><table class="cmp"><tr>${V.compare.cols.map(c => `<th>${App.esc(c)}</th>`).join("")}</tr>${V.compare.rows.map(r => `<tr>${r.map(c => `<td>${App.esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>` : ""}
      ${(() => { const used = new Set(m.sections.map(s => s.figure).filter(Boolean)); const extra = (EXTRA_LABS[m.id] || []).filter(f => FIGURES[f] && !used.has(f)); return extra.length ? `<div class="vh">Interactive labs for this topic</div>${extra.map(figLauncher).join("")}` : ""; })()}
      <div class="lesson">
        <div class="obj"><h4>By the end of this topic you can</h4><ul>${(m.objectives || []).map(o => `<li>${App.esc(o)}</li>`).join("")}</ul></div>
        <div class="lesson-body" id="lb">
          ${sectionsHTML}
          <h2 id="sum">Remember it</h2>
          ${leftovers.length ? `<div class="remember-grid">${leftovers.join("")}</div>` : ""}
          <div class="box takeaways"><h3>Key takeaways</h3><ul>${(m.takeaways || []).map(t => `<li>${App.fmt(t)}</li>`).join("")}</ul></div>
          <div class="box traps"><h3>Exam traps to avoid</h3><ul>${(m.traps || []).map(t => `<li>${App.fmt(t)}</li>`).join("")}</ul></div>
          ${m.workplace ? `<div class="naija-card"><div class="ic">${ic("bank", 24)}</div><div><div class="lbl"><span class="flag-ng"></span>In a Nigerian workplace</div><div class="tx">${m.workplace}</div></div></div>` : ""}
          <h2 id="check">Check your understanding</h2>
          <p>Answer a short set of questions from this topic. Aim for at least 80%. Anything you miss goes into your review deck.</p>
          <div id="selfcheck"><div class="row"><button class="btn" id="startCheck" ${qs.length ? "" : "disabled"}>Start self-check (${Math.min(10, qs.length)} questions)</button><a class="btn secondary" href="practice.html?mods=${m.id}&auto=1&n=40">Practise all ${qs.length} questions</a></div></div>
        </div>
        <div class="row" style="margin-top:28px;padding-top:18px;border-top:1px solid var(--line)">
          ${prev ? `<a class="btn secondary" href="module.html?id=${prev.id}">Previous: ${prev.id}</a>` : ""}<span class="spacer"></span>
          <button class="btn ${done[m.id] ? "secondary" : ""}" id="markDone">${done[m.id] ? "Mark as not studied" : "Mark topic as studied"}</button>
          ${next ? `<a class="btn secondary" href="module.html?id=${next.id}">Next: ${next.id}</a>` : `<a class="btn secondary" href="exam.html">Mock exams</a>`}
        </div>
      </div>
    </article>
    <aside class="aside-r"><div class="card" style="padding:12px"><div class="toc"><div class="grp">On this page</div>
      ${m.sections.map((s, i) => `<a href="#s${i}">${App.esc(s.h)}</a>`).join("")}<a href="#sum">Remember it</a><a href="#check">Check your understanding</a></div></div></aside>
  </div>`;

  let active = null, activeBox = null;
  root.querySelectorAll(".figure").forEach(f => { f.dataset.launch = f.innerHTML; });
  function closeActive() { if (active) active.dispose(); if (activeBox) activeBox.innerHTML = activeBox.dataset.launch; active = null; activeBox = null; }
  root.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (!b) return; const box = b.closest(".figure"); closeActive(); activeBox = box; active = mountFigure(box, box.dataset.fig, { onClose: closeActive }); });

  const sc = document.getElementById("startCheck");
  if (sc) sc.onclick = () => {
    const pick = App.shuffle(qs).slice(0, 10);
    Quiz.run(document.getElementById("selfcheck"), pick, { label: `${m.id} self-check`, onFinish: r => { if (r.pct >= 80 && !App.done()[m.id]) { App.setModDone(m.id, true); App.toast("Topic marked as studied"); } },
      actions: [{ label: "Practise all topic questions", href: `practice.html?mods=${m.id}&auto=1&n=40` }, ...(next ? [{ label: `Continue to ${next.id}`, href: `module.html?id=${next.id}`, secondary: true }] : [])] });
  };
  document.getElementById("markDone").onclick = () => { App.setModDone(m.id, !App.done()[m.id]); location.reload(); };
  const links = [...root.querySelectorAll(".aside-r .toc a")];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-20% 0px -70% 0px" });
  root.querySelectorAll(".lesson-body h2").forEach(h => io.observe(h));
}
