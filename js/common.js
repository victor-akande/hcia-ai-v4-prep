/* Shared app core: domains, storage, profile, header/footer, question helpers, spaced repetition, 21-day plan. */
(function () {
  const DOMAINS = [
    { id: 1, name: "AI Overview", short: "AI Overview", weight: 10, hex: "#5b5fc7" },
    { id: 2, name: "Machine Learning Overview", short: "Machine Learning", weight: 20, hex: "#0e7c86" },
    { id: 3, name: "Basics of Deep Learning and Foundation Models", short: "Deep Learning & Foundation Models", weight: 30, hex: "#c2410c" },
    { id: 4, name: "AI Development Framework", short: "AI Development Framework", weight: 20, hex: "#1f4fa3" },
    { id: 5, name: "AI Business Process Overview", short: "AI Business Process", weight: 15, hex: "#a16207" },
    { id: 6, name: "Cutting-edge AI Applications", short: "Cutting-edge Applications", weight: 5, hex: "#4d7c0f" },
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

  // ---------- Profile ----------
  function profile() { return store.get("profile", null); }
  function setProfile(p) { store.set("profile", p); }
  function dayNumber() {
    const p = profile(); if (!p || !p.start) return 1;
    const s = new Date(p.start + "T00:00:00"); const n = new Date(); n.setHours(0, 0, 0, 0);
    return Math.min(21, Math.max(1, Math.floor((n - s) / 864e5) + 1));
  }
  const initials = n => (n || "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "—";

  // ---------- Icons (inline SVG, stroke) ----------
  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  };

  function renderShell(active) {
    const links = [
      ["index.html", "Dashboard"], ["course.html", "Course"], ["plan.html", "21-Day Plan"], ["practice.html", "Practice"],
      ["review.html", "Review"], ["exam.html", "Mock Exams"], ["labs.html", "Interactive Labs"], ["reference.html", "Reference"],
    ];
    const p = profile();
    const h = document.getElementById("app-header");
    if (h) {
      h.className = "app-header";
      h.innerHTML = `<div class="container">
        <a class="brand" href="index.html"><span class="brand-mark">AI</span><span>HCIA-AI V4.0<small>Exam Preparation Programme</small></span></a>
        <nav class="nav" id="nav">${links.map(([href, t]) => `<a href="${href}" ${active === href ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
        <div class="hdr-right">
          ${p ? `<div class="user-chip"><span>Day ${dayNumber()} of 21</span><div class="avatar" title="${esc(p.name)}">${esc(initials(p.name))}</div></div>` : ""}
          <button class="icon-btn" id="themeBtn" aria-label="Toggle light or dark theme" title="Toggle theme">${ICON.sun}</button>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu">${ICON.menu}</button>
        </div></div>`;
      document.getElementById("themeBtn").onclick = toggleTheme;
      document.getElementById("menuBtn").onclick = () => document.getElementById("nav").classList.toggle("open");
    }
    const f = document.getElementById("app-footer");
    if (f) {
      f.className = "app-footer";
      f.innerHTML = `<div class="container">Independent preparation programme for the Huawei HCIA-AI V4.0 (H13-311) certification, built from the official exam outline and course topics.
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
  const optionsOf = q => q.t === "tf" ? ["True", "False"] : q.o;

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

  // ---------- 21-day plan ----------
  function plan() {
    const mods = allModules(); if (!mods.length) return [];
    const LESSON_DAYS = 14; const total = mods.reduce((a, m) => a + (m.minutes || 45), 0); const target = total / LESSON_DAYS;
    const days = []; let cur = [], acc = 0;
    mods.forEach((m, i) => {
      cur.push(m); acc += m.minutes || 45;
      const remainingMods = mods.length - i - 1, remainingDays = LESSON_DAYS - days.length - 1;
      if ((acc >= target * 0.92 && remainingDays > 0) || remainingMods < remainingDays) { days.push(cur); cur = []; acc = 0; }
    });
    if (cur.length) days.push(cur);
    const out = days.map((ms, i) => {
      const lessonMin = ms.reduce((a, m) => a + (m.minutes || 45), 0);
      const tasks = ms.map(m => ({ k: "mod:" + m.id, type: "module", id: m.id, label: `Study Module ${m.id}: ${m.title}`, min: m.minutes || 45 }));
      const n = Math.max(20, Math.min(40, Math.round((170 - lessonMin) / 2)));
      tasks.push({ k: `prac:${i + 1}`, type: "practice", mods: ms.map(m => m.id), n, label: `Practice set: ${n} questions on today's modules`, min: Math.round(n * 1.6) });
      if (i > 0) tasks.push({ k: `rev:${i + 1}`, type: "review", label: "Review due mistakes (spaced repetition)", min: 20 });
      return { day: i + 1, title: [...new Set(ms.map(m => DOMAINS[m.d - 1].short))].join(" · "), tasks };
    });
    const tail = [
      { title: "Mock Exam 1 and debrief", tasks: [{ k: "mock:1", type: "mock", m: 1, label: "Mock Exam 1 (60 questions, 90 minutes, exam conditions)", min: 90 }, { k: "debrief:1", type: "debrief", label: "Read every explanation in the score report; note your two weakest domains", min: 40 }, { k: "rev:m1", type: "review", label: "Review due mistakes", min: 30 }] },
      { title: "Targeted remediation", tasks: [{ k: "rem:1", type: "remediate", label: "Re-read the takeaways and traps for your weakest domain (Reference page)", min: 50 }, { k: "wprac:1", type: "weakpractice", label: "Practice 40 questions from your weakest domain (Analysis difficulty first)", min: 70 }, { k: "rev:r1", type: "review", label: "Review due mistakes", min: 30 }] },
      { title: "Mock Exam 2 and debrief", tasks: [{ k: "mock:2", type: "mock", m: 2, label: "Mock Exam 2", min: 90 }, { k: "debrief:2", type: "debrief", label: "Debrief: list every concept you missed and find it in the lessons", min: 50 }, { k: "rev:m2", type: "review", label: "Review due mistakes", min: 30 }] },
      { title: "Targeted remediation", tasks: [{ k: "rem:2", type: "remediate", label: "Re-study the modules behind your Mock 2 errors", min: 70 }, { k: "wprac:2", type: "weakpractice", label: "Practice 40 questions from your two weakest domains", min: 70 }, { k: "rev:r2", type: "review", label: "Review due mistakes", min: 30 }] },
      { title: "Mock Exam 3 and full-bank sweep", tasks: [{ k: "mock:3", type: "mock", m: 3, label: "Mock Exam 3", min: 90 }, { k: "sweep:1", type: "unseen", label: "Attempt any practice questions you have not yet seen", min: 60 }, { k: "rev:m3", type: "review", label: "Review due mistakes", min: 30 }] },
      { title: "Mock Exam 4 and numbers drill", tasks: [{ k: "mock:4", type: "mock", m: 4, label: "Mock Exam 4", min: 90 }, { k: "ref:1", type: "reference", label: "Reference: drill every number, date and default value in the takeaways", min: 60 }, { k: "rev:m4", type: "review", label: "Review due mistakes", min: 30 }] },
      { title: "Final review", tasks: [{ k: "ref:2", type: "reference", label: "Read all takeaways and exam traps, domain by domain", min: 90 }, { k: "rev:f", type: "review", label: "Clear the mistakes deck", min: 45 }, { k: "rest", type: "note", label: "Rest. Confirm your Pearson VUE booking, ID and test-centre route", min: 15 }] },
    ];
    tail.forEach((t, i) => out.push({ day: out.length + 1, title: t.title, tasks: t.tasks }));
    return out.slice(0, 21);
  }
  const planDone = () => store.get("planDone", {});
  function setPlanDone(k, v) { const d = planDone(); if (v) d[k] = Date.now(); else delete d[k]; store.set("planDone", d); }
  function taskLink(t) {
    switch (t.type) {
      case "module": return `module.html?id=${t.id}`;
      case "practice": return `practice.html?mods=${t.mods.join(",")}&n=${t.n}&auto=1`;
      case "review": return "review.html";
      case "mock": return "exam.html";
      case "weakpractice": return "practice.html?weak=1";
      case "unseen": return "practice.html?pool=new";
      case "reference": case "remediate": return "reference.html";
      case "debrief": return "exam.html?report=last";
      default: return null;
    }
  }

  // ---------- Misc ----------
  function esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  const fmt = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  function toast(msg, ms = 2400) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); }
  const param = k => new URLSearchParams(location.search).get(k);

  window.App = { DOMAINS, MOCK_SPLIT, PASS, store, profile, setProfile, dayNumber, initials, renderShell, bank, byDomain, byMod, byId, modules, allModules, moduleById,
    isCorrect, typeLabel, diffLabel, optionsOf, rng, shuffle, srs, recordAnswer, dueMistakes, domainStats, done, setModDone, plan, planDone, setPlanDone, taskLink, esc, fmt, toast, param, norm };
})();
