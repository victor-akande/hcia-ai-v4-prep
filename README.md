# HCIA-AI V4.0 Prep

A visual revision and mock-exam site for the Huawei **HCIA-AI V4.0 (H13-311)** certification. It is a static site with no build step, hosted on GitHub Pages.

- **Learn**: visual revision for all six outline domains, with memory hooks, Naija analogies, exam-trap call-outs, diagrams, flashcards and 12 interactive Three.js models.
- **Practice**: 310 original questions in Huawei's style (true/false, single-choice, multiple-choice, fill-in-the-blank). Each option comes with a reason it is right or wrong.
- **Mistakes**: a Leitner spaced-repetition deck built from your wrong answers.
- **Mock exams**: four 60-question, 90-minute simulations weighted by the outline (6/12/18/12/9/3). They run on a PC only, in full screen, with integrity monitoring and a score report.
- **Telemetry**: each mock report is sent through `repository_dispatch` to a public relay repo, whose workflow validates it and writes it into a private data repo (`db.json`, `db.csv`, `SUMMARY.md`). Run `scripts/configure-telemetry.sh` once to connect the site.

The questions are original practice material and are not real exam questions. This site is not affiliated with Huawei or Pearson VUE.
