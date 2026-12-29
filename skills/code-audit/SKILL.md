---
name: code-audit
description: Route a code audit to the right lens — ponytail/ponytail-review for simplicity, interrogate and agent-cli-combat for hostile correctness, blast-radius for breakage, benchmark-checklist for numbers, simplify-review and deslop for AI junk. Stage 3/4.
---

# Code audit routing

"Audit this code" is five different jobs. Pick the lens by the failure
you fear, name the skill before using it, and run lenses in order:
correctness before simplicity, breakage before beauty.

## Routing table

| Fear | Skill | Where | Lens |
|---|---|---|---|
| Over-engineered, bloated, YAGNI | `ponytail` (while writing) / `ponytail-review` (after) | `vendor/ponytail`, `vendor/ponytail-review` | Smallest change that fully solves it; every line must earn its place |
| Wrong logic, silent data corruption | `interrogate`; `agent-cli-combat` optional | `skills/` | Default Sol/Terra/Sonnet cross-check; other CLIs only with approved roster; provable findings only |
| Harsh structural review (thermo-nuclear equivalent) | `ponytail-review` + `interrogate` with a structure brief | `vendor/` + `skills/` | Architecture, coupling, hidden state, error paths — no politeness discount |
| Change breaks something elsewhere | `blast-radius` | `vendor/pstack/blast-radius` | Callers, consumers, downstream numbers that move |
| Speed / scale numbers are fantasy | `benchmark-checklist` | `vendor/pstack/benchmark-checklist` | Sanity-check the measurement before believing it |
| AI junk in the diff | `deslop`, then `unslop` for prose | `skills/`, `vendor/pstack/unslop` | Strip generated filler without changing behaviour |
| Could be half the code, same proof | `simplify-review` | `skills/` | Ponytail-style audit of steps, not only lines |
| Whole-repo / unfamiliar code | `how-code-works` -> `why-code-exists`, `graphify` | `skills/` | Understand before judging; graph for architecture questions |
| Numbers in a report do not trace | `claim-ledger` + `verification-swarm` number-tracing brief | `skills/` | Every number to a file, run, or ledger entry |

## Order of operations

1. Freeze the target (commit or snapshot). Audit a moving diff and
   every finding expires.
2. Correctness first: `interrogate` with a small lower-tier swarm
   (Sol/Terra/Sonnet cross-check, disjoint briefs); escalate to
   `agent-cli-combat` only with an approved roster. A simple wrong
   program is still wrong.
3. Breakage: `blast-radius` on anything with callers or downstream
   results. In research code, downstream means figures and claims.
4. Numbers: `benchmark-checklist` for performance claims;
   `claim-ledger` tracing for result claims.
5. Simplicity last: `ponytail-review`, `simplify-review`, `deslop`.
   Deleting code that a correctness finding is about to change anyway
   is wasted motion.
6. Fix root causes in the main harness, rerun the lens that found each
   blocker/major finding, log date, lens, model, verdict.

## Rules

- The author model never audits its own diff alone. At least one lens
  runs on a different model. Default cross-check is lower-tier
  (Sol/Terra/Sonnet); other agent CLIs are an approved option, not
  the default (see `agent-cli-combat`).
- Spawn approval gate: present count, model + exact version, source/
  pool, task and expected quota before spawning anything; wait for
  approval. Roster changes need fresh approval.
- Quota routing: Astra Max orchestrates and judges, Terra-class reads,
  Sol codes, lower-tier models execute/run scripts, Opus/Astra
  high-thinking quota is spent on verification.
- Findings are provable or discarded: failing check, counterexample,
  untraced number, broken caller. Taste is labelled taste.
- Audit output is a report a busy human can check without opening
  links: finding, evidence, severity, fix or refutation inline
  (`make-it-easy-to-review`).
- No paid overflow and no spam: small approved rosters, included pools
  only, stop and report when a pool is exhausted.
