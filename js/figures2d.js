// 2D (SVG) guided labs. Same contract as the 3D labs in figures.js.
const C = { axis: "#5b6b85", grid: "#1d2a40", text: "#dbe5f3", muted: "#93a3bb", blue: "#4f8cff", teal: "#2bb5a8", orange: "#f08a4b", red: "#ef5b5b", green: "#3ecf8e", amber: "#f2b84b", violet: "#8b7cf6" };
const f2 = x => (Math.round(x * 100) / 100).toFixed(2);

function plotFrame(el, x0, y0, w, h, xr, yr, opts = {}) {
  const g = el("g");
  const X = x => x0 + (x - xr[0]) / (xr[1] - xr[0]) * w, Y = y => y0 + h - (y - yr[0]) / (yr[1] - yr[0]) * h;
  for (let i = 0; i <= 8; i++) { const gx = x0 + i * w / 8, gy = y0 + i * h / 8; el("line", { x1: gx, y1: y0, x2: gx, y2: y0 + h, stroke: C.grid }, g); el("line", { x1: x0, y1: gy, x2: x0 + w, y2: gy, stroke: C.grid }, g); }
  if (yr[0] < 0 && yr[1] > 0) el("line", { x1: x0, y1: Y(0), x2: x0 + w, y2: Y(0), stroke: C.axis, "stroke-width": 1.5 }, g);
  if (xr[0] < 0 && xr[1] > 0) el("line", { x1: X(0), y1: y0, x2: X(0), y2: y0 + h, stroke: C.axis, "stroke-width": 1.5 }, g);
  el("rect", { x: x0, y: y0, width: w, height: h, fill: "none", stroke: C.axis }, g);
  if (opts.xl) el("text", { x: x0 + w / 2, y: y0 + h + 30, fill: C.muted, "font-size": 14, "text-anchor": "middle", text: opts.xl }, g);
  if (opts.yl) el("text", { x: x0 - 34, y: y0 + h / 2, fill: C.muted, "font-size": 14, "text-anchor": "middle", transform: `rotate(-90 ${x0 - 34} ${y0 + h / 2})`, text: opts.yl }, g);
  (opts.yt || []).forEach(v => el("text", { x: x0 - 8, y: Y(v) + 4, fill: C.muted, "font-size": 12, "text-anchor": "end", text: v }, g));
  (opts.xt || []).forEach(v => el("text", { x: X(v), y: y0 + h + 16, fill: C.muted, "font-size": 12, "text-anchor": "middle", text: v }, g));
  return { g, X, Y };
}
const path = (pts) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");

export const FIGURES_2D = {};

FIGURES_2D.activations = {
  title: "Activation functions", blurb: "Shapes, output ranges and derivatives", kind: "2d",
  legend: [[C.blue, "Function f(x)"], [C.orange, "Derivative f′(x)"]],
  steps: [
    { t: "Why activation functions are needed", text: "Without a non-linear activation, any stack of layers collapses into one linear function, and the network could not even solve XOR. The activation is applied to each neuron's weighted sum. The perceptron used the <b>step (sign)</b> function, which outputs only two values and has zero derivative almost everywhere, so it cannot be trained by gradient descent." },
    { t: "Sigmoid", text: "σ(x) = 1/(1 + e⁻ˣ) squeezes any input into <b>(0, 1)</b>, which is why it is called a squeezing function. Its derivative σ(x)(1 − σ(x)) peaks at only <b>0.25</b> (at x = 0) and approaches 0 for large |x|. Stacking sigmoids therefore causes vanishing gradients. Its outputs are also not centred on zero." },
    { t: "Tanh", text: "tanh(x) maps to <b>(−1, 1)</b> and is <b>centrosymmetric about the origin</b> (zero-centred), with the same S shape as the sigmoid. Near 0 it is almost linear. Its derivative peaks at 1, but it still saturates for large |x|." },
    { t: "ReLU", text: "ReLU(x) = <b>max(0, x)</b>. It is cheap to compute, its gradient is exactly 1 for positive inputs (no vanishing), and it is the most popular default. For negative inputs both the output and the gradient are 0, so a neuron stuck in that region stops learning (a “dead” ReLU)." },
    { t: "Leaky ReLU", text: "Leaky ReLU gives negative inputs a small non-zero slope, f(x) = x for x > 0 and αx otherwise (PyTorch default α = 0.01). Because the gradient for negative inputs is no longer zero, dead neurons are avoided." },
    { t: "Swish", text: "Swish(x) = <b>x · σ(βx)</b>, a <b>self-gated</b> function. σ(βx) acts as a soft gate: when it is near 1, the output is about x; when it is near 0, the output is about 0. β can be learnable or fixed. Swish is smooth and non-monotonic just below zero." },
    { t: "Softmax (output layer)", text: "Softmax converts a vector of K scores into K probabilities in (0, 1) that <b>sum to 1</b>: softmaxᵢ = eᶻⁱ / Σⱼ eᶻʲ. It is used at the output layer for multi-class classification. The readout shows an example." },
  ],
  exam: ["Sigmoid (0,1), max derivative 0.25; tanh (−1,1), zero-centred; ReLU max(0,x).", "Leaky ReLU: non-zero slope for negatives. Swish: x·σ(βx), self-gated.", "Softmax outputs sum to 1 → multi-class output layer.", "Non-linear activation is essential; linear layers stacked remain linear."],
  build({ el, readout }) {
    const fr = plotFrame(el, 70, 30, 680, 380, [-5, 5], [-1.5, 3], { xl: "x", yt: [-1, 0, 1, 2, 3], xt: [-4, -2, 0, 2, 4] });
    const fn = el("path", { fill: "none", stroke: C.blue, "stroke-width": 3.5 }), dv = el("path", { fill: "none", stroke: C.orange, "stroke-width": 2.5, "stroke-dasharray": "7 5" });
    const ttl = el("text", { x: 90, y: 60, fill: C.text, "font-size": 22, "font-weight": 700, text: "" }); const rng = el("text", { x: 90, y: 86, fill: C.muted, "font-size": 15, text: "" });
    const sig = x => 1 / (1 + Math.exp(-x));
    const F = [
      ["Step / sign", x => x > 0 ? 1 : -1, x => 0, "outputs −1 or 1"], ["Sigmoid", sig, x => sig(x) * (1 - sig(x)), "range (0, 1) · max derivative 0.25"], ["Tanh", Math.tanh, x => 1 - Math.tanh(x) ** 2, "range (−1, 1) · zero-centred"],
      ["ReLU", x => Math.max(0, x), x => x > 0 ? 1 : 0, "range [0, ∞) · gradient 1 for x > 0"], ["Leaky ReLU (α = 0.1 shown)", x => x > 0 ? x : 0.1 * x, x => x > 0 ? 1 : 0.1, "small slope for x < 0"], ["Swish (β = 1)", x => x * sig(x), x => sig(x) + x * sig(x) * (1 - sig(x)), "self-gated: x·σ(βx)"],
    ];
    function draw(k) { const [n, f, d, r] = F[k]; const P = [], D = []; for (let x = -5; x <= 5.0001; x += 0.02) { P.push([fr.X(x), fr.Y(Math.max(-1.5, Math.min(3, f(x))))]); D.push([fr.X(x), fr.Y(Math.max(-1.5, Math.min(3, d(x))))]); }
      fn.setAttribute("d", path(P)); dv.setAttribute("d", path(D)); ttl.textContent = n; rng.textContent = r; }
    return { step(i) { if (i < 6) { draw(i); fn.style.display = dv.style.display = ""; } else { fn.style.display = dv.style.display = "none"; ttl.textContent = "Softmax"; rng.textContent = "scores → probabilities";
        const z = [2.0, 1.0, 0.1]; const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); readout(`z = [2.0, 1.0, 0.1]\ne^z = [${e.map(f2).join(", ")}]  Σ = ${f2(s)}\nsoftmax = [${e.map(v => (v / s).toFixed(3)).join(", ")}]  (sum = 1)`); }
      if (i === 1) readout("σ(0) = 0.5   σ′(0) = 0.25 (maximum)\nσ(4) = 0.982  σ′(4) = 0.018"); if (i === 3) readout("ReLU(−2) = 0   ReLU(3) = 3\nderivative: 0 for x < 0, 1 for x > 0"); } };
  },
};

FIGURES_2D.fitting = {
  title: "Underfitting, overfitting, bias and variance", blurb: "Model complexity against training and test error", kind: "2d",
  legend: [[C.blue, "Training samples"], [C.green, "Test samples"], [C.amber, "Fitted model"]],
  steps: [
    { t: "The goal is generalisation", text: "A model is trained on the <b>training set</b>, but what matters is its error on <b>new</b> data: the generalisation error. The blue points are training samples and the green points are unseen test samples drawn from the same curved pattern plus noise." },
    { t: "Underfitting (degree 1)", text: "A straight line is too simple for the curve, so it misses the pattern on both the training and the test data. <b>Training error is large.</b> This is high bias: the model's assumptions are too restrictive and it has not learned the features." },
    { t: "Good fit (degree 3)", text: "A cubic follows the true trend and ignores the noise. Training and test errors are both low and close together. This is the target: <b>low bias and low variance</b>." },
    { t: "Overfitting (degree 9)", text: "A degree-9 polynomial passes through almost every training point, so the <b>training error is tiny but the test error is large</b>. It has learned the noise. This is high variance: the model is very sensitive to small changes in the training set. Typical causes are too many parameters or features, too much noise and too little data." },
    { t: "Error versus model complexity", text: "As complexity grows, training error keeps falling, while test error first falls and then rises (a U-shaped curve). The best model sits at the bottom of the test curve. Prediction error = <b>Bias² + Variance + irreducible error</b>." },
    { t: "Remedies", text: "Against overfitting: more data, fewer features, regularisation (L1/L2), early stopping, dropout, pruning (trees) and ensembles (bagging lowers variance). Against underfitting: a more expressive model, better features, or less regularisation." },
  ],
  exam: ["Underfitting: large training error. Overfitting: small training error, large generalisation error.", "Error = Bias² + Variance + irreducible error; aim for low bias AND low variance.", "Training error falls with complexity; test error is U-shaped.", "Capacity too low → underfit; capacity above task needs → overfit."],
  viewBox: "0 0 800 480",
  build({ el, readout }) {
    let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5;
    const truth = x => Math.sin(x * 1.1) * 1.2 + 0.25 * x;
    const tr = [], te = []; for (let i = 0; i < 12; i++) { const x = -3 + i * 6 / 11; tr.push([x, truth(x) + rnd() * 0.9]); } for (let i = 0; i < 10; i++) { const x = -2.8 + i * 5.7 / 9 + 0.2; te.push([x, truth(x) + rnd() * 0.9]); }
    const fr = plotFrame(el, 70, 30, 440, 380, [-3.3, 3.3], [-3, 3], { xl: "feature x", yl: "target y" });
    tr.forEach(p => el("circle", { cx: fr.X(p[0]), cy: fr.Y(p[1]), r: 6, fill: C.blue })); te.forEach(p => el("circle", { cx: fr.X(p[0]), cy: fr.Y(p[1]), r: 6, fill: "none", stroke: C.green, "stroke-width": 2.5 }));
    const curve = el("path", { fill: "none", stroke: C.amber, "stroke-width": 3 });
    const cf = plotFrame(el, 560, 60, 210, 300, [1, 9], [0, 1.4], { xl: "polynomial degree", xt: [1, 3, 5, 7, 9] }); const trc = el("path", { fill: "none", stroke: C.blue, "stroke-width": 2.5 }), tec = el("path", { fill: "none", stroke: C.green, "stroke-width": 2.5 }); const mark = el("line", { stroke: C.amber, "stroke-width": 2, "stroke-dasharray": "4 4" });
    el("text", { x: 565, y: 50, fill: C.muted, "font-size": 13, text: "error (blue train, green test)" });
    function fit(deg) { const n = deg + 1; const A = [], b = []; for (let i = 0; i < n; i++) { A.push(new Array(n).fill(0)); b.push(0); }
      tr.forEach(([x, y]) => { const xs = []; for (let i = 0; i < n; i++) xs.push((x / 3) ** i); for (let i = 0; i < n; i++) { b[i] += xs[i] * y; for (let j = 0; j < n; j++) A[i][j] += xs[i] * xs[j]; } });
      for (let i = 0; i < n; i++) A[i][i] += 1e-9;
      for (let i = 0; i < n; i++) { let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]; for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; } }
      const w = new Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let sm = b[i]; for (let c = i + 1; c < n; c++) sm -= A[i][c] * w[c]; w[i] = sm / A[i][i]; }
      return x => w.reduce((a, wi, i) => a + wi * (x / 3) ** i, 0); }
    const mse = (f, D) => D.reduce((a, [x, y]) => a + (f(x) - y) ** 2, 0) / D.length;
    const errs = []; for (let d = 1; d <= 9; d++) { const f = fit(d); errs.push([d, Math.min(1.4, mse(f, tr)), Math.min(1.4, mse(f, te))]); }
    trc.setAttribute("d", path(errs.map(e => [cf.X(e[0]), cf.Y(e[1])]))); tec.setAttribute("d", path(errs.map(e => [cf.X(e[0]), cf.Y(e[2])])));
    function show(deg) { if (!deg) { curve.setAttribute("d", ""); mark.setAttribute("x1", -10); mark.setAttribute("x2", -10); return; } const f = fit(deg); const P = []; for (let x = -3.3; x <= 3.3; x += 0.02) P.push([fr.X(x), fr.Y(Math.max(-3, Math.min(3, f(x))))]); curve.setAttribute("d", path(P));
      mark.setAttribute("x1", cf.X(deg)); mark.setAttribute("x2", cf.X(deg)); mark.setAttribute("y1", 60); mark.setAttribute("y2", 360);
      readout(`degree ${deg}\ntraining MSE = ${mse(f, tr).toFixed(3)}\ntest MSE     = ${mse(f, te).toFixed(3)}`); }
    return { step(i) { show([0, 1, 3, 9, 3, 3][i]); if (i === 4) readout(errs.map(e => `deg ${e[0]}: train ${e[1].toFixed(2)}  test ${e[2].toFixed(2)}`).join("\n")); },
      controls: [1, 2, 3, 5, 7, 9].map(d => ({ label: `Degree ${d}`, fn: () => show(d) })) };
  },
};

FIGURES_2D.confusion = {
  title: "Confusion matrix and classification metrics", blurb: "Accuracy, precision, recall, F1 and the decision threshold", kind: "2d",
  legend: [[C.green, "Correct (TP, TN)"], [C.red, "Errors (FP, FN)"]],
  steps: [
    { t: "The four outcomes", text: "For a binary classifier, every prediction falls into one cell. <b>TP</b>: positive, correctly predicted positive. <b>TN</b>: negative, correctly predicted negative. <b>FP</b>: negative, wrongly predicted positive (a false alarm). <b>FN</b>: positive, wrongly predicted negative (a miss). The course example: 200 images, 170 of them cats; the model predicts 160 as cats, of which 140 are correct." },
    { t: "Accuracy", text: "Accuracy = (TP + TN) / total = (140 + 10) / 200 = <b>0.75</b>. Error rate = 1 − accuracy = 0.25. Accuracy is misleading when classes are imbalanced. A fraud model that always says “not fraud” can be 99% accurate and useless." },
    { t: "Precision", text: "Precision = TP / (TP + FP) = 140 / 160 = <b>0.875</b>. Of everything the model <i>flagged</i> as positive, how much really was positive? Precision matters when false alarms are costly." },
    { t: "Recall (sensitivity, TPR)", text: "Recall = TP / (TP + FN) = 140 / 170 ≈ <b>0.824</b>. Of all the real positives, how many did the model catch? Recall matters when misses are costly, such as disease screening or fraud. Specificity (TNR) = TN / (TN + FP) = 10 / 30 ≈ 0.33." },
    { t: "F1 score", text: "F1 is the <b>harmonic mean</b> of precision and recall: F1 = 2PR / (P + R) = 2 × 0.875 × 0.824 / (0.875 + 0.824) ≈ <b>0.849</b>. It is high only when both are high. F-β weights recall β times as much as precision." },
    { t: "Moving the threshold", text: "Most classifiers output a score; the threshold turns it into a label. <b>Raising</b> the threshold usually raises precision and lowers recall; lowering it does the opposite. Use the buttons to see the trade-off on a sample of 200 bank transactions." },
  ],
  exam: ["Accuracy = (TP+TN)/all; Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1 = 2PR/(P+R).", "Cat example: P = 140/160 = 0.875; R = 140/170 ≈ 0.82; Acc = 150/200 = 0.75.", "Precision ↔ false alarms; Recall ↔ misses.", "Raising the threshold trades recall for precision."],
  build({ el, readout }) {
    const cells = {}; const x0 = 210, y0 = 90, s = 170;
    el("text", { x: x0 + s, y: 50, fill: C.text, "font-size": 18, "font-weight": 700, "text-anchor": "middle", text: "Predicted" }); el("text", { x: 60, y: y0 + s, fill: C.text, "font-size": 18, "font-weight": 700, "text-anchor": "middle", transform: `rotate(-90 60 ${y0 + s})`, text: "Actual" });
    [["Positive", 0], ["Negative", 1]].forEach(([t, k]) => { el("text", { x: x0 + s / 2 + k * s, y: 78, fill: C.muted, "font-size": 15, "text-anchor": "middle", text: t }); el("text", { x: x0 - 12, y: y0 + s / 2 + k * s, fill: C.muted, "font-size": 15, "text-anchor": "end", text: t }); });
    [["TP", 0, 0, C.green], ["FN", 0, 1, C.red], ["FP", 1, 0, C.red], ["TN", 1, 1, C.green]].forEach(([n, r, c, col]) => { const rect = el("rect", { x: x0 + c * s, y: y0 + r * s, width: s - 6, height: s - 6, rx: 10, fill: col, "fill-opacity": 0.22, stroke: col, "stroke-width": 2 });
      el("text", { x: x0 + c * s + s / 2 - 3, y: y0 + r * s + 60, fill: C.muted, "font-size": 16, "text-anchor": "middle", text: n }); const v = el("text", { x: x0 + c * s + s / 2 - 3, y: y0 + r * s + 105, fill: C.text, "font-size": 34, "font-weight": 700, "text-anchor": "middle", text: "" }); cells[n] = { rect, v }; });
    const side = el("g"); const lines = []; for (let i = 0; i < 6; i++) lines.push(el("text", { x: 590, y: 120 + i * 40, fill: C.text, "font-size": 18, text: "" }, side));
    let M = { TP: 140, FN: 30, FP: 20, TN: 10 };
    function draw(hi) { Object.keys(cells).forEach(k => { cells[k].v.textContent = M[k]; cells[k].rect.setAttribute("fill-opacity", hi && !hi.includes(k) ? 0.06 : 0.28); });
      const tot = M.TP + M.TN + M.FP + M.FN, acc = (M.TP + M.TN) / tot, P = M.TP / (M.TP + M.FP || 1), R = M.TP / (M.TP + M.FN || 1), F = 2 * P * R / (P + R || 1);
      [["Accuracy", acc], ["Precision", P], ["Recall", R], ["F1", F], ["Specificity", M.TN / (M.TN + M.FP || 1)]].forEach(([n, v], i) => lines[i].textContent = `${n.padEnd(12)} ${v.toFixed(3)}`); }
    // threshold demo: 40 fraud, 160 legit with scores
    let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pos = Array.from({ length: 40 }, () => Math.min(0.99, 0.45 + rnd() * 0.55)), neg = Array.from({ length: 160 }, () => Math.max(0.01, rnd() * 0.7));
    function thr(t) { M = { TP: pos.filter(s => s >= t).length, FN: pos.filter(s => s < t).length, FP: neg.filter(s => s >= t).length, TN: neg.filter(s => s < t).length }; draw(); readout(`threshold = ${t}\n40 fraud, 160 legitimate transactions\nTP ${M.TP}  FN ${M.FN}  FP ${M.FP}  TN ${M.TN}`); }
    return { step(i) { M = { TP: 140, FN: 30, FP: 20, TN: 10 }; draw([null, ["TP", "TN"], ["TP", "FP"], ["TP", "FN"], ["TP", "FP", "FN"], null][i]);
        if (i === 1) readout("Accuracy = (TP + TN) / total\n= (140 + 10) / 200 = 0.75"); if (i === 2) readout("Precision = TP / (TP + FP)\n= 140 / (140 + 20) = 0.875"); if (i === 3) readout("Recall = TP / (TP + FN)\n= 140 / (140 + 30) = 0.824"); if (i === 4) readout("F1 = 2PR / (P + R)\n= 2 × 0.875 × 0.824 / 1.699 = 0.849"); if (i === 5) thr(0.5); },
      controls: [0.3, 0.5, 0.7, 0.9].map(t => ({ label: `Threshold ${t}`, fn: () => thr(t) })) };
  },
};

FIGURES_2D.tree = {
  title: "Decision trees and ensembles", blurb: "Impurity, splitting, pruning, bagging and boosting", kind: "2d",
  legend: [[C.blue, "Approved"], [C.red, "Declined"]],
  steps: [
    { t: "Structure of a decision tree", text: "Each <b>internal node</b> tests an attribute, each <b>branch</b> is an outcome of that test, and each <b>leaf</b> holds a class label. A prediction starts at the root and follows the branches. In this example a lender decides on loan applications from 10 past cases." },
    { t: "Measuring impurity", text: "A good split produces <b>purer</b> child nodes. Purity is measured with <b>information entropy</b>, H = −Σ pₖ log₂ pₖ, or the <b>Gini coefficient</b>, G = 1 − Σ pₖ². The root has 6 approved and 4 declined: Gini = 1 − (0.6² + 0.4²) = 0.48 and entropy ≈ 0.971 bits." },
    { t: "Choosing the best split", text: "Try each attribute and compute the weighted impurity of the children. The split with the largest impurity <b>decrease</b> (information gain) wins. ID3 uses information gain, C4.5 uses gain ratio, and CART uses Gini. The readout compares two candidate splits." },
    { t: "Growing and pruning", text: "Splitting continues until nodes are pure or cannot be split. A fully grown tree tends to <b>overfit</b>. <b>Pruning</b> controls this: pre-pruning stops growth early (maximum depth, minimum samples) and post-pruning removes weak branches afterwards. The three construction steps are feature selection, tree generation and pruning." },
    { t: "Bagging and random forest", text: "<b>Bagging</b> trains many models <b>independently</b> on bootstrap samples (random sampling with replacement) and combines them by majority vote (classification) or mean (regression). This mainly <b>reduces variance</b>. <b>Random forest = bagging + CART trees</b>, adding random feature selection at each split." },
    { t: "Boosting and GBDT", text: "<b>Boosting</b> trains learners <b>sequentially</b>, each one focusing on the previous ones' errors, which mainly <b>reduces bias</b> but can overfit. In <b>GBDT</b> each new tree fits the <b>residual</b>: target 30, tree 1 predicts 20 (residual 10), tree 2 predicts 9 (residual 1), tree 3 predicts 1. The prediction is the sum, 20 + 9 + 1 = 30. AdaBoost and XGBoost are also boosting methods." },
  ],
  exam: ["Purity measures: information entropy and Gini; algorithms ID3, C4.5, CART.", "Steps: feature selection → generation → pruning (prevents overfitting).", "Bagging = parallel, bootstrap, vote/average, lowers variance; Random forest = bagging + CART.", "Boosting = sequential, lowers bias; GBDT fits residuals; AdaBoost, XGBoost."],
  build({ el, readout }) {
    const g = el("g"); const node = (x, y, t, sub, col) => { el("rect", { x: x - 85, y: y - 28, width: 170, height: 56, rx: 10, fill: "#16233a", stroke: col || C.axis, "stroke-width": 2 }, g); el("text", { x, y: y - 4, fill: C.text, "font-size": 15, "font-weight": 700, "text-anchor": "middle", text: t }, g); el("text", { x, y: y + 16, fill: C.muted, "font-size": 13, "text-anchor": "middle", text: sub }, g); };
    const edge = (x1, y1, x2, y2, t) => { el("line", { x1, y1: y1 + 28, x2, y2: y2 - 28, stroke: C.axis, "stroke-width": 2 }, g); el("text", { x: (x1 + x2) / 2 + (x2 > x1 ? 14 : -14), y: (y1 + y2) / 2 + 4, fill: C.amber, "font-size": 13, "text-anchor": x2 > x1 ? "start" : "end", text: t }, g); };
    function tree(level) { while (g.firstChild) g.removeChild(g.firstChild);
      node(400, 70, "Root: 10 applicants", "6 approved · 4 declined", C.blue);
      if (level >= 1) { edge(400, 70, 220, 200, "salary account = yes"); edge(400, 70, 580, 200, "no"); node(220, 200, "6 applicants", "5 approved · 1 declined", C.blue); node(580, 200, "4 applicants", "1 approved · 3 declined", C.red); }
      if (level >= 2) { edge(220, 200, 120, 340, "DTI < 40%"); edge(220, 200, 320, 340, "≥ 40%"); node(120, 340, "Leaf: Approve", "5 · 0", C.blue); node(320, 340, "Leaf: Decline", "0 · 1", C.red);
        edge(580, 200, 480, 340, "collateral"); edge(580, 200, 680, 340, "none"); node(480, 340, "Leaf: Approve", "1 · 0", C.blue); node(680, 340, "Leaf: Decline", "0 · 3", C.red); } }
    function ens(kind) { while (g.firstChild) g.removeChild(g.firstChild);
      if (kind === "bag") { el("text", { x: 400, y: 50, fill: C.text, "font-size": 18, "font-weight": 700, "text-anchor": "middle", text: "Bagging (parallel)" }, g); for (let i = 0; i < 4; i++) { const x = 130 + i * 180; el("rect", { x: x - 60, y: 90, width: 120, height: 44, rx: 8, fill: "#16233a", stroke: C.teal }, g); el("text", { x, y: 117, fill: C.text, "font-size": 13, "text-anchor": "middle", text: `bootstrap ${i + 1}` }, g);
          el("polygon", { points: `${x},170 ${x - 40},250 ${x + 40},250`, fill: C.green, "fill-opacity": 0.35, stroke: C.green }, g); el("text", { x, y: 275, fill: C.muted, "font-size": 13, "text-anchor": "middle", text: ["Approve", "Approve", "Decline", "Approve"][i] }, g); el("line", { x1: x, y1: 290, x2: 400, y2: 370, stroke: C.axis }, g); }
        el("rect", { x: 300, y: 370, width: 200, height: 50, rx: 10, fill: "#16233a", stroke: C.amber, "stroke-width": 2 }, g); el("text", { x: 400, y: 401, fill: C.text, "font-size": 15, "text-anchor": "middle", text: "Majority vote → Approve (3:1)" }, g); }
      else { el("text", { x: 400, y: 50, fill: C.text, "font-size": 18, "font-weight": 700, "text-anchor": "middle", text: "Boosting / GBDT (sequential, fit residuals)" }, g); const st = [["Tree 1", "predicts 20", "residual 10"], ["Tree 2", "predicts 9", "residual 1"], ["Tree 3", "predicts 1", "residual 0"]];
        st.forEach((s, i) => { const x = 160 + i * 240; el("polygon", { points: `${x},100 ${x - 45},190 ${x + 45},190`, fill: C.violet, "fill-opacity": 0.35, stroke: C.violet }, g); el("text", { x, y: 220, fill: C.text, "font-size": 15, "font-weight": 700, "text-anchor": "middle", text: s[0] }, g); el("text", { x, y: 242, fill: C.muted, "font-size": 13, "text-anchor": "middle", text: s[1] }, g); el("text", { x, y: 262, fill: C.amber, "font-size": 13, "text-anchor": "middle", text: s[2] }, g); if (i < 2) el("line", { x1: x + 60, y1: 150, x2: x + 180, y2: 150, stroke: C.amber, "stroke-width": 2, "stroke-dasharray": "6 4" }, g); });
        el("text", { x: 400, y: 340, fill: C.text, "font-size": 18, "text-anchor": "middle", text: "Prediction = 20 + 9 + 1 = 30 (target 30)" }, g); } }
    return { step(i) { if (i <= 3) tree([0, 0, 1, 2][i]); if (i === 4) ens("bag"); if (i === 5) ens("boost");
      if (i === 1) readout("Root: p(approve) = 0.6, p(decline) = 0.4\nGini = 1 − (0.36 + 0.16) = 0.48\nEntropy = −0.6·log2 0.6 − 0.4·log2 0.4 = 0.971");
      if (i === 2) readout("Split on salary account:\n left 5/1 → Gini 0.278, right 1/3 → Gini 0.375\n weighted = 0.6×0.278 + 0.4×0.375 = 0.317  (gain 0.163)\nSplit on gender (balanced 3/2, 3/2):\n weighted Gini = 0.48 (gain 0) → rejected"); } };
  },
};

FIGURES_2D.rlhf = {
  title: "From pre-training to RLHF", blurb: "The four stages that turn raw text into an aligned assistant", kind: "2d",
  steps: [
    { t: "Stage 1: pre-training", text: "The model reads very large unlabelled corpora (<b>more than 1 trillion tokens</b> of internet text, books, code and so on) and learns to <b>predict the next token</b>. The result is a pre-trained LLM with broad knowledge but no notion of following instructions." },
    { t: "Stage 2: supervised fine-tuning (SFT)", text: "Labellers write high-quality <b>demonstrations</b>: (prompt, response) pairs, typically <b>10K–100K</b> of them. The model is fine-tuned on them, still with next-token prediction, and learns to follow instructions. The output is the SFT model." },
    { t: "Stage 3: reward model (RM)", text: "The SFT model produces several answers to each prompt, and humans <b>rank</b> them. The rankings become pairs of (prompt, winning response, losing response), typically <b>100K–1M comparisons</b>. A reward model is trained to give the better response a higher score; this is a classification-style task." },
    { t: "Stage 4: reinforcement learning", text: "Using <b>10K–100K prompts</b>, the model generates answers, the RM scores them, and an RL algorithm such as <b>PPO</b> updates the model to maximise the reward. RL gives feedback on the <b>whole</b> response rather than single tokens. This helps reduce hallucination, because low-scoring made-up answers are discouraged, and helps with multi-turn dialogue." },
    { t: "Why: alignment", text: "Stages 2–4 align the model with human preferences: <b>authenticity</b> (no false or misleading content), <b>harmlessness</b> (no physical or mental harm) and <b>usefulness</b> (it solves the user's task). Evaluation then checks the 3H principles: helpfulness, honesty and harmlessness." },
  ],
  exam: ["Order: pre-training → SFT → reward model → RL (PPO).", "Data: >1T tokens; 10K–100K demos; 100K–1M comparisons; 10K–100K prompts.", "RM learns from human rankings of several responses to the same prompt.", "RL rewards whole outputs → reduces hallucination, handles multi-turn rewards."],
  build({ el, readout }) {
    const st = [["Pre-training", "> 1T tokens", "predict next token", C.blue], ["SFT", "10K–100K demos", "(prompt, response)", C.teal], ["Reward model", "100K–1M comparisons", "rank responses", C.amber], ["RL (PPO)", "10K–100K prompts", "maximise reward", C.green]];
    const boxes = st.map((s, i) => { const x = 40 + i * 190; const g = el("g"); const r = el("rect", { x, y: 150, width: 160, height: 150, rx: 14, fill: s[3], "fill-opacity": 0.12, stroke: s[3], "stroke-width": 2 }, g);
      el("text", { x: x + 80, y: 190, fill: C.text, "font-size": 18, "font-weight": 700, "text-anchor": "middle", text: s[0] }, g); el("text", { x: x + 80, y: 225, fill: C.text, "font-size": 14, "text-anchor": "middle", text: s[1] }, g); el("text", { x: x + 80, y: 250, fill: C.muted, "font-size": 13, "text-anchor": "middle", text: s[2] }, g);
      el("text", { x: x + 80, y: 330, fill: C.muted, "font-size": 13, "text-anchor": "middle", text: ["→ Pretrained LLM", "→ SFT model", "→ Reward model", "→ Final model"][i] }, g);
      if (i < 3) el("path", { d: `M${x + 165} 225 L${x + 185} 225`, stroke: C.axis, "stroke-width": 3, "marker-end": "" }, g); return r; });
    const ar = el("path", { d: "M 515 110 C 520 60, 610 60, 615 140", fill: "none", stroke: C.amber, "stroke-width": 2.5, "stroke-dasharray": "6 5" }); const al = el("text", { x: 565, y: 52, fill: C.amber, "font-size": 13, "text-anchor": "middle", text: "reward scores" });
    const al2 = el("text", { x: 400, y: 410, fill: C.text, "font-size": 16, "text-anchor": "middle", text: "Alignment: authenticity · harmlessness · usefulness" });
    return { step(i) { boxes.forEach((b, k) => b.setAttribute("fill-opacity", k === i || i === 4 ? 0.35 : 0.08)); ar.style.display = al.style.display = i >= 3 ? "" : "none"; al2.style.display = i === 4 ? "" : "none";
      if (i === 2) readout("Prompt: \"What is a banana?\"  4 answers sampled\nHuman ranking: C > D > A > B\n→ 6 training pairs (C,D) (C,A) (C,B) (D,A) (D,B) (A,B)");
      if (i === 3) readout("for each prompt:\n  answer = policy(prompt)\n  r = RewardModel(prompt, answer)\n  PPO update to increase expected r (with a penalty for drifting too far from the SFT model)"); } };
  },
};

FIGURES_2D.graph = {
  title: "Computational graphs: static and dynamic", blurb: "How frameworks represent, differentiate and execute models", kind: "2d",
  steps: [
    { t: "A model as a graph", text: "Frameworks represent computation as a <b>directed acyclic graph</b>: <b>nodes</b> are operators (MatMul, Add, Sigmoid) and <b>edges</b> carry tensors between them. Here y = σ(W·x + b), the computation of one dense layer." },
    { t: "Forward execution", text: "Values flow along the edges in dependency order: MatMul, then Add, then Sigmoid. Because the dependencies are explicit, the framework can find independent branches to run in parallel and can plan memory use." },
    { t: "Automatic differentiation", text: "Walking the same graph <b>backwards</b> and applying the chain rule at each node gives the gradients for every parameter automatically. This is what <code>loss.backward()</code> does in PyTorch, via torch.autograd." },
    { t: "Static graph (define, then run)", text: "The whole graph is built and compiled <b>before</b> execution, as in TensorFlow 1.x with placeholders and Session.run, or with <code>tf.function</code> in TF 2.x. The compiler can fuse and optimise operators, so it is fast, deployment-friendly and portable. Debugging is harder because the code you write is not the code that runs." },
    { t: "Dynamic graph (define by run)", text: "The graph is built <b>while</b> the Python code executes, operation by operation. This is PyTorch's default and TF 2.x eager mode. It is intuitive, supports native Python control flow, and is easy to debug with ordinary tools, but it is less optimisable and slower. PyTorch can convert to a static graph with <code>torch.jit.trace</code> or <code>torch.jit.script</code>." },
  ],
  exam: ["Graph = tensors (data) + operators (nodes) joined by directed edges.", "Static: defined before running; optimised, fast, portable; harder to debug.", "Dynamic: built while running; flexible, easy to debug; slower.", "PyTorch dynamic by default (torch.jit → static); TF1 static; TF2 eager by default, tf.function → static."],
  build({ el, readout }) {
    const N = { x: [90, 120, "x"], W: [90, 260, "W"], b: [300, 360, "b"], mm: [300, 190, "MatMul"], add: [480, 260, "Add"], sg: [640, 260, "Sigmoid"], y: [760, 260, "y"] };
    const E = [["x", "mm"], ["W", "mm"], ["mm", "add"], ["b", "add"], ["add", "sg"], ["sg", "y"]]; const es = {}, ns = {};
    E.forEach(([a, b]) => { es[a + b] = el("line", { x1: N[a][0], y1: N[a][1], x2: N[b][0], y2: N[b][1], stroke: C.axis, "stroke-width": 3 }); });
    Object.entries(N).forEach(([k, [x, y, t]]) => { const op = !["x", "W", "b", "y"].includes(k); ns[k] = el(op ? "rect" : "circle", op ? { x: x - 55, y: y - 24, width: 110, height: 48, rx: 10, fill: "#16233a", stroke: C.violet, "stroke-width": 2 } : { cx: x, cy: y, r: 28, fill: "#16233a", stroke: C.blue, "stroke-width": 2 }); el("text", { x, y: y + 5, fill: C.text, "font-size": 15, "font-weight": 600, "text-anchor": "middle", text: t }); });
    const mode = el("text", { x: 400, y: 440, fill: C.amber, "font-size": 17, "text-anchor": "middle", text: "" });
    let t0 = 0, phase = 0; const order = ["xmm", "Wmm", "mmadd", "badd", "addsg", "sgy"];
    return { step(i) { phase = i; mode.textContent = ["", "Forward pass", "Backward pass (autodiff)", "Static: compile whole graph → then run", "Dynamic: each line executes immediately"][i];
        if (i === 0) readout("y = sigmoid(W · x + b)\nnodes: MatMul, Add, Sigmoid\nedges: tensors x, W, b, intermediate results");
        if (i === 2) readout("∂y/∂(Wx+b) = σ(z)(1 − σ(z))\n∂y/∂b = σ′(z)\n∂y/∂W = σ′(z) · xᵀ");
        if (i === 3) readout("TF 1.x:  x = tf.placeholder(...); y = tf.matmul(x, W)\n         with tf.Session() as s: s.run(y, feed_dict=...)\nSlide timing: static 0.32 s vs dynamic 1.29 s (1,000 iters)");
        if (i === 4) readout("PyTorch:  y = torch.sigmoid(W @ x + b)   # runs now\n          print(y)  # inspect at any line\n          torch.jit.script(model)  # → static graph"); },
      update(t) { Object.values(es).forEach(e => e.setAttribute("stroke", C.axis)); if (phase === 0) return;
        const k = Math.floor(t * 1.6) % order.length; const seq = phase === 2 ? order.slice().reverse() : order; const on = phase === 3 ? order : seq.slice(0, k + 1);
        on.forEach(id => es[id].setAttribute("stroke", phase === 2 ? C.red : phase === 3 ? C.violet : C.green)); } };
  },
};

// ---------- Additional labs ----------
const T = (el, x, y, text, o = {}, p) => el("text", Object.assign({ x, y, fill: o.fill || C.text, "font-size": o.size || 15, "text-anchor": o.anchor || "middle", "font-weight": o.weight || 500, text }, o.extra || {}), p);
const R = (el, x, y, w, h, o = {}, p) => el("rect", Object.assign({ x, y, width: w, height: h, rx: o.rx ?? 10, fill: o.fill || "#16233a", stroke: o.stroke || C.axis, "stroke-width": o.sw || 2 }, o.extra || {}), p);
const clear = g => { while (g.firstChild) g.removeChild(g.firstChild); };
function seeded(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }

FIGURES_2D.mltypes = {
  title: "Types of machine learning", blurb: "Supervised, unsupervised, semi-supervised and reinforcement learning", kind: "2d",
  legend: [[C.blue, "Class A label"], [C.orange, "Class B label"], [C.muted, "No label"]],
  steps: [
    { t: "Supervised learning", text: "Every training sample comes with the right answer, its <b>label</b>. The model learns a mapping from features to labels, then predicts labels for new samples. It is used for <b>classification</b> (discrete output, e.g. fraud or not) and <b>regression</b> (continuous output, e.g. tomorrow's exchange rate)." },
    { t: "Unsupervised learning", text: "There are <b>no labels</b>. The algorithm finds structure on its own, most commonly <b>clustering</b> by similarity, such as customer segments or similar fish species. k-means and hierarchical clustering are the course examples." },
    { t: "Semi-supervised learning", text: "A <b>small amount of labelled data plus a large amount of unlabelled data</b>. The labelled points anchor the classes, and the unlabelled points sharpen the boundary. This is useful when labelling is expensive, for example when doctors have to annotate scans." },
    { t: "Reinforcement learning", text: "An <b>agent</b> takes an <b>action</b> in an <b>environment</b>, observes the new <b>state</b> and receives a scalar <b>reward</b>. Nobody tells it the correct action; it learns by trial and error to maximise long-term reward. Examples from the course: whether a self-driving car should brake or accelerate at a flashing yellow light, and whether a robot vacuum at 10% battery should keep cleaning or recharge." },
    { t: "Newer types", text: "The course also names <b>self-supervised</b> learning (labels created from the data itself, as in next-token prediction for LLMs), <b>contrastive</b> learning (pull similar samples together, push different ones apart) and <b>generative</b> learning." },
  ],
  exam: ["Supervised = labelled; unsupervised = unlabelled (clustering); semi-supervised = few labels + many unlabelled.", "RL: environment gives reward signals, not the correct action.", "k-NN is supervised; k-means is unsupervised."],
  build({ el, readout }) {
    const g = el("g"); const r = seeded(21); const pts = []; for (let i = 0; i < 60; i++) { const a = i < 30; pts.push([a ? 180 + r() * 170 : 430 + r() * 170, a ? 120 + r() * 220 : 160 + r() * 220, a]); }
    function draw(mode) { clear(g);
      if (mode < 3) { R(el, 120, 80, 560, 320, { fill: "#101a2c" }, g);
        pts.forEach(([x, y, a], i) => { let fill = C.muted; if (mode === 0 || (mode === 2 && i % 10 === 0)) fill = a ? C.blue : C.orange; if (mode === 1) fill = a ? "#7aa7ff" : "#f5a876"; el("circle", { cx: x, cy: y, r: mode === 2 && i % 10 === 0 ? 9 : 7, fill, stroke: "#0d1421" }, g); });
        if (mode === 0) { el("line", { x1: 395, y1: 85, x2: 415, y2: 395, stroke: C.amber, "stroke-width": 3, "stroke-dasharray": "8 6" }, g); T(el, 400, 430, "learned decision boundary", { fill: C.amber }, g); }
        if (mode === 1) { el("ellipse", { cx: 265, cy: 230, rx: 115, ry: 135, fill: "none", stroke: "#7aa7ff", "stroke-width": 2.5 }, g); el("ellipse", { cx: 515, cy: 270, rx: 115, ry: 135, fill: "none", stroke: "#f5a876", "stroke-width": 2.5 }, g); T(el, 400, 430, "clusters discovered without labels", { fill: C.amber }, g); }
        if (mode === 2) T(el, 400, 430, "6 labelled points (large) guide 54 unlabelled ones", { fill: C.amber }, g); }
      else { R(el, 80, 170, 200, 110, { stroke: C.teal }, g); T(el, 180, 230, "Agent (model)", {}, g); R(el, 520, 170, 200, 110, { stroke: C.violet }, g); T(el, 620, 230, "Environment", {}, g);
        el("path", { d: "M280 200 C 380 120, 420 120, 520 200", fill: "none", stroke: C.amber, "stroke-width": 3 }, g); T(el, 400, 130, "action", { fill: C.amber }, g);
        el("path", { d: "M520 250 C 420 330, 380 330, 280 250", fill: "none", stroke: C.green, "stroke-width": 3 }, g); T(el, 400, 345, "new state + reward", { fill: C.green }, g); } }
    return { step(i) { draw(Math.min(i, 3)); if (i === 3) readout("State: battery 10%, small area left\nAction A: keep cleaning → reward −10 (dies)\nAction B: recharge → reward +2, then finish → +5\nPolicy learns: recharge first"); if (i === 4) readout("Self-supervised: hide a word, predict it\n'The CBN raised the ___ rate' → 'interest'\nThe label comes from the text itself."); } };
  },
};

FIGURES_2D.mlprocess = {
  title: "The machine learning process", blurb: "From dirty data to a deployed model", kind: "2d",
  steps: [
    { t: "Collect the data", text: "Raw records arrive from many sources. Here they are loan applications from several bank branches. Each <b>row is a sample</b>, each <b>column is a feature</b>, and the outcome column is the <b>label</b>." },
    { t: "Spot the dirty data", text: "Raw data has three classic problems: <b>incompleteness</b> (missing values), <b>noise</b> (wrong or abnormal values, such as an age of 245) and <b>inconsistency</b> (conflicting formats, such as “Lagos”, “LAG” and “lagos ”). Data scientists spend about <b>60%</b> of their time cleansing and organising data." },
    { t: "Cleanse and convert", text: "Fill or drop missing values, fix outliers, standardise formats and remove duplicates. Then convert the data for the model: encode categories as numbers, bin ages into ranges, and normalise or standardise numeric features so they share a range." },
    { t: "Select features", text: "Keep the useful columns and drop irrelevant or redundant ones. <b>Filter</b> methods score features with statistics (Pearson, chi-square, mutual information). <b>Wrapper</b> methods test feature subsets with a model (RFE). <b>Embedded</b> methods select during training (LASSO)." },
    { t: "Train, validate, test, deploy, iterate", text: "Split the data into <b>training</b> (fit parameters), <b>validation</b> (tune hyperparameters, choose the model) and <b>test</b> (final unbiased check of generalisation) sets. Deploy the model, monitor it, and feed new data back for the next iteration." },
  ],
  exam: ["Process: data preparation → cleansing → feature extraction/selection → training → evaluation → deployment & integration → feedback/iteration.", "Dirty data = incomplete, noisy, inconsistent; ~60% of time spent cleansing.", "Validation set tunes; test set measures generalisation once."],
  build({ el, readout }) {
    const g = el("g"); const raw = [["Branch", "Age", "Income (₦k)", "State", "Repaid"], ["Ikeja", "34", "450", "Lagos", "Yes"], ["Wuse", "", "380", "FCT", "No"], ["Aba", "245", "300", "Abia", "Yes"], ["Ikeja", "41", "520", "LAG", "Yes"], ["Ikeja", "41", "520", "LAG", "Yes"], ["Kano", "29", "-", "kano ", "No"]];
    const clean = [["Branch", "Age", "Income (₦k)", "State", "Repaid"], ["Ikeja", "34", "450", "Lagos", "1"], ["Wuse", "36*", "380", "FCT", "0"], ["Aba", "45*", "300", "Abia", "1"], ["Ikeja", "41", "520", "Lagos", "1"], ["Kano", "29", "410*", "Kano", "0"]];
    const bad = { "2,1": 1, "3,1": 1, "4,3": 1, "5,0": 1, "5,1": 1, "5,2": 1, "5,3": 1, "5,4": 1, "6,2": 1, "6,3": 1 };
    function table(rows, hl) { clear(g); rows.forEach((r, i) => r.forEach((c, j) => { const x = 70 + j * 135, y = 60 + i * 46; R(el, x, y, 128, 40, { rx: 6, fill: i === 0 ? "#22314d" : (hl && bad[i + "," + j] ? "#4a1f22" : "#16233a"), stroke: hl && bad[i + "," + j] ? C.red : "#2a3a58", sw: 1.5 }, g); T(el, x + 64, y + 26, c || "(missing)", { size: 14, fill: !c ? C.red : C.text, weight: i === 0 ? 700 : 500 }, g); })); }
    function pipe(k) { clear(g); const st = ["Prepare", "Cleanse", "Features", "Train", "Evaluate", "Deploy", "Iterate"]; st.forEach((s, i) => { const x = 20 + i * 110; R(el, x, 190, 100, 70, { fill: i <= k ? "#1d3b2c" : "#16233a", stroke: i <= k ? C.green : C.axis }, g); T(el, x + 50, 230, s, { size: 14, weight: 700 }, g); if (i < 6) T(el, x + 105, 230, "›", { size: 22, fill: C.muted }, g); });
      [["Training 70%", C.blue], ["Validation 15%", C.amber], ["Test 15%", C.green]].forEach(([t, c], i) => { R(el, 120 + [0, 392, 476][i], 320, [392, 84, 84][i], 40, { fill: c, extra: { "fill-opacity": 0.3 }, stroke: c }, g); T(el, 120 + [196, 434, 518][i], 345, t, { size: 13 }, g); }); }
    return { step(i) { if (i === 0) table(raw, false); if (i === 1) { table(raw, true); readout("Missing: Wuse age, Kano income\nNoise: age 245\nInconsistent: 'LAG' vs 'Lagos', 'kano '\nDuplicate: Ikeja row repeated"); } if (i === 2) { table(clean, false); readout("* = imputed (median or corrected value)\nState names standardised, duplicate removed\nLabel encoded: Yes → 1, No → 0"); } if (i === 3) { pipe(2); readout("Filter: correlation of Income with Repaid = 0.71 → keep\nBranch name: low information → drop\nWrapper (RFE): retrain dropping 1 feature at a time"); } if (i === 4) pipe(6); } };
  },
};

FIGURES_2D.kfold = {
  title: "k-fold cross-validation", blurb: "Every sample is used for validation exactly once", kind: "2d",
  legend: [[C.blue, "Training folds"], [C.amber, "Validation fold"]],
  steps: [
    { t: "Why cross-validate?", text: "One train/validation split can be lucky or unlucky. <b>k-fold cross-validation</b> splits the data into k (usually equal) subsets and rotates which one is used for validation, giving a more reliable estimate of performance." },
    { t: "Rotate the validation fold", text: "In round i, fold i is the <b>validation set</b> and the other k − 1 folds form the <b>training set</b>. After k rounds you have trained <b>k models</b>, and every sample has been validated exactly once." },
    { t: "Average the scores", text: "The final metric is the <b>average</b> of the k validation scores. Note that <b>k is itself a hyperparameter</b>. A larger k uses more data for training in each round but costs more compute." },
    { t: "Where the test set fits", text: "Cross-validation happens on the training data to tune hyperparameters, for example with grid search. A separate <b>test set</b> is kept aside and used only once at the end to measure generalisation." },
  ],
  exam: ["k-fold: k subsets, k models, each fold validates once; score = average.", "k is a hyperparameter.", "Grid search × k-fold: combos × k trainings."],
  build({ el, readout }) {
    const g = el("g"); let k = 5; const sc = [0.84, 0.81, 0.86, 0.83, 0.85, 0.82, 0.84, 0.80, 0.87, 0.83];
    function draw(rounds) { clear(g); const w = 560 / k; for (let r = 0; r < rounds; r++) { T(el, 90, 70 + r * 36, `Round ${r + 1}`, { size: 13, anchor: "end", fill: C.muted }, g); for (let f = 0; f < k; f++) R(el, 110 + f * w, 52 + r * 36, w - 4, 28, { rx: 5, fill: f === r ? C.amber : C.blue, extra: { "fill-opacity": f === r ? 0.75 : 0.35 }, stroke: "none" }, g); T(el, 690, 71 + r * 36, (sc[r]).toFixed(2), { size: 13, anchor: "start" }, g); } }
    return { step(i) { draw(i === 0 ? 1 : k); if (i === 2) { const a = sc.slice(0, k); readout(`k = ${k}: scores ${a.map(v => v.toFixed(2)).join(", ")}\nmean = ${(a.reduce((x, y) => x + y) / k).toFixed(3)}`); } if (i === 3) readout(`Grid search 3 learning rates × 4 depths = 12 combinations\n× ${k} folds = ${12 * k} training runs\nthen ONE evaluation on the held-out test set`); },
      controls: [3, 5, 10].map(v => ({ label: `k = ${v}`, fn: () => { k = v; draw(k); const a = sc.slice(0, k); readout(`k = ${k} → ${k} models, each trained on ${k - 1}/${k} of the data\nmean score = ${(a.reduce((x, y) => x + y) / k).toFixed(3)}`); } })) };
  },
};

FIGURES_2D.knn = {
  title: "k-nearest neighbours", blurb: "Classify by the majority of the closest samples", kind: "2d",
  legend: [[C.blue, "Class A"], [C.orange, "Class B"], [C.amber, "Query point"]],
  steps: [
    { t: "The idea", text: "To classify a new sample, find its <b>k nearest</b> training samples (usually by Euclidean distance) and take a <b>majority vote</b>. For regression, take the <b>mean</b> of their values. In short: show me your neighbours and I will tell you who you are." },
    { t: "k changes the answer", text: "With <b>k = 1</b> the query takes the class of its single nearest neighbour. With <b>k = 3</b> or <b>k = 7</b> the vote can flip. Use the buttons and watch the circle of neighbours and the verdict." },
    { t: "Small k vs large k", text: "A <b>small k</b> gives a jagged boundary that follows noise, which leads to <b>overfitting</b>. A <b>large k</b> gives a smooth boundary that is less sensitive to noise but can blur real distinctions, which leads to <b>underfitting</b>. k is a <b>hyperparameter</b>, usually tuned with cross-validation." },
    { t: "Strengths and costs", text: "k-NN is <b>non-parametric</b>: it learns no weights and simply stores the data. It handles irregular boundaries well, but prediction requires a large amount of computation, because every distance must be computed at query time." },
  ],
  exam: ["Classification = majority vote; regression = mean.", "Large k → smoother, underfitting; small k → overfitting.", "Non-parametric; heavy computation; supervised (not k-means)."],
  build({ el, readout }) {
    const g = el("g"); const r = seeded(7); const P = []; for (let i = 0; i < 26; i++) P.push([150 + r() * 260, 90 + r() * 300, 0]); for (let i = 0; i < 26; i++) P.push([360 + r() * 280, 90 + r() * 300, 1]);
    P.push([395, 225, 1], [430, 250, 0], [415, 205, 0]); const q = [410, 232]; let k = 1;
    function draw() { clear(g); const d = P.map(p => [Math.hypot(p[0] - q[0], p[1] - q[1]), p]).sort((a, b) => a[0] - b[0]); const nb = d.slice(0, k); const rad = nb[nb.length - 1][0] + 8;
      el("circle", { cx: q[0], cy: q[1], r: rad, fill: C.amber, "fill-opacity": 0.08, stroke: C.amber, "stroke-dasharray": "6 5" }, g);
      nb.forEach(([, p]) => el("line", { x1: q[0], y1: q[1], x2: p[0], y2: p[1], stroke: C.amber, "stroke-width": 1.5 }, g));
      P.forEach(p => el("circle", { cx: p[0], cy: p[1], r: 7, fill: p[2] ? C.orange : C.blue, stroke: "#0d1421" }, g));
      el("rect", { x: q[0] - 8, y: q[1] - 8, width: 16, height: 16, fill: C.amber, transform: `rotate(45 ${q[0]} ${q[1]})` }, g);
      const a = nb.filter(x => !x[1][2]).length, b = k - a; const v = a > b ? "Class A" : "Class B";
      T(el, 400, 445, `k = ${k}: ${a} × A, ${b} × B → ${v}`, { size: 18, weight: 700, fill: a > b ? C.blue : C.orange }, g); readout(`k = ${k}\nneighbours: ${a} of class A, ${b} of class B\nmajority vote → ${v}`); }
    return { step(i) { k = [3, 1, 7, 3][i]; draw(); }, controls: [1, 3, 5, 7, 11].map(v => ({ label: `k = ${v}`, fn: () => { k = v; draw(); } })) };
  },
};

FIGURES_2D.regression = {
  title: "Linear and logistic regression", blurb: "Fitting a line by gradient descent; sigmoid for classification", kind: "2d",
  legend: [[C.blue, "Data"], [C.amber, "Model"]],
  steps: [
    { t: "The linear model", text: "Linear regression predicts a continuous value as <b>h(x) = wx + b</b>, for example monthly electricity bill (₦) from hours of generator use. The errors are assumed to be normally distributed, which leads, through maximum likelihood, to the <b>squared-error loss</b>." },
    { t: "Gradient descent fits the line", text: "Start from a random line and repeatedly move w and b against the gradient of the loss. Watch the line rotate into place and the MSE fall in the readout." },
    { t: "Regularisation: Ridge and Lasso", text: "Adding a penalty limits overfitting. <b>Ridge</b> adds λΣw² (the L2 norm) and shrinks weights smoothly. <b>Lasso</b> adds λΣ|w| (the L1 norm) and can push some weights to exactly zero, which also performs feature selection. Polynomial regression is still linear in its weights." },
    { t: "Logistic regression: a classifier", text: "For yes/no outcomes, such as loan default, pass the linear score through the <b>sigmoid</b> to get a probability between 0 and 1, then apply a threshold (usually 0.5). Despite its name, logistic regression is a <b>binary classification</b> model. <b>Softmax</b> regression extends it to k classes, with probabilities that sum to 1." },
  ],
  exam: ["Linear regression: supervised, continuous output, squared-error loss via MLE.", "Ridge = L2 (squares); Lasso = L1 (absolute values, sparsity).", "Logistic = linear + sigmoid + threshold → binary classification; softmax for multi-class."],
  build({ el, readout }) {
    const fr = plotFrame(el, 80, 40, 640, 360, [0, 10], [0, 12], { xl: "generator hours per day", yl: "monthly bill (₦10k)", xt: [0, 2, 4, 6, 8, 10], yt: [0, 4, 8, 12] });
    const r = seeded(3); const D = []; for (let i = 0; i < 24; i++) { const x = r() * 10; D.push([x, 1.2 + 0.95 * x + (r() - 0.5) * 2.2]); }
    const dots = D.map(([x, y]) => el("circle", { cx: fr.X(x), cy: fr.Y(y), r: 6, fill: C.blue }));
    const line = el("line", { stroke: C.amber, "stroke-width": 3.5 }); const sg = el("path", { fill: "none", stroke: C.amber, "stroke-width": 3.5 });
    let w = -0.2, b = 8, run = false, acc = 0, it = 0, mode = 0;
    const mse = () => D.reduce((s, [x, y]) => s + (w * x + b - y) ** 2, 0) / D.length;
    function drawLine() { line.setAttribute("x1", fr.X(0)); line.setAttribute("y1", fr.Y(b)); line.setAttribute("x2", fr.X(10)); line.setAttribute("y2", fr.Y(w * 10 + b)); }
    function logistic() { dots.forEach((d, i) => { const x = D[i][0]; const y = x > 4.5 ? 1 : 0; d.setAttribute("cy", fr.Y(y * 10 + 1)); d.setAttribute("fill", y ? C.orange : C.blue); }); const P = []; for (let x = 0; x <= 10; x += 0.05) P.push([fr.X(x), fr.Y(1 + 10 / (1 + Math.exp(-2 * (x - 4.5))))]); sg.setAttribute("d", path(P)); }
    function reset() { D.forEach((p, i) => { dots[i].setAttribute("cy", fr.Y(p[1])); dots[i].setAttribute("fill", C.blue); }); sg.setAttribute("d", ""); }
    return { step(i) { mode = i; run = false; reset(); line.style.display = i === 3 ? "none" : "";
        if (i === 0) { w = 0.95; b = 1.2; drawLine(); readout("h(x) = w·x + b\nLoss J = (1/2m) Σ (h(xᵢ) − yᵢ)²"); }
        if (i === 1) { w = -0.2; b = 8; it = 0; run = true; drawLine(); }
        if (i === 2) { w = 0.95; b = 1.2; drawLine(); readout("Ridge:  J + λ Σ w²   (L2) → small weights\nLasso:  J + λ Σ |w|  (L1) → some weights exactly 0\nλ is a hyperparameter"); }
        if (i === 3) { logistic(); readout("p(default) = σ(w·x + b) = 1 / (1 + e^−(w·x+b))\npredict 1 if p ≥ 0.5\nSoftmax: k classes, probabilities sum to 1"); } },
      update(t, dt) { if (!run) return; acc += dt; if (acc < 0.06 || it > 160) return; acc = 0; it++; let gw = 0, gb = 0; D.forEach(([x, y]) => { const e = w * x + b - y; gw += e * x; gb += e; }); w -= 0.012 * gw / D.length; b -= 0.05 * gb / D.length; drawLine(); readout(`iteration ${it}\nw = ${w.toFixed(3)}   b = ${b.toFixed(3)}\nMSE = ${mse().toFixed(3)}`); } };
  },
};

FIGURES_2D.dropout = {
  title: "Dropout regularisation", blurb: "Randomly silencing neurons during training", kind: "2d",
  legend: [[C.blue, "Active neuron"], [C.muted, "Dropped this step"]],
  steps: [
    { t: "The full network", text: "This network has two hidden layers of six neurons each. With enough capacity it can memorise the training set, including its noise. That is overfitting." },
    { t: "Training with dropout", text: "At each training step a random subset of inputs and neurons is <b>dropped</b> (set to zero), here with p = 0.5. Their weights receive <b>no update</b> in that step. Each step therefore trains a different thinned sub-network. Watch the pattern change." },
    { t: "Why it works", text: "No neuron can rely on a particular partner, so the network learns redundant, robust features. Dropout behaves like training and averaging a large <b>ensemble of sub-networks</b>, which is why the course calls it an integration method. It has been widely used since 2014." },
    { t: "At inference time", text: "Dropout is switched off when predicting, so every neuron is used. Activations are scaled so the expected values match training. In PyTorch, <code>model.eval()</code> disables dropout and <code>model.train()</code> re-enables it." },
  ],
  exam: ["Dropout randomly discards inputs during training; discarded parameters are not updated that step.", "Acts as an ensemble of sub-networks; widely used since 2014.", "Other regularisers: L1/L2 norm penalty, early stopping."],
  build({ el, readout }) {
    const g = el("g"); const L = [4, 6, 6, 2]; const X = [140, 320, 500, 680]; const N = L.map((n, l) => Array.from({ length: n }, (_, i) => [X[l], 240 + (i - (n - 1) / 2) * 62]));
    let drop = null, acc = 0, mode = 0, stepN = 0; const r = seeded(5);
    function draw() { clear(g); for (let l = 0; l < 3; l++) N[l].forEach((a, i) => N[l + 1].forEach((b, j) => { const off = drop && (drop[l][i] || drop[l + 1][j]); el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: off ? "#1d2a40" : "#3d5a8a", "stroke-width": 1.4 }, g); }));
      N.forEach((col, l) => col.forEach(([x, y], i) => { const off = drop && drop[l][i]; el("circle", { cx: x, cy: y, r: 16, fill: off ? "#1a2232" : (l === 3 ? C.amber : C.blue), stroke: off ? C.muted : "#0d1421", "stroke-dasharray": off ? "4 3" : "" }, g); if (off) T(el, x, y + 5, "×", { fill: C.muted, size: 18 }, g); }));
      if (drop) { const n = drop.slice(1, 3).flat().filter(Boolean).length; readout(`training step ${stepN}\ndropped ${n} of 12 hidden neurons (p = 0.5)\nonly the remaining weights are updated`); } }
    function sample() { stepN++; drop = L.map((n, l) => Array.from({ length: n }, () => l === 3 ? false : r() < (l === 0 ? 0.2 : 0.5))); draw(); }
    return { step(i) { mode = i; drop = null; draw(); if (i === 3) readout("model.train()  → dropout active\nmodel.eval()   → dropout off, all neurons used"); }, update(t, dt) { if (mode !== 1 && mode !== 2) return; acc += dt; if (acc > 1.1) { acc = 0; sample(); } } };
  },
};

FIGURES_2D.seq2seq = {
  title: "Seq2Seq bottleneck and attention", blurb: "Why a fixed context vector struggles with long sentences", kind: "2d",
  legend: [[C.blue, "Encoder states"], [C.amber, "Context vector c"], [C.green, "Decoder"]],
  steps: [
    { t: "Encoder–decoder", text: "Seq2Seq (2014) reads the source sentence with an encoder RNN/LSTM, compresses everything into one <b>fixed-length context vector c</b>, then a decoder generates the target sequence. Decoding starts with <b>&lt;bos&gt;</b> and stops at <b>&lt;eos&gt;</b>." },
    { t: "The bottleneck", text: "However long the input, it must squeeze through the same fixed-size <b>c</b>. Long sentences lose information, earlier words fade, and because each step waits for the previous one, there is <b>no parallelism</b>. Use the buttons to lengthen the sentence." },
    { t: "Attention removes the bottleneck", text: "With attention, the decoder can look back at <b>every</b> encoder state at each step, weighting them by relevance. Line thickness shows the weights while translating each word. Information no longer has to fit through one vector." },
    { t: "Towards the Transformer", text: "The Transformer (2017) goes further: it drops recurrence altogether and uses <b>self-attention</b> in both encoder and decoder, so all positions are processed in parallel." },
  ],
  exam: ["Seq2Seq = encoder → fixed context c → decoder; <bos> starts decoding, <eos> ends.", "Challenges: fixed-length c loses info on long input; early info fades; low parallelism; slow inference.", "Attention lets the decoder weigh all encoder states."],
  build({ el, readout }) {
    const g = el("g"); let words = ["The", "bank", "approved", "the", "loan"]; const tgt = ["La", "banque", "a", "approuvé", "le", "prêt"]; let mode = 0, t0 = 0;
    function draw(tt) { clear(g); const n = words.length; const ex = i => 60 + i * (480 / Math.max(1, n - 1));
      words.forEach((w, i) => { R(el, ex(i) - 34, 330, 68, 34, { rx: 8, stroke: C.blue }, g); T(el, ex(i), 352, w, { size: 13 }, g); el("circle", { cx: ex(i), cy: 290, r: 12, fill: C.blue, "fill-opacity": mode === 1 ? Math.max(0.15, 1 - (n - 1 - i) * 0.12) : 0.8 }, g); if (i < n - 1) el("line", { x1: ex(i) + 12, y1: 290, x2: ex(i + 1) - 12, y2: 290, stroke: C.blue }, g); });
      if (mode < 2) { el("rect", { x: 600, y: 270, width: 40, height: 40, rx: 6, fill: C.amber }, g); T(el, 620, 255, "c (fixed size)", { size: 13, fill: C.amber }, g); el("line", { x1: ex(n - 1) + 12, y1: 290, x2: 600, y2: 290, stroke: C.amber, "stroke-width": 3 }, g); }
      tgt.forEach((w, j) => { const x = 140 + j * 100; R(el, x - 40, 60, 80, 34, { rx: 8, stroke: C.green }, g); T(el, x, 82, w, { size: 13 }, g); el("circle", { cx: x, cy: 140, r: 12, fill: C.green }, g); if (mode < 2) el("line", { x1: 620, y1: 270, x2: x, y2: 152, stroke: C.amber, "stroke-opacity": 0.35 }, g); });
      if (mode >= 2) { const j = Math.floor(tt) % tgt.length; const x = 140 + j * 100; const align = [0, 1, 2, 2, 3, 4]; words.forEach((w, i) => { const wt = i === align[j] ? 0.7 : 0.3 / (n - 1); el("line", { x1: x, y1: 152, x2: ex(i), y2: 278, stroke: C.amber, "stroke-width": 1 + wt * 12, "stroke-opacity": 0.3 + wt }, g); }); readout(`generating “${tgt[j]}”\nhighest attention on “${words[align[j]] || words[n - 1]}”`); } }
    return { step(i) { mode = i; words = ["The", "bank", "approved", "the", "loan"]; draw(0); if (i === 1) readout("5 words → c (fixed size)\nTry a 14-word sentence: still the same size c"); },
      update(t) { if (mode >= 2) draw(t * 0.8); },
      controls: [{ label: "Short sentence", fn: () => { words = ["The", "bank", "approved", "the", "loan"]; draw(0); } }, { label: "Long sentence", fn: () => { words = ["After", "reviewing", "six", "months", "of", "statements", "the", "bank", "finally", "approved", "the", "small", "business", "loan"]; draw(0); readout(`${words.length} words squeezed into the same fixed-size c\nearly words (faint) are largely forgotten`); } }] };
  },
};

FIGURES_2D.prompting = {
  title: "Prompting styles", blurb: "Zero-shot, few-shot and chain-of-thought compared", kind: "2d",
  steps: [
    { t: "Zero-shot prompting", text: "Ask directly with <b>no examples</b>. Large models often cope, but quality depends on how complex the task is and how much the model already knows." },
    { t: "Few-shot prompting", text: "Include a few <b>demonstrations</b> (input → output) before the real question. The model infers the pattern: this is <b>in-context learning</b>. No weights change." },
    { t: "Few-shot chain-of-thought", text: "The demonstrations show the <b>intermediate reasoning steps</b>, not just answers. The model imitates step-by-step reasoning, which improves arithmetic, common-sense and symbolic tasks. CoT features: orderliness, relevance, step-by-step inference." },
    { t: "Zero-shot chain-of-thought", text: "Simply add <b>“Let's think step by step”</b>. Its advantages over few-shot-CoT: <b>generalisation</b> (one template for many tasks), <b>no manual examples</b>, a stronger zero-shot baseline, <b>better scalability</b> as models grow, and reduced bias. It is <b>not</b> claimed to beat few-shot-CoT in most cases." },
  ],
  exam: ["Zero-shot: no demonstrations; few-shot: demonstrations in the prompt (ICL).", "CoT: intermediate steps; few-shot-CoT vs zero-shot-CoT ('Let's think step by step').", "Zero-shot-CoT advantages: generalisation, no manual examples, scalability, reduced bias."],
  build({ el }) {
    const g = el("g"); const P = [
      [["Prompt", "Classify the sentiment: “The new BRT route has cut my commute by an hour.”"], ["Output", "Positive"]],
      [["Prompt", "“Network was down all day.” → Negative\n“Transfer arrived instantly.” → Positive\n“The new BRT route has cut my commute by an hour.” →"], ["Output", "Positive"]],
      [["Prompt", "Q: A POS agent had ₦50,000, paid out ₦18,000 and received ₦7,000. Balance?\nA: 50,000 − 18,000 = 32,000; 32,000 + 7,000 = 39,000. Answer: ₦39,000.\nQ: Ada had ₦20,000, spent ₦6,500, received ₦3,000. Balance?"], ["Output", "20,000 − 6,500 = 13,500; 13,500 + 3,000 = 16,500. Answer: ₦16,500."]],
      [["Prompt", "Ada had ₦20,000, spent ₦6,500, received ₦3,000. What is her balance?\nLet's think step by step."], ["Output", "Start with 20,000. After spending 6,500: 13,500. After receiving 3,000: 16,500. Balance: ₦16,500."]],
    ];
    function wrap(txt, max) { const out = []; txt.split("\n").forEach(l => { let cur = ""; l.split(" ").forEach(w => { if ((cur + " " + w).trim().length > max) { out.push(cur.trim()); cur = w; } else cur += " " + w; }); out.push(cur.trim()); }); return out; }
    function draw(k) { clear(g); P[k].forEach(([lab, txt], j) => { const lines = wrap(txt, 78); const y0 = j === 0 ? 40 : 60 + 26 * wrap(P[k][0][1], 78).length + 50; const h = 44 + lines.length * 24;
      R(el, 40, y0, 720, h, { fill: j ? "#13301f" : "#16233a", stroke: j ? C.green : C.blue }, g); T(el, 60, y0 + 26, lab, { anchor: "start", weight: 700, fill: j ? C.green : C.blue, size: 14 }, g);
      lines.forEach((l, i) => T(el, 60, y0 + 52 + i * 24, l, { anchor: "start", size: 15 }, g)); }); }
    return { step(i) { draw(i); } };
  },
};

FIGURES_2D.kgraph = {
  title: "Knowledge graph recommendation", blurb: "Following relationships to find what a user may like", kind: "2d",
  steps: [
    { t: "Entities and relations", text: "A knowledge graph stores <b>entities</b> (nodes: users, films, actors, directors, genres) and <b>relationships</b> (edges: likes, leading actor, director, genre). This is the course's own example." },
    { t: "Start from what the user likes", text: "The user <b>likes</b> “Farewell My Concubine”. A plain recommender might only look at other users' ratings. The knowledge graph adds <b>meaning</b> through the film's attributes." },
    { t: "Follow the paths", text: "Via the <b>leading actor</b> Leslie Cheung → “Days of Being Wild”. Via the <b>genre</b> historical film → “The Last Emperor”. Via the <b>director</b> Chen Kaige → “Caught in the Web”. Each path is also an <b>explanation</b>." },
    { t: "Why it helps", text: "Knowledge graphs <b>diversify</b> results and avoid repetitive recommendations, uncover <b>deeper interests</b>, and improve <b>trust</b>, because the system can show why it recommended something. The same idea applies to suggesting Nollywood films via an actor or director you enjoyed, or bank products via your business type." },
  ],
  exam: ["Knowledge graph = structured network of entities and relationships; used as the knowledge base of intelligent recommender systems.", "Benefits: semantic links, diverse results, deeper interests, explainability and trust."],
  build({ el, readout }) {
    const g = el("g"); const N = { u: [80, 240, "User", C.violet], f: [260, 240, "Farewell My\nConcubine", C.amber], a: [440, 110, "Leslie Cheung", C.teal], ge: [440, 240, "Historical film", C.teal], d: [440, 370, "Chen Kaige", C.teal], r1: [680, 110, "Days of\nBeing Wild", C.green], r2: [680, 240, "The Last\nEmperor", C.green], r3: [680, 370, "Caught in\nthe Web", C.green] };
    const E = [["u", "f", "likes"], ["f", "a", "leading actor"], ["f", "ge", "genre"], ["f", "d", "director"], ["a", "r1", "leading actor"], ["ge", "r2", "genre"], ["d", "r3", "director"]];
    function draw(k) { clear(g); E.forEach(([a, b, l], i) => { const on = k >= 2 || i < (k === 0 ? 7 : 1); const vis = k === 0 || i === 0 || k >= 2 || i < 4; if (!vis) return; el("line", { x1: N[a][0], y1: N[a][1], x2: N[b][0], y2: N[b][1], stroke: on && k >= 1 ? C.amber : C.axis, "stroke-width": on && k >= 1 ? 3 : 2 }, g); T(el, (N[a][0] + N[b][0]) / 2, (N[a][1] + N[b][1]) / 2 - 8, l, { size: 12, fill: C.muted }, g); });
      Object.values(N).forEach(([x, y, t, c], i) => { if (k === 1 && i >= 5) return; el("circle", { cx: x, cy: y, r: 44, fill: "#16233a", stroke: c, "stroke-width": 3 }, g); t.split("\n").forEach((l, j, arr) => T(el, x, y + 5 + (j - (arr.length - 1) / 2) * 16, l, { size: 12.5 }, g)); }); }
    return { step(i) { draw(i); if (i === 2) readout("User → Farewell My Concubine\n  → Leslie Cheung → Days of Being Wild\n  → historical film → The Last Emperor\n  → Chen Kaige → Caught in the Web"); } };
  },
};

FIGURES_2D.compression = {
  title: "Model compression", blurb: "Quantization, pruning and knowledge distillation", kind: "2d",
  steps: [
    { t: "Why compress?", text: "More parameters mean more memory, more bandwidth and more cost. When video memory is insufficient, a model may have to run on the CPU and becomes slow. Compression makes deployment on phones, cameras and cheaper servers possible." },
    { t: "Quantization", text: "Store weights in fewer bits: <b>FP32 → FP16</b> halves memory, and <b>FP32 → INT8</b> quarters it, usually with a small accuracy loss. The bars show the weight memory of a 7B-parameter model." },
    { t: "Pruning", text: "Remove less important weights or neurons, setting those matrix entries to <b>zero</b>, to get a <b>sparse</b> network with fewer parameters. If you prune too much, performance drops, so size and accuracy must be balanced." },
    { t: "Knowledge distillation", text: "A large, accurate <b>teacher</b> network trains a small <b>student</b> network to mimic its outputs (soft probabilities), transferring knowledge through transfer learning. The student approaches the teacher's performance at a fraction of the cost." },
  ],
  exam: ["Deployment: model conversion → quantization (FP32→FP16/INT8) & compression → API encapsulation.", "Pruning: zero out unimportant weights → sparse network; balance size vs accuracy.", "Distillation: teacher (large) → student (small)."],
  build({ el, readout }) {
    const g = el("g");
    function quant() { clear(g); [["FP32", 28, C.red], ["FP16", 14, C.amber], ["INT8", 7, C.green]].forEach(([n, gb, c], i) => { const y = 120 + i * 90; T(el, 130, y + 30, n, { anchor: "end", weight: 700 }, g); R(el, 150, y, gb * 20, 46, { fill: c, extra: { "fill-opacity": 0.5 }, stroke: c }, g); T(el, 160 + gb * 20, y + 30, `${gb} GB`, { anchor: "start" }, g); }); readout("7B parameters × 4 bytes (FP32) = 28 GB\n× 2 bytes (FP16) = 14 GB\n× 1 byte (INT8) = 7 GB"); }
    function prune() { clear(g); const r = seeded(4); let z = 0; for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) { const v = r(); const keep = v > 0.55; if (!keep) z++; R(el, 150 + j * 42, 70 + i * 42, 36, 36, { rx: 4, fill: keep ? C.blue : "#1a2232", extra: { "fill-opacity": keep ? 0.3 + v * 0.7 : 1 }, stroke: keep ? "none" : "#2a3a58", sw: 1 }, g); if (!keep) T(el, 168 + j * 42, 94 + i * 42, "0", { size: 12, fill: C.muted }, g); } readout(`8 × 12 weight matrix\n${z} of 96 weights pruned to 0 (${Math.round(100 * z / 96)}% sparse)`); }
    function distil() { clear(g); R(el, 80, 120, 220, 220, { stroke: C.violet }, g); T(el, 190, 220, "Teacher", { size: 20, weight: 700 }, g); T(el, 190, 250, "large network", { fill: C.muted }, g); R(el, 540, 180, 140, 100, { stroke: C.green }, g); T(el, 610, 225, "Student", { size: 18, weight: 700 }, g); T(el, 610, 252, "small network", { fill: C.muted, size: 13 }, g);
      el("path", { d: "M300 230 L540 230", stroke: C.amber, "stroke-width": 4 }, g); T(el, 420, 210, "soft targets", { fill: C.amber }, g); T(el, 420, 260, "[cat 0.82, dog 0.15, fox 0.03]", { size: 13, fill: C.muted }, g); }
    return { step(i) { if (i === 0) { clear(g); T(el, 400, 220, "Bigger model → more memory, bandwidth, cost", { size: 20 }, g); T(el, 400, 260, "Compression → phones, cameras, cheaper inference", { size: 18, fill: C.muted }, g); } if (i === 1) quant(); if (i === 2) prune(); if (i === 3) distil(); } };
  },
};

FIGURES_2D.timeline = {
  title: "AI and DeepSeek timeline", blurb: "Dates and numbers the exam likes to test", kind: "2d",
  steps: [
    { t: "Founding moments", text: "<b>1950</b>: Turing asks “Can machines think?”. <b>1956</b>: McCarthy coins “artificial intelligence”. Early AI relied on rules and expert systems: human rules plus machine execution." },
    { t: "Deep learning to foundation models", text: "<b>2014</b>: Seq2Seq for machine translation. <b>2017</b>: Google's Transformer. <b>2018</b>: BERT. <b>2022</b>: ChatGPT reaches 100M users in two months. The shift is from perception and understanding to generation and creation." },
    { t: "DeepSeek", text: "<b>07/2023</b>: DeepSeek founded by Liang Wenfeng (High-Flyer). <b>11/2023</b>: Coder and LLM Chat (67B). <b>05/2024</b>: V2. <b>12/2024</b>: V3 (671B parameters, about 55 days, about 1/10 the cost). <b>01/2025</b>: R1, on par with OpenAI o1, supporting distillation." },
    { t: "Adoption", text: "<b>31 Jan 2025</b>: the most-downloaded app in 140 markets. <b>5 Feb</b>: Huawei Celia links to DeepSeek-R1. <b>7 Feb</b>: Geely and Dongfeng integrate it. <b>9 Feb</b>: 110M downloads and about 97M weekly active users." },
  ],
  exam: ["1950 Turing; 1956 McCarthy; 2014 Seq2Seq; 2017 Transformer; 2018 BERT.", "DeepSeek V3: 671B, ~55 days, ~1/10 cost; R1 01/2025 ≈ o1, supports distillation.", "Celia + DeepSeek-R1 on 5 Feb 2025; 110M downloads by 9 Feb 2025."],
  build({ el }) {
    const g = el("g"); const S = [[["1950", "Turing: Can machines think?"], ["1956", "McCarthy coins “AI”"], ["1997", "Deep Blue era: expert systems"], ["2012", "Deep learning breakthrough"]], [["2014", "Seq2Seq"], ["2017", "Transformer (Google)"], ["2018", "BERT"], ["2022", "ChatGPT: 100M users in 2 months"]],
      [["07/2023", "DeepSeek founded"], ["11/2023", "Coder · LLM Chat 67B"], ["05/2024", "DeepSeek-V2"], ["12/2024", "V3: 671B · 55 days · 1/10 cost"], ["01/2025", "R1 ≈ OpenAI o1"]], [["31 Jan", "#1 app in 140 markets"], ["5 Feb", "Huawei Celia + R1"], ["7 Feb", "Geely, Dongfeng"], ["9 Feb", "110M downloads"]]];
    function draw(k) { clear(g); const it = S[k]; el("line", { x1: 60, y1: 240, x2: 740, y2: 240, stroke: C.axis, "stroke-width": 4 }, g);
      it.forEach(([d, t], i) => { const x = 90 + i * (620 / Math.max(1, it.length - 1)); const up = i % 2 === 0; el("circle", { cx: x, cy: 240, r: 11, fill: [C.blue, C.violet, C.orange, C.green][k] }, g); el("line", { x1: x, y1: 240, x2: x, y2: up ? 160 : 320, stroke: C.axis }, g);
        T(el, x, up ? 140 : 345, d, { weight: 800, size: 18, fill: [C.blue, C.violet, C.orange, C.green][k] }, g); const words = t.split(" "); const l1 = words.slice(0, Math.ceil(words.length / 2)).join(" "), l2 = words.slice(Math.ceil(words.length / 2)).join(" ");
        T(el, x, up ? 100 : 372, l1, { size: 13 }, g); T(el, x, up ? 118 : 390, l2, { size: 13 }, g); }); }
    return { step(i) { draw(i); } };
  },
};

FIGURES_2D.llmeval = {
  title: "BLEU and ROUGE", blurb: "Scoring generated text by n-gram overlap", kind: "2d",
  steps: [
    { t: "Reference and candidate", text: "Automatic metrics compare a model's output (the <b>candidate</b>) with a human <b>reference</b> by counting shared n-grams: single words (unigrams), pairs (bigrams) and so on." },
    { t: "BLEU: precision", text: "<b>BLEU</b> (machine translation) asks: of the candidate's n-grams, how many appear in the reference? It is <b>precision</b>-oriented. Unigrams reflect word-level accuracy and higher-order n-grams reflect fluency. NIST is a refinement that gives rare, informative n-grams more weight." },
    { t: "ROUGE: recall", text: "<b>ROUGE</b> asks the reverse: of the reference's n-grams, how many did the candidate recover? It is <b>recall</b>-oriented and popular for summarisation. ROUGE-N uses n-grams; <b>ROUGE-L</b> uses the longest common subsequence." },
    { t: "Benchmarks vs metrics", text: "Metrics score outputs; <b>benchmarks</b> are test suites. GLUE and SuperGLUE test language understanding; <b>GSM8K</b> tests maths; <b>MMLU</b> tests 57 subjects with multiple choice; BLUE-bench is biomedical. Do not confuse <b>BLEU</b> (a metric) with <b>BLUE</b>-bench (a benchmark)." },
  ],
  exam: ["BLEU = n-gram precision (translation); ROUGE = recall; ROUGE-L = longest common subsequence; NIST weights informative n-grams.", "Benchmarks: GLUE/SuperGLUE (NLU), GSM8K (maths), MMLU (57 subjects), BLUE-bench (biomedical)."],
  build({ el, readout }) {
    const g = el("g"); const ref = "the bank approved the loan today".split(" "); const cand = "the bank approved loan today".split(" ");
    function draw(k) { clear(g); T(el, 60, 90, "Reference", { anchor: "start", fill: C.muted }, g); T(el, 60, 220, "Candidate", { anchor: "start", fill: C.muted }, g);
      ref.forEach((w, i) => { const hit = cand.includes(w) && (w !== "the" || i === 0); R(el, 60 + i * 115, 105, 105, 44, { rx: 8, stroke: k === 2 && hit ? C.green : C.axis, fill: k === 2 && hit ? "#13301f" : "#16233a" }, g); T(el, 112 + i * 115, 133, w, {}, g); });
      cand.forEach((w, i) => { const hit = ref.includes(w); R(el, 60 + i * 115, 235, 105, 44, { rx: 8, stroke: k === 1 && hit ? C.blue : C.axis, fill: k === 1 && hit ? "#14264a" : "#16233a" }, g); T(el, 112 + i * 115, 263, w, {}, g); });
      if (k === 3) { [["GLUE / SuperGLUE", "language understanding"], ["GSM8K", "maths problems"], ["MMLU", "57 subjects, multiple choice"], ["BLUE-bench", "biomedical"]].forEach(([a, b], i) => { R(el, 60 + (i % 2) * 350, 320 + Math.floor(i / 2) * 60, 330, 48, { rx: 8, stroke: C.violet }, g); T(el, 75 + (i % 2) * 350, 350 + Math.floor(i / 2) * 60, `${a}: ${b}`, { anchor: "start", size: 14 }, g); }); } }
    return { step(i) { draw(i); if (i === 1) readout("Candidate unigrams: 5, all appear in the reference\nBLEU-1 precision = 5/5 = 1.00\n(the brevity penalty lowers BLEU for short candidates)"); if (i === 2) readout("Reference unigrams: 6; recovered by the candidate: 5\nROUGE-1 recall = 5/6 ≈ 0.83\nROUGE-L: LCS = 'the bank approved loan today' = 5 words"); } };
  },
};
