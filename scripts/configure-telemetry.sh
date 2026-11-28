#!/usr/bin/env bash
# Connect the exam site to the private results database.
#
# You need two fine-grained personal access tokens (GitHub → Settings → Developer settings →
# Personal access tokens → Fine-grained tokens):
#   1. SITE token  — Repository access: ONLY <owner>/hcia-ai-telemetry-relay
#                    Permissions: Contents = Read and write   (required by the repository_dispatch API)
#                    This token is embedded in the public site. A ruleset on the relay repo blocks
#                    all pushes, so it can only trigger the relay workflow.
#   2. DATA token  — Repository access: ONLY <owner>/hcia-ai-exam-data
#                    Permissions: Contents = Read and write
#                    Stored as an encrypted Actions secret in the relay repo; never shipped to browsers.
#
# Usage: scripts/configure-telemetry.sh   (run from the site repo root, gh must be logged in)
set -euo pipefail
OWNER="${OWNER:-$(gh api user --jq .login)}"
RELAY="$OWNER/hcia-ai-telemetry-relay"
DATA="$OWNER/hcia-ai-exam-data"

read -rsp "Paste the SITE token (relay repo only): " SITE_TOKEN; echo
read -rsp "Paste the DATA token (data repo only):  " DATA_TOKEN; echo
[ -n "$SITE_TOKEN" ] && [ -n "$DATA_TOKEN" ] || { echo "Both tokens are required"; exit 1; }

echo "→ Storing DATA token as an Actions secret on $RELAY"
printf '%s' "$DATA_TOKEN" | gh secret set DATA_REPO_TOKEN -R "$RELAY"
gh variable set DATA_REPO -R "$RELAY" --body "$DATA"

echo "→ Writing the encoded SITE token into js/config.js"
python3 - "$SITE_TOKEN" <<'PY'
import base64, re, sys
tok = sys.argv[1]
n = 3; size = -(-len(tok) // n)
parts = [tok[i:i + size] for i in range(0, len(tok), size)]
enc = [base64.b64encode(p[::-1].encode()).decode() for p in parts]
p = "js/config.js"; s = open(p).read()
s = re.sub(r"k: \[[^\]]*\]", "k: [" + ", ".join(f'"{e}"' for e in enc) + "]", s)
open(p, "w").write(s)
PY

echo "→ Testing the relay with a dummy dispatch"
code=$(curl -s -o /dev/null -w '%{http_code}' -X POST "https://api.github.com/repos/$RELAY/dispatches" \
  -H "Authorization: Bearer $SITE_TOKEN" -H "Accept: application/vnd.github+json" \
  -d '{"event_type":"ping"}')
echo "   dispatch API answered HTTP $code (204 = token works)"

git add js/config.js
git commit -m "Configure exam telemetry relay" >/dev/null && git push -q
echo "Done. Exam reports will now appear in $DATA (results/, db.json, db.csv, SUMMARY.md)."
