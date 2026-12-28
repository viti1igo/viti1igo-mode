---
name: agent-cli-combat
description: Spawn other agent CLIs headless (Cursor, Claude Code, Codex, Antigravity) to attack a diff, result, or claim arena-style; different model families combat, provable findings only. Stage 2/4 verification.
---

# Agent CLI combat

The author never grades their own work. This skill makes other harnesses
do the attacking: each CLI is a different model family, a different
context window, and a different set of blind spots. Combat is arena
applied to verification — rival agents, same target, pre-declared rules,
judged on proof.

## When to use

- A diff, pipeline output, figure, or manuscript claim that matters.
- Before reporting results to a supervisor, reviewer, or journal.
- When one checker agreeing feels too easy. Agreement from the same
  family is weak evidence; survival across families is stronger.

Not for trivial changes. Combat costs pool; spend it where being wrong
is expensive.

## Combatants (defaults, override in setup-viti1igo-mode)

| CLI | Headless call | Role | Pool / cost rule |
|---|---|---|---|
| Cursor CLI | `cursor-agent --trust -p "<brief>" --model grok-4.7-xhigh-fast` | Spam attacker: many parallel workers, disjoint briefs | Included first-party pool. Burn this first. |
| Cursor CLI, other-family | `cursor-agent --trust -p "<brief>" --model claude-opus-5-6-max` or `--model gpt-6.3-astra-max` | Diversity checker, 1–2 runs | Other-models pool, priced at API rates against the included pool. Sparing. |
| Claude Code | `claude -p "<brief>"` | Independent code reviewer (Opus class); code tasks route here | Subscription. Never the author of the code under attack. |
| Codex | `codex exec "<brief>"` | Rival builder / second implementation; attacks by rebuilding differently | Subscription. Astra class. |
| Antigravity | `agy -p "<brief>"` (or its headless equivalent) | Extra family for claims and documents | Subscription. Verify the flag on the machine before relying on it. |

Check each CLI exists and is logged in before the round
(`cursor-agent status`, `claude --version`, `codex --version`).
A CLI that is not logged in is reported, not silently skipped.
No on-demand or API spend without explicit approval; an exhausted
pool stops that combatant, and the report says so.

## Rules of engagement

1. Freeze the target. Commit or snapshot the diff, outputs, and inputs.
   Attackers read the frozen state; nobody edits during a round.
2. Disjoint briefs. One attacker per failure class: correctness,
   number tracing, data inventory, claim support, reproducibility from
   clean state, simplicity (ponytail-review), writing overclaim.
   Overlapping briefs waste pool and manufacture agreement.
3. Provable findings only. A finding is a failing check, a
   counterexample, a number that does not trace to a file, or a claim
   with no ledger entry. Opinion without evidence is discarded.
4. Attackers are read-only. They report; they do not fix. Fixes happen
   in the main harness after the round, then the affected briefs rerun.
5. Same inputs, same criteria. Every attacker gets the target, the
   evidence paths, and the severity scale. Nobody gets the author's
   conclusion first — that anchors the attack.
6. Log the round: date, target snapshot, CLI, model, brief, findings,
   verdict per finding (confirmed / refuted with evidence / open).

## Brief template

```text
You are an independent attacker. Target: <path or diff> at <snapshot>.
Evidence: <files, runs, ledger>. Your brief: <one failure class>.
Find provable defects only: failing checks, counterexamples, numbers
that do not trace, unsupported claims. For each finding give
file/line or run evidence and severity (blocker / major / minor).
Read-only: do not edit anything. If you find nothing, say what you
checked and how, so coverage is auditable.
```

## Judging

Aggregate, deduplicate, rank by severity. The main harness must answer
every blocker and major finding with a fix or a refutation backed by a
check, not rhetoric. Rerun the brief that found it after the fix.
Report coverage honestly: who attacked what, with which model, what
survived, and what nobody checked.

## Arena variant (design combat)

For a costly design choice, combatants build instead of attack: two or
three CLIs implement rival versions from the same spec and inputs
(`arena`), then a fourth, different-family CLI judges on pre-declared
criteria. Keep the losing versions' lessons in the decision log.
