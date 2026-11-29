(function () {
  App.renderShell("review.html");
  const root = document.getElementById("review"); const s = App.srs(); const now = Date.now();
  const due = App.dueMistakes().sort((a, b) => s[a.id].due - s[b.id].due);
  const later = App.bank().filter(q => s[q.id] && s[q.id].wrong > 0 && s[q.id].box < 5 && s[q.id].due > now);
  const boxes = [1, 2, 3, 4, 5].map(b => App.bank().filter(q => s[q.id] && s[q.id].box === b).length);
  root.innerHTML = `<div class="page-head"><div><div class="crumbs"><a href="index.html">Dashboard</a> / Review</div><h1>Spaced-repetition review</h1><p>Every question you answer incorrectly enters this deck. A correct answer moves it to the next box and it returns after a longer gap (same day, then 1, 3, 7 and 14 days); a wrong answer sends it back to box 1. Clear your due questions every day before new practice.</p></div></div>
    <div class="grid g4" style="margin-bottom:16px">
      <div class="card"><div class="kpi"><span class="label">Due now</span><span class="value">${due.length}</span></div></div>
      <div class="card"><div class="kpi"><span class="label">Scheduled later</span><span class="value">${later.length}</span></div></div>
      ${boxes.map((n, i) => i < 2 ? "" : "").join("")}
      <div class="card"><div class="kpi"><span class="label">Mastered (box 3+)</span><span class="value">${boxes[2] + boxes[3] + boxes[4]}</span></div></div>
      <div class="card"><div class="kpi"><span class="label">Learning (box 1–2)</span><span class="value">${boxes[0] + boxes[1]}</span></div></div>
    </div>
    <div id="q">${due.length ? `<div class="card"><div class="card-h"><h2>${due.length} question(s) due</h2><button class="btn" id="go">Start review${due.length > 40 ? " (first 40)" : ""}</button></div>
      <div class="bars">${App.DOMAINS.map(D => { const n = due.filter(q => q.d === D.id).length; return n ? `<div class="barrow"><span class="bl">${App.esc(D.short)}</span><div class="bar"><span style="width:${100 * n / due.length}%;background:${D.hex}"></span></div><b>${n}</b></div>` : ""; }).join("")}</div></div>`
      : `<div class="card empty"><h2>Nothing is due</h2><p>${later.length ? `${later.length} question(s) are scheduled for later review.` : "You have no missed questions in the deck yet."}</p><a class="btn" href="practice.html">Practise new questions</a></div>`}</div>`;
  const b = document.getElementById("go");
  if (b) b.onclick = () => Quiz.run(document.getElementById("q"), due.slice(0, 40), { label: "Review", actions: [{ label: "Back to review", href: "review.html" }, { label: "Practice", href: "practice.html", secondary: true }] });
})();
