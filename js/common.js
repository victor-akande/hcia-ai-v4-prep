/* Shared app core: domains, storage, profile, header/footer, question helpers, spaced repetition. */
(function () {
  const DOMAINS = [
    { id: 1, name: "AI Overview", short: "AI Overview", weight: 10, art: "globe", hex: "#5b5fc7" },
    { id: 2, name: "Machine Learning Overview", short: "Machine Learning", weight: 20, art: "chart", hex: "#0e7c86" },
    { id: 3, name: "Basics of Deep Learning and Foundation Models", short: "Deep Learning & Foundation Models", weight: 30, art: "brain", hex: "#c2410c" },
    { id: 4, name: "AI Development Framework", short: "AI Development Framework", weight: 20, art: "code", hex: "#1f4fa3" },
    { id: 5, name: "AI Business Process Overview", short: "AI Business Process", weight: 15, art: "factory", hex: "#a16207" },
    { id: 6, name: "Cutting-edge AI Applications", short: "Cutting-edge Applications", weight: 5, art: "rocket", hex: "#4d7c0f" },
  ];
  const MOCK_SPLIT = { 1: 6, 2: 12, 3: 18, 4: 12, 5: 9, 6: 3 };
  const PASS = 600;

  const store = {
    get(k, d) { try { const v = localStorage.getItem("hcia4:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("hcia4:" + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem("hcia4:" + k); } catch (e) {} },
  };

  // ---------- Theme ----------
  function applyTheme() { const t = store.get("theme", null); if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); }
  applyTheme();
  function toggleTheme() { const cur = document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); store.set("theme", cur === "dark" ? "light" : "dark"); applyTheme(); }

  // ---------- Icons (inline SVG, stroke) ----------
  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  };

  function renderShell(active) {
    const links = [
      ["index.html", "Home"], ["course.html", "Course"], ["labs.html", "Interactive Labs"], ["practice.html", "Practice"],
      ["review.html", "Review"], ["exam.html", "Mock Exams"], ["reference.html", "Reference"],
    ];
    const h = document.getElementById("app-header");
    if (h) {
      h.className = "app-header";
      h.innerHTML = `<div class="container">
        <a class="brand" href="index.html"><span class="brand-mark">AI</span><span>HCIA-AI V4.0<small>Visual Revision</small></span></a>
        <nav class="nav" id="nav">${links.map(([href, t]) => `<a href="${href}" ${active === href ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
        <div class="hdr-right">
          <button class="icon-btn" id="themeBtn" aria-label="Toggle light or dark theme" title="Toggle theme">${ICON.sun}</button>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu">${ICON.menu}</button>
        </div></div>`;
      document.getElementById("themeBtn").onclick = toggleTheme;
      document.getElementById("menuBtn").onclick = () => document.getElementById("nav").classList.toggle("open");
    }
    const f = document.getElementById("app-footer");
    if (f) {
      f.className = "app-footer";
      f.innerHTML = `<div class="container">Independent revision site for the Huawei HCIA-AI V4.0 (H13-311) certification, built from the official exam outline and course topics.
      Not affiliated with or endorsed by Huawei or Pearson VUE. All practice and mock questions are original and are not real exam questions. Your progress is stored in this browser only.</div>`;
    }
  }

  // ---------- Content access ----------
  window.QB = window.QB || []; window.MOCKQB = window.MOCKQB || []; window.LESSONS = window.LESSONS || {};
  const bank = () => window.QB;
  const byDomain = d => window.QB.filter(q => q.d === d);
  const byMod = m => window.QB.filter(q => q.mod === m);
  const byId = id => window.QB.find(q => q.id === id) || window.MOCKQB.find(q => q.id === id);
  function modules(d) {
    const L = window.LESSONS[d]; if (!L) return [];
    return L.modules.slice().sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
  }
  function allModules() { return DOMAINS.flatMap(D => modules(D.id).map(m => Object.assign({ d: D.id }, m))); }
  function moduleById(id) { return allModules().find(m => m.id === id); }

  // ---------- Questions ----------
  function norm(s) { return String(s || "").toLowerCase().replace(/[\s\-_.()'"`,]+/g, "").trim(); }
  function isCorrect(q, resp) {
    if (q.t === "fill") { const r = norm(resp); return r.length > 0 && q.a.some(a => norm(a) === r); }
    if (!Array.isArray(resp)) return false;
    const a = q.a.slice().sort((x, y) => x - y), b = resp.slice().sort((x, y) => x - y);
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }
  const typeLabel = t => ({ single: "Single-choice", multi: "Multiple-choice", tf: "True or false", fill: "Fill in the blank" }[t] || t);
  const diffLabel = d => ({ 1: "Recall", 2: "Application", 3: "Analysis" }[d] || "");
  const optionsOf = q => q.t === "tf" ? ["True", "False"] : (q.o || []);

  function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(arr, r = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ---------- Spaced repetition (Leitner) ----------
  const INTERVALS = [0, 0, 1, 3, 7, 14];
  const srs = () => store.get("srs", {});
  function recordAnswer(qid, ok) {
    const s = srs(); const now = Date.now();
    const e = s[qid] || { box: 0, seen: 0, right: 0, wrong: 0, due: 0 };
    e.seen++; if (ok) { e.right++; e.box = Math.min(5, Math.max(1, e.box) + 1); } else { e.wrong++; e.box = 1; }
    e.due = now + INTERVALS[e.box] * 864e5; e.last = now; e.lastOk = ok;
    s[qid] = e; store.set("srs", s);
  }
  function dueMistakes() { const s = srs(), now = Date.now(); return bank().filter(q => s[q.id] && s[q.id].wrong > 0 && s[q.id].box < 5 && s[q.id].due <= now); }
  function domainStats(d) {
    const s = srs(); const qs = byDomain(d); let seen = 0, right = 0, att = 0, mastered = 0;
    qs.forEach(q => { const e = s[q.id]; if (e) { seen++; right += e.right; att += e.seen; if (e.box >= 3) mastered++; } });
    return { total: qs.length, seen, mastered, acc: att ? Math.round(100 * right / att) : null };
  }

  // ---------- Module completion ----------
  const done = () => store.get("modsDone", {});
  function setModDone(id, v) { const d = done(); if (v) d[id] = Date.now(); else delete d[id]; store.set("modsDone", d); }

  // ---------- Misc ----------
  function esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  const fmt = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  function toast(msg, ms = 2400) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); }
  const param = k => new URLSearchParams(location.search).get(k);

  const V = id => (window.VISUALS || {})[id] || null; const imgs = id => (window.IMAGES || {})[id] || []; const heroImg = id => { const a = imgs(id); return a.find(x => x.hero) || a[0] || null; };
  window.App = { V, imgs, heroImg, DOMAINS, MOCK_SPLIT, PASS, store,  renderShell, bank, byDomain, byMod, byId, modules, allModules, moduleById,
    isCorrect, typeLabel, diffLabel, optionsOf, rng, shuffle, srs, recordAnswer, dueMistakes, domainStats, done, setModDone, esc, fmt, toast, param, norm };
})();
