(function () {
  App.renderShell("reference.html");
  const root = document.getElementById("ref"); const tab = location.hash.slice(1) || "takeaways";
  const gloss = App.DOMAINS.flatMap(D => ((window.LESSONS[D.id] || {}).glossary || []).map(([t, d]) => ({ t, d, D })));
  root.innerHTML = `<div class="page-head"><div><div class="crumbs"><a href="index.html">Home</a> / Reference</div><h1>Reference and revision</h1><p>Condensed revision material drawn from every module: the takeaways and exam traps, a searchable glossary, and flashcards. Ideal for a quick recap before a practice session or the exam itself.</p></div>
    <div class="seg">${[["takeaways", "Takeaways & traps"], ["hooks", "Memory hooks"], ["naija", "Naija lens"], ["glossary", "Glossary"], ["cards", "Flashcards"]].map(([k, l]) => `<button data-t="${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("")}</div></div><div id="body"></div>`;
  const body = document.getElementById("body");
  function takeaways() {
    body.innerHTML = `<div class="row" style="margin-bottom:14px"><select class="input" id="dsel" style="max-width:340px"><option value="0">All domains</option>${App.DOMAINS.map(D => `<option value="${D.id}">${D.id}. ${App.esc(D.name)}</option>`).join("")}</select><button class="btn secondary sm" onclick="window.print()">Print</button></div><div id="tk" class="stack"></div>`;
    const draw = () => { const d = +document.getElementById("dsel").value; document.getElementById("tk").innerHTML = App.DOMAINS.filter(D => !d || D.id === d).map(D => `<div class="card"><h2 style="color:${D.hex}">Domain ${D.id}: ${App.esc(D.name)} <span class="muted small">(${D.weight}%)</span></h2>
      ${App.modules(D.id).map(m => `<div style="border-top:1px solid var(--line);padding:12px 0"><h3><a href="module.html?id=${m.id}">${m.id} ${App.esc(m.title)}</a></h3><div class="grid g2"><div><div class="xs muted" style="font-weight:700;text-transform:uppercase">Takeaways</div><ul class="small">${(m.takeaways || []).map(t => `<li>${App.fmt(t)}</li>`).join("")}</ul></div><div><div class="xs" style="font-weight:700;text-transform:uppercase;color:var(--bad)">Exam traps</div><ul class="small">${(m.traps || []).map(t => `<li>${App.fmt(t)}</li>`).join("")}</ul></div></div></div>`).join("")}</div>`).join(""); };
    document.getElementById("dsel").onchange = draw; draw();
  }
  function glossary() {
    body.innerHTML = `<div class="card"><input class="input" id="gq" placeholder="Search ${gloss.length} terms…" style="margin-bottom:14px"><div class="tbl-wrap"><table class="tbl"><thead><tr><th style="width:26%">Term</th><th>Definition</th><th style="width:18%">Domain</th></tr></thead><tbody id="gb"></tbody></table></div></div>`;
    const draw = () => { const q = document.getElementById("gq").value.toLowerCase(); document.getElementById("gb").innerHTML = gloss.filter(g => !q || (g.t + " " + g.d).toLowerCase().includes(q)).sort((a, b) => a.t.localeCompare(b.t)).map(g => `<tr><td><b>${App.esc(g.t)}</b></td><td>${App.esc(g.d)}</td><td><span class="dot" style="background:${g.D.hex}"></span> ${App.esc(g.D.short)}</td></tr>`).join(""); };
    document.getElementById("gq").oninput = draw; draw();
  }
  function cards() {
    body.innerHTML = `<div class="row" style="margin-bottom:14px"><select class="input" id="cd" style="max-width:340px"><option value="0">All domains</option>${App.DOMAINS.map(D => `<option value="${D.id}">${App.esc(D.short)}</option>`).join("")}</select><button class="btn secondary sm" id="sh">Shuffle</button><span class="small muted">Click a card to reveal the definition. Say the answer aloud first.</span></div><div class="grid g3" id="cg"></div>`;
    let list = gloss; const draw = () => { const d = +document.getElementById("cd").value; document.getElementById("cg").innerHTML = list.filter(g => !d || g.D.id === d).map(g => `<div class="flash" tabindex="0"><div class="flash-inner"><div class="flash-face">${App.esc(g.t)}</div><div class="flash-face back">${App.esc(g.d)}</div></div></div>`).join("");
      document.querySelectorAll(".flash").forEach(f => { f.onclick = () => f.classList.toggle("flip"); f.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.classList.toggle("flip"); } }; }); };
    document.getElementById("cd").onchange = draw; document.getElementById("sh").onclick = () => { list = App.shuffle(list); draw(); }; draw();
  }
  const ic = (n, z) => window.icon ? window.icon(n, z) : "";
  function collect(kind) { return App.DOMAINS.map(D => ({ D, items: App.modules(D.id).flatMap(m => ((App.V(m.id) || {})[kind] || []).map(x => Object.assign({ mod: m }, x))) })).filter(g => g.items.length); }
  function hooks() { const G = collect("hooks"); body.innerHTML = G.length ? G.map(g => `<h2 style="color:${g.D.hex};margin-top:18px">${App.esc(g.D.name)}</h2><div class="remember-grid">${g.items.map(h => `<div class="hook-card"><div class="ic">${ic("bulb", 24)}</div><div><div class="lbl">${App.esc(h.type || "")} · <a href="module.html?id=${h.mod.id}">${h.mod.id}</a></div><div class="tt">${App.esc(h.title)}</div><div class="tx">${App.esc(h.text)}</div></div></div>`).join("")}</div>`).join("") : '<div class="card empty">Memory hooks are being added.</div>'; }
  function naija() { const G = collect("naija"); body.innerHTML = G.length ? G.map(g => `<h2 style="color:${g.D.hex};margin-top:18px">${App.esc(g.D.name)}</h2><div class="remember-grid">${g.items.map(n => `<div class="naija-card"><div class="ic">${ic(n.icon || "users", 24)}</div><div><div class="lbl"><span class="flag-ng"></span><a href="module.html?id=${n.mod.id}">${n.mod.id} ${App.esc(n.mod.title)}</a></div><div class="tt">${App.esc(n.title)}</div><div class="tx">${App.esc(n.text).replace(/&lt;(\/?)(b|i)&gt;/g, "<$1$2>")}</div></div></div>`).join("")}</div>`).join("") : '<div class="card empty">Naija lens scenarios are being added.</div>'; }
  const R = { takeaways, hooks, naija, glossary, cards };
  root.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { root.querySelectorAll("[data-t]").forEach(x => x.classList.toggle("on", x === b)); history.replaceState(null, "", "#" + b.dataset.t); R[b.dataset.t](); });
  (R[tab] || takeaways)();
})();
