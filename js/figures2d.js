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
