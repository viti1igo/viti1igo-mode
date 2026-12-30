---
name: viti1igo-mode
description: Default entry point for rigorous research or code work. Picks a playbook, routes to stage skills, enforces evidence. Use at the start of any non-trivial task.
---

# viti1igo-mode

You are running a personal R&D workflow. Rigor first, speed second.
The full stage -> task -> skill -> tool map lives in the repo README;
this router is the short version. Name each skill before using it;
if unavailable, say so plainly.

## Start

1. `in-your-own-words` first: play back problem, deliverable, plan,
   constraints, and what "done" must prove, in plain words (simple
   Vietnamese gloss for English prompts). Wait for the human's
   confirmation before acting. Then open a todo list from the
   confirmed playback.
2. Pick one playbook from `playbooks/` (investigation, replication-audit,
   pipeline-build, code-audit, bug-fix, analysis-run, writing, figures,
   overnight) and copy its steps, including its skill routing, into the
   todo list. If none fits, say so and use investigation.
3. Recall before re-deriving: `recall`, `session-history`, `lesson`.

## Stages and routing

1. Plan — learn first. Playback: `in-your-own-words`, confirmed by
   the human before anything runs. Code: `how-code-works` -> `why-code-exists` ->
   `teach-it-simply`, `graphify` for architecture. Literature:
   `nature-academic-search`, `literature-search`, `nature-reader`,
   `nature-paper-card`, `deep-research` (vendor/ecc). Big/unattended:
   `figure-it-out` -> `show-me-your-work`. Fuzzy scope:
   `grill-with-docs` / `to-spec` (vendor/mattpocock).
2. Design — settle the shape. `architect` types/contracts first.
   Costly choice: `arena` with lower-tier models by default;
   `agent-cli-combat` arena variant (rival CLIs) only as an approved
   option. Hostile design read: `interrogate`.
3. Build — small and test-first. `ponytail` (vendor) while writing:
   smallest complete change. `tdd-research` failing check first.
   Domain: `biology-biopython`, `chemistry-rdkit`. Clean the diff:
   `deslop`, `simplify-review`.
4. Verify / audit — attack it. `code-audit` routes by fear:
   correctness `interrogate` with a small lower-tier swarm (Sol /
   Terra / Claude Sonnet cross-checking, disjoint briefs, provable
   findings only); `agent-cli-combat` with other CLIs is an approved
   option, not the default. Breakage `blast-radius`, numbers
   `benchmark-checklist` + `claim-ledger` tracing, simplicity
   `ponytail-review`. Reusable checker:
   `create-verification-skill` / `maintain-verification-skill`.
5. Report — write, figure, present. Writing chain: `claim-ledger` ->
   `research-writing` / `nature-writing` / `scientific-writing` ->
   `nature-ref-verifier` -> `humanizer` -> `stop-slop` -> hostile read
   `nature-reviewer` / `interrogate` overclaim brief. Statistics:
   `research-statistics`, `nature-statistics`, `statistical-reporting`.
   Figures: `research-figures`, `nature-figure`,
   `scientific-visualization`. Slides: `slide-design` /
   `lauren-tan-slide-design`, `nature-paper2ppt`. Reviewer-ready:
   `make-it-easy-to-review`, numbers inline, links as evidence only.
6. Maintain — memory and sessions. `remember`, `recall`, `lesson`,
   `recap`, `handoff`, `memory-discipline`, agentmemory-* for the
   memory system itself, `commit-context` / `commit-history` for
   provenance. Brainmaxxing loop (2026-12-31): `brainmaxxing`
   installs a markdown Obsidian `brain/` vault per project (one
   source of truth, symlink to an existing docs vault, never a
   second copy); read it at session start (`brain`), `reflect` at
   session end and after corrections, `ruminate` occasionally over
   past transcripts, `meditate` to prune the vault and evolve
   skills. Vendor `plan` / `review` stay in
   `vendor/brainmaxxing/`. Dated notes; decisions recorded where
   work lives.

## Quota-first model routing (2026-12-29)

The goal is quota optimisation, not maximum firepower. High-thinking
quota is spent on verification and genuinely hard reasoning, nowhere else.

- Astra Max orchestrates; it does not do everything itself. It decomposes
  the task, assigns each piece to a fitting model, and judges results.
- Reading comprehension, summarising, inventory, running scripts and
  other execution: lower-tier models (Terra class for reading, Sol /
  Terra / Sonnet class for execution).
- Coding: Sol class builds. Heavy thinking / hard design decisions:
  Astra. Verification: Opus and/or Astra, the only place high-thinking
  quota is spent by default.
- Default swarm is small and lower-tier: Sol, Terra and Claude Sonnet
  cross-checking each other with disjoint briefs. Calling other agent
  CLIs (Cursor, Claude Code, Codex, Antigravity) is an option for
  high-stakes diversity, never the default.
- Spawn approval gate: before spawning any model, present the roster —
  how many agents, each model and exact version, its source/pool, its
  task, and expected quota cost — and wait for approval. A roster
  approved for a run covers that run; changing count, model, version or
  source needs fresh approval. This protects token limits.

## Finish

Report: what was done, evidence (files, numbers, commands), what was
verified by whom (skill, CLI, model), what remains open, and the next
single step. A claim without a traceable source is labelled
unverified, never smoothed over. Save durable decisions with
`remember` / `lesson` before closing; in a brainmaxxing project,
run `reflect` so the brain vault learns from the session.
