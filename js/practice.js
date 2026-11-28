/* Practice & Mistakes (spaced repetition) modes. Instant feedback with per-option reasoning. */
(function () {
  const isReview = document.body.dataset.mode === "review";
  const root = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  let session = null;

  function chips(name, items, checked) {
    return `<div style="display:flex;flex-wrap:wrap;gap:8px">${items.map(([v, l]) => `<label class="pill" style="cursor:pointer;padding:7px 12px"><input type="checkbox" name="${name}" value="${v}" ${checked.includes(v) ? "checked" : ""} style="accent-color:var(--brand)"> ${l}</label>`).join("")}</div>`;
  }

  function setup() {
    if (isReview) return startReview();
    const pre = params.get("d") ? [params.get("d")] : App.DOMAINS.map(d => String(d.id));
    root.innerHTML = `<div class="card" style="max-width:820px;margin:24px auto">
      <h1>Practice questions</h1>
      <p class="muted">You get feedback straight away, with the reason each option is right or wrong. Every answer feeds your spaced-repetition deck.</p>
      <h3 style="margin-top:18px">Domains</h3>${chips("dom", App.DOMAINS.map(d => [String(d.id), `${d.icon} ${d.short} (${App.byDomain(d.id).length})`]), pre)}
      <h3 style="margin-top:18px">Question types</h3>${chips("type", [["single", "Single-choice"], ["multi", "Multiple-choice"], ["tf", "True/False"], ["fill", "Fill in the blank"]], ["single", "multi", "tf", "fill"])}
      <h3 style="margin-top:18px">Which questions</h3>
      <div style="display:flex;flex-wrap:wrap;gap:16px">
        <label class="check"><input type="radio" name="pool" value="all" checked> All</label>
        <label class="check"><input type="radio" name="pool" value="new"> Not yet attempted</label>
        <label class="check"><input type="radio" name="pool" value="weak"> Ones I got wrong</label>
      </div>
      <h3 style="margin-top:18px">How many</h3>
      <select class="txt" id="count"><option value="10">10</option><option value="20" selected>20</option><option value="40">40</option><option value="9999">All matching</option></select>
      <div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="go">Start practice</button><a class="btn secondary" href="review.html">Review due mistakes</a></div>
      <p class="small muted" id="msg"></p></div>`;
    document.getElementById("go").onclick = () => {
      const doms = [...root.querySelectorAll('input[name=dom]:checked')].map(i => +i.value);
      const types = [...root.querySelectorAll('input[name=type]:checked')].map(i => i.value);
      const pool = root.querySelector('input[name=pool]:checked').value; const n = +document.getElementById("count").value;
      const s = App.srs();
      let qs = App.bank().filter(q => doms.includes(q.d) && types.includes(q.t));
      if (pool === "new") qs = qs.filter(q => !s[q.id]);
      if (pool === "weak") qs = qs.filter(q => s[q.id] && s[q.id].wrong > 0 && s[q.id].box < 4);
      if (!qs.length) { document.getElementById("msg").textContent = "No questions match those filters."; return; }
      start(App.shuffle(qs).slice(0, n), "Practice");
    };
  }

  function startReview() {
    const s = App.srs(); const now = Date.now();
    const due = App.bank().filter(q => s[q.id] && s[q.id].wrong > 0 && s[q.id].box < 5 && s[q.id].due <= now).sort((a, b) => s[a.id].due - s[b.id].due);
    const upcoming = App.bank().filter(q => s[q.id] && s[q.id].wrong > 0 && s[q.id].box < 5 && s[q.id].due > now);
    if (!due.length) {
      root.innerHTML = `<div class="card" style="max-width:720px;margin:24px auto;text-align:center"><div style="font-size:3rem">🎉</div><h1>No mistakes due</h1>
      <p class="muted">${upcoming.length ? `${upcoming.length} question(s) are scheduled for later review (Leitner boxes: same day → 1 → 3 → 7 → 14 days).` : "Every question you have missed has been mastered, or you haven't missed any yet."}</p>
      <a class="btn" href="practice.html">Practise more</a></div>`;
      return;
    }
    start(due.slice(0, 30), "Mistakes review");
  }

  function start(qs, label) {
    session = { qs, i: 0, label, results: [], r: App.rng(Date.now() & 0xffff) };
    show();
  }

  function show() {
    const S = session; const q = S.qs[S.i]; const D = App.DOMAINS[q.d - 1];
    const opts = App.optionsOf(q);
    const order = q.t === "tf" ? opts.map((_, i) => i) : App.shuffle(opts.map((_, i) => i), S.r);
    S.order = order; S.answered = false;
    const inputType = q.t === "multi" ? "checkbox" : "radio";
    root.innerHTML = `<div style="max-width:860px;margin:20px auto">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
        <span class="muted small">${S.label} · Question ${S.i + 1} of ${S.qs.length}</span>
        <button class="btn sm secondary" id="quit">End session</button></div>
      <div class="progress" style="--dc:${D.hex};margin-bottom:14px"><span style="width:${100 * S.i / S.qs.length}%"></span></div>
      <div class="card qcard">
        <div class="qmeta"><span class="tag" style="background:${D.hex};color:#fff">${D.icon} ${D.short}</span><span class="tag">${App.typeLabel(q.t)}</span>${q.t === "multi" ? '<span class="tag">Select ALL that apply</span>' : ""}</div>
        <div class="qtext">${App.fmt(q.q)}</div>
        ${q.t === "fill" ? `<input class="fill-input" id="fill" autocomplete="off" placeholder="Type your answer">` :
          `<div class="opts">${order.map((oi, k) => `<label class="opt" data-oi="${oi}"><input type="${inputType}" name="opt" value="${oi}"><span class="letter">${String.fromCharCode(65 + k)}.</span><span>${App.fmt(opts[oi])}</span></label>`).join("")}</div>`}
        <div style="margin-top:16px;display:flex;gap:10px"><button class="btn" id="submit">Check answer</button></div>
        <div id="fb"></div>
      </div></div>`;
    root.querySelectorAll(".opt input").forEach(inp => inp.onchange = () => root.querySelectorAll(".opt").forEach(l => l.classList.toggle("sel", l.querySelector("input").checked)));
    document.getElementById("quit").onclick = finish;
    const fill = document.getElementById("fill"); if (fill) { fill.focus(); fill.onkeydown = e => { if (e.key === "Enter") document.getElementById("submit").click(); }; }
    document.getElementById("submit").onclick = () => S.answered ? next() : check();
  }

  function check() {
    const S = session; const q = S.qs[S.i];
    let resp;
    if (q.t === "fill") resp = document.getElementById("fill").value;
    else resp = [...root.querySelectorAll(".opt input:checked")].map(i => +i.value);
    if ((q.t === "fill" && !String(resp).trim()) || (q.t !== "fill" && !resp.length)) { App.toast("Choose an answer first"); return; }
    const ok = App.isCorrect(q, resp); S.answered = true; S.results.push({ q, ok });
    App.recordAnswer(q.id, ok);
    const opts = App.optionsOf(q);
    if (q.t !== "fill") {
      root.querySelectorAll(".opt").forEach(l => { const oi = +l.dataset.oi; const isAns = q.a.includes(oi); const chosen = resp.includes(oi);
        l.classList.remove("sel"); if (isAns && chosen) l.classList.add("correct"); else if (chosen && !isAns) l.classList.add("wrong"); else if (isAns) l.classList.add("missed"); l.querySelector("input").disabled = true; });
    } else document.getElementById("fill").disabled = true;
    const letters = {}; S.order.forEach((oi, k) => letters[oi] = String.fromCharCode(65 + k));
    const why = q.t === "fill" ? `<p><b>Accepted answer${q.a.length > 1 ? "s" : ""}:</b> ${q.a.map(App.esc).join(" / ")}</p>`
      : `<ul class="why">${S.order.map(oi => `<li class="${q.a.includes(oi) ? "r" : "x"}"><b>${letters[oi]}. ${App.esc(opts[oi])}</b>${App.esc(q.x[oi])}</li>`).join("")}</ul>`;
    const correctTxt = q.t === "fill" ? "" : `Correct answer: <b>${q.a.map(i => letters[i]).sort().join(", ")}</b>`;
    document.getElementById("fb").innerHTML = `<div class="explain"><div class="verdict ${ok ? "ok" : "bad"}">${ok ? "✔ Correct" : "✘ Not quite"}</div>
      <div>${correctTxt}</div>${why}<div class="hook" style="margin-top:12px"><span class="ic">💡</span><div><b>Key idea</b>${App.esc(q.e)}</div></div>
      <div class="ref">Source: ${App.esc(q.ref)}</div></div>`;
    const b = document.getElementById("submit"); b.textContent = S.i + 1 < S.qs.length ? "Next question →" : "See results"; b.focus();
  }

  function next() { session.i++; if (session.i >= session.qs.length) finish(); else show(); }

  function finish() {
    const S = session; const res = S.results; const right = res.filter(r => r.ok).length;
    const byD = App.DOMAINS.map(d => { const rr = res.filter(r => r.q.d === d.id); return { d, n: rr.length, ok: rr.filter(r => r.ok).length }; }).filter(x => x.n);
    root.innerHTML = `<div class="card" style="max-width:820px;margin:24px auto">
      <h1>${S.label}: results</h1>
      <div class="grid c3"><div class="stat"><span class="v">${right}/${res.length}</span><span class="l">correct</span></div>
      <div class="stat"><span class="v">${res.length ? Math.round(100 * right / res.length) : 0}%</span><span class="l">accuracy</span></div>
      <div class="stat"><span class="v">${res.filter(r => !r.ok).length}</span><span class="l">added to Mistakes deck</span></div></div>
      <h3 style="margin-top:20px">By domain</h3>
      <div class="bars">${byD.map(x => `<div class="barrow"><span class="bl">${x.d.icon} ${x.d.short}</span><div class="track"><span style="width:${100 * x.ok / x.n}%;background:${x.d.hex}"></span></div><b>${x.ok}/${x.n}</b></div>`).join("")}</div>
      <div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="${isReview ? "review.html" : "practice.html"}">${isReview ? "Review again" : "New practice set"}</a><a class="btn secondary" href="review.html">Mistakes deck</a><a class="btn secondary" href="learn.html">Back to revision</a></div></div>`;
  }

  setup();
})();
