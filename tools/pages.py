"""Generate page shells with a shared <head>. Page bodies live in pages/*.body.html. Run: python3 tools/pages.py"""
import os, glob, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = ["d1", "d2", "d3a", "d3b", "d4", "d5", "d6"]
HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="Visual revision site for the Huawei HCIA-AI V4.0 (H13-311) certification exam.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
{extra_head}</head>
<body{body_attr}>
<header id="app-header"></header>
<main id="main">
{body}
</main>
<footer id="app-footer"></footer>
<script src="js/common.js"></script>
{scripts}</body>
</html>
"""
IMPORTMAP = '<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}</script>\n'
def tags(kind): return "".join(f'<script src="js/{kind}/{p}.js"></script>' for p in PARTS) + "\n"
for path in sorted(glob.glob(os.path.join(ROOT, "pages", "*.body.html"))):
    name = os.path.basename(path).replace(".body.html", "")
    raw = open(path, encoding="utf-8").read()
    meta = dict(re.findall(r"<!--\s*(\w+):\s*(.*?)\s*-->", raw.split("\n", 6)[0] + raw[:600]))
    body = re.sub(r"^(<!--.*?-->\s*)+", "", raw, flags=re.S)
    need = meta.get("needs", "").split()
    scripts = ""
    if "lessons" in need: scripts += tags("lessons")
    if "qbank" in need: scripts += tags("qbank")
    if "mock" in need: scripts += '<script src="js/config.js"></script>' + tags("mock")
    if "visuals" in need:
        scripts += '<script src="js/icons.js"></script>' + "".join(f'<script src="js/{k}/{os.path.basename(f)}"></script>' for k in ("visuals", "images") for f in sorted(glob.glob(os.path.join(ROOT, "js", k, "*.js")))) + "\n"
    if "quiz" in need: scripts += '<script src="js/quiz.js"></script>\n'
    if "page" in meta: scripts += f'<script src="js/pages/{meta["page"]}"></script>\n'
    if "module" in meta: scripts += f'<script type="module" src="js/pages/{meta["module"]}"></script>\n'
    extra = IMPORTMAP if "three" in need else ""
    attr = f' data-page="{name}"'
    out = HEAD.format(title=meta.get("title", "HCIA-AI V4.0"), extra_head=extra, body_attr=attr, body=body.strip(), scripts=scripts)
    open(os.path.join(ROOT, name + ".html"), "w", encoding="utf-8").write(out)
    print("wrote", name + ".html")
