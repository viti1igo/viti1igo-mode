---
name: make-it-easy-to-review
description: Stage 5 deploy/report. Make a PR, report, or deliverable easy for a busy reviewer to check without opening links. Adapted for research from the pstack video stage map; original writing.
---

# Make it easy to review

The reviewer should understand the change, the evidence, and the risk
from the summary alone. Links are evidence, never where the meaning lives.

1. Lead with what changed and why, in plain words. Name every code,
   category, or task ID with what it actually is and its numbers inline.
2. State what was verified, how, and what was not verified. Give counts:
   files, tests, representatives, thresholds, support values.
3. Name the blast radius: what else this could break, and the one fact
   that makes it safe, proven by running code where cheap.
4. List open decisions for the reviewer as explicit choices, with the
   default you recommend. Never bury a decision in prose.
5. Keep the diff/report small and ordered: claim, evidence, risk, ask.
   Strip slop before sending (deslop / unslop / stop-slop).
6. After sending, babysit the thread: collect comments, fix merge
   conflicts without changing intent, answer each comment with what
   changed and where, and re-verify before claiming done.
