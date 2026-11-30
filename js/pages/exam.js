/* Mock exam simulator — PC only, Pearson VUE-style, with integrity monitoring and telemetry. */
(function () {
  const LIMIT_SEC = 90 * 60, NQ = 60, PASS = 600, MAX_MAJOR = 5, IDLE_MS = 5 * 60 * 1000;
  App.renderShell("exam.html");
  const root = document.getElementById("exam");
  const T = window.TELEMETRY || {};

  // ---------- Device gate ----------
  function deviceCheck() {
    const ua = navigator.userAgent || ""; const reasons = [];
    const uaMobile = /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle|BlackBerry|Opera Mini|IEMobile|webOS/i.test(ua);
    const uadMobile = navigator.userAgentData && navigator.userAgentData.mobile;
    const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    const finePointer = matchMedia("(pointer: fine)").matches || matchMedia("(any-pointer: fine)").matches;
    if (uaMobile || uadMobile) reasons.push("This looks like a phone or tablet browser.");
    if (iPadOS) reasons.push("This looks like an iPad.");
    if (!finePointer) reasons.push("No mouse or trackpad was detected.");
    if (screen.width < 1024 || screen.height < 600) reasons.push(`Your screen is ${screen.width}×${screen.height}. At least 1024×600 is needed.`);
    if (!document.documentElement.requestFullscreen) reasons.push("This browser doesn't support full-screen mode.");
    return reasons;
  }
  function deviceInfo() {
    const ua = navigator.userAgent;
    const os = /Windows NT 10/.test(ua) ? "Windows 10/11" : /Windows/.test(ua) ? "Windows" : /Mac OS X/.test(ua) ? "macOS" : /CrOS/.test(ua) ? "ChromeOS" : /Linux/.test(ua) ? "Linux" : "Other";
    const browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Other";
    return { type: "Desktop/Laptop", os, browser, userAgent: ua.slice(0, 300), screen: `${screen.width}x${screen.height}`, viewport: `${innerWidth}x${innerHeight}`,
      pixelRatio: devicePixelRatio || 1, cpuCores: navigator.hardwareConcurrency || null, memoryGB: navigator.deviceMemory || null, touchPoints: navigator.maxTouchPoints || 0,
      language: navigator.language, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, extendedDisplay: screen.isExtended === true };
  }

  // ---------- Mock composition (fixed per mock, weighted by outline) ----------
  function mockQuestions(m) {
    return window.MOCKQB.filter(q => q.m === m).sort((a, b) => a.d - b.d).map(q => q.id);
  }

  // ---------- State ----------
  const SKEY = "examSession";
  let S = null; // active session
  function save() { try { sessionStorage.setItem("hcia4:" + SKEY, JSON.stringify(S)); } catch (e) {} }
  function load() { try { return JSON.parse(sessionStorage.getItem("hcia4:" + SKEY)); } catch (e) { return null; } }
  function clear() { try { sessionStorage.removeItem("hcia4:" + SKEY); } catch (e) {} }
  const now = () => Date.now();
  const elapsed = () => Math.round((now() - S.startedAt) / 1000);
  const fmtT = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`; };

  // ---------- Screens ----------
  function blocked(reasons) {
    root.innerHTML = `<div class="container"><div class="card" style="max-width:720px;margin:40px auto;text-align:center">
      <h1>The mock exam runs only on a PC</h1>
      <p class="muted">Like the real Pearson VUE exam, the simulator needs a desktop or laptop with a keyboard, a mouse or trackpad, and full-screen mode.</p>
      <ul class="stack" style="padding-left:1.2em" style="text-align:left;margin:16px 0">${reasons.map(r => `<li>${App.esc(r)}</li>`).join("")}</ul>
      <p class="muted">Everything else (visual revision, 3D models, practice questions, mistakes review) works on your phone.</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="course.html">Go to the course</a><a class="btn secondary" href="practice.html">Practice questions</a></div></div></div>`;
  }

  function lobby() {
    const hist = App.store.get("examHistory", []);
    root.innerHTML = `<div class="container page">
      <h1>Mock exams</h1>
      <p class="muted" style="max-width:72ch">Each mock has 60 questions in 90 minutes, the same as the real HCIA-AI V4.0 exam. Questions are spread by the outline weights (6 / 12 / 18 / 12 / 9 / 3) and use all four question types. Each question is worth the same; the pass mark is 600/1000. Multiple-choice questions are marked all-or-nothing.</p>
      <div class="grid g2" style="margin-top:16px">${[1, 2, 3, 4].map(m => { const h = hist.filter(x => x.mock === m); const best = h.reduce((a, x) => Math.max(a, x.score), 0);
        return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">Mock Exam ${m}</h2>${h.length ? `<span class="badge ${best >= PASS ? "ok" : "bad"}">Best ${best}</span>` : `<span class="badge">Not attempted</span>`}</div>
        <p class="muted small" style="margin:8px 0 14px">60 questions · 90 minutes · ${h.length} attempt(s)</p><button class="btn" data-m="${m}">Begin check-in</button></div>`; }).join("")}</div>
      ${hist.length ? `<div class="card" style="margin-top:20px"><h3>Your attempts on this device</h3><div class="tbl-wrap"><table class="tbl"><tr><th>Date</th><th>Mock</th><th>Score</th><th>Result</th><th>Time</th><th>Violations</th></tr>
      ${hist.slice().reverse().map(h => `<tr><td>${new Date(h.at).toLocaleString()}</td><td>${h.mock}</td><td><b>${h.score}</b></td><td>${h.score >= PASS ? "Pass" : "Below pass"}</td><td>${fmtT(h.dur)}</td><td>${h.viol}</td></tr>`).join("")}</table></div></div>` : ""}
    </div>`;
    root.querySelectorAll("[data-m]").forEach(b => b.onclick = () => checkin(+b.dataset.m));
  }

  const NG_STATES = ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"];
  const OUTSIDE = "Outside Nigeria";
  const clean = v => String(v || "").trim().replace(/\s+/g, " ");
  function checkin(m) {
    const P = App.store.get("candidateProfile", {}) || {};
    let fn = P.firstName || "", ln = P.lastName || "";
    if (!fn && !ln) { const parts = clean(P.name || App.store.get("candidateName", "")).split(" "); fn = parts.length > 1 ? parts.slice(0, -1).join(" ") : parts[0] || ""; ln = parts.length > 1 ? parts[parts.length - 1] : ""; }
    const d = new Date(), today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const req = '<span style="color:var(--danger)" aria-hidden="true"> *</span>', opt = '<span class="muted" style="font-weight:400"> (optional)</span>';
    root.innerHTML = `<div class="container"><div class="card" style="max-width:760px;margin:28px auto">
      <span class="badge">Step 1 of 3 · Candidate check-in</span><h1 style="margin-top:10px">Mock Exam ${m}</h1>
      <div class="grid g2" style="margin-top:12px;gap:12px">
        <label class="field"><span>First name${req}</span><input class="input" id="cfirst" maxlength="40" value="${App.esc(fn)}" autocomplete="given-name" required></label>
        <label class="field"><span>Last name${req}</span><input class="input" id="clast" maxlength="40" value="${App.esc(ln)}" autocomplete="family-name" required></label>
      </div>
      <label class="field" style="margin-top:12px"><span>Organisation or employer${req}</span><input class="input" id="corg" maxlength="120" value="${App.esc(P.organisation || "")}" autocomplete="organization" required placeholder="e.g. your bank, university, ministry or company; or Self-employed / Student"></label>
      <div class="grid g2" style="margin-top:12px;gap:12px">
        <label class="field"><span>State${req}</span><select class="input" id="cstate"><option value="">Choose your state…</option>${[...NG_STATES, OUTSIDE].map(x => `<option ${P.state === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
        <label class="field"><span>City or town${req}</span><input class="input" id="ccity" maxlength="60" value="${App.esc(P.city || "")}" autocomplete="address-level2" placeholder="e.g. Ikeja"></label>
      </div>
      <label class="field" id="ccountryWrap" style="margin-top:12px;${P.state === OUTSIDE ? "" : "display:none"}"><span>Country${req}</span><input class="input" id="ccountry" maxlength="60" value="${App.esc(P.state === OUTSIDE ? P.country || "" : "")}" autocomplete="country-name"></label>
      <label class="field" style="margin-top:12px;max-width:340px"><span>When do you plan to sit the real HCIA-AI exam?${opt}</span><input class="input" type="date" id="cdate" min="${today}" max="${d.getFullYear() + 3}-12-31" value="${App.esc(P.plannedExamDate && P.plannedExamDate >= today ? P.plannedExamDate : "")}"></label>
      <div style="margin-top:20px;display:flex;gap:10px"><button class="btn" id="next">Continue</button><button class="btn secondary" id="back">Back</button></div><p class="small" id="err" style="color:var(--danger)"></p>
      <p class="xs muted" style="margin:14px 0 0;line-height:1.5">By continuing, you agree that your details above, device and browser information, timings, results and exam-security events are sent to the site owner for this practice exam. Your report is also shown to you at the end.</p></div></div>`;
    const $ = id => document.getElementById(id);
    $("cstate").onchange = () => { $("ccountryWrap").style.display = $("cstate").value === OUTSIDE ? "" : "none"; };
    $("back").onclick = lobby;
    $("next").onclick = () => {
      const err = t => { $("err").textContent = t; };
      const firstName = clean($("cfirst").value), lastName = clean($("clast").value), organisation = clean($("corg").value), state = $("cstate").value, city = clean($("ccity").value);
      const country = state === OUTSIDE ? clean($("ccountry").value) : "Nigeria";
      let plannedExamDate = $("cdate").value || "";
      const word = v => v.length >= 1 && /\p{L}/u.test(v);
      if (!word(firstName)) return err("Enter your first name.");
      if (!word(lastName)) return err("Enter your last name.");
      if (organisation.length < 2 || !/\p{L}/u.test(organisation)) return err("Enter your organisation or employer (or Self-employed / Student).");
      if (!state) return err("Choose your state, or Outside Nigeria.");
      if (city.length < 2 || !/\p{L}/u.test(city)) return err("Enter your city or town.");
      if (country.length < 2 || !/\p{L}/u.test(country)) return err("Enter your country.");
      if (plannedExamDate && (!/^\d{4}-\d{2}-\d{2}$/.test(plannedExamDate) || plannedExamDate < today)) return err("Choose a planned exam date from today onwards, or leave it blank.");
      const name = `${firstName} ${lastName}`;
      const cand = { name, firstName, lastName, organisation, state: state === OUTSIDE ? "" : state, city, country, plannedExamDate };
      App.store.set("candidateName", name); App.store.set("candidateProfile", { ...cand, state });
      rules(m, cand);
    };
  }

  function rules(m, cand) { const name = cand.name;
    root.innerHTML = `<div class="container"><div class="card" style="max-width:820px;margin:28px auto">
      <span class="badge">Step 2 of 3 · Exam rules (Pearson VUE-style conditions)</span><h1 style="margin-top:10px">Before you begin</h1>
      <ul class="stack" style="padding-left:1.2em">
        <li>The exam runs in <b>full screen</b>. Pressing Esc, switching tabs or windows, or minimising the browser is logged as a <b>violation</b>.</li>
        <li>Copying, pasting, right-clicking, printing, screenshot keys and developer tools are blocked, and each attempt is logged.</li>
        <li>Use <b>one monitor only</b>. Close other apps, chat tools and notes. You may not leave your seat or talk to anyone.</li>
        <li>After <b>${MAX_MAJOR} major violations</b> the exam ends automatically and is marked as terminated for misconduct.</li>
        <li>The 90-minute timer can't be paused. Reloading the page doesn't reset it, and each reload is logged. When time runs out, the exam is submitted automatically.</li>
        <li>You may flag questions and come back to them from the Review screen until you choose <b>End Exam</b>.</li>
        <li>This is a practice simulator: its questions are original, written in Huawei's style, not real exam questions.</li>
      </ul>
      <label class="check" style="margin-top:12px"><input type="checkbox" id="agree"> I, <b>${App.esc(name)}</b>, agree to these rules and confirm I am taking this practice exam alone and without help.</label>
      <div style="margin-top:18px;display:flex;gap:10px"><button class="btn" id="next">Continue to system check</button><button class="btn secondary" id="back">Back</button></div><p class="small" id="err" style="color:var(--danger)"></p></div></div>`;
    document.getElementById("back").onclick = () => checkin(m);
    document.getElementById("next").onclick = () => { if (!document.getElementById("agree").checked) { document.getElementById("err").textContent = "You must agree to the rules."; return; } syscheck(m, cand); };
  }

  async function syscheck(m, cand) { const name = cand.name;
    const checks = [];
    checks.push(["Desktop browser", deviceCheck().length === 0]);
    checks.push(["Full-screen support", !!document.documentElement.requestFullscreen]);
    let single = true; if (screen.isExtended === true) single = false;
    checks.push(["Single monitor", single]);
    checks.push(["Developer tools closed", !devtoolsOpen()]);
    checks.push(["Window large enough", innerWidth >= 1000 && innerHeight >= 560]);
    const ok = checks.every(c => c[1]);
    root.innerHTML = `<div class="container"><div class="card" style="max-width:720px;margin:28px auto">
      <span class="badge">Step 3 of 3 · System check</span><h1 style="margin-top:10px">System check</h1>
      <ul class="stack" style="padding-left:1.2em">${checks.map(([l, v]) => `<li>${v ? "✅" : "❌"} ${l}</li>`).join("")}</ul>
      ${ok ? `<p class="muted">All checks passed. When you click <b>Start exam</b>, the browser goes full screen and the 90-minute timer starts.</p>` :
        `<p style="color:var(--danger)">Fix the failed checks first: disconnect extra monitors, close developer tools (F12), and maximise the window. Then re-run the check.</p>`}
      <div style="margin-top:18px;display:flex;gap:10px">${ok ? `<button class="btn" id="start">Start exam</button>` : `<button class="btn" id="re">Re-run check</button>`}<button class="btn secondary" id="back">Cancel</button></div></div></div>`;
    document.getElementById("back").onclick = lobby;
    if (!ok) { document.getElementById("re").onclick = () => syscheck(m, cand); return; }
    document.getElementById("start").onclick = async () => {
      try { await document.documentElement.requestFullscreen({ navigationUI: "hide" }); } catch (e) { App.toast("Full screen was blocked. Allow it and try again."); return; }
      const qids = App.shuffle(mockQuestions(m), App.rng(now() & 0xffffff));
      const r = App.rng((now() >> 3) & 0xffffff);
      S = { v: 1, id: crypto.randomUUID ? crypto.randomUUID() : String(now()) + Math.random().toString(16).slice(2), mock: m, name, candidate: cand, startedAt: now(), endsAt: now() + LIMIT_SEC * 1000,
        qids, order: qids.map(id => { const q = App.byId(id); return q.t === "tf" ? [0, 1] : App.shuffle(App.optionsOf(q).map((_, i) => i), r); }),
        ans: {}, flag: {}, i: 0, viol: [], status: "active", reloads: 0, device: deviceInfo() };
      save(); runExam();
    };
  }

  // ---------- Security ----------
  function devtoolsOpen() {
    if (document.fullscreenElement) return (outerWidth - innerWidth > 200) || (outerHeight - innerHeight > 250);
    return (outerWidth - innerWidth > 160) || (outerHeight - innerHeight > 220);
  }
  const MAJOR = new Set(["tab_hidden", "window_blur", "fullscreen_exit", "devtools", "multi_monitor", "multiple_tabs", "page_reload", "navigation_attempt"]);
  let lastLog = {};
  function violation(type, detail = "") {
    if (!S || S.status !== "active") return;
    const t = now(); if (lastLog[type] && t - lastLog[type] < 1500) return; lastLog[type] = t;
    let sev = MAJOR.has(type) ? "major" : "minor";
    // One real-world incident (e.g. Alt+Tab) often fires several events (blur + hidden + fullscreen exit).
    // Count it once: further major events within 2 s are logged as part of the same incident.
    if (sev === "major") { if (t - (lastLog.__major || 0) < 2000) { sev = "minor"; detail = (detail ? detail + " " : "") + "(same incident)"; } else lastLog.__major = t; }
    if (S.viol.length < 300) S.viol.push({ type, severity: sev, atSec: elapsed(), q: S.i + 1, detail: String(detail).slice(0, 120) });
    save(); updateViolBadge();
    const majors = S.viol.filter(v => v.severity === "major").length;
    if (sev === "major") {
      if (majors >= MAX_MAJOR) { submit("terminated", `Automatically ended after ${majors} major violations`); return; }
      showWarn(`${labelOf(type)}: logged as a major violation (${majors}/${MAX_MAJOR}). After ${MAX_MAJOR}, the exam ends automatically.`);
    } else App.toast(`${labelOf(type)}: blocked and logged`);
  }
  function labelOf(t) { return ({ tab_hidden: "Switched tab or minimised", window_blur: "Left the exam window", fullscreen_exit: "Left full screen", devtools: "Developer tools detected", multi_monitor: "Second monitor detected", multiple_tabs: "Exam opened in another tab", page_reload: "Page reloaded", navigation_attempt: "Tried to navigate away", copy: "Copy attempt", cut: "Cut attempt", paste: "Paste attempt", context_menu: "Right-click", shortcut: "Blocked keyboard shortcut", print_screen: "Screenshot key", print: "Print attempt", mouse_left: "Pointer left the exam window", resize: "Window resized", idle: "No activity for 5+ minutes", drag: "Drag attempt", select: "Text selection attempt" })[t] || t; }

  let handlers = [], timers = [], chan = null, fsChangedAt = 0;
  function on(target, ev, fn, opt) { target.addEventListener(ev, fn, opt); handlers.push([target, ev, fn, opt]); }
  function armSecurity() {
    fsChangedAt = now();
    on(document, "visibilitychange", () => { if (document.hidden) violation("tab_hidden"); });
    on(window, "blur", () => { setTimeout(() => { if (!document.hidden && !document.hasFocus()) violation("window_blur"); }, 300); });
    on(document, "fullscreenchange", () => { fsChangedAt = now(); if (!document.fullscreenElement) { violation("fullscreen_exit"); showFsGate(); } else hideFsGate(); });
    ["copy", "cut", "paste"].forEach(ev => on(document, ev, e => { e.preventDefault(); violation(ev); }, true));
    on(document, "contextmenu", e => { e.preventDefault(); violation("context_menu"); }, true);
    on(document, "dragstart", e => { e.preventDefault(); violation("drag"); }, true);
    on(document, "selectstart", e => { if (!(e.target.closest && e.target.closest("input"))) { e.preventDefault(); } }, true);
    on(window, "beforeprint", () => violation("print"));
    on(document, "keydown", e => {
      const k = (e.key || "").toLowerCase(); const mod = e.ctrlKey || e.metaKey;
      const blockedCombo = (mod && ["c", "v", "x", "a", "p", "s", "u", "f", "g", "h", "j", "o", "r", "w", "t", "n", "l", "d"].includes(k)) || (mod && e.shiftKey && ["i", "j", "c", "k", "s"].includes(k)) || ["f12", "f5", "f11", "f3", "f1"].includes(k) || (e.altKey && ["arrowleft", "arrowright", "home", "f4"].includes(k)) || e.key === "ContextMenu";
      const inInput = e.target && e.target.tagName === "INPUT";
      if (inInput && mod && ["a", "z", "y"].includes(k) && !e.shiftKey) return; // allow undo/select-all in the fill box
      if (blockedCombo) { e.preventDefault(); e.stopPropagation(); violation("shortcut", (mod ? "Ctrl/Cmd+" : "") + (e.shiftKey ? "Shift+" : "") + (e.altKey ? "Alt+" : "") + e.key); }
      if (k === "printscreen") { e.preventDefault(); violation("print_screen"); try { navigator.clipboard.writeText(""); } catch (x) {} }
    }, true);
    on(document, "keyup", e => { if ((e.key || "").toLowerCase() === "printscreen") { violation("print_screen"); try { navigator.clipboard.writeText(""); } catch (x) {} } }, true);
    on(document.documentElement, "mouseleave", () => violation("mouse_left"));
    let rsT; on(window, "resize", () => { clearTimeout(rsT); rsT = setTimeout(() => { if (now() - fsChangedAt < 2500) return; if (document.fullscreenElement && devtoolsOpen()) violation("devtools", "viewport shrank inside full screen"); else violation("resize", `${innerWidth}x${innerHeight}`); }, 400); });
    history.pushState({ exam: 1 }, "", location.href);
    on(window, "popstate", () => { history.pushState({ exam: 1 }, "", location.href); violation("navigation_attempt", "Back button"); });
    on(window, "beforeunload", e => { if (S && S.status === "active") { e.preventDefault(); e.returnValue = ""; } });
    let lastAct = now(); ["mousemove", "keydown", "mousedown", "wheel"].forEach(ev => on(document, ev, () => { lastAct = now(); }, { passive: true }));
    timers.push(setInterval(() => { if (now() - lastAct > IDLE_MS) { violation("idle"); lastAct = now(); } if (devtoolsOpen()) violation("devtools"); if (screen.isExtended === true) violation("multi_monitor"); }, 2000));
    try { chan = new BroadcastChannel("hcia4-exam"); chan.onmessage = ev => { if (ev.data === "ping") chan.postMessage("active"); if (ev.data === "active") violation("multiple_tabs"); }; chan.postMessage("ping"); } catch (e) {}
    document.body.classList.add("exam-locked");
  }
  function disarm() { handlers.forEach(([t, e, f, o]) => t.removeEventListener(e, f, o)); handlers = []; timers.forEach(clearInterval); timers = []; try { chan && chan.close(); } catch (e) {} document.body.classList.remove("exam-locked"); }

  function showWarn(msg) {
    let w = document.getElementById("warn"); if (!w) { w = document.createElement("div"); w.id = "warn"; w.className = "x-warn"; document.body.appendChild(w); }
    w.innerHTML = `<div class="x-warn-box"><h2>Exam security warning</h2><p>${App.esc(msg)}</p><button class="btn" id="wok">I understand, return to exam</button></div>`;
    w.style.display = "grid"; document.getElementById("wok").onclick = async () => { w.style.display = "none"; if (!document.fullscreenElement) { try { await document.documentElement.requestFullscreen(); } catch (e) {} } };
  }
  function showFsGate() {
    if (!S || S.status !== "active") return;
    let g = document.getElementById("fsgate"); if (!g) { g = document.createElement("div"); g.id = "fsgate"; g.className = "x-warn"; document.body.appendChild(g); }
    g.innerHTML = `<div class="x-warn-box"><h2>Return to full screen</h2><p>The exam is hidden until you go back to full screen. The timer is still running.</p><button class="btn" id="fsb">Return to full screen</button></div>`;
    g.style.display = "grid"; document.getElementById("fsb").onclick = async () => { try { await document.documentElement.requestFullscreen(); } catch (e) {} };
  }
  function hideFsGate() { const g = document.getElementById("fsgate"); if (g) g.style.display = "none"; }
  function updateViolBadge() { const b = document.getElementById("vbadge"); if (b && S) { const mj = S.viol.filter(v => v.severity === "major").length; b.textContent = `Integrity: ${S.viol.length} event(s), ${mj} major`; b.className = "x-vb" + (mj ? " bad" : ""); } }

  // ---------- Exam UI ----------
  let tick = null;
  function runExam() {
    armSecurity();
    const wm = Array.from({ length: 40 }, () => `<span>${App.esc(S.name)} · ${S.id.slice(0, 8)}</span>`).join("");
    root.innerHTML = `<div class="x-shell">
      <div class="x-top"><div><b>HCIA-AI V4.0 · Mock Exam ${S.mock}</b><div class="x-sub">Candidate: ${App.esc(S.name)}</div></div>
        <div class="x-mid"><span id="qpos"></span></div>
        <div class="x-right"><span id="vbadge" class="x-vb"></span><span class="x-timer" id="timer">Time remaining 1:30:00</span></div></div>
      <div class="x-body" id="xbody"></div>
      <div class="x-bot"><div><button class="x-btn" id="prev">◀ Previous</button></div>
        <div style="display:flex;gap:8px"><button class="x-btn" id="flag">⚑ Flag for review</button><button class="x-btn" id="rev">☰ Review screen</button></div>
        <div><button class="x-btn primary" id="nextb">Next ▶</button></div></div>
      <div class="x-wm" aria-hidden="true">${wm}</div></div>`;
    document.getElementById("prev").onclick = () => go(S.i - 1);
    document.getElementById("nextb").onclick = () => S.i < NQ - 1 ? go(S.i + 1) : review("all");
    document.getElementById("flag").onclick = () => { S.flag[S.i] = !S.flag[S.i]; save(); renderQ(); };
    document.getElementById("rev").onclick = () => review("all");
    updateViolBadge(); renderQ();
    tick = setInterval(() => { const left = Math.round((S.endsAt - now()) / 1000); const el = document.getElementById("timer"); if (el) { el.textContent = "Time remaining " + fmtT(left); el.classList.toggle("low", left <= 300); } if (left <= 0) submit("time_up", "Time expired"); }, 500);
  }
  function go(i) { if (i < 0 || i >= NQ) return; S.i = i; save(); renderQ(); }
  function renderQ() {
    const q = App.byId(S.qids[S.i]); const opts = App.optionsOf(q); const order = S.order[S.i]; const a = S.ans[S.i];
    document.getElementById("qpos").textContent = `Question ${S.i + 1} of ${NQ}`;
    const fb = document.getElementById("flag"); fb.classList.toggle("on", !!S.flag[S.i]); fb.textContent = S.flag[S.i] ? "⚑ Flagged" : "⚑ Flag for review";
    document.getElementById("prev").disabled = S.i === 0;
    document.getElementById("nextb").textContent = S.i === NQ - 1 ? "Review ▶" : "Next ▶";
    const typeHint = { single: "(Single-choice question)", multi: "(Multiple-choice question) Select all correct answers.", tf: "(True or false question)", fill: "(Fill-in-the-blank question)" }[q.t];
    const inputType = q.t === "multi" ? "checkbox" : "radio";
    document.getElementById("xbody").innerHTML = `<div class="x-q"><div class="x-type">${typeHint}</div><div class="x-stem">${App.fmt(q.q)}</div>${q.code ? `<pre><code>${App.esc(q.code)}</code></pre>` : ""}
      ${q.t === "fill" ? `<input class="fill-input" id="xfill" autocomplete="off" spellcheck="false" placeholder="Type your answer" value="${App.esc(a || "")}">` :
      `<div class="opts">${order.map((oi, k) => `<label class="opt ${a && a.includes(oi) ? "sel" : ""}"><input type="${inputType}" name="xo" value="${oi}" ${a && a.includes(oi) ? "checked" : ""}><span class="letter">${String.fromCharCode(65 + k)}.</span><span>${App.fmt(opts[oi])}</span></label>`).join("")}</div>`}</div>`;
    const body = document.getElementById("xbody");
    if (q.t === "fill") { const f = document.getElementById("xfill"); f.oninput = () => { S.ans[S.i] = f.value; save(); }; f.focus(); }
    else body.querySelectorAll("input[name=xo]").forEach(inp => inp.onchange = () => { const v = [...body.querySelectorAll("input[name=xo]:checked")].map(x => +x.value); S.ans[S.i] = v.length ? v : undefined; if (!v.length) delete S.ans[S.i]; save(); body.querySelectorAll(".opt").forEach(l => l.classList.toggle("sel", l.querySelector("input").checked)); });
  }
  const answered = i => { const a = S.ans[i]; return a !== undefined && (Array.isArray(a) ? a.length > 0 : String(a).trim().length > 0); };
  function review(filter) {
    const idx = [...Array(NQ).keys()].filter(i => filter === "all" || (filter === "inc" && !answered(i)) || (filter === "flag" && S.flag[i]));
    const nInc = [...Array(NQ).keys()].filter(i => !answered(i)).length, nFlag = Object.values(S.flag).filter(Boolean).length;
    document.getElementById("qpos").textContent = "Review screen";
    document.getElementById("xbody").innerHTML = `<div class="x-q"><h2>Review screen</h2><p class="muted">Click any item to go back to it. ${nInc} incomplete · ${nFlag} flagged.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><button class="x-btn ${filter === "all" ? "primary" : ""}" data-f="all">Review all</button><button class="x-btn ${filter === "inc" ? "primary" : ""}" data-f="inc">Review incomplete (${nInc})</button><button class="x-btn ${filter === "flag" ? "primary" : ""}" data-f="flag">Review flagged (${nFlag})</button></div>
      <div class="x-grid">${idx.map(i => `<button class="x-cell ${answered(i) ? "done" : "inc"} ${S.flag[i] ? "flag" : ""}" data-i="${i}"><b>${i + 1}</b><span>${answered(i) ? "Answered" : "Incomplete"}${S.flag[i] ? " ⚑" : ""}</span></button>`).join("") || '<p class="muted">Nothing in this filter.</p>'}</div>
      <div style="margin-top:22px;border-top:1px solid var(--line);padding-top:16px"><button class="x-btn danger" id="endx">End exam</button> <span class="small muted">You can't change your answers after ending the exam.</span></div></div>`;
    document.querySelectorAll("[data-f]").forEach(b => b.onclick = () => review(b.dataset.f));
    document.querySelectorAll("[data-i]").forEach(b => b.onclick = () => go(+b.dataset.i));
    document.getElementById("endx").onclick = () => confirmEnd(nInc);
  }
  function confirmEnd(nInc) {
    let w = document.getElementById("warn"); if (!w) { w = document.createElement("div"); w.id = "warn"; w.className = "x-warn"; document.body.appendChild(w); }
    w.innerHTML = `<div class="x-warn-box"><h2>End the exam?</h2><p>${nInc ? `<b>${nInc} question(s) are incomplete.</b> ` : ""}Once you end the exam, it is scored and you can't go back.</p><div style="display:flex;gap:10px;justify-content:center"><button class="btn danger" id="yes">Yes, end exam</button><button class="btn secondary" id="no">No, go back</button></div></div>`;
    w.style.display = "grid"; document.getElementById("no").onclick = () => w.style.display = "none"; document.getElementById("yes").onclick = () => { w.style.display = "none"; submit("completed", "Candidate ended exam"); };
  }

  // ---------- Scoring, report, telemetry ----------
  function submit(status, reason) {
    if (!S || S.status !== "active") return;
    S.status = status; S.endReason = reason; S.endedAt = now(); clearInterval(tick); disarm(); save();
    ["warn", "fsgate"].forEach(id => { const e = document.getElementById(id); if (e) e.remove(); });
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    const rep = buildReport(); App.store.set("lastReport", rep);
    const hist = App.store.get("examHistory", []); hist.push({ at: S.startedAt, mock: S.mock, score: rep.result.score, dur: rep.timing.durationSec, viol: rep.integrity.totalEvents }); App.store.set("examHistory", hist.slice(-50));
    clear(); showReport(rep, true); sendReport(rep);
  }
  function buildReport() {
    const per = S.qids.map((id, i) => { const q = App.byId(id); return { q, i, ok: answered(i) && App.isCorrect(q, S.ans[i]), answered: answered(i) }; });
    const correct = per.filter(p => p.ok).length; const score = Math.round(1000 * correct / NQ);
    const byDomain = App.DOMAINS.map(d => { const r = per.filter(p => p.q.d === d.id); const c = r.filter(p => p.ok).length; return { id: d.id, name: d.name, correct: c, total: r.length, pct: r.length ? Math.round(100 * c / r.length) : 0 }; });
    const byType = {}; ["single", "multi", "tf", "fill"].forEach(t => { const r = per.filter(p => p.q.t === t); byType[t] = { correct: r.filter(p => p.ok).length, total: r.length }; });
    const sorted = byDomain.slice().sort((a, b) => b.pct - a.pct || b.total - a.total);
    const strongest = sorted.filter(d => d.pct === sorted[0].pct).map(d => d.name);
    const minPct = Math.min(...byDomain.map(d => d.pct)); const weakest = byDomain.filter(d => d.pct === minPct).map(d => d.name);
    const counts = {}; S.viol.forEach(v => counts[v.type] = (counts[v.type] || 0) + 1);
    const major = S.viol.filter(v => v.severity === "major").length;
    const dur = Math.round(((S.endedAt || now()) - S.startedAt) / 1000);
    return { v: 1, sessionId: S.id, mock: S.mock, candidate: S.candidate || { name: S.name }, device: S.device,
      timing: { startedAt: new Date(S.startedAt).toISOString(), endedAt: new Date(S.endedAt).toISOString(), durationSec: Math.min(dur, LIMIT_SEC + 30), limitSec: LIMIT_SEC, endReason: S.endReason },
      result: { score, maxScore: 1000, passScore: PASS, passed: score >= PASS && S.status !== "terminated", correct, total: NQ, unanswered: per.filter(p => !p.answered).length, byDomain, byType, strongest, weakest },
      integrity: { status: S.status, autoSubmitted: S.status !== "completed", totalEvents: S.viol.length, majorEvents: major, minorEvents: S.viol.length - major, countsByType: counts, events: S.viol.slice(0, 200),
        verdict: S.status === "terminated" ? "Terminated: misconduct threshold reached" : major === 0 && S.viol.length === 0 ? "Clean: no violations" : major === 0 ? "Minor events only" : "Violations recorded: review required" },
      site: location.origin + location.pathname, answers: per.map(p => ({ id: p.q.id, ok: p.ok })) };
  }
  function tokenOf() { try { return (T.k || []).map(x => atob(x).split("").reverse().join("")).join(""); } catch (e) { return ""; } }
  async function sendReport(rep) {
    const st = document.getElementById("tstatus");
    const tok = tokenOf();
    if (!tok || !T.owner || !T.repo) { queue(rep); if (st) st.innerHTML = "⚠️ Central results upload isn't configured on this site yet. Your report is saved on this device."; return; }
    try {
      const res = await fetch(`https://api.github.com/repos/${T.owner}/${T.repo}/dispatches`, { method: "POST", headers: { "Accept": "application/vnd.github+json", "Authorization": "Bearer " + tok, "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json" }, body: JSON.stringify({ event_type: T.eventType || "exam_result", client_payload: { v: 1, report: rep } }) });
      if (res.status === 204) { if (st) st.innerHTML = "✅ Your report was sent to the results database."; flushQueue(tok); }
      else { queue(rep); if (st) st.innerHTML = `⚠️ Upload failed (HTTP ${res.status}). It will be retried the next time you open the exam page.`; }
    } catch (e) { queue(rep); if (st) st.innerHTML = "⚠️ You appear to be offline. The report will be retried the next time you open the exam page."; }
  }
  function queue(rep) { const q = App.store.get("pendingReports", []); if (!q.find(r => r.sessionId === rep.sessionId)) q.push(rep); App.store.set("pendingReports", q.slice(-20)); }
  async function flushQueue(tok) {
    const q = App.store.get("pendingReports", []); if (!q.length) return; const left = [];
    for (const rep of q) { try { const r = await fetch(`https://api.github.com/repos/${T.owner}/${T.repo}/dispatches`, { method: "POST", headers: { "Accept": "application/vnd.github+json", "Authorization": "Bearer " + tok, "Content-Type": "application/json" }, body: JSON.stringify({ event_type: T.eventType || "exam_result", client_payload: { v: 1, report: rep } }) }); if (r.status !== 204) left.push(rep); } catch (e) { left.push(rep); } }
    App.store.set("pendingReports", left);
  }

  function showReport(rep, fresh) {
    const R = rep.result, I = rep.integrity; const pass = R.passed;
    const evRows = I.events.map(v => `<tr><td>${fmtT(v.atSec)}</td><td>${v.severity === "major" ? "Major" : "Minor"}</td><td>${App.esc(labelOf(v.type))}</td><td>Q${v.q}</td><td>${App.esc(v.detail)}</td></tr>`).join("");
    root.innerHTML = `<div class="container page">
      <div class="card" style="border-top:6px solid ${pass ? "var(--ok)" : "var(--danger)"}">
        <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center">
          <div><span class="badge">Score report · Mock Exam ${rep.mock}</span><h1 style="margin:10px 0 4px">${App.esc(rep.candidate.name)}</h1>${rep.candidate.organisation ? `<div class="small" style="font-weight:600">${App.esc(rep.candidate.organisation)} · ${App.esc([rep.candidate.city, rep.candidate.state, rep.candidate.country].filter(Boolean).join(", "))}</div>` : ""}${rep.candidate.plannedExamDate ? `<div class="small muted">Planned exam date: ${App.esc(new Date(rep.candidate.plannedExamDate + "T00:00:00").toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }))}</div>` : ""}<div class="muted small">${new Date(rep.timing.startedAt).toLocaleString()} · ${rep.device.os} · ${rep.device.browser} · ${rep.device.screen}</div></div>
          <div style="text-align:right"><div style="font-family:var(--display);font-size:3rem;font-weight:700;color:${pass ? "var(--ok)" : "var(--danger)"}">${R.score}<span style="font-size:1.2rem;color:var(--muted)"> / 1000</span></div><div class="badge ${pass ? "ok" : "bad"}">${I.status === "terminated" ? "TERMINATED" : pass ? "PASS" : "FAIL"} · pass mark ${R.passScore}</div></div></div>
        <div class="grid g4" style="margin-top:18px">
          <div class="kpi"><span class="value">${R.correct}/${R.total}</span><span class="label">correct</span></div>
          <div class="kpi"><span class="value">${fmtT(rep.timing.durationSec)}</span><span class="label">time spent (of 1:30:00)</span></div>
          <div class="kpi"><span class="value">${R.unanswered}</span><span class="label">unanswered</span></div>
          <div class="kpi"><span class="value" style="color:${I.majorEvents ? "var(--danger)" : "var(--ok)"}">${I.totalEvents}</span><span class="label">integrity events (${I.majorEvents} major)</span></div></div>
        <p class="small muted" id="tstatus" style="margin-top:12px">${fresh ? "Sending report…" : ""}</p></div>

      <div class="grid g2" style="margin-top:18px">
        <div class="card"><h2>Section performance</h2><div class="bars">${R.byDomain.map(d => { const D = App.DOMAINS[d.id - 1]; return `<div class="barrow"><span class="bl"><span class="dot" style="background:${D.hex}"></span> ${App.esc(D.short)}</span><div class="track"><span style="width:${d.pct}%;background:${D.hex}"></span></div><b>${d.correct}/${d.total}</b></div>`; }).join("")}</div>
          <div class="box takeaways"><h3>Strongest</h3><div>${R.strongest.map(App.esc).join(", ")}</div></div>
          <div class="box traps"><h3>Weakest: revise this first</h3><div>${R.weakest.map(App.esc).join(", ")}</div></div></div>
        <div class="card"><h2>By question type</h2><div class="bars">${Object.entries(R.byType).filter(([, v]) => v.total).map(([t, v]) => `<div class="barrow"><span class="bl">${App.typeLabel(t)}</span><div class="track"><span style="width:${100 * v.correct / v.total}%;background:var(--brand)"></span></div><b>${v.correct}/${v.total}</b></div>`).join("")}</div>
          <h3 style="margin-top:18px">Integrity verdict</h3><p><b>${App.esc(I.verdict)}</b>${rep.timing.endReason ? ` · ${App.esc(rep.timing.endReason)}` : ""}</p>
          ${Object.keys(I.countsByType).length ? `<ul class="stack" style="padding-left:1.2em">${Object.entries(I.countsByType).map(([k, v]) => `<li>${App.esc(labelOf(k))}: <b>${v}</b></li>`).join("")}</ul>` : `<p class="muted">No tab switches, full-screen exits or blocked actions were recorded. 👏</p>`}</div></div>

      ${I.events.length ? `<div class="card" style="margin-top:18px"><h2>Integrity event log</h2><div class="tbl-wrap"><table class="tbl"><tr><th>Time</th><th>Severity</th><th>Event</th><th>On</th><th>Detail</th></tr>${evRows}</table></div></div>` : ""}

      <div class="card" style="margin-top:18px"><h2>Answer review</h2><p class="muted small">See why each answer is right or wrong. Mock questions are kept separate from the practice bank, so re-sitting a mock still tests you on unseen wording.</p><div id="arev"></div></div>
      <div style="margin:18px 0;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="exam.html">Back to mock exams</a><a class="btn secondary" href="review.html">Review deck</a><a class="btn secondary" href="course.html">Revise weakest domain</a></div></div>`;
    // answer review + feed SRS
    const box = document.getElementById("arev");
    box.innerHTML = rep.answers.map((a, i) => { const q = App.byId(a.id); const D = App.DOMAINS[q.d - 1];
      const opts = App.optionsOf(q); const corr = q.t === "fill" ? q.a.join(" / ") : q.a.map(x => opts[x]).join("; ");
      return `<details class="card" style="margin-bottom:8px;box-shadow:none;padding:12px 14px"><summary style="cursor:pointer"><b>${a.ok ? "Correct" : "Incorrect"} Q${i + 1}</b> · <span class="tag" style="background:${D.hex};color:#fff">${D.short}</span> ${App.fmt(q.q).slice(0, 140)}${q.q.length > 140 ? "…" : ""}</summary>
        <div style="margin-top:10px"><div class="qtext" style="font-size:1rem">${App.fmt(q.q)}</div>${q.code ? `<pre><code>${App.esc(q.code)}</code></pre>` : ""}<p><b>Correct answer:</b> ${App.esc(corr)}</p>
        ${q.t === "fill" ? "" : `<ul class="why">${opts.map((o, k) => `<li class="${q.a.includes(k) ? "r" : "x"}"><b>${App.esc(o)}</b>${App.esc(q.x[k])}</li>`).join("")}</ul>`}
        <div class="keyidea"><b>Key idea.</b> ${App.esc(q.e)}</div></div></details>`; }).join("");
  }

  // ---------- Boot ----------
  function boot() {
    const reasons = deviceCheck();
    if (reasons.length) { blocked(reasons); return; }
    const pend = App.store.get("pendingReports", []); const tok = tokenOf(); if (pend.length && tok) flushQueue(tok);
    const prev = load();
    if (prev && prev.status === "active") {
      S = prev; S.reloads = (S.reloads || 0) + 1;
      if (now() >= S.endsAt) { S.viol.push({ type: "page_reload", severity: "major", atSec: elapsed(), q: S.i + 1, detail: "Reloaded after time expired" }); submit("time_up", "Time expired"); return; }
      root.innerHTML = `<div class="container"><div class="card" style="max-width:640px;margin:40px auto;text-align:center"><h1>Resume exam</h1><p>The page was reloaded during your exam. This has been <b>logged as a violation</b> and the timer kept running.</p><button class="btn" id="res">Return to full screen and resume</button></div></div>`;
      document.getElementById("res").onclick = async () => { try { await document.documentElement.requestFullscreen(); } catch (e) {} S.status = "active"; runExam(); violation("page_reload", `Reload #${S.reloads}`); };
      return;
    }
    const last = App.store.get("lastReport", null);
    if (new URLSearchParams(location.search).get("report") === "last" && last) { showReport(last, false); return; }
    lobby();
  }
  boot();
})();
