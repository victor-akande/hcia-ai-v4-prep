// Guided interactive labs. Engine + 3D labs. 2D (SVG) labs live in figures2d.js.
// Each lab: { title, blurb, kind: "3d"|"2d", legend, steps: [{ t, text, cam?, look? }], exam: [..], build(ctx) -> { step(i), update?(t, dt), controls?: [{label, fn}] } }
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { FIGURES_2D } from "./figures2d.js";

export const COL = { blue: 0x4f8cff, teal: 0x2bb5a8, orange: 0xf08a4b, red: 0xef5b5b, green: 0x3ecf8e, amber: 0xf2b84b, violet: 0x8b7cf6, grey: 0x7d8aa0, dark: 0x2a3446, white: 0xe8eef7 };
const hex = c => "#" + c.toString(16).padStart(6, "0");

// ---------- 3D helpers ----------
function mat(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.42, metalness: o.metal ?? 0.08, emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: o.opacity !== undefined, opacity: o.opacity ?? 1 }); }
function sphere(r, color, o) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), mat(color, o)); m.castShadow = true; return m; }
function rbox(w, h, d, color, o) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.12), mat(color, o)); m.castShadow = true; m.receiveShadow = true; return m; }
function tube(a, b, r, color, o) {
  const dir = new THREE.Vector3().subVectors(b, a); const len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat(color, o));
  m.position.copy(a).addScaledVector(dir, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); return m;
}
function setTube(m, a, b) { const dir = new THREE.Vector3().subVectors(b, a); const len = dir.length(); m.scale.set(1, len / m.geometry.parameters.height, 1); m.position.copy(a).addScaledVector(dir, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); }
function arrow(from, to, color, w = 0.04) { const g = new THREE.Group(); const dir = new THREE.Vector3().subVectors(to, from); const len = dir.length(); const head = Math.min(0.3, len * 0.3);
  const shaft = tube(from, from.clone().addScaledVector(dir.clone().normalize(), len - head), w, color); const cone = new THREE.Mesh(new THREE.ConeGeometry(w * 3, head, 16), mat(color));
  cone.position.copy(to).addScaledVector(dir.clone().normalize(), -head / 2); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); g.add(shaft, cone); return g; }
function label(text, o = {}) {
  const size = o.size ?? 0.34, fg = o.color ?? "#e8eef7", bg = o.bg === undefined ? "rgba(13,20,33,0.82)" : o.bg, weight = o.weight ?? 600;
  const cv = document.createElement("canvas"); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: o.depthTest ?? false, transparent: true })); sp.renderOrder = 10;
  sp.setText = t => { const fs = 64, pad = bg ? 22 : 4; const c = cv.getContext("2d"); c.font = `${weight} ${fs}px Inter, Arial, sans-serif`; const lines = String(t).split("\n"); const w = Math.ceil(Math.max(...lines.map(l => c.measureText(l).width))) + pad * 2; const h = lines.length * fs * 1.2 + pad * 1.2;
    cv.width = w; cv.height = h; const c2 = cv.getContext("2d"); c2.font = `${weight} ${fs}px Inter, Arial, sans-serif`; if (bg) { c2.fillStyle = bg; c2.beginPath(); c2.roundRect(0, 0, w, h, 18); c2.fill(); }
    c2.fillStyle = fg; c2.textBaseline = "middle"; c2.textAlign = "center"; lines.forEach((l, i) => c2.fillText(l, w / 2, pad * 0.6 + fs * 0.6 + i * fs * 1.2)); tex.needsUpdate = true; sp.scale.set(size * w / (fs * 1.2), size * h / (fs * 1.2), 1); };
  sp.setText(text); return sp;
}
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sig = x => 1 / (1 + Math.exp(-x));
const f2 = x => (Math.round(x * 100) / 100).toFixed(2);

// ---------- Engine ----------
export function mountFigure(box, id, { onClose } = {}) {
  const F = FIGURES[id]; if (!F) return null;
  box.innerHTML = `<div class="fig-head"><span class="t">Interactive lab · ${F.title}</span><button class="btn sm secondary" data-close>Close lab</button></div>
    <div class="fig-body"><div class="fig-stage"><div class="fig-legend"></div><div class="hint">${F.kind === "3d" ? "Drag to rotate · scroll to zoom" : ""}</div></div>
    <div class="fig-panel"><div class="fig-steps"></div><div class="xs muted" data-sn></div><div class="fig-step-t"></div><div class="fig-text"></div><div class="fig-readout hidden"></div><div class="fig-controls"></div><div class="fig-exam hidden"></div>
    <div class="fig-nav"><button class="btn sm secondary" data-prev>Previous</button><button class="btn sm" data-next>Next step</button></div></div></div>`;
  const stage = box.querySelector(".fig-stage"), legend = box.querySelector(".fig-legend"), $ = s => box.querySelector(s);
  legend.innerHTML = (F.legend || []).map(([c, l]) => `<span><i class="dot" style="background:${typeof c === "number" ? hex(c) : c}"></i>${l}</span>`).join(""); if (!F.legend) legend.remove();
  const readout = txt => { const r = $(".fig-readout"); if (txt) { r.textContent = txt; r.classList.remove("hidden"); } else r.classList.add("hidden"); };
  let raf = 0, inst, renderer, ro, io, visible = true, cam, controls, camFrom, camTo, lookFrom, lookTo, camT = 1;
  const ctx = { readout, stage };
  if (F.kind === "3d") {
    renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stage.prepend(renderer.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0d1421); scene.fog = new THREE.Fog(0x0d1421, 22, 48);
    cam = new THREE.PerspectiveCamera(42, 1, 0.1, 200); cam.position.set(0, 4, 12);
    scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x1a2230, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(6, 10, 7); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); scene.add(key);
    const rim = new THREE.DirectionalLight(0x7fa8ff, 0.6); rim.position.set(-8, 4, -6); scene.add(rim);
    if (F.floor !== false) { const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.25 })); floor.rotation.x = -Math.PI / 2; floor.position.y = F.floorY ?? -2.6; floor.receiveShadow = true; scene.add(floor);
      const grid = new THREE.GridHelper(40, 40, 0x24324a, 0x172235); grid.position.y = (F.floorY ?? -2.6) + 0.001; scene.add(grid); }
    controls = new OrbitControls(cam, renderer.domElement); controls.enableDamping = true; controls.maxDistance = 30; controls.minDistance = 3;
    Object.assign(ctx, { THREE, scene, camera: cam, controls, mat, sphere, rbox, tube, setTube, arrow, label, V, COL });
    inst = F.build(ctx);
    const sz = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); };
    ro = new ResizeObserver(sz); ro.observe(stage); sz();
    io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(stage);
    const clock = new THREE.Clock();
    const loop = () => { raf = requestAnimationFrame(loop); const dt = Math.min(0.05, clock.getDelta()); if (!visible) return;
      if (camT < 1) { camT = Math.min(1, camT + dt / 0.9); const k = ease(camT); cam.position.lerpVectors(camFrom, camTo, k); controls.target.lerpVectors(lookFrom, lookTo, k); }
      inst.update && inst.update(clock.elapsedTime, dt); controls.update(); renderer.render(scene, cam); };
    loop();
  } else {
    const NS = "http://www.w3.org/2000/svg"; const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", F.viewBox || "0 0 800 480"); svg.setAttribute("class", "fig2d"); stage.prepend(svg);
    const el = (tag, attrs = {}, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) { if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); } parent.appendChild(e); return e; };
    Object.assign(ctx, { svg, el, NS });
    inst = F.build(ctx);
    if (inst.update) { const t0 = performance.now(); let last = t0; const loop = () => { raf = requestAnimationFrame(loop); const n = performance.now(); inst.update((n - t0) / 1000, Math.min(0.05, (n - last) / 1000)); last = n; }; loop(); }
  }
  const ctl = $(".fig-controls");
  (inst.controls || []).forEach(c => { const b = document.createElement("button"); b.className = "btn sm secondary"; b.textContent = c.label; b.onclick = () => c.fn(b); ctl.appendChild(b); });
  if (!(inst.controls || []).length) ctl.remove();
  let i = 0;
  function go(n) {
    i = Math.max(0, Math.min(F.steps.length - 1, n)); const s = F.steps[i];
    $(".fig-steps").innerHTML = F.steps.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("");
    $("[data-sn]").textContent = `Step ${i + 1} of ${F.steps.length}`; $(".fig-step-t").textContent = s.t; $(".fig-text").innerHTML = s.text;
    const last = i === F.steps.length - 1; const ex = $(".fig-exam");
    if (last && F.exam) { ex.innerHTML = `<b>What the exam tests</b><ul style="margin:0;padding-left:1.1em">${F.exam.map(x => `<li>${x}</li>`).join("")}</ul>`; ex.classList.remove("hidden"); } else ex.classList.add("hidden");
    $("[data-prev]").disabled = i === 0; $("[data-next]").textContent = last ? "Restart" : "Next step";
    if (cam && (s.cam || s.look)) { camFrom = cam.position.clone(); lookFrom = controls.target.clone(); camTo = s.cam ? V(...s.cam) : camFrom.clone(); lookTo = s.look ? V(...s.look) : lookFrom.clone(); camT = 0; }
    readout(null); inst.step && inst.step(i);
  }
  $("[data-prev]").onclick = () => go(i - 1);
  $("[data-next]").onclick = () => go(i === F.steps.length - 1 ? 0 : i + 1);
  $("[data-close]").onclick = () => onClose && onClose();
  if (cam && F.steps[0].cam) { cam.position.set(...F.steps[0].cam); controls.target.set(...(F.steps[0].look || [0, 0, 0])); }
  go(0);
  return { dispose() { cancelAnimationFrame(raf); ro && ro.disconnect(); io && io.disconnect(); inst.dispose && inst.dispose(); if (renderer) { renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); } } };
}

// ---------- 3D labs ----------
const L3 = {};

L3.neuron = {
  title: "The perceptron", blurb: "Weighted sum, threshold and logic gates", kind: "3d",
  legend: [[COL.blue, "Input signal"], [COL.green, "Positive weight"], [COL.red, "Negative weight"], [COL.amber, "Summation node"]],
  steps: [
    { t: "Inputs and weights", text: "A perceptron receives several input signals, here <b>x₁</b> and <b>x₂</b>. Each input is multiplied by its own <b>weight</b>. The thickness of each rod shows the size of the weight: a larger weight means that input matters more. The course compares a weight to resistance in a circuit, because both control how easily a signal passes through.", cam: [0, 3, 11] },
    { t: "Weighted sum", text: "The summation node adds the weighted inputs: <b>s = w₁x₁ + w₂x₂</b>. The readout shows the calculation for the current inputs. Use the buttons to switch each input between 0 and 1.", cam: [2, 2.5, 8] },
    { t: "Threshold activation", text: "The neuron <b>fires</b> (outputs 1) only if the sum exceeds the threshold θ; otherwise it outputs 0. Moving θ to the left side of the inequality turns it into a bias term, b = −θ, giving y = step(w·x + b). The step or sign function is the perceptron's activation function.", cam: [4, 2, 7] },
    { t: "AND gate: (0.5, 0.5, 0.7)", text: "With w₁ = w₂ = 0.5 and θ = 0.7, only the input (1, 1) gives a sum of 1.0, which is above 0.7. This perceptron therefore implements <b>AND</b>. The lab cycles through all four input pairs; watch the output sphere.", cam: [0, 3, 10] },
    { t: "NAND and OR: same unit, different parameters", text: "Changing only the parameters changes the gate. <b>NAND</b> uses (−0.5, −0.5, −0.7). <b>OR</b> works with, for example, (0.5, 0.5, 0.2). Use the gate buttons to compare. All three gates are <b>linearly separable</b>: one straight line splits the 0 outputs from the 1 outputs.", cam: [0, 3, 10] },
    { t: "Why one perceptron cannot do XOR", text: "XOR outputs 1 only when exactly one input is 1. Plot the four points and no single straight line separates them, so a <b>single-layer perceptron cannot implement XOR</b>. The fix is a second layer: s₁ = NAND(x₁, x₂), s₂ = OR(x₁, x₂), y = AND(s₁, s₂). Stacking layers, together with non-linear activation, is the origin of the multi-layer perceptron.", cam: [0, 4, 12] },
  ],
  exam: ["AND = (0.5, 0.5, 0.7); NAND = (−0.5, −0.5, −0.7).", "A single-layer perceptron is a linear classifier and cannot solve XOR.", "XOR = AND(NAND, OR): a two-layer perceptron.", "Non-linearity comes from more layers <i>and</i> non-linear activation functions."],
  build({ scene, readout }) {
    const P = { AND: [0.5, 0.5, 0.7], OR: [0.5, 0.5, 0.2], NAND: [-0.5, -0.5, -0.7] }; let gate = "AND", x = [1, 0], auto = false, step = 0, acc = 0, k = 0;
    const inP = [V(-4, 1.4, 0), V(-4, -1.4, 0)], sP = V(0, 0, 0), oP = V(4, 0, 0);
    const ins = inP.map((p, i) => { const s = sphere(0.45, COL.blue); s.position.copy(p); scene.add(s); const l = label(`x${i + 1}`); l.position.set(p.x - 1, p.y, 0); scene.add(l); return s; });
    const rods = inP.map(p => { const r = tube(p, sP, 0.1, COL.green, { opacity: 0.9 }); scene.add(r); return r; });
    const wl = inP.map(p => { const l = label("w", { size: 0.28 }); l.position.copy(p.clone().lerp(sP, 0.5)).add(V(0, 0.55, 0)); scene.add(l); return l; });
    const sum = sphere(0.8, COL.amber, { emissive: 0x000000 }); scene.add(sum); const sl = label("Σ  vs  θ"); sl.position.set(0, 1.4, 0); scene.add(sl);
    scene.add(tube(sP, oP, 0.08, COL.grey)); const out = sphere(0.6, COL.grey); out.position.copy(oP); scene.add(out); const ol = label("y"); ol.position.set(4, 1.1, 0); scene.add(ol);
    const pulses = inP.map(() => { const p = sphere(0.13, COL.white, { emissive: 0xffffff, ei: 0.7 }); scene.add(p); return p; });
    function refresh() {
      const [w1, w2, th] = P[gate]; const s = w1 * x[0] + w2 * x[1]; const y = s > th ? 1 : 0;
      [w1, w2].forEach((w, i) => { rods[i].material.color.setHex(w >= 0 ? COL.green : COL.red); rods[i].scale.x = rods[i].scale.z = 0.4 + Math.abs(w) * 1.6; wl[i].setText(`w${i + 1} = ${w}`); ins[i].material.color.setHex(x[i] ? COL.blue : COL.dark); });
      out.material.color.setHex(y ? COL.green : COL.red); sum.material.emissive.setHex(y ? 0x4a3000 : 0); sl.setText(`Σ = ${f2(s)}   θ = ${th}`); ol.setText(`y = ${y}`);
      if (step >= 1) readout(`${gate}: s = ${w1}×${x[0]} + ${w2}×${x[1]} = ${f2(s)}\n${f2(s)} ${s > th ? ">" : "≤"} θ (${th})  →  y = ${y}`);
    }
    refresh();
    return {
      step(i) { step = i; auto = i === 3 || i === 4; if (i === 3) gate = "AND"; if (i === 5) { gate = "AND"; readout("XOR truth table\n x1 x2 | XOR | NAND OR → AND\n 0  0  |  0  |  1    0  →  0\n 0  1  |  1  |  1    1  →  1\n 1  0  |  1  |  1    1  →  1\n 1  1  |  0  |  0    1  →  0"); } else refresh(); },
      update(t, dt) { pulses.forEach((p, i) => { const kk = (t * 0.55 + i * 0.25) % 1; p.visible = !!x[i]; p.position.copy(kk < 0.7 ? inP[i].clone().lerp(sP, kk / 0.7) : sP.clone().lerp(oP, (kk - 0.7) / 0.3)); });
        if (auto) { acc += dt; if (acc > 1.6) { acc = 0; k = (k + 1) % 4; x = [k >> 1 & 1, k & 1]; refresh(); } } },
      controls: [{ label: "Toggle x1", fn: () => { x[0] ^= 1; auto = false; refresh(); } }, { label: "Toggle x2", fn: () => { x[1] ^= 1; auto = false; refresh(); } },
        { label: "AND", fn: () => { gate = "AND"; refresh(); } }, { label: "OR", fn: () => { gate = "OR"; refresh(); } }, { label: "NAND", fn: () => { gate = "NAND"; refresh(); } }],
    };
  },
};

L3.mlp = {
  title: "Forward and backward propagation", blurb: "How a deep network predicts and learns", kind: "3d",
  legend: [[COL.blue, "Forward signal"], [COL.red, "Gradient (backward)"], [COL.amber, "Output"]],
  steps: [
    { t: "Layers of a feedforward network", text: "The network has an <b>input layer</b> (2 features), two <b>hidden layers</b> (4 neurons each) and an <b>output layer</b> (1 neuron). Every neuron receives the weighted sum of <b>all</b> neurons in the previous layer, which is why these are called fully-connected layers. Signals travel one way only, so the network is a directed acyclic graph with no feedback.", cam: [0, 2, 13] },
    { t: "Forward propagation", text: "Each layer computes a <b>linear combination</b> z = W·a + b and then an <b>activation</b> a = f(z). Here f is the sigmoid. Brightness shows each neuron's activation. The readout follows one input sample through the network to its prediction ŷ.", cam: [0, 1.5, 11] },
    { t: "Measure the error with a loss function", text: "The prediction is compared with the true label t. For regression we might use MSE, L = ½(ŷ − t)². For classification, cross-entropy is the standard choice. The loss gives one number that says how wrong the network is.", cam: [3, 1, 8] },
    { t: "Backpropagation via the chain rule", text: "The gradient of the loss is passed <b>backwards</b> layer by layer. By the chain rule, ∂L/∂w = ∂L/∂ŷ · ∂ŷ/∂z · ∂z/∂w, so each weight learns how much it contributed to the error. Red pulses show the gradient flowing back.", cam: [0, 2, 11] },
    { t: "Vanishing gradients", text: "Each sigmoid layer multiplies the gradient by σ′(z) ≤ 0.25. With weights below 1 in magnitude, the gradient <b>shrinks</b> geometrically towards the input layers, so early layers learn very slowly. The pulses fade as they travel back. Large weights can instead cause <b>exploding</b> gradients. Remedies: ReLU and LSTM for vanishing gradients, gradient clipping for exploding ones.", cam: [-3, 2, 11] },
    { t: "Update the weights", text: "Finally every weight is moved against its gradient: w ← w − η·∂L/∂w. One forward pass, one backward pass and one update make a single training step. Repeating this over many batches and epochs reduces the loss.", cam: [0, 3, 12] },
  ],
  exam: ["FNN = one-way, no feedback, DAG; B (threshold) is called the bias.", "Forward = linear combination + activation; backward = chain rule.", "Sigmoid derivative ≤ 0.25 → vanishing gradients in deep sigmoid networks.", "Fixes: ReLU / LSTM (vanishing); gradient clipping (exploding)."],
  build({ scene, readout }) {
    const layers = [2, 4, 4, 1]; const X = [-4.5, -1.5, 1.5, 4.5]; const nodes = [];
    layers.forEach((n, l) => { const col = []; for (let i = 0; i < n; i++) { const s = sphere(0.36, l === 3 ? COL.amber : COL.blue, { emissive: 0x000000 }); s.position.set(X[l], (i - (n - 1) / 2) * 1.3, 0); scene.add(s); col.push(s); } nodes.push(col); });
    ["Input", "Hidden 1", "Hidden 2", "Output"].forEach((t, l) => { const lb = label(t, { size: 0.3 }); lb.position.set(X[l], 3.2, 0); scene.add(lb); });
    const r = (() => { let a = 7; return () => (a = (a * 9301 + 49297) % 233280) / 233280 - 0.5; })();
    const W = [], edges = [];
    for (let l = 0; l < 3; l++) { W.push(nodes[l + 1].map(() => nodes[l].map(() => r() * 2.4))); nodes[l].forEach((a, i) => nodes[l + 1].forEach((b, j) => { const m = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a.position, b.position]), new THREE.LineBasicMaterial({ color: W[l][j][i] > 0 ? 0x5f7fb5 : 0x9a5a5a, transparent: true, opacity: 0.25 + Math.min(0.6, Math.abs(W[l][j][i]) / 2) })); scene.add(m); edges.push({ a: a.position, b: b.position, l }); })); }
    const xIn = [0.8, 0.3]; const acts = [xIn];
    for (let l = 0; l < 3; l++) acts.push(W[l].map(row => sig(row.reduce((s, w, i) => s + w * acts[l][i], 0))));
    const yhat = acts[3][0], tgt = 1, loss = 0.5 * (yhat - tgt) ** 2;
    const yl = label(`ŷ = ${f2(yhat)}`); yl.position.set(6, 0, 0); scene.add(yl); yl.visible = false;
    const pulses = []; for (let i = 0; i < 36; i++) { const p = sphere(0.09, COL.blue, { emissive: COL.blue, ei: 0.8 }); p.visible = false; scene.add(p); pulses.push({ p, e: edges[i % edges.length], o: Math.random() }); }
    let mode = "idle";
    function shade(on) { nodes.forEach((col, l) => col.forEach((s, i) => s.material.emissive.setHex(on ? new THREE.Color(l === 3 ? COL.amber : COL.blue).multiplyScalar(acts[l][i] * 0.8).getHex() : 0))); }
    return {
      step(i) { mode = ["idle", "fwd", "loss", "back", "vanish", "fwd"][i]; shade(i >= 1); yl.visible = i >= 1;
        if (i === 1) readout(`x = [${xIn}]\nh1 = σ(W1·x)  = [${acts[1].map(f2).join(", ")}]\nh2 = σ(W2·h1) = [${acts[2].map(f2).join(", ")}]\nŷ  = σ(W3·h2) = ${f2(yhat)}`);
        if (i === 2) { yl.setText(`ŷ = ${f2(yhat)}   t = ${tgt}`); readout(`L = ½(ŷ − t)² = ½(${f2(yhat)} − ${tgt})² = ${loss.toFixed(4)}`); }
        if (i === 3) readout(`∂L/∂ŷ = ŷ − t = ${f2(yhat - tgt)}\nσ′(z_out) = ŷ(1 − ŷ) = ${(yhat * (1 - yhat)).toFixed(3)}\nδ_out = ${((yhat - tgt) * yhat * (1 - yhat)).toFixed(4)}  → sent back to every hidden weight`);
        if (i === 4) { const g = [1, 0.25, 0.0625, 0.0156]; readout(`Gradient scale after k sigmoid layers (best case σ′ = 0.25):\n${g.map((v, k) => `k=${k}: ×${v}`).join("\n")}`); }
        if (i === 5) readout(`w ← w − η · ∂L/∂w   (η = learning rate, e.g. 0.1)\nExample: w = 0.80, ∂L/∂w = 0.30 → w = 0.80 − 0.1×0.30 = 0.77`); },
      update(t) { pulses.forEach(o => { const back = mode === "back" || mode === "vanish"; const fwd = mode === "fwd" || mode === "loss"; o.p.visible = back || fwd; if (!o.p.visible) return;
        const k = (t * 0.45 + o.o) % 1; const stage = back ? 2 - o.e.l : o.e.l; const local = k * 3 - stage; o.p.visible = local >= 0 && local <= 1; if (!o.p.visible) return;
        o.p.position.copy(back ? o.e.b.clone().lerp(o.e.a, local) : o.e.a.clone().lerp(o.e.b, local)); o.p.material.color.setHex(back ? COL.red : COL.blue); o.p.material.emissive.setHex(back ? COL.red : COL.blue);
        o.p.scale.setScalar(mode === "vanish" ? Math.max(0.15, Math.pow(0.45, 2 - o.e.l + local)) * 1.6 : 1); }); },
    };
  },
};

L3.gradient = {
  title: "Gradient descent and optimizers", blurb: "BGD, SGD, mini-batch, momentum, Adam and the learning rate", kind: "3d", floorY: -1.2,
  legend: [[COL.amber, "Current weights"], [COL.white, "Path taken"], [COL.red, "Negative gradient"]],
  steps: [
    { t: "The loss surface", text: "Each point on this surface is one setting of two weights (w₁, w₂). Its height is the loss. Training means finding the lowest point. This surface has a <b>shallow local minimum</b> (front left) and a deeper <b>global minimum</b> (centre right).", cam: [9, 8, 9] },
    { t: "The gradient points uphill", text: "The gradient ∇L is the direction in which the loss <b>increases fastest</b>. Gradient descent therefore steps in the <b>opposite</b> direction: w ← w − η∇L. The red arrow shows −∇L at the current point.", cam: [7, 6, 7] },
    { t: "Batch gradient descent (BGD)", text: "BGD computes the gradient over <b>all</b> training samples before each update. The path is smooth and stable, but each step is expensive. The course notes it converges slowly on large datasets because every update touches every sample.", cam: [9, 8, 9] },
    { t: "Stochastic gradient descent (SGD)", text: "SGD uses <b>one random sample</b> per update. Each step is cheap but noisy, so the loss fluctuates and can even move uphill briefly. This online-learning variant is sometimes called incremental gradient descent.", cam: [9, 8, 9] },
    { t: "Mini-batch gradient descent (MBGD)", text: "MBGD averages the gradient over a small fixed <b>batch</b> (for example 32 or 64 samples). This balances stability and cost, which is why it is the most widely used method. Samples are shuffled after each epoch.", cam: [9, 8, 9] },
    { t: "Learning rate: too large or too small", text: "The learning rate η is a <b>hyperparameter</b>. Too large and the weights overshoot and oscillate, or diverge. Too small and progress crawls. Use the buttons to compare η = 0.6 with η = 0.05.", cam: [9, 8, 9] },
    { t: "Momentum", text: "Momentum adds a fraction α (0 ≤ α < 1) of the previous update: Δw(t) = −η∇L + α·Δw(t−1). Like a ball with inertia, it speeds up in consistent directions and can <b>roll over narrow local minima</b>. Its weakness is that both η and α must be set by hand.", cam: [9, 8, 9] },
    { t: "Adaptive methods: AdaGrad, RMSprop, Adam", text: "AdaGrad gives each parameter its own learning rate by dividing by the accumulated squared gradients. Because that sum only grows, learning can stall early. <b>RMSprop</b> fixes this with a decay coefficient and works well for RNNs. <b>Adam</b> combines momentum (first moment) with RMSprop-style scaling (second moment) and corrects their bias. Defaults are η = 0.001, β₁ = 0.9, β₂ = 0.999.", cam: [9, 8, 9] },
  ],
  exam: ["Update against the gradient: w ← w − η∇L.", "BGD: all samples, stable, slow. SGD: 1 sample, noisy. MBGD: a batch, the most widely used.", "Momentum: inertia, escapes narrow local minima; η and α set manually.", "AdaGrad's learning rate keeps shrinking; RMSprop adds decay; Adam defaults η = 0.001, β₁ = 0.9, β₂ = 0.999."],
  build({ scene, readout }) {
    const f = (x, y) => 0.09 * (x * x + y * y) - 1.6 * Math.exp(-((x - 1.6) ** 2 + (y - 0.6) ** 2) / 2.2) - 0.8 * Math.exp(-((x + 2.4) ** 2 + (y + 2.2) ** 2) / 0.9);
    const grad = (x, y) => { const h = 1e-3; return [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)]; };
    const g = new THREE.PlaneGeometry(12, 12, 120, 120); g.rotateX(-Math.PI / 2); const pos = g.attributes.position; const cols = [];
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), y = f(x, z); pos.setY(i, y); const c = new THREE.Color().setHSL(0.6 - Math.min(1, (y + 1.8) / 4.5) * 0.6, 0.62, 0.46); cols.push(c.r, c.g, c.b); }
    g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
    const surf = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05, side: THREE.DoubleSide })); surf.receiveShadow = true; scene.add(surf);
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.PlaneGeometry(12, 12, 24, 24)), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.05 })); scene.add(wire); wire.visible = false;
    const ball = sphere(0.22, COL.amber, { emissive: 0x553300 }); scene.add(ball);
    const trailGeo = new THREE.BufferGeometry(); scene.add(new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0xffffff })));
    let ar = null; const gl = label("global minimum", { size: 0.3 }); gl.position.set(1.6, f(1.6, 0.6) + 0.9, 0.6); scene.add(gl); const ll = label("local minimum", { size: 0.3 }); ll.position.set(-2.4, f(-2.4, -2.2) + 0.9, -2.2); scene.add(ll);
    let mode = "BGD", lr = 0.35, p, v, m2, s2, tstep, pts, acc = 0, running = false, start = [-4.2, -3.6];
    function reset() { p = start.slice(); v = [0, 0]; m2 = [0, 0]; s2 = [0, 0]; tstep = 0; pts = []; }
    reset();
    function stepOnce() {
      let [gx, gy] = grad(p[0], p[1]);
      if (mode === "SGD") { gx += (Math.random() - 0.5) * 1.2; gy += (Math.random() - 0.5) * 1.2; }
      if (mode === "MBGD") { gx += (Math.random() - 0.5) * 0.35; gy += (Math.random() - 0.5) * 0.35; }
      if (mode === "Momentum") { v = [0.85 * v[0] - lr * gx, 0.85 * v[1] - lr * gy]; p = [p[0] + v[0], p[1] + v[1]]; }
      else if (mode === "Adam") { tstep++; const b1 = 0.9, b2 = 0.999, a = 0.25; m2 = [b1 * m2[0] + (1 - b1) * gx, b1 * m2[1] + (1 - b1) * gy]; s2 = [b2 * s2[0] + (1 - b2) * gx * gx, b2 * s2[1] + (1 - b2) * gy * gy];
        const mh = m2.map(q => q / (1 - b1 ** tstep)), sh = s2.map(q => q / (1 - b2 ** tstep)); p = [p[0] - a * mh[0] / (Math.sqrt(sh[0]) + 1e-8), p[1] - a * mh[1] / (Math.sqrt(sh[1]) + 1e-8)]; }
      else p = [p[0] - lr * gx, p[1] - lr * gy];
      p = p.map(c => Math.max(-5.8, Math.min(5.8, c))); pts.push(V(p[0], f(p[0], p[1]) + 0.06, p[1])); if (pts.length > 400) pts.shift(); trailGeo.setFromPoints(pts);
      readout(`${mode}${mode === "Adam" ? "" : `  η = ${lr}`}   step ${pts.length}\nw = (${f2(p[0])}, ${f2(p[1])})   loss = ${f(p[0], p[1]).toFixed(3)}\n∇L = (${f2(gx)}, ${f2(gy)})`);
    }
    function showArrow() { if (ar) scene.remove(ar); const [gx, gy] = grad(p[0], p[1]); const n = Math.hypot(gx, gy) || 1; const a = V(p[0], f(p[0], p[1]) + 0.25, p[1]); const b = V(p[0] - gx / n * 1.6, 0, p[1] - gy / n * 1.6); b.y = f(b.x, b.z) + 0.25; ar = arrow(a, b, COL.red, 0.05); scene.add(ar); }
    function setMode(mo, s) { mode = mo; if (s) start = s; reset(); running = true; if (ar) { scene.remove(ar); ar = null; } }
    return {
      step(i) { running = false; if (ar) { scene.remove(ar); ar = null; } reset(); trailGeo.setFromPoints([]); lr = 0.35; start = [-4.2, -3.6];
        if (i === 1) { p = [-1.2, 3.2]; showArrow(); readout(`At w = (−1.20, 3.20):\n∇L = (${grad(-1.2, 3.2).map(f2).join(", ")})\nStep direction = −∇L (red arrow)`); }
        if (i === 2) setMode("BGD"); if (i === 3) setMode("SGD"); if (i === 4) setMode("MBGD");
        if (i === 5) { lr = 0.6; setMode("BGD", [-1.0, 4.5]); }
        if (i === 6) { lr = 0.12; setMode("Momentum", [-4.6, -2.6]); }
        if (i === 7) setMode("Adam", [-4.6, -2.6]); },
      update(t, dt) { if (running) { acc += dt; if (acc > 0.09) { acc = 0; if (pts.length < 260) stepOnce(); } } ball.position.set(p[0], f(p[0], p[1]) + 0.22, p[1]); },
      controls: [{ label: "Replay", fn: () => { reset(); running = true; } }, { label: "η = 0.6", fn: () => { lr = 0.6; if (mode === "Adam" || mode === "Momentum") mode = "BGD"; reset(); running = true; } }, { label: "η = 0.05", fn: () => { lr = 0.05; if (mode === "Adam" || mode === "Momentum") mode = "BGD"; reset(); running = true; } },
        { label: "Plain GD from same start", fn: () => { lr = 0.12; setMode("BGD", [-4.6, -2.6]); } }, { label: "Momentum", fn: () => { lr = 0.12; setMode("Momentum", [-4.6, -2.6]); } }],
    };
  },
};

L3.cnn = {
  title: "Convolution, stride, padding and pooling", blurb: "How a kernel produces a feature map", kind: "3d", floorY: -0.6,
  legend: [[COL.white, "Input pixel value"], [COL.amber, "3×3 kernel window"], [COL.teal, "Feature map value"], [COL.green, "Max-pooled value"]],
  steps: [
    { t: "Input and kernel", text: "The input is a 6×6 single-channel image; cell height and the label show pixel values. The <b>convolution kernel</b> is a 3×3 grid of weights (shown in the readout). This kernel responds to vertical edges. Its weights are learned during training.", cam: [0, 9, 8], look: [0, 0, 0] },
    { t: "One output value = one dot product", text: "Place the kernel over a 3×3 patch, multiply element by element, add the products and add the bias. That gives <b>one</b> number in the feature map. The readout shows the full calculation for the highlighted position. Each output neuron only sees this small <b>local receptive field</b>.", cam: [-3, 7, 6], look: [-2, 0, 0] },
    { t: "Slide the kernel (stride 1)", text: "The kernel slides one cell at a time (stride S = 1), reusing the <b>same nine weights</b> everywhere. This is <b>parameter sharing</b>. Output size = (W − K + 2P)/S + 1 = (6 − 3 + 0)/1 + 1 = <b>4</b>, so the feature map is 4×4.", cam: [0, 9, 8] },
    { t: "Activation and max pooling", text: "The feature map passes through ReLU (negatives become 0). A <b>2×2 max-pooling</b> window with stride 2 then keeps the largest value in each block: 4×4 → <b>2×2</b>. Pooling reduces dimensions and makes features more robust to small shifts. Average pooling would keep the mean instead.", cam: [3, 8, 7], look: [3, 0, 0] },
    { t: "Padding and stride change the size", text: "With padding P = 1 (a border of zeros) and stride 1: (6 − 3 + 2)/1 + 1 = <b>6</b>, so the size is preserved. With stride 2 and no padding: (6 − 3)/2 + 1 = 2.5, which rounds down to <b>2</b>. The readout lists common cases.", cam: [0, 9, 8] },
    { t: "Channels, kernels and parameters", text: "Real layers have many kernels, and each one produces its own feature map (output channel). A kernel spans <b>all</b> input channels. Parameters = (K × K × C_in + 1) × C_out. For example, nn.Conv2d(3, 16, 3) has (3·3·3 + 1)·16 = <b>448</b> parameters. After several conv and pooling stages, the features are flattened into fully-connected layers, with softmax at the output.", cam: [0, 9, 8] },
  ],
  exam: ["CNN = convolutional + pooling + fully-connected layers (+ activation).", "Local receptive field + parameter sharing → far fewer parameters.", "Output = (W − K + 2P)/S + 1; 2×2 pooling with stride 2 halves height and width.", "Max pooling keeps the maximum; average pooling keeps the mean."],
  build({ scene, readout }) {
    const img = [[0, 0, 9, 9, 0, 0], [0, 0, 9, 9, 0, 0], [0, 0, 9, 9, 0, 0], [0, 0, 9, 9, 0, 0], [0, 0, 9, 9, 0, 0], [0, 0, 9, 9, 0, 0]].map((r, i) => r.map((v, j) => v ? v - (i + j) % 3 : (i * j) % 2));
    const K = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]; const S = 0.62, ox = -5.2, oz = -1.6;
    const cells = []; img.forEach((row, i) => row.forEach((v, j) => { const b = rbox(0.55, 0.12 + v * 0.07, 0.55, v > 4 ? COL.white : 0x3a4760); b.position.set(ox + j * S, (0.12 + v * 0.07) / 2, oz + i * S); scene.add(b); const l = label(String(v), { size: 0.22, bg: null, color: v > 4 ? "#1b2430" : "#cbd5e6" }); l.position.set(ox + j * S, 0.12 + v * 0.07 + 0.18, oz + i * S); scene.add(l); cells.push(b); }));
    const win = new THREE.Mesh(new THREE.BoxGeometry(3 * S, 1.2, 3 * S), new THREE.MeshBasicMaterial({ color: COL.amber, wireframe: true })); scene.add(win);
    const fm = []; for (let i = 0; i < 4; i++) { fm.push([]); for (let j = 0; j < 4; j++) { let s = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s += img[i + a][j + b] * K[a][b]; fm[i].push(s); } }
    const fx = 0.9, fz = -1.0; const fcells = [], flabels = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const b = rbox(0.55, 0.08, 0.55, 0x23314a); b.position.set(fx + j * S, 0.04, fz + i * S); scene.add(b); fcells.push(b); const l = label("", { size: 0.22, bg: null }); l.position.set(fx + j * S, 0.4, fz + i * S); l.visible = false; scene.add(l); flabels.push(l); }
    const pcells = [], plabels = []; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const b = rbox(0.7, 0.08, 0.7, 0x23314a); b.position.set(4.6 + j * 0.85, 0.04, -0.4 + i * 0.85); scene.add(b); pcells.push(b); const l = label("", { size: 0.24, bg: null }); l.position.set(4.6 + j * 0.85, 0.5, -0.4 + i * 0.85); l.visible = false; scene.add(l); plabels.push(l); }
    [["Input 6×6", -3.65, -2.6], ["Feature map 4×4", 1.85, -2.0], ["Max pool 2×2", 5.0, -1.3]].forEach(([t, x, z]) => { const l = label(t, { size: 0.3 }); l.position.set(x, 1.5, z); scene.add(l); });
    let mode = 0, idx = 0, acc = 0;
    function placeWin(i, j) { win.position.set(ox + (j + 1) * S, 0.5, oz + (i + 1) * S); }
    function showCell(n, on) { const i = n >> 2, j = n & 3, v = Math.max(0, fm[i][j]); const b = fcells[n]; b.scale.y = on ? 1 + Math.abs(fm[i][j]) * 1.1 : 1; b.position.y = 0.04 * b.scale.y; b.material.color.setHex(on ? (fm[i][j] > 0 ? COL.teal : 0x5b3a3a) : 0x23314a); flabels[n].visible = on; flabels[n].setText(String(mode >= 3 ? v : fm[i][j])); }
    function explain(i, j) { const terms = []; let s = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { if (K[a][b]) { terms.push(`${K[a][b] > 0 ? "+" : "−"}${img[i + a][j + b]}`); s += img[i + a][j + b] * K[a][b]; } }
      readout(`Kernel K = [[−1 0 1], [−1 0 1], [−1 0 1]]\nPosition (${i},${j}): Σ input·K = ${terms.join(" ")}\n= ${s}   (bias = 0)`); }
    function pool() { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const blk = [fm[2 * i][2 * j], fm[2 * i][2 * j + 1], fm[2 * i + 1][2 * j], fm[2 * i + 1][2 * j + 1]].map(v => Math.max(0, v)); const mx = Math.max(...blk); const b = pcells[i * 2 + j]; b.scale.y = 1 + mx * 1.1; b.position.y = 0.04 * b.scale.y; b.material.color.setHex(COL.green); plabels[i * 2 + j].visible = true; plabels[i * 2 + j].setText(String(mx)); } }
    function clearAll() { for (let n = 0; n < 16; n++) showCell(n, false); pcells.forEach((b, k) => { b.scale.y = 1; b.position.y = 0.04; b.material.color.setHex(0x23314a); plabels[k].visible = false; }); }
    return {
      step(i) { mode = i; idx = 0; acc = 0; clearAll(); win.visible = true;
        if (i === 0) { placeWin(0, 0); readout("Kernel K (3×3):\n −1  0  1\n −1  0  1\n −1  0  1"); }
        if (i === 1) { placeWin(0, 1); showCell(1, true); explain(0, 1); }
        if (i === 3) { for (let n = 0; n < 16; n++) showCell(n, true); pool(); win.visible = false; readout(`After ReLU:\n${fm.map(r => r.map(v => String(Math.max(0, v)).padStart(3)).join("")).join("\n")}\nMax of each 2×2 block → 2×2 output`); }
        if (i === 4) { for (let n = 0; n < 16; n++) showCell(n, true); win.visible = false; readout("Output size = (W − K + 2P)/S + 1\nW=6 K=3 P=0 S=1 → 4\nW=6 K=3 P=1 S=1 → 6 (same)\nW=6 K=3 P=0 S=2 → 2 (floor of 2.5)\nW=32 K=5 P=0 S=1 → 28\nW=28 K=5 P=2 S=1 → 28"); }
        if (i === 5) { for (let n = 0; n < 16; n++) showCell(n, true); win.visible = false; readout("Params = (K·K·C_in + 1) · C_out\nConv2d(1, 6, 5):  (25·1 + 1)·6  = 156\nConv2d(3, 16, 3): (9·3 + 1)·16  = 448\nConv2d(6, 16, 5): (25·6 + 1)·16 = 2,416"); } },
      update(t, dt) { if (mode !== 2) return; acc += dt; if (acc < 0.55) return; acc = 0; if (idx === 0) clearAll(); const i = idx >> 2, j = idx & 3; placeWin(i, j); showCell(idx, true); explain(i, j); idx = (idx + 1) % 16; },
    };
  },
};

L3.rnn = {
  title: "Recurrent networks and LSTM", blurb: "Hidden state through time, BPTT and gates", kind: "3d",
  legend: [[COL.blue, "Input xₜ"], [COL.violet, "RNN cell (shared weights)"], [COL.amber, "Hidden state hₜ"], [COL.teal, "LSTM cell state"]],
  steps: [
    { t: "Unrolling an RNN through time", text: "An RNN processes a sequence one element at a time. At each step t the cell takes the input <b>xₜ</b> and the previous hidden state <b>hₜ₋₁</b>, and produces a new hidden state: hₜ = f(U·xₜ + W·hₜ₋₁). Drawn across time like this, the network is said to be <b>unrolled</b>.", cam: [0, 2, 13] },
    { t: "One set of weights, reused", text: "Every time step uses the <b>same</b> U, W and V matrices, so the parameter count does not grow with sequence length. The output at step t is oₜ = g(V·hₜ). The hidden state is the network's memory of what it has read so far.", cam: [0, 3, 11] },
    { t: "Training with BPTT", text: "Back-propagation through time unrolls the sequence and sends errors backwards through every step. The gradient for each shared weight is the <b>sum</b> over all time steps. The steps are: compute outputs (forward), compute errors (backward), compute gradients, then update with SGD.", cam: [0, 2, 12] },
    { t: "Long-term dependencies fade", text: "The gradient is multiplied by a similar factor at each step, so over long sequences it tends to <b>vanish</b> (or explode). The memory pulse shrinks as it travels. A clue at the start of a long document is effectively forgotten by the end. This is the main weakness of a standard RNN.", cam: [0, 2, 12] },
    { t: "LSTM: a protected cell state", text: "An LSTM adds a <b>cell state</b> Cₜ (the teal conveyor belt) that carries information with only small, gated changes. Three sigmoid gates, each outputting 0–1, control it: the <b>forget gate</b> decides what to discard from Cₜ₋₁, the <b>input gate</b> (sigmoid plus a tanh candidate) decides what to add, and the <b>output gate</b> decides what part of tanh(Cₜ) becomes hₜ.", cam: [0, 3, 10] },
    { t: "RNN input–output patterns", text: "One-to-one: ordinary classification. <b>One-to-many</b>: image captioning (one image → a sentence). <b>Many-to-one</b>: sentiment analysis (a sentence → one label). <b>Many-to-many</b>: machine translation or video frame labelling. Seq2Seq is an encoder-decoder built from RNNs or LSTMs.", cam: [0, 2, 13] },
  ],
  exam: ["Hidden state = memory; the same weights are shared across all time steps.", "BPTT: gradient of a shared weight = sum over time steps; long sequences → vanishing/exploding.", "LSTM gates: forget → input (sigmoid + tanh candidate) → output; 1 = keep, 0 = discard.", "Image caption = one-to-many; sentiment = many-to-one; translation = many-to-many."],
  build({ scene, readout }) {
    const words = ["The", "transfer", "was", "flagged"]; const N = words.length; const X = i => -4.5 + i * 3;
    const cells = [], links = [], gates = [];
    words.forEach((w, i) => { const c = rbox(1.6, 1.2, 1.1, COL.violet); c.position.set(X(i), 0, 0); scene.add(c); cells.push(c);
      const xi = sphere(0.3, COL.blue); xi.position.set(X(i), -2.2, 0); scene.add(xi); scene.add(tube(V(X(i), -1.9, 0), V(X(i), -0.6, 0), 0.05, COL.grey));
      const yo = sphere(0.3, COL.green); yo.position.set(X(i), 2.2, 0); scene.add(yo); scene.add(tube(V(X(i), 0.6, 0), V(X(i), 1.9, 0), 0.05, COL.grey));
      const l = label(`x${i + 1}: "${w}"`, { size: 0.26 }); l.position.set(X(i), -2.9, 0); scene.add(l); const ol = label(`o${i + 1}`, { size: 0.26 }); ol.position.set(X(i), 2.85, 0); scene.add(ol);
      if (i < N - 1) { const t = tube(V(X(i) + 0.8, 0, 0), V(X(i + 1) - 0.8, 0, 0), 0.07, COL.amber); scene.add(t); links.push(t); const hl = label(`h${i + 1}`, { size: 0.24 }); hl.position.set(X(i) + 1.5, 0.45, 0); scene.add(hl); }
      ["F", "I", "O"].forEach((g, k) => { const s = sphere(0.17, [COL.red, COL.green, COL.blue][k], { emissive: [COL.red, COL.green, COL.blue][k], ei: 0.3 }); s.position.set(X(i) - 0.45 + k * 0.45, 0.85, 0.62); s.visible = false; scene.add(s); gates.push(s); const gl = label(g, { size: 0.18, bg: null }); gl.position.set(X(i) - 0.45 + k * 0.45, 0.85, 0.85); gl.visible = false; scene.add(gl); gates.push(gl); }); });
    const belt = tube(V(-5.6, 1.0, 0), V(5.6, 1.0, 0), 0.09, COL.teal); belt.visible = false; scene.add(belt);
    const bl = label("Cell state C (long-term memory)", { size: 0.26 }); bl.position.set(0, 1.45, 0); bl.visible = false; scene.add(bl);
    const pulse = sphere(0.22, COL.amber, { emissive: 0x8a5a00 }); scene.add(pulse); let mode = 0;
    const back = sphere(0.18, COL.red, { emissive: COL.red, ei: 0.6 }); back.visible = false; scene.add(back);
    return {
      step(i) { mode = i; const lstm = i === 4; belt.visible = bl.visible = lstm; gates.forEach(g => g.visible = lstm); back.visible = i === 2 || i === 3;
        if (i === 1) readout("hₜ = tanh(U·xₜ + W·hₜ₋₁ + b)\noₜ = softmax(V·hₜ)\nSame U, W, V at every step");
        if (i === 3) readout("Gradient reaching step 1 from step 4 ≈ (factor per step)³\nfactor 0.5 → 0.125   factor 0.25 → 0.016\nfactor 1.5 → 3.375 (exploding)");
        if (i === 4) readout("fₜ = σ(W_f·[hₜ₋₁, xₜ] + b_f)\niₜ = σ(W_i·[hₜ₋₁, xₜ] + b_i)   C̃ₜ = tanh(W_C·[hₜ₋₁, xₜ] + b_C)\nCₜ = fₜ * Cₜ₋₁ + iₜ * C̃ₜ\noₜ = σ(W_o·[hₜ₋₁, xₜ] + b_o)   hₜ = oₜ * tanh(Cₜ)");
        if (i === 5) readout("one-to-one  : image → class\none-to-many : image → caption\nmany-to-one : review → sentiment\nmany-to-many: English → French"); },
      update(t) { const k = (t * 0.28) % 1; const x = -4.5 + k * 9; const lstm = mode === 4; pulse.position.set(x, lstm ? 1.0 : 0, 0);
        pulse.scale.setScalar(mode === 3 ? Math.max(0.25, 1 - k * 0.85) : 1); cells.forEach(c => c.material.emissive.setHex(Math.abs(c.position.x - x) < 0.9 ? 0x2a1d55 : 0));
        if (back.visible) { const kb = (t * 0.28 + 0.5) % 1; back.position.set(4.5 - kb * 9, -0.75, 0); back.scale.setScalar(mode === 3 ? Math.max(0.2, 1 - kb * 0.9) : 1); }
        if (lstm) gates.forEach((g, j) => { if (g.isMesh) g.scale.setScalar(0.8 + 0.35 * Math.abs(Math.sin(t * 2 + j))); }); },
    };
  },
};

L3.attention = {
  title: "Attention and self-attention", blurb: "Query, key, value, softmax weights and the weighted sum", kind: "3d",
  legend: [[COL.amber, "Query token"], [COL.blue, "Key / value tokens"], [COL.green, "Attention weight"]],
  steps: [
    { t: "The idea: focus on what matters", text: "Attention lets a model weigh every element of the input by its relevance to the current element, rather than squeezing everything into one fixed vector as RNN Seq2Seq does. The course uses a library analogy. The <b>query</b> is what you are looking for, the <b>keys</b> are the labels on the books, and the <b>values</b> are the books' contents.", cam: [0, 5, 10] },
    { t: "Step 1: similarity scores", text: "Compare the query with every key. In the Transformer this is a dot product: <b>sᵢ = q · kᵢ</b>, scaled by √dₖ to keep values in a sensible range. Here the query is the word “its” in <i>“The law will take its course in application”</i>. The readout shows the scores.", cam: [0, 5, 9] },
    { t: "Step 2: softmax to weights", text: "Softmax turns the scores into weights <b>aᵢ</b> between 0 and 1 that sum to 1. Arc thickness shows each weight. “its” attends most strongly to <b>“law”</b> and <b>“application”</b>, which matches the course example.", cam: [0, 6, 8] },
    { t: "Step 3: weighted sum of values", text: "The output for “its” is <b>Σ aᵢ·vᵢ</b>: a blend of the value vectors dominated by the relevant words. Because no step depends on the previous one, every position can be computed <b>in parallel</b>, unlike in an RNN.", cam: [0, 5, 9] },
    { t: "Self-attention vs encoder–decoder attention", text: "In <b>self-attention</b>, queries, keys and values all come from the <b>same</b> sequence (source–source or target–target). In encoder–decoder attention, the queries come from the target and the keys and values from the source. The computation is identical; only the objects differ. Press the button to move the query to another word.", cam: [0, 6, 9] },
    { t: "Why it changed NLP", text: "Advantages listed in the course: <b>fewer parameters</b> than CNN/RNN, <b>higher speed</b> through parallelism, and <b>better results</b> on long-range dependencies. The Transformer (Google, 2017, “Attention Is All You Need”) is built from self-attention plus feed-forward layers, with no recurrence and no convolution.", cam: [0, 5, 10] },
  ],
  exam: ["Three steps: Q·K similarity → softmax → weighted sum of V.", "Self-attention: Q, K, V from the same sequence; same computation as ordinary attention.", "Advantages: fewer parameters, faster (parallel), better long-range results.", "Transformer = 2017, Google, drops RNN and CNN, encoder–decoder."],
  build({ scene, readout }) {
    const toks = ["The", "law", "will", "take", "its", "course", "in", "application"];
    const S = { 4: [0.2, 2.6, 0.1, 0.4, 0.9, 1.1, 0.0, 2.4], 1: [0.8, 1.6, 0.6, 1.2, 1.5, 0.5, 0.1, 1.3], 3: [0.2, 0.9, 1.4, 1.2, 0.3, 2.1, 0.1, 0.4], 7: [0.3, 2.1, 0.1, 0.3, 1.9, 0.4, 0.9, 1.0] };
    const P = toks.map((t, i) => { const a = Math.PI * (0.08 + 0.84 * i / (toks.length - 1)); const p = V(-Math.cos(a) * 5.2, 0, -Math.sin(a) * 2.6 + 1.6); const s = sphere(0.36, COL.blue); s.position.copy(p); scene.add(s); const l = label(t, { size: 0.32 }); l.position.set(p.x, 0.8, p.z); scene.add(l); return { p, s }; });
    const bars = P.map(o => { const b = rbox(0.3, 1, 0.3, COL.green, { emissive: 0x0e4a30 }); b.position.set(o.p.x, -1.2, o.p.z); scene.add(b); return b; });
    let q = 4, arcs = [], phase = 0;
    const out = sphere(0.45, COL.amber, { emissive: 0x4a3000 }); out.position.set(0, 2.8, -2.2); out.visible = false; scene.add(out); const outl = label("output for “its”", { size: 0.28 }); outl.position.set(0, 3.6, -2.2); outl.visible = false; scene.add(outl);
    const softmax = a => { const m = Math.max(...a); const e = a.map(v => Math.exp(v - m)); const s = e.reduce((x, y) => x + y, 0); return e.map(v => v / s); };
    function draw() { arcs.forEach(a => scene.remove(a)); arcs = []; const s = S[q]; const w = softmax(s);
      P.forEach((o, i) => { o.s.material.color.setHex(i === q ? COL.amber : COL.blue); o.s.scale.setScalar(i === q ? 1.25 : 1); });
      bars.forEach((b, i) => { const h = phase >= 2 ? 0.05 + w[i] * 6 : 0.05; b.scale.y = h; b.position.y = -1.6 + h / 2; b.visible = phase >= 2; });
      if (phase >= 2) P.forEach((o, i) => { if (i === q) return; const mid = P[q].p.clone().lerp(o.p, 0.5).add(V(0, 1 + w[i] * 6, 0)); const c = new THREE.QuadraticBezierCurve3(P[q].p, mid, o.p);
        const m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.012 + w[i] * 0.22, 10, false), mat(COL.green, { opacity: 0.35 + w[i] * 1.6, emissive: 0x0e4a30 })); scene.add(m); arcs.push(m); });
      out.visible = outl.visible = phase >= 3; outl.setText(`output for “${toks[q]}”`);
      if (phase === 1) readout(`Query = “${toks[q]}”\nscores sᵢ = q·kᵢ/√dₖ:\n${toks.map((t, i) => `${t.padEnd(12)} ${s[i].toFixed(1)}`).join("\n")}`);
      if (phase >= 2) readout(`softmax weights (sum = 1):\n${toks.map((t, i) => `${t.padEnd(12)} ${w[i].toFixed(3)}`).join("\n")}`);
      if (phase === 3) readout(`output = Σ aᵢ·vᵢ\n= ${w.map((x, i) => `${x.toFixed(2)}·v(${toks[i]})`).filter((_, i) => w[i] > 0.08).join(" + ")} + …`); }
    return {
      step(i) { phase = [0, 1, 2, 3, 2, 2][i]; if (i <= 3) q = 4; draw(); },
      update(t) { if (out.visible) out.position.y = 2.8 + Math.sin(t * 2) * 0.08; },
      controls: [{ label: "Next query word", fn: () => { const o = [4, 1, 3, 7]; q = o[(o.indexOf(q) + 1) % o.length]; if (phase < 2) phase = 2; draw(); } }],
    };
  },
};

L3.transformer = {
  title: "Inside the Transformer", blurb: "Encoder and decoder stacks; BERT versus GPT", kind: "3d", floorY: -3.2,
  legend: [[COL.blue, "Encoder"], [COL.orange, "Decoder"], [COL.green, "Attention sub-layer"], [COL.violet, "Feed-forward sub-layer"]],
  steps: [
    { t: "Inputs: embeddings plus positions", text: "Tokens are mapped to vectors by an <b>input embedding</b>. Self-attention has no built-in sense of order, so a <b>positional encoding</b> is added to each embedding to tell the model where each token sits in the sequence.", cam: [0, 0, 14], look: [0, -1, 0] },
    { t: "The encoder block", text: "Each encoder layer has two sub-layers: <b>multi-head self-attention</b> and a position-wise <b>feed-forward</b> network. Each sub-layer is wrapped in a residual connection and layer normalisation (<b>Add & Norm</b>). The original model stacks N = 6 identical encoder layers.", cam: [-4, 1, 10], look: [-3, 0, 0] },
    { t: "The decoder block", text: "Each decoder layer has three sub-layers. <b>Masked</b> multi-head self-attention stops a position from seeing future tokens. <b>Encoder–decoder attention</b> takes its queries from the decoder and its keys and values from the encoder output. A feed-forward network follows. A final <b>Linear + Softmax</b> produces next-token probabilities.", cam: [4, 1, 10], look: [3, 0, 0] },
    { t: "Multi-head attention", text: "Instead of a single attention, the model runs <b>h heads in parallel</b>, each with its own learned Q, K and V projections. Different heads can focus on different relationships, for example syntax or coreference. Their outputs are concatenated and projected.", cam: [-3, 2, 8], look: [-3, 0, 0] },
    { t: "BERT: encoder only", text: "<b>BERT</b> (Google, 2018) keeps only the encoder stack and reads context in <b>both directions</b> at once (bidirectional). It was trained on about 3.3 billion words from BookCorpus and Wikipedia with 340 million parameters. It excels at understanding tasks such as classification and question answering.", cam: [-4, 1, 11], look: [-3, 0, 0] },
    { t: "GPT: decoder only", text: "<b>GPT</b> keeps only the (masked) decoder stack and generates text left to right, one token at a time. Scaling this design up produced today's large language models. A Mixture-of-Experts variant replaces the feed-forward block with several experts plus a gate.", cam: [4, 1, 11], look: [3, 0, 0] },
  ],
  exam: ["Transformer = encoder–decoder built from attention + feed-forward; no RNN/CNN.", "Decoder uses masked self-attention plus encoder–decoder attention.", "BERT = encoder, bidirectional, 2018, 340M parameters, 3.3B words. GPT = decoder.", "Positional encoding supplies word order."],
  build({ scene }) {
    const groups = { enc: new THREE.Group(), dec: new THREE.Group() }; scene.add(groups.enc, groups.dec); const parts = {};
    function block(g, x, y, w, h, color, text, key) { const b = rbox(w, h, 1.2, color); b.position.set(x, y, 0); g.add(b); const l = label(text, { size: 0.26, bg: null, color: "#0d1421", depthTest: true }); l.position.set(x, y, 0.65); g.add(l); if (key) (parts[key] = parts[key] || []).push(b); return b; }
    const ex = -3, dx = 3;
    block(groups.enc, ex, -2.6, 2.6, 0.5, COL.grey, "Input embedding + positional enc.", "embed");
    const encFrame = rbox(3.2, 3.6, 1.0, COL.blue, { opacity: 0.18 }); encFrame.position.set(ex, 0, -0.3); groups.enc.add(encFrame); (parts.enc = []).push(encFrame);
    block(groups.enc, ex, -1.1, 2.6, 0.55, COL.green, "Multi-head self-attention", "mha"); block(groups.enc, ex, -0.45, 2.6, 0.3, COL.grey, "Add & Norm");
    block(groups.enc, ex, 0.4, 2.6, 0.55, COL.violet, "Feed-forward", "ffn"); block(groups.enc, ex, 1.05, 2.6, 0.3, COL.grey, "Add & Norm");
    const encL = label("Encoder × N", { size: 0.32 }); encL.position.set(ex, 2.3, 0); groups.enc.add(encL);
    block(groups.dec, dx, -2.6, 2.6, 0.5, COL.grey, "Output embedding + positional enc.", "embed");
    const decFrame = rbox(3.2, 4.6, 1.0, COL.orange, { opacity: 0.18 }); decFrame.position.set(dx, 0.4, -0.3); groups.dec.add(decFrame); (parts.dec = []).push(decFrame);
    block(groups.dec, dx, -1.4, 2.6, 0.5, COL.green, "Masked multi-head attention", "masked"); block(groups.dec, dx, -0.8, 2.6, 0.28, COL.grey, "Add & Norm");
    block(groups.dec, dx, -0.15, 2.6, 0.5, COL.green, "Encoder–decoder attention", "cross"); block(groups.dec, dx, 0.45, 2.6, 0.28, COL.grey, "Add & Norm");
    block(groups.dec, dx, 1.1, 2.6, 0.5, COL.violet, "Feed-forward", "ffn"); block(groups.dec, dx, 1.7, 2.6, 0.28, COL.grey, "Add & Norm");
    block(groups.dec, dx, 3.3, 2.6, 0.5, COL.amber, "Linear + Softmax → probabilities", "head");
    const decL = label("Decoder × N", { size: 0.32 }); decL.position.set(dx + 2.4, 2.4, 0); groups.dec.add(decL);
    const bridge = tube(V(ex + 1.6, 1.0, 0), V(dx - 1.3, -0.15, 0), 0.06, COL.green); scene.add(bridge);
    const heads = []; for (let h = 0; h < 4; h++) { const s = rbox(0.5, 0.35, 0.35, [COL.green, COL.teal, COL.amber, COL.violet][h], { emissive: 0x112211 }); s.position.set(ex - 0.9 + h * 0.6, -1.1, 0.9); s.visible = false; scene.add(s); heads.push(s); }
    const all = [...groups.enc.children, ...groups.dec.children].filter(o => o.isMesh);
    function dim(keys, groupOnly) { all.forEach(o => { o.material.opacity = o.material.transparent ? 0.18 : 1; o.material.emissive && o.material.emissive.setHex(0); }); (keys || []).forEach(k => (parts[k] || []).forEach(b => b.material.emissive.setHex(0x333333))); }
    return {
      step(i) { groups.enc.visible = i !== 5; groups.dec.visible = i !== 4; bridge.visible = i < 4; heads.forEach(h => h.visible = i === 3);
        dim([["embed"], ["mha", "ffn"], ["masked", "cross", "head"], ["mha"], ["mha", "ffn"], ["masked", "ffn", "head"]][i]); },
      update(t) { heads.forEach((h, k) => { if (h.visible) h.position.y = -1.1 + 0.45 + Math.sin(t * 2 + k) * 0.08; }); },
    };
  },
};

L3.kmeans = {
  title: "k-means clustering", blurb: "Assignment and update steps until convergence", kind: "3d",
  legend: [[COL.grey, "Unassigned sample"], [COL.amber, "Centroid"]],
  steps: [
    { t: "Unlabelled data", text: "k-means is <b>unsupervised</b>. Each sample has features but no label. Here every point is a customer described by three features, for example monthly transactions, average balance and digital-channel usage. We ask for <b>k = 3</b> clusters. Note that k is a hyperparameter.", cam: [8, 6, 10] },
    { t: "Initialise centroids", text: "Choose k initial <b>centroids</b>, often random samples. A poor start can lead to a poor local solution, so in practice the algorithm is run several times with different starts.", cam: [8, 6, 10] },
    { t: "Assignment step", text: "Assign every sample to its <b>nearest</b> centroid, usually by Euclidean distance. The points take their cluster's colour.", cam: [8, 6, 10] },
    { t: "Update step", text: "Move each centroid to the <b>mean</b> of the samples assigned to it. Alternating assignment and update steps always lowers the <b>within-cluster variance</b> (sum of squared distances).", cam: [8, 6, 10] },
    { t: "Repeat until stable", text: "Repeat until assignments stop changing. The result has high similarity within each cluster and low similarity between clusters. Press Restart to try a new random initialisation.", cam: [9, 7, 11] },
    { t: "k-means compared with other methods", text: "k-means needs k up front and produces flat clusters. <b>Hierarchical clustering</b> instead builds a tree, either bottom-up (aggregation) or top-down (splitting), with all samples at the root and single samples at the leaves. Do not confuse k-means (unsupervised) with <b>k-NN</b> (supervised classification by majority vote of neighbours).", cam: [8, 6, 10] },
  ],
  exam: ["k-means: input k and n samples; output k clusters minimising within-cluster variance.", "Steps: initialise → assign to nearest centroid → move centroid to mean → repeat.", "Unsupervised (no labels). k-NN is supervised; k-means is not.", "Hierarchical clustering: bottom-up or top-down tree."],
  build({ scene, readout }) {
    const cols = [COL.red, COL.green, COL.blue]; const centers = [[-3, 1, -1.5], [3, -0.5, 1.8], [0.2, 1.8, 3.2]];
    let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
    const pts = []; centers.forEach(c => { for (let i = 0; i < 45; i++) { const v = V(c[0] + rnd() * 3, c[1] + rnd() * 2.6, c[2] + rnd() * 3); const s = sphere(0.11, COL.grey); s.position.copy(v); scene.add(s); pts.push({ v, s, k: -1 }); } });
    const cm = cols.map(c => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), mat(COL.amber, { emissive: c, ei: 0.5 })); m.castShadow = true; scene.add(m); return m; });
    let cent = [], target = [], it = 0, mode = 0, acc = 0, phase = 0;
    function init() { cent = [V(-4, 2.5, 3), V(-3.5, 2.2, 2.6), V(4, -1, -3)].map(v => v.clone().add(V(rnd() * 2, rnd(), rnd() * 2))); target = cent.map(c => c.clone()); it = 0; phase = 0; pts.forEach(p => { p.k = -1; p.s.material.color.setHex(COL.grey); }); }
    function sse() { return pts.reduce((a, p) => a + (p.k >= 0 ? p.v.distanceToSquared(target[p.k]) : 0), 0); }
    function assign() { let ch = 0; pts.forEach(p => { let b = 0, bd = 1e9; target.forEach((c, i) => { const d = c.distanceTo(p.v); if (d < bd) { bd = d; b = i; } }); if (p.k !== b) ch++; p.k = b; p.s.material.color.setHex(cols[b]); }); return ch; }
    function update() { target = target.map((c, i) => { const m = pts.filter(p => p.k === i); return m.length ? m.reduce((a, p) => a.add(p.v), V(0, 0, 0)).multiplyScalar(1 / m.length) : c; }); it++; }
    init();
    return {
      step(i) { mode = i; if (i <= 1) init(); cm.forEach(m => m.visible = i >= 1);
        if (i === 2) { const ch = assign(); readout(`Assigned ${pts.length} samples · ${ch} changed\nWithin-cluster SSE = ${sse().toFixed(1)}`); }
        if (i === 3) { if (pts[0].k < 0) assign(); update(); readout(`Centroids moved to cluster means (iteration ${it})\nSSE = ${sse().toFixed(1)}`); }
        if (i === 4) { acc = 0; phase = 0; } },
      update(t, dt) { cent.forEach((c, i) => { c.lerp(target[i], 0.08); cm[i].position.copy(c); cm[i].rotation.y += dt * 1.2; });
        if (mode !== 4) return; acc += dt; if (acc < 1.1) return; acc = 0;
        if (phase === 0) { const ch = assign(); readout(`Iteration ${it + 1}: assignment · ${ch} samples changed cluster\nSSE = ${sse().toFixed(1)}${ch === 0 && it > 0 ? "\nConverged: no assignment changed." : ""}`); if (ch === 0 && it > 0) { mode = -1; return; } }
        else { update(); readout(`Iteration ${it}: centroids moved to means\nSSE = ${sse().toFixed(1)}`); } phase ^= 1; },
      controls: [{ label: "Restart with new start", fn: () => { init(); mode = 4; acc = 0; cm.forEach(m => m.visible = true); } }],
    };
  },
};

L3.svm = {
  title: "Support vector machines", blurb: "Maximum margin, support vectors and the kernel trick", kind: "3d",
  legend: [[COL.red, "Class A"], [COL.blue, "Class B"], [COL.amber, "Decision boundary"], [COL.white, "Support vector"]],
  steps: [
    { t: "Many boundaries can separate the data", text: "Two classes are linearly separable, so infinitely many planes split them. Which one generalises best to new data? An SVM answers: the one with the <b>widest margin</b>.", cam: [0, 3, 12] },
    { t: "Maximum margin", text: "The SVM chooses the hyperplane that maximises the distance to the <b>nearest</b> points of each class. The white planes mark the margin. In 2-D the boundary is a line; in higher dimensions it is a <b>hyperplane</b>.", cam: [6, 4, 9] },
    { t: "Support vectors", text: "Only the points lying on the margin, the <b>support vectors</b> (ringed), determine the boundary. Moving any other point (without crossing the margin) changes nothing. This is why SVMs are compact and robust. Training is a <b>convex quadratic programming</b> problem.", cam: [5, 3, 8] },
    { t: "Data that is not linearly separable", text: "Here class A sits inside a ring of class B. No straight line in the original 2-D space can separate them.", cam: [0, 9, 6] },
    { t: "The kernel trick", text: "Map each point into a higher dimension, for example z = x² + y². Now class A is low and class B is high, so a flat plane separates them. A <b>kernel function</b> computes the inner products of that higher-dimensional space without building it explicitly. This makes the SVM a non-linear classifier. Common kernels are linear, polynomial, Gaussian (RBF) and sigmoid.", cam: [7, 5, 8] },
  ],
  exam: ["SVM = binary classifier maximising the margin between classes.", "Support vectors are the closest points; only they define the boundary.", "Kernel trick → non-linear SVM by mapping to a higher-dimensional space.", "Learning = convex quadratic programming; C and kernel parameters are hyperparameters."],
  build({ scene }) {
    const g = new THREE.Group(); scene.add(g); let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
    const A = [], B = []; for (let i = 0; i < 40; i++) { A.push(V(-1.6 - Math.abs(rnd()) * 4, rnd() * 3, rnd() * 4)); B.push(V(1.6 + Math.abs(rnd()) * 4, rnd() * 3, rnd() * 4)); }
    const svA = V(-1.2, 0.3, 0.4), svB1 = V(1.2, -0.6, -0.8), svB2 = V(1.2, 0.9, 1.2); A.push(svA); B.push(svB1, svB2);
    function linear(margin, rings, others) { g.clear();
      A.forEach(p => { const s = sphere(0.13, COL.red); s.position.copy(p); g.add(s); }); B.forEach(p => { const s = sphere(0.13, COL.blue); s.position.copy(p); g.add(s); });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 5.5), mat(COL.amber, { opacity: 0.4 })); plane.material.side = THREE.DoubleSide; plane.rotation.y = Math.PI / 2; g.add(plane);
      if (others) [-0.5, 0.4].forEach((r, k) => { const p2 = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 5.5), new THREE.MeshBasicMaterial({ color: 0x9fb0c8, transparent: true, opacity: 0.12, side: THREE.DoubleSide })); p2.rotation.y = Math.PI / 2 + r; p2.position.x = k ? 0.3 : -0.3; g.add(p2); });
      if (margin) [-1.2, 1.2].forEach(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 5.5), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.25 })); m.rotation.y = Math.PI / 2; m.position.x = x; g.add(m); });
      if (rings) [svA, svB1, svB2].forEach(p => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 10, 32), mat(COL.white, { emissive: 0xffffff, ei: 0.5 })); r.position.copy(p); r.lookAt(p.clone().add(V(0, 0, 1))); g.add(r); });
      if (margin) { const l = label("margin = 2.4", { size: 0.3 }); l.position.set(0, 3.2, 0); g.add(l); } }
    function ring(lift) { g.clear(); for (let i = 0; i < 170; i++) { const inner = i < 70; const r = inner ? Math.abs(rnd()) * 2.4 : 3.2 + Math.abs(rnd()) * 2; const a = (i * 2.39996) % (Math.PI * 2); const x = r * Math.cos(a), z = r * Math.sin(a); const s = sphere(0.11, inner ? COL.red : COL.blue); s.position.set(x, lift ? (x * x + z * z) * 0.17 - 1.8 : -1.8, z); g.add(s); }
      if (lift) { const p = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), mat(COL.amber, { opacity: 0.35 })); p.material.side = THREE.DoubleSide; p.rotation.x = -Math.PI / 2; p.position.y = 0.2; g.add(p); const l = label("separating plane in (x, y, x² + y²) space", { size: 0.28 }); l.position.set(0, 1.0, -5.5); g.add(l); } }
    return { step(i) { if (i === 0) linear(false, false, true); if (i === 1) linear(true, false); if (i === 2) linear(true, true); if (i === 3) ring(false); if (i === 4) ring(true); } };
  },
};

L3.parallel = {
  title: "Data, tensor and pipeline parallelism", blurb: "How large models are trained across many NPUs", kind: "3d",
  legend: [[COL.violet, "Model weights"], [COL.teal, "Tensor slice"], [COL.amber, "Data / micro-batch"], [COL.white, "Gradients"]],
  steps: [
    { t: "Why parallelism is needed", text: "A large model can have hundreds of billions of parameters and be trained on trillions of tokens. Neither the model nor the computation fits on one accelerator, so training is spread across many devices. The three basic strategies differ in <b>what is split</b>.", cam: [0, 5, 14] },
    { t: "Data parallelism: split the data", text: "The dataset is split into N shards, one per device. <b>Every device holds a full copy of the model</b>, computes gradients on its own shard, and sends them to node 0 to be combined. The combined result is broadcast back so all copies stay identical. This is simple and effective when the model fits on one device.", cam: [0, 5, 13] },
    { t: "Tensor parallelism: split a weight matrix", text: "A single large tensor, such as a layer's weight matrix, is cut into N blocks along one dimension. Each device holds and computes <b>1/N</b> of it. Partial results must be exchanged after the layer, which adds communication. This is used when one layer is too large for one device.", cam: [0, 5, 13] },
    { t: "Pipeline parallelism: split by layers", text: "The model's layers are divided into consecutive stages, for example layers 1–6 on NPU 0 and 7–12 on NPU 1. A mini-batch flows forward from device 0 to device 3, the loss is computed on the last device, and backward propagation returns from 3 to 0. Each device then updates its own parameters. Splitting the batch into micro-batches keeps all stages busy.", cam: [0, 5, 13] },
    { t: "Combining strategies", text: "Production training of foundation models combines all three, often called 3-D parallelism. Tensor parallelism is used within a server, pipeline parallelism across servers, and data parallelism across replicas. The readout gives a worked example.", cam: [0, 6, 15] },
  ],
  exam: ["Data parallel: split DATA; full model copy per node; gradients combined at node 0.", "Tensor parallel: split a TENSOR into N blocks along a dimension; extra communication.", "Pipeline parallel: split the MODEL by layers; forward 0→N, backward N→0."],
  build({ scene, readout }) {
    const g = new THREE.Group(); scene.add(g); const movers = []; const X = i => -5.4 + i * 3.6;
    function npus() { for (let i = 0; i < 4; i++) { const b = rbox(2.6, 0.35, 2, 0x2a3446); b.position.set(X(i), -2.1, 0); g.add(b); const l = label(`NPU ${i}`, { size: 0.3 }); l.position.set(X(i), -2.7, 1.2); g.add(l); } }
    function build(mode) { g.clear(); movers.length = 0; npus();
      if (mode === "data") { for (let i = 0; i < 4; i++) { for (let k = 0; k < 4; k++) { const m = rbox(1.9, 0.28, 1.4, COL.violet); m.position.set(X(i), -1.6 + k * 0.38, 0); g.add(m); }
          const d = rbox(0.7, 0.7, 0.7, COL.amber); g.add(d); movers.push({ m: d, a: V(X(i), 3.6, 0), b: V(X(i), 0.4, 0), sp: 0.4 });
          const sh = label(`data shard ${i + 1}/4`, { size: 0.26 }); sh.position.set(X(i), 4.4, 0); g.add(sh);
          if (i) { const gr = sphere(0.16, COL.white, { emissive: 0xffffff, ei: 0.6 }); g.add(gr); movers.push({ m: gr, a: V(X(i), 0.0, 0.9), b: V(X(0), 0.0, 0.9), sp: 0.4, d: 0.5 }); } }
        readout("Global batch 1,024 → 4 NPUs × 256 samples\nEach NPU: full model, local gradient\nNPU 0 combines: g = (g0 + g1 + g2 + g3)/4 → broadcast"); }
      if (mode === "tensor") { const big = rbox(13.5, 1.6, 0.25, COL.teal, { opacity: 0.2 }); big.position.set(0, 2.6, 0); g.add(big); const bl = label("Weight matrix W (4096 × 16384)", { size: 0.3 }); bl.position.set(0, 3.8, 0); g.add(bl);
        for (let i = 0; i < 4; i++) { const s = rbox(2.4, 2.2, 0.5, COL.teal); s.position.set(X(i), -0.6, 0); g.add(s); const l = label("W[:, " + i * 4096 + ":" + (i + 1) * 4096 + "]", { size: 0.24 }); l.position.set(X(i), 0.9, 0.6); g.add(l); }
        const x = rbox(0.6, 0.6, 0.6, COL.amber); g.add(x); movers.push({ m: x, a: V(-7.5, -0.6, 1.4), b: V(7.5, -0.6, 1.4), sp: 0.3 });
        readout("W = 4096 × 16384 = 67.1M parameters\nSplit by columns over 4 NPUs → 4096 × 4096 each (16.8M)\nEach computes x·W_i; outputs are concatenated (all-gather)"); }
      if (mode === "pipe") { const cols = [COL.violet, COL.blue, COL.teal, COL.green]; for (let i = 0; i < 4; i++) { const l = rbox(2.2, 1.6, 1.4, cols[i]); l.position.set(X(i), -1.0, 0); g.add(l); const t = label(`layers ${i * 6 + 1}–${i * 6 + 6}`, { size: 0.26 }); t.position.set(X(i), 0.4, 0.9); g.add(t); }
        for (let k = 0; k < 4; k++) { const mb = sphere(0.24, COL.amber, { emissive: 0x4a3000 }); g.add(mb); movers.push({ m: mb, a: V(X(0), 1.2, 0), b: V(X(3), 1.2, 0), sp: 0.22, d: k * 0.25 }); }
        const bk = sphere(0.2, COL.red, { emissive: COL.red, ei: 0.5 }); g.add(bk); movers.push({ m: bk, a: V(X(3), -0.1, 1.0), b: V(X(0), -0.1, 1.0), sp: 0.22, d: 0.5 });
        readout("24-layer model → 4 stages × 6 layers\nForward: F0 on NPU0 → NPU1 → NPU2 → NPU3 (loss)\nBackward: B0 on NPU3 → … → NPU0\nMicro-batches overlap to reduce idle 'bubbles'"); }
      if (mode === "all") { npus(); for (let i = 0; i < 4; i++) { const s = rbox(2.2, 1.6, 1.4, [COL.violet, COL.blue, COL.teal, COL.green][i]); s.position.set(X(i), -1.0, 0); g.add(s); }
        readout("Example: 1,024 NPUs = 8 (tensor) × 16 (pipeline) × 8 (data)\nTensor: inside one server (fast links)\nPipeline: across servers\nData: across whole model replicas"); }
      if (mode === "intro") readout("GPT-3: 175B parameters × 2 bytes (FP16) ≈ 350 GB of weights,\nbefore gradients and optimizer states.\nA single accelerator has tens of GB of memory."); }
    return { step(i) { build(["intro", "data", "tensor", "pipe", "all"][i]); }, update(t) { movers.forEach(o => { const k = (t * o.sp + (o.d || 0)) % 1; o.m.position.lerpVectors(o.a, o.b, ease(k)); }); } };
  },
};

L3.moe = {
  title: "Mixture of experts", blurb: "A gating network routes each token to a few experts", kind: "3d",
  legend: [[COL.amber, "Gate (router)"], [COL.white, "Token"]],
  steps: [
    { t: "Many experts, one model", text: "A Mixture-of-Experts (MoE) layer contains several <b>expert</b> sub-networks, usually feed-forward blocks, instead of one. Together they hold far more parameters than a dense layer.", cam: [0, 3, 13] },
    { t: "The gating mechanism", text: "For each token, a <b>gating network</b> scores every expert and selects the best few (top-k, here k = 2). Only the selected experts run for that token. Different tokens are routed to different experts.", cam: [-2, 3, 10] },
    { t: "Combining the outputs", text: "The chosen experts' outputs are combined, weighted by the gate scores, to form the final prediction. Total capacity is large, but the compute per token stays close to that of a much smaller dense model.", cam: [2, 3, 10] },
    { t: "Why foundation models use MoE", text: "MoE <b>raises capacity and efficiency</b>. The readout shows how the share of active parameters stays small as experts are added. Training must balance the load so that every expert is used.", cam: [0, 4, 13] },
  ],
  exam: ["MoE combines multiple experts; a gating mechanism selects which experts predict.", "Improves capacity and efficiency of foundation models.", "Only the selected experts are active for a given input."],
  build({ scene, readout }) {
    const gate = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 16, 48), mat(COL.amber, { emissive: 0x4a3000 })); gate.position.set(-2, 0, 0); gate.rotation.y = Math.PI / 2; scene.add(gate);
    const gl = label("Gate", { size: 0.3 }); gl.position.set(-2, 1.2, 0); scene.add(gl);
    const names = ["Expert 1", "Expert 2", "Expert 3", "Expert 4", "Expert 5", "Expert 6"]; const cols = [COL.violet, COL.blue, COL.teal, COL.green, COL.orange, COL.red];
    const ex = names.map((n, i) => { const b = rbox(1.6, 0.75, 0.9, cols[i]); b.position.set(2.4, 3 - i * 1.2, 0); scene.add(b); const l = label(n, { size: 0.24 }); l.position.set(2.4, 3.55 - i * 1.2, 0); scene.add(l); return b; });
    const outP = V(6, 0, 0); const o = sphere(0.45, COL.white); o.position.copy(outP); scene.add(o); const ol = label("Weighted sum", { size: 0.26 }); ol.position.set(6, 0.85, 0); scene.add(ol);
    const routes = [[0, 3], [1, 4], [2, 3], [5, 0]]; const toks = routes.map((r, i) => ({ r, s: sphere(0.17, COL.white, { emissive: 0x444444 }), o: i / 4 })); toks.forEach(t => scene.add(t.s));
    let phase = 0;
    return {
      step(i) { phase = i; if (i === 1) readout("Token 'loan':  gate scores [0.41, 0.05, 0.08, 0.33, 0.09, 0.04]\nTop-2 → Expert 1 (0.41), Expert 4 (0.33)");
        if (i === 2) readout("Renormalise top-2: 0.41/(0.41+0.33) = 0.55, 0.33/0.74 = 0.45\ny = 0.55·E1(x) + 0.45·E4(x)");
        if (i === 3) readout("Expert FFN = 0.5B params each\n8 experts, top-2 → 4B total, 1B active per token (25%)\n64 experts, top-2 → 32B total, 1B active (3%)"); },
      update(t) { ex.forEach(b => b.material.emissive.setHex(0)); toks.forEach(k => { const p = (t * 0.25 + k.o) % 1; const start = V(-6, (k.o - 0.4) * 3, 0);
        const sel = k.r.slice(0, phase >= 1 ? 2 : 1); const e = ex[sel[Math.floor(p * 7) % sel.length]];
        if (p < 0.33) k.s.position.lerpVectors(start, gate.position, p / 0.33); else if (p < 0.66) { k.s.position.lerpVectors(gate.position, e.position, (p - 0.33) / 0.33); if (phase >= 1) sel.forEach(j => ex[j].material.emissive.setHex(0x333333)); }
        else k.s.position.lerpVectors(e.position, outP, (p - 0.66) / 0.34); }); },
    };
  },
};

L3.lora = {
  title: "LoRA: low-rank adaptation", blurb: "Freeze the large matrix, train two thin ones", kind: "3d",
  legend: [[COL.grey, "Frozen pre-trained W"], [COL.green, "A (d → r)"], [COL.amber, "B (r → d)"]],
  steps: [
    { t: "Full fine-tuning is expensive", text: "A pre-trained weight matrix <b>W</b> of size d × d (for example 4096 × 4096 ≈ 16.8 million values) would be fully updated in ordinary fine-tuning, and every layer and every task would need its own copy.", cam: [0, 2, 12] },
    { t: "Freeze W, add a low-rank bypass", text: "LoRA keeps W <b>frozen</b> and adds a bypass made of two thin matrices: <b>A</b> reduces the dimension from d to a small rank r, and <b>B</b> increases it back to d. The layer computes h = W·x + B·A·x. Input and output sizes are unchanged.", cam: [3, 1, 10] },
    { t: "Initialisation", text: "<b>A</b> starts with random Gaussian values and <b>B</b> starts as a zero matrix, so B·A = 0 at the beginning. The model therefore starts out exactly as the pre-trained model and the bypass learns only the task-specific change.", cam: [2, -1, 8] },
    { t: "Only A and B are trained", text: "Gradients update only A and B. With d = 4096 and r = 8, A and B together hold 2 × 4096 × 8 = <b>65,536</b> parameters, about <b>0.39%</b> of W. Memory and compute for fine-tuning fall dramatically.", cam: [0, 1, 10] },
    { t: "Merge after training", text: "Once training is complete, the product B·A is added into W (W′ = W + B·A), so inference uses one matrix again with <b>no extra latency</b>. Several task adapters can be kept and swapped cheaply.", cam: [0, 2, 12] },
  ],
  exam: ["LoRA freezes pre-trained weights and trains only low-rank A and B.", "A = random Gaussian, B = zero → bypass starts at zero.", "Input/output dimensions unchanged; BA merged into W after training.", "Contrast: adapter (modules in layers), prefix tuning (virtual tokens before input), prompt tuning (input layer only, no MLP)."],
  build({ scene, readout }) {
    const W = rbox(3.6, 3.6, 0.3, COL.grey); W.position.set(0, 0.8, 0); scene.add(W); const wl = label("W  (4096 × 4096, frozen)", { size: 0.3 }); wl.position.set(0, 3.0, 0); scene.add(wl);
    const lock = rbox(0.5, 0.5, 0.5, 0x4a5568); lock.position.set(1.6, 2.4, 0.3); scene.add(lock);
    const A = rbox(3.6, 0.32, 0.3, COL.green); A.position.set(0, -1.7, 1.6); scene.add(A); const al = label("A: d → r", { size: 0.26 }); al.position.set(-2.8, -1.7, 1.6); scene.add(al);
    const B = rbox(3.6, 0.32, 0.3, COL.amber); B.position.set(0, -2.4, 1.6); scene.add(B); const bl = label("B: r → d", { size: 0.26 }); bl.position.set(2.8, -2.4, 1.6); scene.add(bl);
    const xin = sphere(0.32, COL.blue); xin.position.set(-5, 0.8, 0.8); scene.add(xin); const xo = sphere(0.36, COL.white); xo.position.set(5, 0.8, 0.8); scene.add(xo);
    const xl = label("x", { size: 0.3 }); xl.position.set(-5, 1.5, 0.8); scene.add(xl); const hl = label("h = Wx + BAx", { size: 0.3 }); hl.position.set(5, 1.6, 0.8); scene.add(hl);
    const p1 = sphere(0.14, COL.blue, { emissive: COL.blue, ei: 0.5 }), p2 = sphere(0.14, COL.green, { emissive: COL.green, ei: 0.5 }); scene.add(p1, p2);
    let phase = 0;
    return {
      step(i) { phase = i; const by = i >= 1 && i < 4 || i === 3; A.visible = B.visible = al.visible = bl.visible = i >= 1 && i <= 3; lock.visible = i >= 1 && i <= 3;
        W.material.color.setHex(i === 0 ? COL.violet : i === 4 ? COL.teal : COL.grey); wl.setText(i === 0 ? "W  (4096 × 4096, all trainable)" : i === 4 ? "W′ = W + BA  (merged)" : "W  (4096 × 4096, frozen)");
        B.material.color.setHex(i === 2 ? 0x3a4256 : COL.amber); bl.setText(i === 2 ? "B = 0 (zero init)" : "B: r → d");
        if (i === 0) readout("Full fine-tuning of one 4096×4096 matrix:\n4096 × 4096 = 16,777,216 trainable parameters");
        if (i === 3) readout("LoRA, r = 8:\nA: 8 × 4096 = 32,768\nB: 4096 × 8 = 32,768\nTotal 65,536 = 0.39% of 16,777,216");
        if (i === 4) readout("W′ = W + B·A   (computed once)\nInference cost = original model"); },
      update(t) { const k = (t * 0.35) % 1; p1.position.lerpVectors(V(-5, 0.8, 0.8), V(5, 0.8, 0.8), k); p2.visible = phase >= 1 && phase <= 3;
        const path = [V(-5, 0.8, 0.8), V(-1.6, -1.7, 1.6), V(1.6, -2.4, 1.6), V(5, 0.8, 0.8)]; const s = k * 3, i = Math.min(2, Math.floor(s)); p2.position.lerpVectors(path[i], path[i + 1], s - i); },
    };
  },
};

L3.tensor = {
  title: "Tensors and data layouts", blurb: "Rank, shape, and NCHW versus NHWC", kind: "3d",
  legend: [[COL.red, "Channel R"], [COL.green, "Channel G"], [COL.blue, "Channel B"], [COL.amber, "Value"]],
  steps: [
    { t: "Rank 0: scalar", text: "A tensor is a multidimensional array and the basic data structure of every AI framework. A <b>zero-order</b> tensor (rank 0) is a single number, such as a loss value. Shape [].", cam: [0, 2, 9] },
    { t: "Rank 1: vector", text: "A <b>first-order</b> tensor is a vector, for example five features of one customer. Shape [5].", cam: [0, 2, 9] },
    { t: "Rank 2: matrix", text: "A <b>second-order</b> tensor is a matrix, for example a 4 × 5 grayscale image or a batch of feature vectors. Shape [4, 5].", cam: [0, 2, 9] },
    { t: "Rank 3: one colour image", text: "A colour image has channels. In <b>channel-first</b> layout its shape is [C, H, W] = [3, 4, 5]: three stacked 4 × 5 planes for R, G and B.", cam: [5, 4, 8] },
    { t: "Rank 4: a batch, NCHW", text: "A mini-batch of N images in PyTorch's default layout is <b>[N, C, H, W]</b>, here [3, 3, 4, 5]. TensorFlow defaults to <b>[N, H, W, C]</b>. Sequence data is usually [batch_size, sequence_length, feature_length].", cam: [0, 6, 14] },
  ],
  exam: ["Tensor attributes: shape, rank (dim), dtype, device, name.", "Order 0 scalar, 1 vector, 2 matrix.", "PyTorch images: [N, C, H, W]; TensorFlow: [N, H, W, C].", "Sequence data: [batch_size, sequence_length, feature_length]."],
  build({ scene, readout }) {
    const g = new THREE.Group(); scene.add(g); const ch = [COL.red, COL.green, COL.blue];
    function cube(x, y, z, c) { const b = rbox(0.42, 0.42, 0.42, c, { opacity: 0.92 }); b.position.set(x, y, z); g.add(b); }
    function build(o) { g.clear();
      if (o === 0) cube(0, 0, 0, COL.amber);
      if (o === 1) for (let i = 0; i < 5; i++) cube(i * 0.5 - 1, 0, 0, COL.amber);
      if (o === 2) for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) cube(i * 0.5 - 1, 0.75 - r * 0.5, 0, COL.amber);
      if (o === 3) for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) cube(i * 0.5 - 1, 0.75 - r * 0.5, -c * 0.55, ch[c]);
      if (o === 4) for (let n = 0; n < 3; n++) for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) cube(i * 0.5 - 1 + (n - 1) * 3.6, 0.75 - r * 0.5, -c * 0.55, ch[c]);
      readout(["shape []      rank 0   e.g. torch.tensor(3.7)", "shape [5]     rank 1   e.g. torch.zeros(5)", "shape [4, 5]  rank 2   e.g. torch.zeros(4, 5)", "shape [3, 4, 5]  (C, H, W)  rank 3", "PyTorch  [N, C, H, W] = [3, 3, 4, 5]\nTensorFlow [N, H, W, C] = [3, 4, 5, 3]\nx.permute(0, 2, 3, 1) converts NCHW → NHWC"][o]); }
    return { step(i) { build(i); } };
  },
};

export const FIGURES = Object.assign({}, L3, FIGURES_2D);
