/* Shared helpers: domains, storage, nav, question checking. */
(function () {
  const DOMAINS = [
    { id: 1, key: "d1", name: "AI Overview", short: "AI Overview", weight: 10, color: "var(--d1)", hex: "#6d5bd0", icon: "🌍" },
    { id: 2, key: "d2", name: "Machine Learning Overview", short: "Machine Learning", weight: 20, color: "var(--d2)", hex: "#0e8f8f", icon: "📈" },
    { id: 3, key: "d3", name: "Basics of Deep Learning and Foundation Models", short: "Deep Learning & FMs", weight: 30, color: "var(--d3)", hex: "#d0533f", icon: "🧠" },
    { id: 4, key: "d4", name: "AI Development Framework", short: "AI Frameworks (PyTorch)", weight: 20, color: "var(--d4)", hex: "#2f6fd6", icon: "🔥" },
    { id: 5, key: "d5", name: "AI Business Process Overview", short: "AI Business Process", weight: 15, color: "var(--d5)", hex: "#b0721a", icon: "🏭" },
    { id: 6, key: "d6", name: "Cutting-edge AI Applications", short: "Cutting-edge Apps", weight: 5, color: "var(--d6)", hex: "#7a8b19", icon: "🚀" },
  ];
  // Questions per domain in a 60-question mock (mirrors the outline weights)
  const MOCK_SPLIT = { 1: 6, 2: 12, 3: 18, 4: 12, 5: 9, 6: 3 };

  const store = {
    get(k, d) { try { const v = localStorage.getItem("hcia4:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("hcia4:" + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem("hcia4:" + k); } catch (e) {} },
  };

  // Theme
  function applyTheme() {
    const t = store.get("theme", null);
    if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme");
  }
  applyTheme();
  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    store.set("theme", cur === "dark" ? "light" : "dark"); applyTheme();
  }

  function renderNav(active) {
    const links = [
      ["index.html", "Home"], ["learn.html", "Learn"], ["practice.html", "Practice"],
      ["review.html", "Mistakes"], ["exam.html", "Mock Exams"], ["plan.html", "Study Plan"],
    ];
    const el = document.getElementById("topbar");
    if (!el) return;
    el.className = "topbar";
    el.innerHTML = `<div class="wrap">
      <a class="logo" href="index.html"><span class="logo-mark">AI</span><span>HCIA-AI <span class="muted">V4.0 Prep</span></span></a>
      <nav class="nav" id="nav">${links.map(([h, t]) => `<a href="${h}" ${active === h ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
      <button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu">☰</button>
      <button class="icon-btn" id="themeBtn" aria-label="Toggle theme" title="Toggle light/dark">◐</button>
    </div>`;
    document.getElementById("themeBtn").onclick = toggleTheme;
    document.getElementById("menuBtn").onclick = () => document.getElementById("nav").classList.toggle("open");
    const f = document.getElementById("footer");
    if (f) {
      f.className = "site";
      f.innerHTML = `<div class="wrap">Independent study aid for the Huawei HCIA-AI V4.0 (H13-311) exam, built from the official exam outline and course topics.
      Not affiliated with or endorsed by Huawei or Pearson VUE. Practice questions are original, written in the exam's style; they are not real exam questions.</div>`;
    }
  }

  // ---- Question bank helpers ----
  window.QB = window.QB || [];
  function bank() { return window.QB; }
  function byDomain(d) { return window.QB.filter(q => q.d === d); }
  function byId(id) { return window.QB.find(q => q.id === id); }

  function norm(s) { return String(s || "").toLowerCase().replace(/[\s\-_.()'"`]+/g, "").trim(); }
  function correctSet(q) { return (q.a || []).slice().sort((a, b) => a - b); }
  // response: array of option indices (single/multi/tf) or string (fill)
  function isCorrect(q, resp) {
    if (q.t === "fill") {
      const r = norm(resp);
      return r.length > 0 && q.a.some(a => norm(a) === r);
    }
    if (!Array.isArray(resp)) return false;
    const a = correctSet(q), b = resp.slice().sort((x, y) => x - y);
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }
  function typeLabel(t) {
    return { single: "Single-choice", multi: "Multiple-choice", tf: "True or false", fill: "Fill in the blank" }[t] || t;
  }
  function optionsOf(q) { return q.t === "tf" ? ["True", "False"] : q.o; }

  // Seeded RNG (mulberry32) + shuffle
  function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(arr, r = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // Spaced repetition (Leitner): boxes 1..5, intervals in days
  const INTERVALS = [0, 0, 1, 3, 7, 14];
  function srs() { return store.get("srs", {}); }
  function recordAnswer(qid, ok) {
    const s = srs(); const now = Date.now();
    const e = s[qid] || { box: 0, seen: 0, right: 0, wrong: 0, due: 0 };
    e.seen++; if (ok) { e.right++; e.box = Math.min(5, Math.max(1, e.box) + 1); } else { e.wrong++; e.box = 1; }
    e.due = now + INTERVALS[e.box] * 864e5; e.last = now; e.lastOk = ok;
    s[qid] = e; store.set("srs", s);
  }
  function domainProgress(d) {
    const s = srs(); const qs = byDomain(d); if (!qs.length) return { seen: 0, total: 0, mastered: 0, acc: 0 };
    let seen = 0, mastered = 0, right = 0, att = 0;
    qs.forEach(q => { const e = s[q.id]; if (e) { seen++; right += e.right; att += e.seen; if (e.box >= 3) mastered++; } });
    return { seen, total: qs.length, mastered, acc: att ? Math.round(100 * right / att) : 0 };
  }

  function esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  // Allow `code` in question text
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function toast(msg, ms = 2200) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); }

  window.App = { DOMAINS, MOCK_SPLIT, store, renderNav, bank, byDomain, byId, isCorrect, typeLabel, optionsOf, rng, shuffle, srs, recordAnswer, domainProgress, esc, fmt, toast, norm, toggleTheme };
})();
