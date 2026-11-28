// Interactive 3D concept models (Three.js). Each model = { title, caption, build(ctx) -> { update(t,dt), controls:[...] } }
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const C = { green: 0x2fd08a, gold: 0xf2b740, red: 0xef6b60, blue: 0x6b9bff, purple: 0x9d8cff, teal: 0x2bc4c4, grey: 0x8a9a90, white: 0xe9f2ec };

function mat(color, opts = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1, ...opts }); }
function sphere(r, color, opts) { return new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat(color, opts)); }
function box(w, h, d, color, opts) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opts)); }
function label(text, { size = 0.32, color = "#e9f2ec", bg = "rgba(0,0,0,0.55)" } = {}) {
  const cv = document.createElement("canvas"); const ctx = cv.getContext("2d");
  const fs = 48; ctx.font = `600 ${fs}px Inter, sans-serif`;
  const w = Math.ceil(ctx.measureText(text).width) + 32; cv.width = w; cv.height = fs + 24;
  const c2 = cv.getContext("2d"); c2.font = `600 ${fs}px Inter, sans-serif`;
  c2.fillStyle = bg; c2.beginPath(); c2.roundRect(0, 0, w, cv.height, 14); c2.fill();
  c2.fillStyle = color; c2.textBaseline = "middle"; c2.fillText(text, 16, cv.height / 2 + 2);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  sp.scale.set(size * w / cv.height, size, 1); sp.renderOrder = 10; return sp;
}
function tube(a, b, r, color, opts) {
  const dir = new THREE.Vector3().subVectors(b, a); const len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat(color, opts));
  m.position.copy(a).addScaledVector(dir, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); return m;
}
function lerpV(a, b, t) { return new THREE.Vector3().lerpVectors(a, b, t); }

export const MODELS = {
  neuron: {
    title: "Perceptron — the Mama Put decision",
    caption: "Inputs × weights → sum → compare with threshold θ → output 1 (cook) or 0 (don't). Thicker rods = larger weights.",
    build({ scene, setCaption }) {
      const names = ["Customers", "Gas price", "NEPA light"]; const w = [0.6, -0.3, 0.5]; let x = [1, 1, 0]; const theta = 0.4;
      const sumP = new THREE.Vector3(0, 0, 0), outP = new THREE.Vector3(3, 0, 0);
      const ins = names.map((n, i) => { const p = new THREE.Vector3(-3.2, 1.6 - i * 1.6, 0); const s = sphere(0.32, C.blue); s.position.copy(p); scene.add(s); const l = label(n); l.position.set(p.x - 0.2, p.y + 0.6, 0); scene.add(l); return { p, s }; });
      ins.forEach((o, i) => { const t = tube(o.p, sumP, 0.04 + Math.abs(w[i]) * 0.12, w[i] > 0 ? C.green : C.red, { transparent: true, opacity: 0.8 }); scene.add(t); const wl = label(`w=${w[i]}`, { size: 0.26 }); wl.position.copy(lerpV(o.p, sumP, 0.5)).add(new THREE.Vector3(0, 0.3, 0)); scene.add(wl); });
      const sum = sphere(0.6, C.gold, { emissive: 0x000000 }); scene.add(sum); const sl = label("Σ w·x  vs  θ=0.4"); sl.position.set(0, 1.05, 0); scene.add(sl);
      scene.add(tube(sumP, outP, 0.08, C.grey)); const out = sphere(0.45, C.grey); out.position.copy(outP); scene.add(out);
      const ol = label("Output"); ol.position.set(3, 0.85, 0); scene.add(ol);
      const pulses = ins.map(() => { const p = sphere(0.1, C.white, { emissive: 0xffffff, emissiveIntensity: 0.6 }); scene.add(p); return p; });
      function refresh() {
        ins.forEach((o, i) => { o.s.material.color.setHex(x[i] ? C.blue : 0x334055); });
        const s = x.reduce((a, v, i) => a + v * w[i], 0); const fire = s > theta;
        out.material.color.setHex(fire ? C.green : C.red); sum.material.emissive.setHex(fire ? 0x664400 : 0x000000);
        setCaption(`Inputs [${x.join(", ")}] → Σ = ${s.toFixed(2)} ${fire ? ">" : "≤"} θ 0.4 → output ${fire ? "1 — she cooks today 🍲" : "0 — she stays home"}.`);
      }
      refresh();
      return {
        update(t) { pulses.forEach((p, i) => { const k = (t * 0.6 + i * 0.33) % 1; p.visible = !!x[i]; p.position.copy(k < 0.7 ? lerpV(ins[i].p, sumP, k / 0.7) : lerpV(sumP, outP, (k - 0.7) / 0.3)); }); },
        controls: [{ label: "Toggle customers", fn: () => { x[0] ^= 1; refresh(); } }, { label: "Toggle gas", fn: () => { x[1] ^= 1; refresh(); } }, { label: "Toggle light", fn: () => { x[2] ^= 1; refresh(); } }],
      };
    },
  },

  mlp: {
    title: "Deep network — forward & back propagation",
    caption: "Blue pulses = forward propagation (prediction). Red pulses = back propagation (error flows back via the chain rule to update weights).",
    build({ scene, setCaption }) {
      const layers = [3, 5, 5, 2]; const nodes = [];
      layers.forEach((n, li) => { const col = []; for (let i = 0; i < n; i++) { const p = new THREE.Vector3(-3.6 + li * 2.4, (i - (n - 1) / 2) * 0.9, 0); const s = sphere(0.22, li === 0 ? C.blue : li === layers.length - 1 ? C.gold : C.purple); s.position.copy(p); scene.add(s); col.push(p); } nodes.push(col); });
      const edges = []; for (let l = 0; l < layers.length - 1; l++) nodes[l].forEach(a => nodes[l + 1].forEach(b => { const g = new THREE.BufferGeometry().setFromPoints([a, b]); scene.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x5c6f64, transparent: true, opacity: 0.5 }))); edges.push([a, b, l]); }));
      ["Input", "Hidden 1", "Hidden 2", "Output"].forEach((n, i) => { const l = label(n); l.position.set(-3.6 + i * 2.4, 2.8, 0); scene.add(l); });
      let back = false; const P = []; for (let i = 0; i < 40; i++) { const s = sphere(0.07, C.blue, { emissive: 0x2244aa }); scene.add(s); P.push({ s, e: edges[(Math.random() * edges.length) | 0], o: Math.random() }); }
      return {
        update(t) { P.forEach(p => { const k = (t * 0.5 + p.o) % 1; const [a, b, l] = p.e; const stage = back ? (layers.length - 2 - l) : l; const local = k * 3 - stage; p.s.visible = local >= 0 && local <= 1; if (p.s.visible) p.s.position.copy(back ? lerpV(b, a, local) : lerpV(a, b, local)); p.s.material.color.setHex(back ? C.red : C.blue); p.s.material.emissive.setHex(back ? 0x661111 : 0x2244aa); }); },
        controls: [{ label: "Forward", fn: () => { back = false; setCaption("Forward propagation: linear combination → activation, layer by layer, to produce a prediction."); } }, { label: "Backprop", fn: () => { back = true; setCaption("Back propagation: the loss gradient flows backwards; each weight is corrected in proportion to its share of the error (chain rule)."); } }],
      };
    },
  },

  gradient: {
    title: "Gradient descent on the loss landscape",
    caption: "The ball is the model's weights. It steps opposite the gradient (downhill). Compare BGD (smooth), SGD (jumpy) and Momentum (inertia).",
    build({ scene, setCaption }) {
      const f = (x, y) => 0.18 * (x * x + y * y) + 0.6 * Math.sin(x * 1.3) * Math.cos(y * 1.1) + 0.0;
      const grad = (x, y) => [0.36 * x + 0.78 * Math.cos(x * 1.3) * Math.cos(y * 1.1), 0.36 * y - 0.66 * Math.sin(x * 1.3) * Math.sin(y * 1.1)];
      const g = new THREE.PlaneGeometry(10, 10, 80, 80); g.rotateX(-Math.PI / 2);
      const pos = g.attributes.position; const cols = [];
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); const y = f(x, z); pos.setY(i, y); const c = new THREE.Color().setHSL(0.38 - Math.min(y, 4.5) * 0.07, 0.6, 0.45); cols.push(c.r, c.g, c.b); }
      g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })));
      const ball = sphere(0.18, C.gold, { emissive: 0x553300 }); scene.add(ball);
      const trailGeo = new THREE.BufferGeometry(); const trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0xffffff })); scene.add(trail);
      let mode = "BGD", p, v, pts, acc = 0, lr = 0.35;
      function reset() { p = [3.8, 3.6]; v = [0, 0]; pts = []; }
      reset();
      function step() {
        let [gx, gy] = grad(p[0], p[1]);
        if (mode === "SGD") { gx += (Math.random() - 0.5) * 1.6; gy += (Math.random() - 0.5) * 1.6; }
        if (mode === "Momentum") { v = [0.8 * v[0] - lr * gx, 0.8 * v[1] - lr * gy]; p = [p[0] + v[0], p[1] + v[1]]; }
        else p = [p[0] - lr * gx, p[1] - lr * gy];
        p = p.map(c => Math.max(-4.9, Math.min(4.9, c)));
        pts.push(new THREE.Vector3(p[0], f(p[0], p[1]) + 0.05, p[1])); if (pts.length > 200) pts.shift(); trailGeo.setFromPoints(pts);
      }
      const setMode = m => { mode = m; reset(); setCaption({ BGD: "BGD: uses ALL samples per step — smooth and stable, but each step is expensive.", SGD: "SGD: one random sample per step — noisy, the loss fluctuates on the way down.", Momentum: "Momentum: accumulates velocity like a loaded trailer down a hill — rolls past small dips (local minima)." }[m]); };
      return {
        update(t, dt) { acc += dt; if (acc > 0.12) { acc = 0; step(); } ball.position.set(p[0], f(p[0], p[1]) + 0.18, p[1]); },
        controls: [{ label: "BGD", fn: () => setMode("BGD") }, { label: "SGD", fn: () => setMode("SGD") }, { label: "Momentum", fn: () => setMode("Momentum") }, { label: "LR big/small", fn: () => { lr = lr > 0.2 ? 0.08 : 0.35; reset(); setCaption(`Learning rate η = ${lr}. Too large overshoots; too small crawls.`); } }],
        camera: [7, 7, 9],
      };
    },
  },

  cnn: {
    title: "Convolution & pooling — the customs torch",
    caption: "A 3×3 kernel (gold frame) slides over the 8×8 input with stride 1. Each position produces one value in the 6×6 feature map: (8 − 3)/1 + 1 = 6.",
    build({ scene, setCaption }) {
      const N = 8, K = 3, O = N - K + 1; const img = [];
      const pattern = (r, c) => (c === 3 || c === 4) && r > 0 && r < 7 ? 1 : (r === 1 && c > 1 && c < 4) ? 1 : 0; // a "1"
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const v = pattern(r, c); const b = box(0.42, 0.1 + v * 0.5, 0.42, v ? C.white : 0x2c3a31); b.position.set(-4 + c * 0.48, (0.1 + v * 0.5) / 2, -1.7 + r * 0.48); scene.add(b); img.push(v); }
      const k = new THREE.Mesh(new THREE.BoxGeometry(K * 0.48, 0.9, K * 0.48), new THREE.MeshBasicMaterial({ color: C.gold, wireframe: true })); scene.add(k);
      const outs = []; for (let r = 0; r < O; r++) for (let c = 0; c < O; c++) { const b = box(0.42, 0.05, 0.42, 0x23302a); b.position.set(1.2 + c * 0.48, 0.03, -1.2 + r * 0.48); scene.add(b); outs.push(b); }
      const pools = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const b = box(0.42, 0.05, 0.42, 0x23302a); b.position.set(4.6 + c * 0.6, 0.03, -0.6 + r * 0.6); scene.add(b); pools.push(b); }
      [["Input 8×8", -2.3], ["Feature map 6×6", 2.4], ["Max pool 3×3", 5.2]].forEach(([n, x]) => { const l = label(n); l.position.set(x, 1.6, -2.4); scene.add(l); });
      const fm = new Array(O * O).fill(0); let idx = 0, acc = 0;
      // vertical-edge-ish kernel
      const kw = [[-1, 1, 0], [-1, 1, 0], [-1, 1, 0]];
      function applyAt(i) { const r = (i / O) | 0, c = i % O; let s = 0; for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) s += img[(r + a) * N + c + b] * kw[a][b]; return Math.max(0, s); }
      return {
        update(t, dt) {
          acc += dt; if (acc > 0.18) { acc = 0; const r = (idx / O) | 0, c = idx % O; k.position.set(-4 + (c + 1) * 0.48, 0.45, -1.7 + (r + 1) * 0.48); const v = applyAt(idx); fm[idx] = v; const b = outs[idx]; b.scale.y = 1 + v * 12; b.position.y = 0.03 * b.scale.y; b.material.color.setHex(v ? C.gold : 0x3a4a40);
            if (idx === O * O - 1) { for (let pr = 0; pr < 3; pr++) for (let pc = 0; pc < 3; pc++) { let m = 0; for (let a = 0; a < 2; a++) for (let bb = 0; bb < 2; bb++) m = Math.max(m, fm[(pr * 2 + a) * O + pc * 2 + bb]); const pb = pools[pr * 3 + pc]; pb.scale.y = 1 + m * 12; pb.position.y = 0.03 * pb.scale.y; pb.material.color.setHex(m ? C.green : 0x3a4a40); } setCaption("Max pooling (2×2, stride 2) keeps the strongest response in each block: 6×6 → 3×3. Fewer numbers, same key features."); }
            idx = (idx + 1) % (O * O); if (idx === 0) { fm.fill(0); outs.forEach(b => { b.scale.y = 1; b.position.y = 0.03; b.material.color.setHex(0x23302a); }); pools.forEach(b => { b.scale.y = 1; b.position.y = 0.03; b.material.color.setHex(0x23302a); }); setCaption("Kernel slides again: local receptive field + shared weights (the same 9 numbers everywhere)."); }
          }
        },
        controls: [], camera: [0.5, 7, 7],
      };
    },
  },

  rnn: {
    title: "RNN unrolled — the danfo conductor's memory",
    caption: "Each cell receives the current word x(t) and the previous hidden state h(t−1). The orange pulse is the memory being passed along time.",
    build({ scene, setCaption }) {
      const words = ["Wizkid", "performed", "in", "Lagos", "tonight"]; const cells = []; let lstm = false;
      words.forEach((w, i) => { const x = -4 + i * 2; const c = box(1.1, 0.9, 0.9, C.purple); c.position.set(x, 0, 0); scene.add(c); cells.push(c);
        const xin = sphere(0.18, C.blue); xin.position.set(x, -1.6, 0); scene.add(xin); scene.add(tube(new THREE.Vector3(x, -1.4, 0), new THREE.Vector3(x, -0.45, 0), 0.03, C.grey));
        const out = sphere(0.18, C.gold); out.position.set(x, 1.6, 0); scene.add(out); scene.add(tube(new THREE.Vector3(x, 0.45, 0), new THREE.Vector3(x, 1.4, 0), 0.03, C.grey));
        const l = label(w, { size: 0.28 }); l.position.set(x, -2.1, 0); scene.add(l); const tl = label(`t=${i + 1}`, { size: 0.24 }); tl.position.set(x, 0, 0.6); scene.add(tl);
        if (i < words.length - 1) scene.add(tube(new THREE.Vector3(x + 0.55, 0, 0), new THREE.Vector3(x + 1.45, 0, 0), 0.05, C.gold)); });
      const belt = tube(new THREE.Vector3(-4.6, 0.75, 0), new THREE.Vector3(4.6, 0.75, 0), 0.06, C.teal); belt.visible = false; scene.add(belt);
      const gates = []; words.forEach((w, i) => ["F", "I", "O"].forEach((g, j) => { const s = sphere(0.12, [C.red, C.green, C.blue][j]); s.position.set(-4.35 + i * 2 + j * 0.35, 0.75, 0.45); s.visible = false; scene.add(s); gates.push(s); }));
      const cl = label("Cell state (long-term memory)", { size: 0.26 }); cl.position.set(0, 1.05, 0.5); cl.visible = false; scene.add(cl);
      const pulse = sphere(0.16, C.gold, { emissive: 0x884400 }); scene.add(pulse);
      return {
        update(t) { const k = (t * 0.35) % 1; const x = -4 + k * 8; pulse.position.set(x, lstm ? 0.75 : 0, 0); const fade = lstm ? 1 : Math.max(0.25, 1 - k * 0.9); pulse.scale.setScalar(fade); cells.forEach((c, i) => c.material.emissive.setHex(Math.abs(c.position.x - x) < 0.6 ? 0x331a55 : 0x000000)); },
        controls: [{ label: "Plain RNN", fn: () => { lstm = false; belt.visible = cl.visible = false; gates.forEach(g => g.visible = false); setCaption("Plain RNN: the memory pulse SHRINKS over time — long-term information attenuates (vanishing gradient in BPTT)."); } },
          { label: "LSTM", fn: () => { lstm = true; belt.visible = cl.visible = true; gates.forEach(g => g.visible = true); setCaption("LSTM: a cell-state conveyor belt with three gates per step — Forget (red), Input (green), Output (blue) — keeps key information over long sequences."); } }],
      };
    },
  },

  attention: {
    title: "Self-attention — who does “its” look at?",
    caption: "Pick a query word. Arc thickness = attention weight (softmax of Query·Key similarity). The output is the weighted sum of Values.",
    build({ scene, setCaption }) {
      const toks = ["The", "law", "will", "take", "its", "course", "in", "application"];
      const W = { 4: [0.02, 0.38, 0.03, 0.04, 0.08, 0.1, 0.02, 0.33], 1: [0.1, 0.3, 0.1, 0.12, 0.2, 0.06, 0.02, 0.1], 3: [0.05, 0.1, 0.25, 0.2, 0.05, 0.3, 0.02, 0.03], 7: [0.05, 0.3, 0.02, 0.03, 0.3, 0.05, 0.15, 0.1] };
      const P = toks.map((t, i) => { const a = Math.PI * (0.1 + 0.8 * i / (toks.length - 1)); const p = new THREE.Vector3(-Math.cos(a) * 4.5, 0, -Math.sin(a) * 2.2 + 1); const s = sphere(0.28, C.blue); s.position.copy(p); scene.add(s); const l = label(t, { size: 0.3 }); l.position.set(p.x, 0.65, p.z); scene.add(l); return { p, s }; });
      let arcs = []; let q = 4;
      function draw() {
        arcs.forEach(a => scene.remove(a)); arcs = []; const w = W[q];
        P.forEach((o, i) => { o.s.material.color.setHex(i === q ? C.gold : C.blue); o.s.scale.setScalar(i === q ? 1.3 : 0.7 + w[i] * 2); if (i === q) return;
          const mid = lerpV(P[q].p, o.p, 0.5).add(new THREE.Vector3(0, 1 + w[i] * 4, 0));
          const curve = new THREE.QuadraticBezierCurve3(P[q].p, mid, o.p);
          const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.015 + w[i] * 0.16, 8, false), mat(C.green, { transparent: true, opacity: 0.25 + w[i] * 2, emissive: 0x115533 }));
          scene.add(m); arcs.push(m); });
        const top = w.map((v, i) => [v, toks[i]]).filter((_, i) => i !== q).sort((a, b) => b[0] - a[0]).slice(0, 2);
        setCaption(`Query “${toks[q]}” attends most to “${top[0][1]}” (${top[0][0]}) and “${top[1][1]}” (${top[1][0]}). Weights sum to 1 after softmax.`);
      }
      draw();
      const order = [4, 1, 3, 7]; let oi = 0;
      return { update() {}, controls: [{ label: "Next query word", fn: () => { oi = (oi + 1) % order.length; q = order[oi]; draw(); } }], camera: [0, 5, 8] };
    },
  },

  kmeans: {
    title: "k-means clustering — sorting the market",
    caption: "Unlabelled points (no names!) are assigned to the nearest centroid, then each centroid moves to the mean of its points. Repeat until stable.",
    build({ scene, setCaption }) {
      const cols = [C.red, C.green, C.blue]; const centers = [[-2.5, 1, -1], [2.5, -0.5, 1.5], [0, 1.5, 2.8]];
      const pts = []; centers.forEach(c => { for (let i = 0; i < 40; i++) { const v = new THREE.Vector3(c[0] + (Math.random() - 0.5) * 2.4, c[1] + (Math.random() - 0.5) * 2.4, c[2] + (Math.random() - 0.5) * 2.4); const s = sphere(0.09, C.grey); s.position.copy(v); scene.add(s); pts.push({ v, s, k: -1 }); } });
      let cent; const cm = cols.map(c => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.35), mat(c, { emissive: c, emissiveIntensity: 0.3 })); scene.add(m); return m; });
      let target, it = 0, acc = 0, phase = 0;
      function reset() { cent = [0, 1, 2].map(() => new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 6)); target = cent.map(c => c.clone()); it = 0; pts.forEach(p => { p.k = -1; p.s.material.color.setHex(C.grey); }); setCaption("Random start: k = 3 centroids (octahedrons) dropped anywhere."); }
      reset();
      return {
        update(t, dt) {
          cent.forEach((c, i) => { c.lerp(target[i], 0.08); cm[i].position.copy(c); cm[i].rotation.y += dt; });
          acc += dt; if (acc < 1.2 || it > 8) return; acc = 0;
          if (phase === 0) { pts.forEach(p => { let b = 0, bd = 1e9; cent.forEach((c, i) => { const d = c.distanceTo(p.v); if (d < bd) { bd = d; b = i; } }); p.k = b; p.s.material.color.setHex(cols[b]); }); setCaption(`Iteration ${it + 1}: assign every point to its nearest centroid.`); }
          else { target = cent.map((c, i) => { const m = pts.filter(p => p.k === i); if (!m.length) return c.clone(); return m.reduce((a, p) => a.add(p.v), new THREE.Vector3()).multiplyScalar(1 / m.length); }); it++; setCaption(`Iteration ${it}: move each centroid to the mean of its cluster (minimise within-cluster variance).`); }
          phase ^= 1;
        },
        controls: [{ label: "Restart", fn: reset }],
      };
    },
  },

  svm: {
    title: "SVM — widest road between two groups",
    caption: "The SVM picks the hyperplane with the MAXIMUM margin. Ringed points touching the margin are the support vectors.",
    build({ scene, setCaption }) {
      const group = new THREE.Group(); scene.add(group); let lifted = false;
      const A = [], B = []; for (let i = 0; i < 45; i++) { A.push(new THREE.Vector3(-1.4 - Math.random() * 2.5, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4)); B.push(new THREE.Vector3(1.4 + Math.random() * 2.5, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4)); }
      A.push(new THREE.Vector3(-1.05, 0.3, 0.5)); B.push(new THREE.Vector3(1.05, -0.4, -0.6)); B.push(new THREE.Vector3(1.05, 0.8, 1.2));
      function linear() {
        group.clear(); A.forEach(p => { const s = sphere(0.11, C.red); s.position.copy(p); group.add(s); }); B.forEach(p => { const s = sphere(0.11, C.blue); s.position.copy(p); group.add(s); });
        const plane = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 5), mat(C.gold, { transparent: true, opacity: 0.35, side: THREE.DoubleSide })); plane.rotation.y = Math.PI / 2; group.add(plane);
        [-1, 1].forEach(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.25 })); m.rotation.y = Math.PI / 2; m.position.x = s; group.add(m); });
        [A[A.length - 1], B[B.length - 1], B[B.length - 2]].forEach(p => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 24), mat(C.white, { emissive: 0xffffff, emissiveIntensity: 0.4 })); r.position.copy(p); group.add(r); });
        setCaption("Linear SVM: hyperplane (gold) + margin (white grids). Only the support vectors (rings) decide where the plane sits.");
      }
      function kernel() {
        group.clear(); for (let i = 0; i < 140; i++) { const inner = i < 60; const r = inner ? Math.random() * 1.2 : 2 + Math.random() * 1.3; const a = Math.random() * Math.PI * 2; const x = r * Math.cos(a), z = r * Math.sin(a); const s = sphere(0.09, inner ? C.red : C.blue); s.position.set(x, lifted ? (x * x + z * z) * 0.35 - 1 : -1, z); group.add(s); }
        const plane = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), mat(C.gold, { transparent: true, opacity: lifted ? 0.35 : 0.0, side: THREE.DoubleSide })); plane.rotation.x = -Math.PI / 2; plane.position.y = 0.1; group.add(plane);
        setCaption(lifted ? "Kernel trick: map to a higher dimension (z = x² + y²). Now a flat plane separates the classes!" : "Ring-shaped data: no straight line can separate red from blue in 2-D. Press again to lift it.");
      }
      linear();
      return { update() {}, controls: [{ label: "Linear SVM", fn: () => { linear(); } }, { label: "Kernel trick", fn: () => { lifted = !lifted; kernel(); } }], camera: [6, 4, 6] };
    },
  },

  parallel: {
    title: "Data, tensor & pipeline parallelism",
    caption: "Four NPUs. Switch modes to see what is split: the DATA, a TENSOR, or the model LAYERS.",
    build({ scene, setCaption }) {
      const g = new THREE.Group(); scene.add(g); let mode = "data"; const movers = [];
      const npuX = i => -4.2 + i * 2.8;
      function npus() { for (let i = 0; i < 4; i++) { const b = box(2, 0.25, 1.6, 0x26332b); b.position.set(npuX(i), -1.4, 0); g.add(b); const l = label(`NPU ${i}`, { size: 0.26 }); l.position.set(npuX(i), -1.9, 0.9); g.add(l); } }
      function build() {
        g.clear(); movers.length = 0; npus();
        if (mode === "data") {
          for (let i = 0; i < 4; i++) { for (let j = 0; j < 3; j++) { const m = box(1.4, 0.25, 1.1, C.purple); m.position.set(npuX(i), -0.9 + j * 0.35, 0); g.add(m); } const d = box(0.5, 0.5, 0.5, [C.red, C.green, C.blue, C.gold][i]); d.position.set(npuX(i), 2.6, 0); g.add(d); movers.push({ m: d, from: new THREE.Vector3(npuX(i), 2.6, 0), to: new THREE.Vector3(npuX(i), 0.4, 0) }); if (i) { const gr = sphere(0.12, C.white, { emissive: 0xffffff, emissiveIntensity: .5 }); g.add(gr); movers.push({ m: gr, from: new THREE.Vector3(npuX(i), 0.3, 0), to: new THREE.Vector3(npuX(0), 0.3, 0), delay: 0.5 }); } }
          setCaption("Data parallelism: the DATA is split 4 ways (coloured cubes); every NPU holds a FULL model copy (purple stack). Gradients (white) go to NPU 0, are combined, then sent back.");
        } else if (mode === "tensor") {
          for (let i = 0; i < 4; i++) { const slab = box(0.55, 2, 1.4, C.teal); slab.position.set(npuX(i), 0.1, 0); g.add(slab); const l = label("¼ of W", { size: 0.24 }); l.position.set(npuX(i), 1.4, 0.8); g.add(l); }
          const x = box(0.5, 0.5, 0.5, C.gold); g.add(x); movers.push({ m: x, from: new THREE.Vector3(-6, 2.4, 0), to: new THREE.Vector3(5.5, 2.4, 0) });
          setCaption("Tensor parallelism: ONE big weight tensor is cut into 4 blocks along a dimension; each NPU computes its 1/N slice. Extra communication stitches results together.");
        } else {
          const cols = [C.purple, C.blue, C.green, C.gold]; for (let i = 0; i < 4; i++) { const l = box(1.4, 1.2, 1.1, cols[i]); l.position.set(npuX(i), -0.6, 0); g.add(l); const t = label(`Layers ${i * 6 + 1}–${i * 6 + 6}`, { size: 0.24 }); t.position.set(npuX(i), 0.4, 0.8); g.add(t); }
          for (let k = 0; k < 3; k++) { const mb = sphere(0.18, C.white, { emissive: 0xffffff, emissiveIntensity: .4 }); g.add(mb); movers.push({ m: mb, from: new THREE.Vector3(npuX(0), 0.9, 0), to: new THREE.Vector3(npuX(3), 0.9, 0), delay: k * 0.25 }); }
          setCaption("Pipeline parallelism: the MODEL is split by layers across NPUs (like floors of a factory). Micro-batches flow forward 0→3; loss on NPU 3; backward returns 3→0.");
        }
      }
      build();
      return {
        update(t) { movers.forEach(o => { const k = ((t * 0.4) + (o.delay || 0)) % 1; o.m.position.lerpVectors(o.from, o.to, k); }); },
        controls: [{ label: "Data", fn: () => { mode = "data"; build(); } }, { label: "Tensor", fn: () => { mode = "tensor"; build(); } }, { label: "Pipeline", fn: () => { mode = "pipeline"; build(); } }],
        camera: [0, 4, 10],
      };
    },
  },

  moe: {
    title: "Mixture-of-Experts — the hospital triage desk",
    caption: "Each token reaches the gating network (gold ring), which routes it to the best expert(s). Only the selected experts do work → big capacity, lower cost.",
    build({ scene, setCaption }) {
      const gate = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.12, 12, 40), mat(C.gold, { emissive: 0x553300 })); gate.position.set(-1.5, 0, 0); gate.rotation.y = Math.PI / 2; scene.add(gate);
      const gl = label("Gate", { size: 0.3 }); gl.position.set(-1.5, 1, 0); scene.add(gl);
      const names = ["Maths", "Code", "Yoruba", "Medicine"]; const ex = names.map((n, i) => { const b = box(1.3, 0.8, 0.8, [C.purple, C.blue, C.green, C.red][i]); b.position.set(2.2, 2.1 - i * 1.4, 0); scene.add(b); const l = label(n, { size: 0.26 }); l.position.set(2.2, 2.65 - i * 1.4, 0); scene.add(l); return b; });
      const outP = new THREE.Vector3(5, 0, 0); const o = sphere(0.35, C.white); o.position.copy(outP); scene.add(o); const ol = label("Combine", { size: 0.26 }); ol.position.set(5, 0.7, 0); scene.add(ol);
      const toks = []; for (let i = 0; i < 6; i++) { const s = sphere(0.14, C.white, { emissive: 0x444444 }); scene.add(s); toks.push({ s, e: i % 4, o: i / 6 }); }
      return {
        update(t) { ex.forEach(b => b.material.emissive.setHex(0)); toks.forEach(k => { const p = (t * 0.3 + k.o) % 1; const start = new THREE.Vector3(-5, (k.o - 0.5) * 2, 0); const g = gate.position; const e = ex[k.e].position;
          if (p < 0.33) k.s.position.lerpVectors(start, g, p / 0.33); else if (p < 0.66) { k.s.position.lerpVectors(g, e, (p - 0.33) / 0.33); ex[k.e].material.emissive.setHex(0x333333); } else k.s.position.lerpVectors(e, outP, (p - 0.66) / 0.34); }); },
        controls: [{ label: "Reroute", fn: () => { toks.forEach(k => k.e = (Math.random() * 4) | 0); setCaption("Gating output changes → different experts selected per token. MoE raises capacity without running every expert every time."); } }],
      };
    },
  },

  lora: {
    title: "LoRA — a small extension, not a rebuild",
    caption: "The big pre-trained matrix W is frozen (grey, locked). Only the thin matrices A (reduce dim → r) and B (increase dim) are trained. Output = W·x + B·A·x.",
    build({ scene, setCaption }) {
      const W = box(3, 3, 0.25, 0x5b6660); W.position.set(0, 0.2, 0); scene.add(W); const wl = label("W (frozen) d×d", { size: 0.3 }); wl.position.set(0, 2.1, 0); scene.add(wl);
      const A = box(1.6, 0.35, 0.25, C.green); A.position.set(0, -2, 1.4); A.rotation.z = 0.0; scene.add(A); const al = label("A: d→r (random Gaussian)", { size: 0.24 }); al.position.set(-1.9, -2, 1.4); scene.add(al);
      const B = box(1.6, 0.35, 0.25, C.gold); B.position.set(0, -2.8, 1.4); scene.add(B); const bl = label("B: r→d (starts at ZERO)", { size: 0.24 }); bl.position.set(1.9, -2.8, 1.4); scene.add(bl);
      const xin = sphere(0.25, C.blue); xin.position.set(-4, 0, 0.7); scene.add(xin); const out = sphere(0.3, C.white); out.position.set(4, 0, 0.7); scene.add(out);
      const xl = label("x", { size: 0.3 }); xl.position.set(-4, 0.6, 0.7); scene.add(xl); const hl = label("h = Wx + BAx", { size: 0.28 }); hl.position.set(4, 0.7, 0.7); scene.add(hl);
      const p1 = sphere(0.12, C.blue, { emissive: 0x2244aa }), p2 = sphere(0.12, C.green, { emissive: 0x115533 }); scene.add(p1, p2);
      let merged = false;
      return {
        update(t) { const k = (t * 0.4) % 1; p1.position.lerpVectors(new THREE.Vector3(-4, 0, 0.7), new THREE.Vector3(4, 0, 0.7), k); p2.visible = !merged; const path = [new THREE.Vector3(-4, 0, 0.7), new THREE.Vector3(-1, -2, 1.4), new THREE.Vector3(1, -2.8, 1.4), new THREE.Vector3(4, 0, 0.7)]; const s = k * 3, i = Math.min(2, Math.floor(s)); p2.position.lerpVectors(path[i], path[i + 1], s - i); A.visible = B.visible = al.visible = bl.visible = !merged; W.material.color.setHex(merged ? C.teal : 0x5b6660); },
        controls: [{ label: "Train (bypass)", fn: () => { merged = false; setCaption("Training: W frozen; only A and B (a tiny fraction of parameters) are updated. B = 0 at start, so the bypass begins as a no-op."); } }, { label: "Merge BA into W", fn: () => { merged = true; setCaption("After training, BA is merged into W — inference uses one matrix again, with no extra latency."); } }],
      };
    },
  },

  tensor: {
    title: "Tensors — from scalar to NCHW batch",
    caption: "Order 0 = scalar, 1 = vector, 2 = matrix, 3 = 3-D tensor (e.g. C×H×W image). PyTorch batches images as [N, C, H, W].",
    build({ scene, setCaption }) {
      const g = new THREE.Group(); scene.add(g); let order = 0;
      const txt = ["Order 0 — scalar (one number). rank = 0", "Order 1 — vector, shape [5]. rank = 1", "Order 2 — matrix, shape [4, 5]. rank = 2", "Order 3 — tensor, shape [3, 4, 5] = one RGB image C×H×W", "Order 4 — batch [N=3, C=3, H=4, W=5] — PyTorch default NCHW (TensorFlow uses NHWC)"];
      function cube(x, y, z, c) { const b = box(0.38, 0.38, 0.38, c, { transparent: true, opacity: 0.85 }); b.position.set(x, y, z); g.add(b); }
      function build() {
        g.clear(); const chan = [C.red, C.green, C.blue];
        if (order === 0) cube(0, 0, 0, C.gold);
        if (order === 1) for (let i = 0; i < 5; i++) cube(i * 0.45 - 0.9, 0, 0, C.gold);
        if (order === 2) for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) cube(i * 0.45 - 0.9, r * 0.45 - 0.7, 0, C.gold);
        if (order === 3) for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) cube(i * 0.45 - 0.9, r * 0.45 - 0.7, -c * 0.5, chan[c]);
        if (order === 4) for (let n = 0; n < 3; n++) for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) cube(i * 0.45 - 0.9 + (n - 1) * 3, r * 0.45 - 0.7, -c * 0.5, chan[c]);
        setCaption(txt[order]);
      }
      build();
      return { update() {}, controls: [{ label: "Next order", fn: () => { order = (order + 1) % 5; build(); } }], camera: [3, 3, 8] };
    },
  },
};

export function mountModel(container, id) {
  const def = MODELS[id]; if (!def) return null;
  container.innerHTML = `<div class="vlabel">${def.title} · drag to rotate</div><div class="vcap"></div><div class="vctrl"></div>`;
  const cap = container.querySelector(".vcap"); cap.textContent = def.caption;
  const setCaption = s => { cap.textContent = s; };
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  container.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x223322, 1.1));
  const dl = new THREE.DirectionalLight(0xffffff, 1.2); dl.position.set(5, 8, 6); scene.add(dl);
  const ctrl = new OrbitControls(camera, renderer.domElement); ctrl.enableDamping = true; ctrl.autoRotate = true; ctrl.autoRotateSpeed = 0.6;
  const inst = def.build({ scene, setCaption });
  const cp = inst.camera || [0, 2.5, 10]; camera.position.set(...cp); ctrl.target.set(0, 0, 0);
  renderer.domElement.addEventListener("pointerdown", () => { ctrl.autoRotate = false; });
  const cbox = container.querySelector(".vctrl");
  inst.controls.forEach(c => { const b = document.createElement("button"); b.textContent = c.label; b.onclick = () => { cbox.querySelectorAll("button").forEach(x => x.classList.remove("on")); b.classList.add("on"); c.fn(); }; cbox.appendChild(b); });
  function resize() { const w = container.clientWidth, h = container.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(container); resize();
  let visible = true; const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(container);
  const clock = new THREE.Clock(); let raf;
  (function loop() { raf = requestAnimationFrame(loop); const dt = Math.min(0.05, clock.getDelta()); if (!visible) return; inst.update(clock.elapsedTime, dt); ctrl.update(); renderer.render(scene, camera); })();
  return { dispose() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); renderer.dispose(); container.innerHTML = ""; } };
}
