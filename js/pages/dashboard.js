(function () {
  App.renderShell("index.html");
  const root = document.getElementById("dash");
  const mods = App.allModules(); const done = App.done();
  const srs = App.srs(); const ents = Object.values(srs); const att = ents.reduce((a, e) => a + e.seen, 0), right = ents.reduce((a, e) => a + e.right, 0);
  const hist = App.store.get("examHistory", []); const best = hist.reduce((m, h) => Math.max(m, h.score), 0);
  const due = App.dueMistakes().length; const last = App.moduleById(App.store.get("lastModule", "")) || null;
  const nDone = mods.filter(m => done[m.id]).length;

  function ring(pct, color, size = 64) { const r = size / 2 - 6, c = 2 * Math.PI * r;
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="7"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * pct / 100} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/><text x="50%" y="54%" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">${pct}%</text></svg>`; }

  const labs = [["attention", "Self-attention", "How a Transformer decides which words matter"], ["cnn", "Convolution & pooling", "Kernels, stride, padding and feature maps"], ["gradient", "Gradient descent", "BGD, SGD, momentum and Adam on a loss surface"],
    ["confusion", "Confusion matrix", "Precision, recall, F1 and the threshold"], ["lora", "LoRA fine-tuning", "Why training 0.39% of the weights is enough"], ["parallel", "Parallel training", "Data, tensor and pipeline parallelism"]];

  root.innerHTML = `
  <section class="card" style="padding:32px;margin-bottom:18px;background:linear-gradient(135deg,var(--surface) 55%,var(--brand-50))">
    <div class="split" style="align-items:center">
      <div>
        <span class="badge brand">HCIA-AI V4.0 · Exam code H13-311</span>
        <h1 style="margin:14px 0 8px;font-size:2rem">Revise HCIA-AI visually, at your own pace</h1>
        <p class="muted" style="font-size:1.02rem;max-width:62ch">Every topic in the official outline is explained with study notes, worked examples and interactive labs that show how each idea works. Test yourself with exam-standard questions, revisit what you miss, and sit full mock exams when you feel ready. There is no schedule to follow; start anywhere.</p>
        <div class="row" style="margin-top:16px">${last ? `<a class="btn" href="module.html?id=${last.id}">Continue: ${last.id} ${App.esc(last.title)}</a>` : `<a class="btn" href="course.html">Browse the topics</a>`}<a class="btn secondary" href="labs.html">Explore the labs</a><a class="btn secondary" href="practice.html">Practise questions</a></div>
      </div>
      ${(() => { const pics = mods.map(x => App.heroImg(x.id)).filter(Boolean); if (pics.length < 4) return ""; const pick = [0, 1, 2, 3].map(k => pics[Math.floor(k * pics.length / 4)]);
        return `<div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:130px 130px;gap:8px;border-radius:14px;overflow:hidden">${pick.map(p => `<img src="${App.esc(p.src)}" alt="${App.esc(p.alt)}" style="width:100%;height:100%;object-fit:cover;background:#fff">`).join("")}</div>`; })() || `<div class="grid g2" style="gap:12px">`}
      ${mods.some(x => App.heroImg(x.id)) && mods.filter(x => App.heroImg(x.id)).length >= 4 ? "<div hidden>" : ""}
        <div class="kpi card flat"><span class="label">Exam length</span><span class="value">90 min</span></div>
        <div class="kpi card flat"><span class="label">Pass mark</span><span class="value">600<span class="muted small"> / 1000</span></span></div>
        <div class="kpi card flat"><span class="label">Question types</span><span class="sub" style="color:var(--text)">True/false, single-choice, multiple-choice, fill-in-the-blank</span></div>
        <div class="kpi card flat"><span class="label">In this site</span><span class="sub" style="color:var(--text)">${mods.length} topics · ${App.bank().length} questions · 4 mock exams</span></div>
      </div>
    </div>
  </section>

  <section class="card" style="margin-bottom:18px">
    <div class="card-h"><h2>What the exam covers</h2><span class="small muted">Share of exam marks by domain</span></div>
    <div style="display:flex;height:40px;border-radius:8px;overflow:hidden;margin-bottom:18px">${App.DOMAINS.map(D => `<a href="#dom${D.id}" title="${App.esc(D.name)}: ${D.weight}%" style="flex:${D.weight};background:${D.hex};color:#fff;display:grid;place-items:center;font-weight:700;font-size:.85rem;text-decoration:none">${D.weight}%</a>`).join("")}</div>
    <div class="grid g3">${App.DOMAINS.map(D => { const ms = App.modules(D.id); const s = App.domainStats(D.id); const pct = s.total ? Math.round(100 * s.mastered / s.total) : 0; const first = ms[0];
      const th = ms.map(x => App.heroImg(x.id)).find(Boolean);
      return `<a id="dom${D.id}" class="card flat" href="${first ? `module.html?id=${first.id}` : "course.html"}" style="display:grid;grid-template-columns:64px 1fr;gap:14px;align-items:center;color:var(--text);text-decoration:none;border-left:4px solid ${D.hex}">
        ${ring(pct, D.hex)}<div><div class="xs muted" style="font-weight:700;text-transform:uppercase;letter-spacing:.04em">Domain ${D.id} · ${D.weight}%</div><div style="font-weight:650;margin:2px 0 4px">${App.esc(D.name)}</div>
        <div class="small muted">${ms.length} topics · ${s.total} questions${s.acc !== null ? ` · ${s.acc}% accuracy` : ""}</div>${th ? `<img src="${App.esc(th.src)}" alt="" loading="lazy" style="margin-top:8px;width:100%;height:90px;object-fit:cover;border-radius:8px;background:#fff">` : ""}</div></a>`; }).join("")}</div>
    <p class="xs muted" style="margin:12px 0 0">Rings show the share of each domain's questions you have mastered (answered correctly on repeated reviews).</p>
  </section>

  <section style="margin-bottom:18px">
    <div class="card-h"><h2>See it working: featured interactive labs</h2><a class="small" href="labs.html">All interactive labs</a></div>
    <div class="grid g3">${labs.map(([id, t, d], i) => { const D = App.DOMAINS[[2, 2, 2, 1, 4, 4][i]]; return `<a class="card" href="labs.html#${id}" style="color:var(--text);text-decoration:none;display:flex;gap:14px;align-items:flex-start">
      <span style="width:44px;height:44px;border-radius:10px;background:${D.hex}1f;color:${D.hex};display:grid;place-items:center;flex:none"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12v10M12 12L3 7"/></svg></span>
      <span><b>${t}</b><br><span class="small muted">${d}</span></span></a>`; }).join("")}</div>
  </section>

  <section class="grid g4" style="margin-bottom:18px">
    <a class="card" href="course.html" style="color:var(--text);text-decoration:none"><div class="kpi"><span class="label">Topics studied</span><span class="value">${nDone} / ${mods.length}</span><span class="sub">Open the course</span></div></a>
    <a class="card" href="practice.html" style="color:var(--text);text-decoration:none"><div class="kpi"><span class="label">Practice accuracy</span><span class="value">${att ? Math.round(100 * right / att) + "%" : "–"}</span><span class="sub">${att} answers so far</span></div></a>
    <a class="card" href="review.html" style="color:var(--text);text-decoration:none"><div class="kpi"><span class="label">Due for review</span><span class="value">${due}</span><span class="sub">Questions you missed earlier</span></div></a>
    <a class="card" href="exam.html" style="color:var(--text);text-decoration:none"><div class="kpi"><span class="label">Best mock score</span><span class="value">${best || "–"}</span><span class="sub">${hist.length ? `${hist.length} attempt(s)` : "PC only · 60 questions"}</span></div></a>
  </section>

  <section class="card">
    <h2>Ways to revise</h2>
    <div class="grid g4">
      <div><b>Read a topic</b><p class="small muted">Full notes with worked examples, the traps examiners set, and a short self-check at the end.</p><a class="small" href="course.html">Course</a></div>
      <div><b>Watch a concept</b><p class="small muted">Step through an interactive lab, adjust the settings and watch the calculation change.</p><a class="small" href="labs.html">Interactive labs</a></div>
      <div><b>Test yourself</b><p class="small muted">Filter by domain, topic, type and difficulty. Every option comes with an explanation.</p><a class="small" href="practice.html">Practice</a></div>
      <div><b>Quick recap</b><p class="small muted">All takeaways, exam traps, a searchable glossary and flashcards on one page.</p><a class="small" href="reference.html">Reference</a></div>
    </div>
  </section>`;
})();
