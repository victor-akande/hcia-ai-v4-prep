/* Shared question runner for practice sets, module self-checks and mistakes review.
   Modes: "study" (feedback after each answer) and "test" (feedback at the end). */
(function () {
  function optionOrder(q, r) { const n = App.optionsOf(q).length; return q.t === "tf" ? [0, 1] : App.shuffle([...Array(n).keys()], r); }

  function questionHTML(q, order, idx, total, label, mode) {
    const D = App.DOMAINS[q.d - 1]; const opts = App.optionsOf(q); const it = q.t === "multi" ? "checkbox" : "radio";
    return `<div class="row" style="margin-bottom:10px"><span class="muted small">${App.esc(label)} · Question ${idx + 1} of ${total}</span><span class="spacer"></span><button class="btn sm secondary" data-act="quit">${mode === "test" ? "Submit set" : "End session"}</button></div>
      <div class="bar" style="margin-bottom:14px"><span style="width:${100 * idx / total}%"></span></div>
      <div class="card qcard">
        <div class="qmeta"><span class="badge" style="border-color:transparent;background:${D.hex}1a;color:${D.hex}">${App.esc(D.short)}</span>${q.mod ? `<span class="badge">Module ${q.mod}</span>` : ""}<span class="badge">${App.typeLabel(q.t)}</span>${q.diff ? `<span class="badge">${App.diffLabel(q.diff)}</span>` : ""}${q.t === "multi" ? '<span class="badge warn">Select all that apply</span>' : ""}</div>
        <div class="qtext">${App.fmt(q.q)}</div>
        ${q.code ? `<pre><code>${App.esc(q.code)}</code></pre>` : ""}
        ${q.t === "fill" ? `<input class="fill-input" id="fill" autocomplete="off" spellcheck="false" placeholder="Type your answer">` :
          `<div class="opts">${order.map((oi, k) => `<label class="opt" data-oi="${oi}"><input type="${it}" name="opt" value="${oi}"><span class="letter">${String.fromCharCode(65 + k)}.</span><span>${App.fmt(opts[oi])}</span></label>`).join("")}</div>`}
        <div class="row" style="margin-top:16px"><button class="btn" data-act="go">${mode === "test" ? (idx + 1 < total ? "Save and next" : "Save and finish") : "Check answer"}</button>${mode === "test" && idx > 0 ? '<button class="btn secondary" data-act="prev">Previous</button>' : ""}</div>
        <div data-fb></div></div>`;
  }

  function explainHTML(q, order, resp, ok) {
    const opts = App.optionsOf(q); const L = {}; order.forEach((oi, k) => L[oi] = String.fromCharCode(65 + k));
    const why = q.t === "fill" ? `<p class="small"><b>Accepted answer${q.a.length > 1 ? "s" : ""}:</b> ${q.a.map(App.esc).join(" / ")}${resp ? ` · <span class="muted">You wrote: ${App.esc(resp)}</span>` : ""}</p>`
      : `<ul class="why">${order.map(oi => `<li class="${q.a.includes(oi) ? "r" : "x"}"><b>${L[oi]}. ${App.fmt(opts[oi])}${q.a.includes(oi) ? " (correct)" : ""}</b>${App.esc(q.x[oi])}</li>`).join("")}</ul>`;
    const ans = q.t === "fill" ? "" : `<div class="small">Correct answer: <b>${q.a.map(i => L[i]).sort().join(", ")}</b></div>`;
    return `<div class="explain"><div class="verdict ${ok ? "ok" : "bad"}">${ok ? "Correct" : "Incorrect"}</div>${ans}${why}
      <div class="keyidea"><b>Key idea.</b> ${App.esc(q.e)}</div><div class="ref">${App.esc(q.ref || "")}${q.mod ? ` · <a href="module.html?id=${q.mod}">Open Module ${q.mod}</a>` : ""}</div></div>`;
  }

  function readResp(root, q) { if (q.t === "fill") return root.querySelector("#fill").value; return [...root.querySelectorAll(".opt input:checked")].map(i => +i.value); }
  function hasResp(q, r) { return q.t === "fill" ? String(r || "").trim().length > 0 : r && r.length > 0; }

  function run(root, qs, opts = {}) {
    const mode = opts.mode || "study"; const label = opts.label || "Practice"; const r = App.rng(Date.now() & 0xffffff);
    const S = { i: 0, orders: qs.map(q => optionOrder(q, r)), resp: {}, results: {} };
    function show() {
      const q = qs[S.i]; const order = S.orders[S.i];
      root.innerHTML = `<div style="max-width:880px;margin:0 auto">${questionHTML(q, order, S.i, qs.length, label, mode)}</div>`;
      const prev = S.resp[S.i];
      if (prev !== undefined) { if (q.t === "fill") root.querySelector("#fill").value = prev; else root.querySelectorAll(".opt input").forEach(i => { if (prev.includes(+i.value)) { i.checked = true; i.closest(".opt").classList.add("sel"); } }); }
      root.querySelectorAll(".opt input").forEach(inp => inp.onchange = () => root.querySelectorAll(".opt").forEach(l => l.classList.toggle("sel", l.querySelector("input").checked)));
      const fill = root.querySelector("#fill"); if (fill) { fill.focus(); fill.onkeydown = e => { if (e.key === "Enter") root.querySelector('[data-act="go"]').click(); }; }
      let answered = false;
      root.querySelector('[data-act="quit"]').onclick = () => finish();
      const pv = root.querySelector('[data-act="prev"]'); if (pv) pv.onclick = () => { S.resp[S.i] = readResp(root, q); S.i--; show(); };
      root.querySelector('[data-act="go"]').onclick = () => {
        if (mode === "test") { S.resp[S.i] = readResp(root, q); if (S.i + 1 < qs.length) { S.i++; show(); } else finish(); return; }
        if (answered) { S.i++; if (S.i >= qs.length) finish(); else show(); return; }
        const resp = readResp(root, q); if (!hasResp(q, resp)) { App.toast("Select or type an answer first"); return; }
        const ok = App.isCorrect(q, resp); answered = true; S.resp[S.i] = resp; S.results[S.i] = ok; App.recordAnswer(q.id, ok);
        if (q.t !== "fill") root.querySelectorAll(".opt").forEach(l => { const oi = +l.dataset.oi, isA = q.a.includes(oi), ch = resp.includes(oi); l.classList.remove("sel"); if (isA && ch) l.classList.add("correct"); else if (ch) l.classList.add("wrong"); else if (isA) l.classList.add("missed"); l.querySelector("input").disabled = true; });
        else root.querySelector("#fill").disabled = true;
        root.querySelector("[data-fb]").innerHTML = explainHTML(q, order, q.t === "fill" ? resp : null, ok);
        const b = root.querySelector('[data-act="go"]'); b.textContent = S.i + 1 < qs.length ? "Next question" : "See results"; b.focus();
      };
    }
    function finish() {
      if (mode === "test") qs.forEach((q, i) => { if (S.resp[i] !== undefined && hasResp(q, S.resp[i])) { const ok = App.isCorrect(q, S.resp[i]); S.results[i] = ok; App.recordAnswer(q.id, ok); } else if (S.resp[i] !== undefined || i <= S.i) { S.results[i] = false; } });
      const idxs = Object.keys(S.results).map(Number); const right = idxs.filter(i => S.results[i]).length;
      const byMod = {}; idxs.forEach(i => { const m = qs[i].mod || "—"; byMod[m] = byMod[m] || { n: 0, ok: 0 }; byMod[m].n++; if (S.results[i]) byMod[m].ok++; });
      const pct = idxs.length ? Math.round(100 * right / idxs.length) : 0;
      root.innerHTML = `<div style="max-width:880px;margin:0 auto" class="stack">
        <div class="card"><div class="card-h"><h2>${App.esc(label)}: results</h2><span class="badge ${pct >= 80 ? "ok" : pct >= 60 ? "warn" : "bad"}">${pct}%</span></div>
          <div class="grid g3"><div class="kpi"><span class="label">Correct</span><span class="value">${right} / ${idxs.length}</span></div>
          <div class="kpi"><span class="label">Accuracy</span><span class="value">${pct}%</span><span class="sub">Aim for 85%+ before moving on</span></div>
          <div class="kpi"><span class="label">Added to review</span><span class="value">${idxs.length - right}</span><span class="sub">Scheduled by spaced repetition</span></div></div></div>
        <div class="card"><h3>By module</h3><div class="bars">${Object.entries(byMod).sort().map(([m, v]) => `<div class="barrow"><span class="bl">${m === "—" ? "Other" : `<a href="module.html?id=${m}">Module ${m}</a>`}</span><div class="bar"><span style="width:${100 * v.ok / v.n}%"></span></div><b>${v.ok}/${v.n}</b></div>`).join("")}</div></div>
        ${mode === "test" ? `<div class="card"><h3>Answer review</h3>${qs.map((q, i) => S.results[i] === undefined ? "" : `<details style="border-top:1px solid var(--line);padding:10px 0"><summary style="cursor:pointer"><b style="color:${S.results[i] ? "var(--ok)" : "var(--bad)"}">${S.results[i] ? "Correct" : "Incorrect"}</b> · Q${i + 1}. ${App.fmt(q.q).slice(0, 160)}</summary><div style="margin-top:8px"><div class="qtext">${App.fmt(q.q)}</div>${q.code ? `<pre><code>${App.esc(q.code)}</code></pre>` : ""}${explainHTML(q, S.orders[i], q.t === "fill" ? S.resp[i] : null, S.results[i])}</div></details>`).join("")}</div>` : ""}
        <div class="row">${(opts.actions || []).map(a => `<a class="btn ${a.secondary ? "secondary" : ""}" href="${a.href}">${App.esc(a.label)}</a>`).join("")}</div></div>`;
      if (opts.onFinish) opts.onFinish({ right, total: idxs.length, pct });
    }
    show();
  }
  window.Quiz = { run, explainHTML };
})();
