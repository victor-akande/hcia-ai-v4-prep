import { mountFigure, FIGURES } from "../figures.js";
App.renderShell("labs.html");
const groups = [
  ["Machine learning", ["fitting", "confusion", "tree", "kmeans", "svm"]],
  ["Neural networks and training", ["neuron", "activations", "mlp", "gradient"]],
  ["Deep learning architectures", ["cnn", "rnn", "attention", "transformer", "moe"]],
  ["Frameworks and large-model engineering", ["tensor", "graph", "parallel", "lora", "rlhf"]],
];
const root = document.getElementById("labs");
root.innerHTML = groups.map(([g, ids]) => `<section><h2>${g}</h2><div class="stack">${ids.filter(id => FIGURES[id]).map(id => `<div class="figure" data-fig="${id}"><div class="fig-launch"><div><div class="ttl">${FIGURES[id].title}</div><div class="small muted">${FIGURES[id].blurb} · ${FIGURES[id].steps.length} guided steps · ${FIGURES[id].kind === "3d" ? "3D" : "2D"}</div></div><button class="btn sm" data-open>Open lab</button></div></div>`).join("")}</div></section>`).join("");
root.querySelectorAll(".figure").forEach(f => f.dataset.launch = f.innerHTML);
let active = null, box = null;
function close() { if (active) active.dispose(); if (box) box.innerHTML = box.dataset.launch; active = null; box = null; }
const want = location.hash.slice(1); if (want) { const f = root.querySelector(`.figure[data-fig="${want}"]`); if (f) { box = f; active = mountFigure(f, want, { onClose: close }); setTimeout(() => f.scrollIntoView({ block: "start" }), 60); } }
root.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (!b) return; const f = b.closest(".figure"); close(); box = f; active = mountFigure(f, f.dataset.fig, { onClose: close }); f.scrollIntoView({ behavior: "smooth", block: "start" }); });
