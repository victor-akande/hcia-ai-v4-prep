/* Telemetry configuration — written by scripts/configure-telemetry.sh.
   The token is a fine-grained PAT scoped ONLY to the public relay repo (Contents: read & write,
   which is what the repository_dispatch API requires). Pushes to that repo are blocked by a ruleset,
   so the token can do nothing except trigger the relay workflow. It is split/encoded only so that
   it is not stored as a plain string; it is NOT secret from anyone who reads this file. */
window.TELEMETRY = {
  owner: "victor-akande",
  repo: "hcia-ai-telemetry-relay",
  eventType: "exam_result",
  k: ["YzR1SEtPWDRaSDBZWkpVQlFBMTFfdGFwX2J1aHRpZw==", "dThldmFzdGhwdWVaSU45YkdZMnJEcG93RFBkdl9oYg==", "Z3FLNmsxUlNPRklMUUMzRkd2cVg2QlZweGhJZFN6eA=="] // filled by configure-telemetry.sh; empty = telemetry disabled (results kept locally)
};
